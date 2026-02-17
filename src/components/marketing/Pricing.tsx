import { Check, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function Pricing() {
  const tiers = [
    {
      name: "Starter",
      price: "$997",
      frequency: "/month",
      description: "For solo agents who need consistent, professional visibility without the manual work.",
      features: [
        "Listing Copy Studio (2 Listings/mo)",
        "Hyperlocal Newsletter (Monthly)",
        "Standard Buyer/Seller Nurture Vault",
        "Branded Social Templates",
        "Email Support"
      ],
      cta: "Start Foundation",
      popular: false,
    },
    {
      name: "Growth",
      price: "$1,997",
      frequency: "/month",
      description: "The complete operating system for top producers who want to dominate their market.",
      features: [
        "Unlimited Listing Copy Studio",
        "Full Follow-Up Sequence Builder",
        "Hyperlocal Newsletter + Blog",
        "Open House & Expired Funnels",
        "Priority 24h Turnaround",
        "Dedicated Account Manager"
      ],
      cta: "Install Growth Core",
      popular: true, // This triggers the highlight design
    },
    {
      name: "Brokerage",
      price: "Custom",
      frequency: "",
      description: "White-labeled infrastructure for teams and boutique brokerages looking to recruit talent.",
      features: [
        "Multi-Agent Seat Access",
        "Agent Recruitment Funnels",
        "Team Brand Calibration",
        "Custom API Integrations",
        "Onboarding Workshops",
        "White-Label Options"
      ],
      cta: "Contact Sales",
      popular: false,
    },
  ];

  return (
    <section className="py-24 bg-black relative" id="pricing">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-blue-900/10 rounded-full blur-[100px] -z-10 pointer-events-none" />

      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-white">
            Infrastructure Pricing
          </h2>
          <p className="text-lg text-gray-400">
            Simple, flat-rate pricing. No hidden fees, no hourly billing. 
            Just a predictable investment in your growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier) => (
            <Card 
              key={tier.name} 
              className={`relative flex flex-col border-white/10 bg-zinc-950/50 text-white transition-all duration-300 ${
                tier.popular 
                  ? "border-blue-500 shadow-[0_0_40px_rgba(59,130,246,0.15)] scale-105 z-10" 
                  : "hover:border-white/20"
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  Most Popular
                </div>
              )}

              <CardHeader>
                <CardTitle className="text-xl text-gray-300 font-medium">
                  {tier.name}
                </CardTitle>
                <div className="mt-4 flex items-baseline text-white">
                  <span className="text-4xl font-bold tracking-tight">{tier.price}</span>
                  <span className="ml-1 text-xl text-gray-500 font-medium">{tier.frequency}</span>
                </div>
                <CardDescription className="mt-4 text-gray-400">
                  {tier.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex-1">
                <ul className="space-y-4">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <Check className={`h-5 w-5 shrink-0 ${tier.popular ? "text-blue-500" : "text-gray-500"}`} />
                      <span className="ml-3 text-sm text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button 
                  className={`w-full ${
                    tier.popular 
                      ? "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20" 
                      : "bg-white/10 hover:bg-white/20 text-white"
                  }`}
                  size="lg"
                >
                  {tier.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        <div className="mt-12 text-center">
            <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
                <HelpCircle className="w-4 h-4" />
                Need a custom enterprise solution? <a href="#" className="text-blue-400 hover:underline">Book a strategy call.</a>
            </p>
        </div>
      </div>
    </section>
  );
}