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

export default function AppShell({ children, userRole = 'fan' }: AppShellProps) {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    // Sync with store (mocking current user as fan-1)
    const user = store.getUser('fan-1');
    if (user) setCurrentUser(user);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4 mx-auto max-w-5xl">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">S</div>
            <span className="text-xl font-bold font-headline text-primary tracking-tight">SKYVERSE</span>
          </Link>
          
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative hover:bg-accent/10">
              <Bell className="w-5 h-5 text-primary" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white" />
            </Button>
            <Link href="/profile">
              <Avatar className="w-9 h-9 border-2 border-primary/20 hover:border-primary transition-colors cursor-pointer">
                <AvatarImage src={currentUser?.avatarUrl || "https://picsum.photos/seed/user/100/100"} />
                <AvatarFallback>{currentUser?.username?.[0] || 'U'}</AvatarFallback>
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
        <Link href="/" className="flex flex-col items-center gap-1 text-primary">
          <Home className="w-6 h-6" />
          <span className="text-[10px] font-medium">Home</span>
        </Link>
        <Link href="/dms" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
          <MessageCircle className="w-6 h-6" />
          <span className="text-[10px] font-medium">Chat</span>
        </Link>
        {userRole === 'admin' && (
          <Link href="/admin" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
            <Settings className="w-6 h-6" />
            <span className="text-[10px] font-medium">Admin</span>
          </Link>
        )}
        <Link href="/profile" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
          <User className="w-6 h-6" />
          <span className="text-[10px] font-medium">Profile</span>
        </Link>
      </nav>
    </div>
  );
}