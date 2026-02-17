import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Welcome back, Agent.</h2>
        <p className="text-gray-400">Your infrastructure is active. Select a system to launch.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Listing Copy Card */}
        <Card className="bg-zinc-900 border-white/10 hover:border-blue-500/50 transition-colors">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium text-gray-200">Listing Copy Studio</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-500 mb-6">Generate descriptions, social posts, and flyers for a new listing.</p>
            <Link href="/dashboard/listing-copy">
              <Button className="w-full bg-blue-600 hover:bg-blue-500">Launch Studio <ArrowRight className="ml-2 w-4 h-4" /></Button>
            </Link>
          </CardContent>
        </Card>

        {/* Follow Up Card */}
        <Card className="bg-zinc-900 border-white/10 hover:border-purple-500/50 transition-colors">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium text-gray-200">Follow-Up Builder</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-500 mb-6">Create or modify your automated nurture sequences.</p>
             <Link href="/dashboard/follow-up">
              <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 text-white">Open Builder</Button>
            </Link>
          </CardContent>
        </Card>

        {/* Newsletter Card */}
        <Card className="bg-zinc-900 border-white/10 hover:border-emerald-500/50 transition-colors">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium text-gray-200">Authority Newsletter</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-500 mb-6">Input this month's market data and local highlights.</p>
             <Link href="/dashboard/newsletter">
              <Button variant="outline" className="w-full border-white/10 hover:bg-white/5 text-white">Draft Issue</Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Activity Log (Mock) */}
      <div className="pt-8">
        <h3 className="text-lg font-semibold mb-4 text-white">Recent Output</h3>
        <div className="rounded-xl border border-white/10 bg-black/40 overflow-hidden">
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
             <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded bg-blue-500/20 flex items-center justify-center text-blue-500"><Zap className="w-4 h-4" /></div>
                <div>
                    <p className="text-sm font-medium text-white">Listing Description Generated</p>
                    <p className="text-xs text-gray-500">123 Maple Ave • 2 hours ago</p>
                </div>
             </div>
             <Button variant="ghost" size="sm" className="text-gray-400">View</Button>
          </div>
          <div className="p-4 flex items-center justify-between">
             <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded bg-emerald-500/20 flex items-center justify-center text-emerald-500"><Zap className="w-4 h-4" /></div>
                <div>
                    <p className="text-sm font-medium text-white">March Newsletter Sent</p>
                    <p className="text-xs text-gray-500">Campaign ID #9921 • Yesterday</p>
                </div>
             </div>
             <Button variant="ghost" size="sm" className="text-gray-400">View</Button>
          </div>
        </div>
      </div>
    </div>
  );
}