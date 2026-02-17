"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { Loader2, Send } from "lucide-react";

export function AuditForm() {
  const [isLoading, setIsLoading] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);

    // Simulate network request
    setTimeout(() => {
      setIsLoading(false);
      alert("Audit Request Received. We will analyze your infrastructure and reach out.");
    }, 2000);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6 bg-zinc-900/50 p-8 rounded-2xl border border-white/10 backdrop-blur-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Name */}
        <div className="space-y-2">
          <Label htmlFor="name" className="text-gray-300">Full Name</Label>
          <Input id="name" placeholder="Jane Agent" className="bg-black/50 border-white/10 text-white placeholder:text-gray-600 focus:border-blue-500" required />
        </div>

        {/* Email */}
        <div className="space-y-2">
          <Label htmlFor="email" className="text-gray-300">Work Email</Label>
          <Input id="email" type="email" placeholder="jane@agency.com" className="bg-black/50 border-white/10 text-white placeholder:text-gray-600 focus:border-blue-500" required />
        </div>
      </div>

      {/* Website */}
      <div className="space-y-2">
        <Label htmlFor="website" className="text-gray-300">Website / Zillow Profile</Label>
        <Input id="website" placeholder="www.your-site.com" className="bg-black/50 border-white/10 text-white placeholder:text-gray-600 focus:border-blue-500" />
      </div>

      {/* Volume (Qualification) */}
      <div className="space-y-2">
        <Label htmlFor="volume" className="text-gray-300">Annual Transaction Volume</Label>
        <Select>
          <SelectTrigger className="bg-black/50 border-white/10 text-white focus:ring-offset-0 focus:border-blue-500">
            <SelectValue placeholder="Select your volume" />
          </SelectTrigger>
          <SelectContent className="bg-zinc-900 border-white/10 text-white">
            <SelectItem value="0-5">0 - 5 Deals / Year (Builder)</SelectItem>
            <SelectItem value="6-20">6 - 20 Deals / Year (Growth)</SelectItem>
            <SelectItem value="21+">21+ Deals / Year (Scale)</SelectItem>
            <SelectItem value="team">Team / Brokerage</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Bottleneck */}
      <div className="space-y-2">
        <Label htmlFor="bottleneck" className="text-gray-300">Primary Growth Bottleneck</Label>
        <Select>
          <SelectTrigger className="bg-black/50 border-white/10 text-white focus:ring-offset-0 focus:border-blue-500">
            <SelectValue placeholder="What is stopping you?" />
          </SelectTrigger>
          <SelectContent className="bg-zinc-900 border-white/10 text-white">
            <SelectItem value="leads">Lead Consistency (Not enough intake)</SelectItem>
            <SelectItem value="conversion">Conversion (Leads ghosting me)</SelectItem>
            <SelectItem value="time">Time (Too much admin work)</SelectItem>
            <SelectItem value="brand">Brand Authority (I look outdated)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Notes */}
      <div className="space-y-2">
        <Label htmlFor="notes" className="text-gray-300">Additional Context</Label>
        <Textarea 
          id="notes" 
          placeholder="Tell us about your current marketing setup..." 
          className="bg-black/50 border-white/10 text-white placeholder:text-gray-600 focus:border-blue-500 min-h-[100px]"
        />
      </div>

      <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold h-12" disabled={isLoading}>
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Submitting Audit...
          </>
        ) : (
          <>
            Request Growth Audit
            <Send className="ml-2 h-4 w-4" />
          </>
        )}
      </Button>

      <p className="text-xs text-center text-gray-500 mt-4">
        We limit intake to 5 partners per month to ensure quality.
      </p>
    </form>
  );
}