import { Navbar } from '@/components/marketing/Navbar';
import { Footer } from '@/components/marketing/Footer'; // Keep placeholder
import { Button } from '@/components/ui/button';
import { ArrowRight, Target, Zap, Shield } from 'lucide-react';
import Link from 'next/link';

export default function AuditPage() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-blue-500/30">
      <Navbar />

      {/* Header */}
      <section className="pt-40 pb-20 px-6 border-b border-white/10">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-8">
            The Era of the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
              "Manual Agent"
            </span> is Over.
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Stop wasting hours on tedious tasks and blank screens. Structura gives you automated systems that handle your listing copy, newsletters, and client outreach—so you can focus on closing deals, not filling forms.
          </p>
        </div>
      </section>

      {/* The Core Beliefs */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

            {/* Text Section */}
            <div className="space-y-8">
              <h2 className="text-3xl font-bold">Why Structura Exists</h2>
              <div className="space-y-6 text-gray-400 leading-relaxed">
                <p>
                  The top 1% of agents don’t work harder—they work smarter. They leverage systems that consistently deliver results while most agents are stuck juggling roles.
                </p>
                <p>
                  Being a full-stack agent—CEO, marketer, copywriter, and admin—burns time and energy. Structura eliminates the chaos, giving you a growth engine that works around the clock.
                </p>
                <p>
                  We don’t sell “marketing services.” We install automated infrastructure that makes you look like a market leader 24/7—even when you’re offline or on vacation.
                </p>
              </div>

              <div className="pt-4">
                <Link href="/audit">
                  <Button variant="secondary" className="gap-2">
                    See How It Works <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Visual Values */}
            <div className="grid gap-6">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-colors">
                <Target className="w-8 h-8 text-blue-500 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Outcome Over Output</h3>
                <p className="text-sm text-gray-400">
                  No billable hours. You get tangible results and systems that grow your business automatically.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-colors">
                <Zap className="w-8 h-8 text-purple-500 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Speed is Leverage</h3>
                <p className="text-sm text-gray-400">
                  In real estate, speed wins. Launch listing campaigns in minutes—not days—while competitors are still drafting emails.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-colors">
                <Shield className="w-8 h-8 text-emerald-500 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Your Data, Your Brand</h3>
                <p className="text-sm text-gray-400">
                  Forget generic templates. Our engines calibrate to your voice, listings, and local market so every output feels authentically yours.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
