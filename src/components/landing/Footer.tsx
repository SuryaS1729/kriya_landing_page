import Image from "next/image";
import Link from "next/link";
import { ANDROID_URL, GITHUB_URL, IOS_URL, LOGO_URL, X_PROFILE_URL } from "@/lib/constants";

const linkClass = "text-gray-600 transition-colors hover:text-cyan-800";

export default function Footer() {
  return (
    <footer className="mt-24 w-full border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-[1100px] px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="flex flex-col items-center md:items-start">
            <div className="mb-2 flex items-center text-2xl font-semibold">
              <Image src={LOGO_URL} alt="Kriya" width={40} height={40} className="mr-2 rounded-xl border border-gray-200 shadow-sm" />
              <span className="font-instrument font-medium italic tracking-normal text-cyan-800">kriya</span>
            </div>
            <p className="text-center text-sm text-gray-600 md:text-left">Spiritual productivity for the modern age</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm">
            <a href={IOS_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>iOS</a>
            <a href={ANDROID_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>Android</a>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>GitHub</a>
            <a href={X_PROFILE_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>X</a>
            <Link href="/donate" className={linkClass}>Donate</Link>
            <Link href="/privacy" className={linkClass}>Privacy Policy</Link>
          </nav>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Kriya. Built with 🧡 by the BitwiseDharma company</p>
        </div>
      </div>
    </footer>
  );
}
