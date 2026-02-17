"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { TallyEmbed } from "@/components/ui/TallyEmbed";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { generateListingCopy } from "@/actions/listing"; // Import the action
import { useState } from "react";
import { Loader2, Sparkles, CheckCircle2 } from "lucide-react";

export default function ListingCopyPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setSuccess(false);

    const formData = new FormData(e.currentTarget);
    
    // Call the Server Action
    const result = await generateListingCopy(null, formData);
    
    setIsLoading(false);
    
    if (result.success) {
      setSuccess(true);
      // Optional: Reset form here if needed
    } else {
      alert(result.message); // Simple error handling
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Listing Copy Studio</h1>
        <p className="text-gray-400">Provide the raw data. We will generate the emotional narrative.</p>
      </div>

      {success ? (
        <div className="bg-green-500/10 border border-green-500/50 p-8 rounded-xl text-center space-y-4">
          <div className="h-16 w-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8 text-green-500" />
          </div>
          <h3 className="text-xl font-bold text-white">Assets Generating...</h3>
          <p className="text-gray-400">The infrastructure has received your data. You will receive a Google Doc link via email in ~2 minutes.</p>
          <Button onClick={() => setSuccess(false)} variant="outline" className="mt-4 border-white/10 text-white hover:bg-white/5">
            Process Another Listing
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-8 bg-zinc-900/50 p-8 rounded-xl border border-white/10">
          
          {/* Section 1: The Basics */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <span className="h-6 w-6 rounded-full bg-blue-600 text-xs flex items-center justify-center">1</span>
              Property Specs
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <Label className="text-gray-300">Property Address</Label>
                <Input name="address" placeholder="123 Ocean Blvd, Santa Monica" className="bg-black/50 border-white/10 text-white" required />
              </div>
              <div>
                <Label className="text-gray-300">Price</Label>
                <Input name="price" placeholder="$1,250,000" className="bg-black/50 border-white/10 text-white" />
              </div>
              <div>
                <Label className="text-gray-300">SqFt</Label>
                <Input name="sqft" placeholder="2,400" className="bg-black/50 border-white/10 text-white" />
              </div>
              <div>
                <Label className="text-gray-300">Bedrooms</Label>
                <Input name="beds" placeholder="4" className="bg-black/50 border-white/10 text-white" />
              </div>
              <div>
                <Label className="text-gray-300">Bathrooms</Label>
                <Input name="baths" placeholder="3.5" className="bg-black/50 border-white/10 text-white" />
              </div>
            </div>
          </div>

          {/* Section 2: The Vibe */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <span className="h-6 w-6 rounded-full bg-blue-600 text-xs flex items-center justify-center">2</span>
              Emotional Calibration
            </h3>
            
            <div className="space-y-4">
              <div>
                 <Label className="text-gray-300">Target Avatar</Label>
                 <Select name="avatar" required>
                  <SelectTrigger className="bg-black/50 border-white/10 text-white">
                    <SelectValue placeholder="Who is buying this house?" />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-white/10 text-white">
                    <SelectItem value="family">The Growing Family (Schools/Yard)</SelectItem>
                    <SelectItem value="luxury">The Luxury Entertainer (Status/Views)</SelectItem>
                    <SelectItem value="investor">The Investor (Cashflow/Flip)</SelectItem>
                    <SelectItem value="downsizer">The Downsizer (Convenience/Quiet)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-gray-300">Top 3 Features (Be Specific)</Label>
                <Textarea 
                  name="features"
                  placeholder="e.g., Original 1920s hardwood floors, floor-to-ceiling windows with ocean view, chef's kitchen with Wolf range." 
                  className="bg-black/50 border-white/10 text-white min-h-[100px]"
                  required
                />
              </div>

               <div>
                <Label className="text-gray-300">Hidden Gems (What photos don't show)</Label>
                <Textarea 
                  name="gems"
                  placeholder="e.g., The neighborhood block party, the quiet street, the morning light in the kitchen." 
                  className="bg-black/50 border-white/10 text-white"
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="pt-6">
            <Button type="submit" disabled={isLoading} className="w-full h-12 bg-blue-600 hover:bg-blue-500 text-white text-lg font-semibold">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Connection Established...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" /> Generate Assets
                </>
              )}
            </Button>
          </div>
<TallyEmbed formId="KY6pkV" />
        </form>
      )}
    </div>
  );
}