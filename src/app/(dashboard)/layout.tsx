import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard, 
  PenTool, 
  MessageSquare, 
  Newspaper, 
  LogOut, 
  Settings 
} from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
    <div className="min-h-screen bg-zinc-950 flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 bg-black fixed h-full hidden md:flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-white/10">
          <Link href="/dashboard" className="text-xl font-bold tracking-tight text-white">
            STRUCTURA<span className="text-blue-500">.</span>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 mt-4">Core Systems</p>
          
          <Link href="/dashboard">
            <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white hover:bg-white/5">
              <LayoutDashboard className="mr-2 h-4 w-4" />
              Overview
            </Button>
          </Link>

          <Link href="/dashboard/listing-copy">
            <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white hover:bg-white/5">
              <PenTool className="mr-2 h-4 w-4 text-blue-500" />
              Listing Copy Studio
            </Button>
          </Link>

          <Link href="/dashboard/follow-up">
            <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white hover:bg-white/5">
              <MessageSquare className="mr-2 h-4 w-4 text-purple-500" />
              Follow-Up Builder
            </Button>
          </Link>

          <Link href="/dashboard/newsletter">
            <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white hover:bg-white/5">
              <Newspaper className="mr-2 h-4 w-4 text-emerald-500" />
              Authority Newsletter
            </Button>
          </Link>

           <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 mt-8">Settings</p>
           <Link href="/dashboard/settings">
            <Button variant="ghost" className="w-full justify-start text-gray-400 hover:text-white hover:bg-white/5">
              <Settings className="mr-2 h-4 w-4" />
              Brand Voice DNA
            </Button>
          </Link>
        </nav>

        <div className="p-4 border-t border-white/10">
          <Button variant="ghost" className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-900/10">
            <LogOut className="mr-2 h-4 w-4" />
            Log Out
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 bg-zinc-950 min-h-screen text-white">
        <header className="h-16 border-b border-white/10 flex items-center justify-between px-8 bg-black/50 backdrop-blur-sm sticky top-0 z-10">
          <h1 className="text-sm font-medium text-gray-400">Dashboard / Overview</h1>
          <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold border border-white/20">
            AG
          </div>
        </header>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
    </body>
    </html>
  );
}