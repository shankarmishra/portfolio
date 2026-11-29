import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function NotFound() {
  return (
    <main id="main" className="relative grid min-h-screen place-items-center bg-paper px-5 text-center">
      <Navbar />
      <div className="grid-rules pointer-events-none absolute inset-0" />
      <div className="relative">
        <p className="mark">Error 404</p>
        <h1 className="font-bricolage mt-4 text-[clamp(64px,14vw,180px)] leading-[0.85] font-extrabold tracking-tighter uppercase">Lost?</h1>
        <p className="font-instrument mt-4 text-[clamp(22px,3vw,32px)] text-violet italic">This page never made it to production.</p>
        <Link href="/" className="press font-poppins mt-10 inline-flex rounded-full bg-ink px-8 py-4 text-[12px] font-bold tracking-[0.12em] text-white uppercase hover:bg-violet">Back home</Link>
      </div>
    </main>
  );
}
