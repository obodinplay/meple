import Link from "next/link";
import RegistrationForm from "./registration-form";

export const metadata = { title: "Join the waiting list | Verdant" };

export default function RegisterPage() {
  return (
    <main className="w-full max-w-md px-6 py-24 text-white sm:py-32">
      <div className="rounded-3xl bg-black/75 p-7 sm:p-9">
        <h1 className="mb-6 text-3xl font-semibold tracking-tight">Join the waiting list</h1>
        <RegistrationForm />
        <Link className="mt-6 inline-block text-sm underline underline-offset-4" href="/">
          Back to home
        </Link>
      </div>
    </main>
  );
}
