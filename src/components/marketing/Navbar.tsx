import Link from 'next/link';
import { Button } from '@/components/ui/button'; // We'll build this later, or use standard HTML for now

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/50 backdrop-blur-md">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="text-xl font-bold tracking-tight text-white">
          STRUCTURA<span className="text-blue-500">.</span>
        </Link>
        
        {/* Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          <Link href="/systems" className="hover:text-white transition-colors">Systems</Link>
          <Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link>
          <Link href="/about" className="hover:text-white transition-colors">Manifesto</Link>
        </div>

        {/* CTA */}
        <Link href="/audit" className="hover:text-white transition-colors">
        <button className="bg-white text-black px-4 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors">
          Book Growth Audit
        </button>
        </Link>
      </div>
    </nav>
  );
}