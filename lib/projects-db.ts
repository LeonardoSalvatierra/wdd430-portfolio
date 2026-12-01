import { mkdirSync } from "node:fs";
import { join } from "node:path";

export interface Project {
  id: number;
  title: string;
  description: string;
  type: "opensource" | "school";
  technologies: string[];
  link?: string;
  yearCompleted?: number;
}

type ProjectInput = Omit<Project, "id" | "link">;
type ProjectRow = Omit<Project, "technologies" | "link" | "yearCompleted"> & {
  technologies: string;
  link: string | null;
  yearCompleted: number | null;
};

type SqlValue = string | number | null;
type Statement = {
  all(...values: SqlValue[]): ProjectRow[];
  get(...values: SqlValue[]): ProjectRow | undefined;
  run(...values: SqlValue[]): { changes: number | bigint };
};
type Database = {
  exec(sql: string): void;
  prepare(sql: string): Statement;
  close(): void;
};

let database: Database | undefined;

function getDatabase() {
  if (database) return database;

  const { DatabaseSync } = process.getBuiltinModule("node:sqlite") as {
    DatabaseSync: new (path: string) => Database;
  };
  const dataDirectory = join(process.cwd(), ".data");
  mkdirSync(dataDirectory, { recursive: true });
  const connection = new DatabaseSync(join(dataDirectory, "projects.sqlite"));

  try {
    connection.exec(`
      PRAGMA busy_timeout = 5000;
      BEGIN IMMEDIATE;
      CREATE TABLE IF NOT EXISTS projects (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        type TEXT NOT NULL CHECK (type IN ('opensource', 'school')),
        technologies TEXT NOT NULL,
        link TEXT,
        year_completed INTEGER
      );
      INSERT INTO projects (id, title, description, type, technologies)
      SELECT 1, 'Open Source Demo', 'A sample project for the open-source category.',
        'opensource', '["TypeScript", "React"]'
      WHERE (SELECT user_version FROM pragma_user_version) = 0;
      INSERT INTO projects (id, title, description, type, technologies)
      SELECT 2, 'School Database Demo', 'A sample project for the school category.',
        'school', '["PostgreSQL", "SQL"]'
      WHERE (SELECT user_version FROM pragma_user_version) = 0;
      PRAGMA user_version = 1;
      COMMIT;
    `);
  } catch (error) {
    connection.close();
    throw error;
  }

  database = connection;
  return database;
}

const projectColumns =
  "id, title, description, type, technologies, link, year_completed AS yearCompleted";

function toProject(row: ProjectRow): Project {
  return {
    ...row,
    technologies: JSON.parse(row.technologies),
    link: row.link ?? undefined,
    yearCompleted: row.yearCompleted ?? undefined,
  };
}

export function getProjects(type?: string | null): Project[] {
  const db = getDatabase();
  const rows = type
    ? db.prepare(`SELECT ${projectColumns} FROM projects WHERE type = ? ORDER BY id`).all(type)
    : db.prepare(`SELECT ${projectColumns} FROM projects ORDER BY id`).all();
  return rows.map(toProject);
}

export function getProjectById(id: number): Project | null {
  const row = getDatabase().prepare(`SELECT ${projectColumns} FROM projects WHERE id = ?`).get(id);
  return row ? toProject(row) : null;
}

export function getProjectByRouteId(value: string): Project | null {
  const id = Number(value);
  if (!/^\d+$/.test(value) || !Number.isSafeInteger(id) || id < 1) return null;

  return getProjectById(id);
}

export function insertProject(project: ProjectInput) {
  getDatabase().prepare(`
    INSERT INTO projects (title, description, type, technologies, year_completed)
    VALUES (?, ?, ?, ?, ?)
  `).run(
    project.title, project.description, project.type,
    JSON.stringify(project.technologies), project.yearCompleted ?? null,
  );
}

export function saveProject(id: number, project: ProjectInput) {
  const result = getDatabase().prepare(`
    UPDATE projects SET title = ?, description = ?, type = ?, technologies = ?, year_completed = ?
    WHERE id = ?
  `).run(
    project.title, project.description, project.type,
    JSON.stringify(project.technologies), project.yearCompleted ?? null, id,
  );
  return Number(result.changes) > 0;
}

export function removeProject(id: number) {
  const result = getDatabase().prepare("DELETE FROM projects WHERE id = ?").run(id);
  return Number(result.changes) > 0;
}
