import { Navbar } from '@/components/marketing/Navbar';
import { Footer } from '@/components/marketing/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge'; // Run: pnpm dlx shadcn@latest add badge
import { ArrowRight, PenTool, MessageSquare, Newspaper, Check } from 'lucide-react';
import Link from 'next/link';

export default function SystemsPage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-blue-500/30">
      <Navbar />
      
      {/* Header */}
      <section className="pt-40 pb-20 px-6 border-b border-white/10">
        <div className="container mx-auto max-w-4xl text-center">
          <Badge className="mb-6 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 border-blue-500/20 px-4 py-1 text-sm">
            The Realty Growth Core™
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Three Engines. <br />
            <span className="text-gray-500">One Outcome.</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            We don't offer a menu of 50 confusing services. We install three core infrastructure systems designed to solve the three biggest bottlenecks in real estate.
          </p>
        </div>
      </section>

      {/* System 1: Listing Copy */}
      <section className="py-24 px-6 border-b border-white/5">
        <div className="container mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="absolute inset-0 bg-blue-600/20 blur-[100px] rounded-full opacity-50" />
            <div className="relative bg-zinc-900 border border-white/10 p-8 rounded-2xl">
                <div className="flex items-center gap-4 mb-6 border-b border-white/5 pb-6">
                    <div className="h-3 w-3 rounded-full bg-red-500" />
                    <div className="h-3 w-3 rounded-full bg-yellow-500" />
                    <div className="h-3 w-3 rounded-full bg-green-500" />
                </div>
                <div className="space-y-4 font-mono text-sm text-gray-300">
                    <p className="text-blue-400"># Output: Luxury Description (Option A)</p>
                    <p>"Bathed in morning light, this chef-inspired sanctuary features..."</p>
                    <p className="text-blue-400 mt-4"># Output: Instagram Caption</p>
                    <p>"Stop scrolling. You need to see this kitchen. 👇"</p>
                </div>
            </div>
          </div>
          <div className="order-1 md:order-2 space-y-6">
            <div className="h-12 w-12 bg-blue-900/30 rounded-lg flex items-center justify-center border border-blue-500/30">
                <PenTool className="text-blue-400" />
            </div>
            <h2 className="text-3xl font-bold">01. Listing Copy Studio</h2>
            <p className="text-gray-400 text-lg">
                Stop staring at a blank cursor. We turn your raw property photos into high-converting assets in under 24 hours.
            </p>
            <ul className="space-y-3 pt-4">
                {["3 Variations (Emotional, Investment, Brief)", "Social Media Hooks & Captions", "Open House Flyer Bullets", "MLS-Compliant Formatting"].map(item => (
                    <li key={item} className="flex items-center gap-3 text-gray-300">
                        <Check className="w-5 h-5 text-blue-500" /> {item}
                    </li>
                ))}
            </ul>
          </div>
        </div>
      </section>

      {/* System 2: Nurture */}
      <section className="py-24 px-6 border-b border-white/5 bg-zinc-950">
        <div className="container mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="h-12 w-12 bg-purple-900/30 rounded-lg flex items-center justify-center border border-purple-500/30">
                <MessageSquare className="text-purple-400" />
            </div>
            <h2 className="text-3xl font-bold">02. Follow-Up Builder</h2>
            <p className="text-gray-400 text-lg">
                The money is in the follow-up, but you are too busy showing homes to send emails. We install the safety net.
            </p>
            <ul className="space-y-3 pt-4">
                {["Open House -> Appointment Sequence", "Expired Listing Reactivation", "Long-Term Buyer Nurture (12 Months)", "text & Email Multi-Channel"].map(item => (
                    <li key={item} className="flex items-center gap-3 text-gray-300">
                        <Check className="w-5 h-5 text-purple-500" /> {item}
                    </li>
                ))}
            </ul>
          </div>
           <div className="relative">
             {/* Visual representation of a funnel */}
             <div className="grid gap-4">
                <div className="bg-zinc-900 p-4 rounded-xl border border-white/10 text-center text-gray-400 text-sm">Lead Enters (Open House)</div>
                <div className="mx-auto w-0.5 h-6 bg-white/10" />
                <div className="bg-zinc-900 p-4 rounded-xl border border-white/10 text-center text-white">
                    <span className="text-purple-400 font-bold">Day 1:</span> "Thanks for stopping by..."
                </div>
                <div className="mx-auto w-0.5 h-6 bg-white/10" />
                 <div className="bg-zinc-900 p-4 rounded-xl border border-white/10 text-center text-white">
                    <span className="text-purple-400 font-bold">Day 3:</span> "Did you see this one?"
                </div>
                <div className="mx-auto w-0.5 h-6 bg-white/10" />
                 <div className="bg-zinc-900 p-4 rounded-xl border border-white/10 text-center text-white">
                    <span className="text-purple-400 font-bold">Day 7:</span> "Market shift update..."
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* System 3: Authority */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
           <div className="order-2 md:order-1 bg-white text-black p-8 rounded-2xl shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="uppercase tracking-widest text-xs font-bold mb-4 text-gray-500">The Monthly Edit</div>
                <h3 className="text-3xl font-serif font-bold mb-4">Market Update: Is the Bubble Bursting?</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">"I get asked this question every day at the coffee shop on Main St..."</p>
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-gray-200 rounded-full" />
                    <div className="text-sm font-bold">Your Face Here</div>
                </div>
           </div>
           <div className="order-1 md:order-2 space-y-6">
            <div className="h-12 w-12 bg-emerald-900/30 rounded-lg flex items-center justify-center border border-emerald-500/30">
                <Newspaper className="text-emerald-400" />
            </div>
            <h2 className="text-3xl font-bold">03. Authority Newsletter</h2>
            <p className="text-gray-400 text-lg">
                Position yourself as the "Mayor" of your zip code. We curate local news and market data into a newsletter people actually read.
            </p>
            <ul className="space-y-3 pt-4">
                {["Hyperlocal Events & News", "Market Data Interpretation", "Personal Brand Voice Calibration", "Formatted for Mailchimp/KVCore"].map(item => (
                    <li key={item} className="flex items-center gap-3 text-gray-300">
                        <Check className="w-5 h-5 text-emerald-500" /> {item}
                    </li>
                ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-white/10 text-center">
         <h2 className="text-3xl font-bold mb-8">Ready to install the infrastructure?</h2>
         <Link href="/audit">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-500 text-white h-14 px-8 text-lg">
                Start Your Build <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
         </Link>
      </section>

      <Footer />
    </main>
  );
}