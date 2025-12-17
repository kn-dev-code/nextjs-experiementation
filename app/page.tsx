import Link from "next/link"

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
         Kyle Netterville
       <header className = "items-center justify-center text-base relative left-[20px] w-full">
        <div className = "items-center justify-center flex gap-2">
          <Link href = "/auth/sign-up">Sign-Up</Link>
          <Link href = "/auth/sign-in">Sign-In</Link>
          <Link href = "/auth/profile">Profile</Link>
          <Link href = "/auth/about-me">About Me</Link>
        </div>
       </header>
      </main>
    </div>
  );
}
