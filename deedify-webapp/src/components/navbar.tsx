import React, { useState } from 'react';
import { Button } from './ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Wallet, LogOut, User, Settings } from 'lucide-react';
import type { Page } from '../App';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  isAuthenticated: boolean;
  onAuth: (authenticated: boolean) => void;
}

export function Navbar({ currentPage, onNavigate, isAuthenticated, onAuth }: NavbarProps) {
  const [walletConnected, setWalletConnected] = useState(false);

  const handleWalletConnect = () => {
    // Placeholder for Phantom/Backpack wallet connection
    setWalletConnected(!walletConnected);
  };

  const handleLogout = () => {
    onAuth(false);
    setWalletConnected(false);
    onNavigate('landing');
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <div 
          className="flex items-center space-x-2 cursor-pointer"
          onClick={() => onNavigate('listings')}
        >
          <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: '#27AE60' }}>
            <div className="w-full h-full flex items-center justify-center text-white font-bold">D</div>
          </div>
          <span className="text-xl font-semibold">Deedify</span>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-6">
          <button
            onClick={() => onNavigate('listings')}
            className={`transition-colors hover:text-primary ${
              currentPage === 'listings' ? 'text-primary' : 'text-muted-foreground'
            }`}
          >
            Browse Land
          </button>
          <button
            onClick={() => onNavigate('marketplace')}
            className={`transition-colors hover:text-primary ${
              currentPage === 'marketplace' ? 'text-primary' : 'text-muted-foreground'
            }`}
          >
            Marketplace
          </button>
          <button
            onClick={() => onNavigate('dashboard')}
            className={`transition-colors hover:text-primary ${
              currentPage === 'dashboard' ? 'text-primary' : 'text-muted-foreground'
            }`}
          >
            Portfolio
          </button>
          <button
            onClick={() => onNavigate('admin')}
            className={`transition-colors hover:text-primary ${
              currentPage === 'admin' ? 'text-primary' : 'text-muted-foreground'
            }`}
          >
            List Land
          </button>
        </div>

        {/* Wallet and User Actions */}
        <div className="flex items-center space-x-4">
          {/* Wallet Connect Button */}
          <Button
            variant={walletConnected ? "default" : "outline"}
            size="sm"
            onClick={handleWalletConnect}
            className="hidden sm:flex items-center space-x-2"
            style={{ 
              backgroundColor: walletConnected ? '#2F80ED' : 'transparent',
              borderColor: '#2F80ED',
              color: walletConnected ? 'white' : '#2F80ED'
            }}
          >
            <Wallet className="w-4 h-4" />
            <span>{walletConnected ? 'Connected' : 'Connect Wallet'}</span>
          </Button>

          {/* User Menu */}
          {isAuthenticated && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/api/placeholder/32/32" alt="User" />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuItem onClick={() => onNavigate('dashboard')}>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </div>
    </nav>
  );
}