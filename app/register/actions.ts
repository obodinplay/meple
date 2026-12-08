"use server";

import { prisma } from "@/lib/prisma";

export type RegistrationState = {
  status: "idle" | "invalid" | "error" | "success";
  email: string;
};

const emailPattern = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*$/i;

export async function registerEmail(
  _previousState: RegistrationState,
  formData: FormData,
): Promise<RegistrationState> {
  const value = formData.get("email");
  const email = typeof value === "string" ? value.trim().toLowerCase() : "";

  if (email.length > 254 || !emailPattern.test(email)) {
    return { status: "invalid", email: email.slice(0, 254) };
  }

  try {
    await prisma.user.createMany({ data: { email }, skipDuplicates: true });
    return { status: "success", email: "" };
  } catch {
    return { status: "error", email };
  }
}
