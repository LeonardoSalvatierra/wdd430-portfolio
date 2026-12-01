import { redirect } from "next/navigation";
import { connection } from "next/server";
import { auth } from "@/auth";

export async function getSignedInOwner() {
  await connection();
  const user = (await auth())?.user;
  const ownerEmail = process.env.PORTFOLIO_OWNER_EMAIL?.toLowerCase();

  if (!user || !ownerEmail || user.email?.toLowerCase() !== ownerEmail) {
    return null;
  }

  return user;
}

export async function requireOwnerSession() {
  const owner = await getSignedInOwner();

  if (!owner) redirect("/login");

  return owner;
}
