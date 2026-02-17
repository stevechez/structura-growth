import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function FAQ() {
  const faqs = [
  {
    question: "Is this just you using ChatGPT for me?",
    answer: "No. While we use advanced AI models (GPT-4, Claude 3.5) as our engine, you are paying for the 'Architecture.' We’ve built proprietary prompt chains, review workflows, and market data integrations that would take hundreds of hours to replicate. Every piece of content is reviewed by a human editor before it reaches you."
  },
  {
    question: "Do I have to sign a long-term contract?",
    answer: "Never. We earn your business every month. Our Growth and Starter tiers are strictly month-to-month. You can pause or cancel anytime with 30 days’ notice."
  },
  {
    question: "What if I don't like the copy the system generates?",
    answer: "We offer unlimited revisions on the Growth Tier. Our 'Calibration Onboarding' usually prevents this: the first 3 days are spent learning your voice, your 'no-go' words, and your specific market tone so the AI sounds like you from Day 1."
  },
  {
    question: "Does this integrate with my CRM?",
    answer: "Yes. Assets are delivered in formats ready for KVCore, Follow Up Boss, Chimney, and standard email platforms. For 'Brokerage' tier clients, we can build custom API integrations directly into your stack."
  },
  {
    question: "How fast is the turnaround?",
    answer: "For Listing Copy, our SLA is 24 hours or less (often same-day). Newsletters are sent for approval 5 days before the start of the month."
  },
  {
    question: "What exactly does Structura do for my business?",
    answer: "Structura installs automated systems that handle your listing copy, client nurture sequences, newsletters, and social authority assets. You spend less time on repetitive tasks and more time closing deals, while your business operates 24/7—even when you’re offline."
  },
  {
    question: "Do I still need to hire a marketing team?",
    answer: "No. Structura replaces the need for freelance copywriters, designers, and social media managers for most tasks. We deliver ready-to-deploy systems that are calibrated to your voice and local market."
  },
  {
    question: "How quickly can I get started?",
    answer: "Most agents go live within 7 days. Once we install your systems, your listings, campaigns, and client communication are fully automated. You start seeing results immediately."
  },
  {
    question: "Do I have to commit to a long contract?",
    answer: "No. Structura is available on a flat monthly subscription. You can cancel anytime, but most clients stick around because the system pays for itself in time and closed deals within weeks."
  },
  {
    question: "Will this really sound like me?",
    answer: "Absolutely. Our engines are calibrated to your voice, tone, and market. Every newsletter, listing, and social post feels authentically yours—never generic or templated."
  },
  {
    question: "What kind of support do I get?",
    answer: "You get priority support and guidance during setup, plus a library of prompts and workflows to make ongoing tweaks easy. Our goal is for you to run the system independently after installation."
  },
  {
    question: "Is this system suitable for any market or agent?",
    answer: "Yes. Structura is market-agnostic. We customize your workflows and copy to match your local market, property types, and client base, whether you’re a solo agent or part of a growing team."
  },
  {
    question: "How do I see the value before committing?",
    answer: "You can start with a free audit of your current growth infrastructure, showing exactly where Structura would automate your workflows and generate immediate results. This gives you a clear picture of ROI before any subscription."
  }
];


  return (
    <section className="py-24 bg-black border-t border-white/10">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-3xl font-bold text-center mb-12 text-white">Common Questions</h2>
        
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-white/10">
              <AccordionTrigger className="text-left text-gray-200 hover:text-blue-400 hover:no-underline text-lg">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-400 leading-relaxed text-base">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}