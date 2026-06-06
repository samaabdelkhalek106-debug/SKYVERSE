import Link from 'next/link';
import { Home, MessageCircle, User, Settings, Plus, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useState, useEffect } from 'react';
import { store } from '@/lib/store';
import { UserProfile } from '@/lib/types';

interface AppShellProps {
  children: React.ReactNode;
  userRole?: string;
}

export default function AppShell({ children, userRole }: AppShellProps) {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    // In this prototype, we mock a "logged in" user. 
    // We'll prioritize the Artist account if we want to demonstrate artist posting.
    const user = store.getUser('user-kael') || store.getUser('fan-1');
    if (user) setCurrentUser(user);
  }, []);

  const currentRole = userRole || currentUser?.role || 'fan';

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4 mx-auto max-w-5xl">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-accent-foreground font-bold shadow-sm">S</div>
            <span className="text-xl font-bold font-headline text-accent tracking-tight">SKYVERSE</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative hover:bg-primary/20 rounded-full">
              <Bell className="w-5 h-5 text-accent" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
            </Button>
            <Link href="/profile">
              <Avatar className="w-9 h-9 border-2 border-primary hover:border-accent transition-colors cursor-pointer shadow-sm">
                <AvatarImage src={currentUser?.avatarUrl || "https://picsum.photos/seed/user/100/100"} />
                <AvatarFallback className="bg-primary text-accent font-bold">{currentUser?.username?.[0] || 'U'}</AvatarFallback>
              </Avatar>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto max-w-5xl px-0 md:px-4 pb-20 md:pb-8">
        {children}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-t md:hidden flex items-center justify-around h-16 px-4">
        <Link href="/" className="flex flex-col items-center gap-1 text-accent transition-all hover:scale-110">
          <Home className="w-6 h-6" />
          <span className="text-[10px] font-bold">Home</span>
        </Link>
        <Link href="/dms" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-accent transition-all hover:scale-110">
          <MessageCircle className="w-6 h-6" />
          <span className="text-[10px] font-bold">Chat</span>
        </Link>
        {currentRole === 'admin' && (
          <Link href="/admin" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-accent transition-all hover:scale-110">
            <Settings className="w-6 h-6" />
            <span className="text-[10px] font-bold">Admin</span>
          </Link>
        )}
        <Link href="/profile" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-accent transition-all hover:scale-110">
          <User className="w-6 h-6" />
          <span className="text-[10px] font-bold">Profile</span>
        </Link>
      </nav>
    </div>
  );
}