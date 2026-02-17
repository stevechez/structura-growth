import { Navbar } from '@/components/marketing/Navbar';
import { SystemsGrid } from '@/components/marketing/SystemsGrid';
import { Pricing } from '@/components/marketing/Pricing';
import { FAQ } from '@/components/marketing/FAQ'; // Import FAQ
import { Footer } from '@/components/marketing/Footer'; // Import Footer
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-black text-white selection:bg-blue-500/30">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs text-blue-400 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Accepting 2 Partners for Q1 Installation
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
            The Growth Operating System for Modern Real Estate.
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Stop renting your marketing. We install the automated infrastructure 
            that top 1% agents use to dominate their market—listing copy, 
            nurture sequences, and authority assets, running on autopilot.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <button className="w-full md:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold flex items-center justify-center gap-2 transition-all">
              Audit Your Infrastructure <ArrowRight className="w-4 h-4" />
            </button>
            <button className="w-full md:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-lg font-semibold transition-all">
              View The Systems
            </button>
          </div>

          <div className="mt-12 flex items-center justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-500" /> 
              <span>Zero "Freelancer" Management</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-500" /> 
              <span>Deployment in 7 Days</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-500" /> 
              <span>Flat Monthly Rate</span>
            </div>
          </div>

        </div>
      </section>

      <SystemsGrid />
      <Pricing />
      <FAQ />  {/* Add FAQ here */}
      <Footer /> {/* Add Footer here */}

    </main>
  );
}