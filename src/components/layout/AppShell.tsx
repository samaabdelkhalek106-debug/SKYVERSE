'use client';

import Link from 'next/link';
import { Home, MessageCircle, User, Settings, Bell, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useState, useEffect } from 'react';
import { store } from '@/lib/store';
import { UserProfile } from '@/lib/types';
import Image from 'next/image';

interface AppShellProps {
  children: React.ReactNode;
  userRole?: string;
}

export default function AppShell({ children, userRole }: AppShellProps) {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [logo, setLogo] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const user = store.getUser('fan-1');
    if (user) setCurrentUser(user);
    setLogo(store.getAppLogo());

    // Theme initialization
    const theme = localStorage.getItem('theme');
    if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const currentRole = userRole || currentUser?.role || 'fan';

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4 mx-auto max-w-5xl">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden shadow-md transform group-hover:scale-110 transition-transform bg-white dark:bg-card">
              {logo ? (
                <Image src={logo} alt="Skyverse" fill className="object-cover" />
              ) : (
                <div className="w-full h-full bg-primary flex items-center justify-center font-black text-accent">S</div>
              )}
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black font-headline text-accent dark:text-foreground tracking-tighter leading-none">SKYVERSE</span>
              <span className="text-[8px] font-bold text-accent/60 dark:text-foreground/60 tracking-[0.2em] uppercase">Ciel Entertainment</span>
            </div>
          </Link>
          
          <div className="flex items-center gap-2 md:gap-4">
            <Button variant="ghost" size="icon" onClick={toggleTheme} className="rounded-full hover:bg-primary/20">
              {isDarkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-accent" />}
            </Button>
            
            {currentRole === 'admin' && (
              <Link href="/admin" className="hidden md:flex items-center gap-2 text-accent/70 dark:text-foreground/70 hover:text-accent dark:hover:text-foreground font-bold text-sm px-3 py-1 bg-primary/30 rounded-full transition-colors">
                <Settings className="w-4 h-4" /> Admin
              </Link>
            )}
            
            <Button variant="ghost" size="icon" className="relative hover:bg-primary/20 rounded-full">
              <Bell className="w-5 h-5 text-accent dark:text-foreground" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-background" />
            </Button>
            
            <Link href="/profile">
              <Avatar className="w-9 h-9 border-2 border-primary hover:border-accent dark:hover:border-primary transition-colors cursor-pointer shadow-sm">
                <AvatarImage src={currentUser?.avatarUrl} />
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
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur border-t md:hidden flex items-center justify-around h-16 px-4">
        <Link href="/" className="flex flex-col items-center gap-1 text-accent dark:text-foreground transition-all hover:scale-110">
          <Home className="w-6 h-6" />
          <span className="text-[10px] font-bold">Home</span>
        </Link>
        <Link href="/dms" className="flex flex-col items-center gap-1 text-muted-foreground dark:text-foreground/60 hover:text-accent dark:hover:text-foreground transition-all hover:scale-110">
          <MessageCircle className="w-6 h-6" />
          <span className="text-[10px] font-bold">Chat</span>
        </Link>
        {currentRole === 'admin' && (
          <Link href="/admin" className="flex flex-col items-center gap-1 text-muted-foreground dark:text-foreground/60 hover:text-accent dark:hover:text-foreground transition-all hover:scale-110">
            <Settings className="w-6 h-6" />
            <span className="text-[10px] font-bold">Admin</span>
          </Link>
        )}
        <Link href="/profile" className="flex flex-col items-center gap-1 text-muted-foreground dark:text-foreground/60 hover:text-accent dark:hover:text-foreground transition-all hover:scale-110">
          <User className="w-6 h-6" />
          <span className="text-[10px] font-bold">Profile</span>
        </Link>
      </nav>
    </div>
  );
}
