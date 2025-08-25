import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur border-b">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        <Link href="/" className="font-semibold">Your Company</Link>
        <div className="flex items-center gap-6 text-sm">
          <Link href="/services" className="hover:text-black">Services</Link>
          <a href="#contact" className="rounded-xl px-3 py-1.5 bg-black text-white">Contact</a>
        </div>
      </nav>
    </header>
  );
}
