import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent, 
  CardFooter 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PenTool, MessageSquare, Newspaper, ArrowRight, Check } from "lucide-react";

const systems = [
  {
    icon: <PenTool className="w-10 h-10 text-blue-500" />,
    title: "Listing Copy Studio",
    description: "Turn every listing into a luxury asset. We generate high-conversion descriptions and social captions that capture emotion.",
    outcome: "Dominate Zillow & Instagram",
    features: [
      "Luxury-Tier Property Descriptions",
      "Instagram & Facebook Launch Copy",
      "Open House Flyer Hooks",
      "< 24 Hour Turnaround"
    ]
  },
  {
    icon: <MessageSquare className="w-10 h-10 text-purple-500" />,
    title: "Follow-Up Sequence Builder",
    description: "Stop chasing leads manually. We install automated nurture pipelines that warm up buyers and sellers while you sleep.",
    outcome: "Never Lose a Lead Again",
    features: [
      "Open House Conversion Funnel",
      "Expired Listing Reactivation",
      "Buyer Educational Drip",
      "365-Day Long-Term Nurture"
    ]
  },
  {
    icon: <Newspaper className="w-10 h-10 text-emerald-500" />,
    title: "Hyperlocal Market Newsletter",
    description: "Position yourself as the 'Mayor' of your zip code. Data-backed market updates mixed with local lifestyle content.",
    outcome: "consistent Local Authority",
    features: [
      "Monthly Market Data Analysis",
      "Local Event Highlights",
      "Homeowner Wealth Tips",
      "Fully Formatted & Ready-to-Send"
    ]
  }
];

export function SystemsGrid() {
  return (
    <section className="py-24 bg-zinc-950/50 border-t border-white/5" id="systems">
      <div className="container mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-white">
            Modular Growth Systems
          </h2>
          <p className="text-lg text-gray-400">
            Plug-and-play assets designed to remove bottlenecks. 
            Install one, or deploy the full core to automate your business.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {systems.map((system, index) => (
            <Card key={index} className="bg-black/40 border-white/10 text-white hover:border-blue-500/50 transition-all duration-300 flex flex-col">
              <CardHeader>
                <div className="mb-6 p-3 bg-white/5 w-fit rounded-xl border border-white/10">
                  {system.icon}
                </div>
                <div className="text-sm font-medium text-blue-400 mb-2 tracking-wide uppercase">
                  Outcome: {system.outcome}
                </div>
                <CardTitle className="text-2xl font-bold text-white">
                  {system.title}
                </CardTitle>
                <CardDescription className="text-gray-400 text-base mt-2 leading-relaxed">
                  {system.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="flex-grow">
                <ul className="space-y-3">
                  {system.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                      <Check className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter>
                <Button className="w-full bg-white/5 hover:bg-white/10 text-white border border-white/10 justify-between group">
                  Explore System
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

      </div>
    </section>
  );
}