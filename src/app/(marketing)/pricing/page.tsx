import { Navbar } from '@/components/marketing/Navbar';
import { Footer } from '@/components/marketing/Footer';
import { Pricing } from '@/components/marketing/Pricing'; // Reusing your existing component
import { FAQ } from '@/components/marketing/FAQ'; // Reusing your existing component
import { CheckCircle2 } from 'lucide-react';

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-blue-500/30">
      <Navbar />
      
      {/* Header */}
      <section className="pt-40 pb-10 px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Simple, Transparent <br />
            <span className="text-blue-500">Infrastructure Investing.</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed mb-8">
            Stop paying hourly for freelancers. Start investing in assets that grow your business. 
            Pause or cancel anytime.
          </p>

          <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-500" /> 
              <span>30-Day Money Back Guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-blue-500" /> 
              <span>No Long-Term Contracts</span>
            </div>
          </div>
        </div>
      </section>

      {/* The Pricing Component */}
      <div className="pb-20">
        <Pricing />
      </div>

      {/* FAQ Section */}
      <FAQ />

      <Footer />
    </main>
  );
}