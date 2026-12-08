import Link from "next/link";

export default function Home() {
  return (
      <main className="relative z-10 flex min-h-screen w-full max-w-3xl flex-col items-center justify-between px-16 py-32 sm:items-start">

        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          
          <h1 className="max-w-xl text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
           Plant based food fetish.
            <code className="rounded bg-black/[.06] px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-white/[.08]">
      
            </code>{" "}
          </h1>
          <h3>Her pussy touches the food while she cooks, eat it if you like</h3>
        </div>

        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <Link
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
            href="/register"
          >
            Waiting list
          </Link>
          
        </div>
      </main>
  );
}
