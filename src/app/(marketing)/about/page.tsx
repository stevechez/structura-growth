import { Navbar } from '@/components/marketing/Navbar';
import { Footer } from '@/components/marketing/Footer';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <section className="pt-40 pb-20 px-6 container mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">The Era of the Manual Agent is Over.</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">We believe in infrastructure over hustle.</p>
          <Link href="/audit"><Button>Join the Movement <ArrowRight className="ml-2 w-4 h-4" /></Button></Link>
      </section>
      <Footer />
    </main>
  );
}