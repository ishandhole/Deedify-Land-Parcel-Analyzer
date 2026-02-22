import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ArrowRight, Shield, TrendingUp, Zap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { Page } from '../App';

interface LandingPageProps {
  onNavigate: (page: Page) => void;
  onAuth: (authenticated: boolean) => void;
}

export function LandingPage({ onNavigate, onAuth }: LandingPageProps) {
  const features = [
    {
      icon: <Shield className="w-8 h-8" style={{ color: '#27AE60' }} />,
      title: "Blockchain Secured",
      description: "Every land parcel is tokenized as an NFT on Solana blockchain for maximum security and transparency."
    },
    {
      icon: <TrendingUp className="w-8 h-8" style={{ color: '#2F80ED' }} />,
      title: "AI Valuation",
      description: "Get accurate property valuations powered by our AI engine with low, mid, and high price estimates."
    },
    {
      icon: <Zap className="w-8 h-8" style={{ color: '#27AE60' }} />,
      title: "Fractional Ownership",
      description: "Start investing in land with as little as $100. Own fractions and trade them on our marketplace."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="px-4 py-6">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: '#27AE60' }}>
              <div className="w-full h-full flex items-center justify-center text-white font-semibold">D</div>
            </div>
            <span className="text-xl font-semibold">Deedify</span>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={() => onNavigate('login')}>
              Login
            </Button>
            <Button 
              onClick={() => onNavigate('login')}
              style={{ backgroundColor: '#27AE60' }}
              className="text-white hover:opacity-90"
            >
              Sign Up
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-4 py-20">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 max-w-4xl mx-auto leading-tight">
            Own Land, <span style={{ color: '#27AE60' }}>One Fraction</span> at a Time
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Invest in premium land parcels through blockchain-powered fractional ownership. 
            Trade, hold, and profit from real estate without the massive capital requirements.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
            <Button 
              size="lg" 
              onClick={() => onNavigate('listings')}
              className="px-8 py-3 text-lg"
              style={{ backgroundColor: '#27AE60' }}
            >
              Browse Land Parcels <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={() => onNavigate('admin')}
              className="px-8 py-3 text-lg"
              style={{ borderColor: '#2F80ED', color: '#2F80ED' }}
            >
              List Your Land
            </Button>
          </div>

          {/* Hero Image */}
          <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1631078688911-f8fc9e8cb0ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5kJTIwcGxvdCUyMGFlcmlhbCUyMHZpZXd8ZW58MXx8fHwxNzU4MDQ3MDA5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Aerial view of land parcels"
              className="w-full h-64 md:h-96 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-20 bg-muted/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose <span style={{ color: '#27AE60' }}>Deedify</span>?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're revolutionizing land investment with cutting-edge technology and innovative fractional ownership models.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="flex justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20">
        <div className="container mx-auto text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Start Your Land Investment Journey?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of investors who are already building wealth through fractional land ownership.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button 
                size="lg"
                onClick={() => onNavigate('login')}
                className="px-8 py-3 text-lg"
                style={{ backgroundColor: '#27AE60' }}
              >
                Get Started Today
              </Button>
              <Button 
                size="lg"
                variant="outline"
                onClick={() => onNavigate('listings')}
                className="px-8 py-3 text-lg"
              >
                Explore Properties
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-12 bg-muted/30 border-t">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-6 h-6 rounded" style={{ backgroundColor: '#27AE60' }}>
              <div className="w-full h-full flex items-center justify-center text-white text-sm font-semibold">D</div>
            </div>
            <span className="text-lg font-semibold">Deedify</span>
          </div>
          <p className="text-muted-foreground">
            © 2025 Deedify. Democratizing land investment through blockchain technology.
          </p>
        </div>
      </footer>
    </div>
  );
}