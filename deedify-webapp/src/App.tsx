import React, { useState } from 'react';
import { Navbar } from './components/navbar';
import { LandingPage } from './components/landing-page';
import { LoginPage } from './components/login-page';
import { PropertyListings } from './components/property-listings';
import { PropertyDetail } from './components/property-detail';
import { NFTMarketplace } from './components/nft-marketplace';
import { Dashboard } from './components/dashboard';
import { AdminPanel } from './components/admin-panel';

export type Page = 'landing' | 'login' | 'listings' | 'property-detail' | 'marketplace' | 'dashboard' | 'admin';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={setCurrentPage} onAuth={setIsAuthenticated} />;
      case 'login':
        return <LoginPage onNavigate={setCurrentPage} onAuth={setIsAuthenticated} />;
      case 'listings':
        return <PropertyListings onNavigate={setCurrentPage} onSelectProperty={setSelectedPropertyId} />;
      case 'property-detail':
        return <PropertyDetail propertyId={selectedPropertyId} onNavigate={setCurrentPage} />;
      case 'marketplace':
        return <NFTMarketplace onNavigate={setCurrentPage} onSelectProperty={setSelectedPropertyId} />;
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} />;
      case 'admin':
        return <AdminPanel onNavigate={setCurrentPage} />;
      default:
        return <LandingPage onNavigate={setCurrentPage} onAuth={setIsAuthenticated} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {currentPage !== 'landing' && currentPage !== 'login' && (
        <Navbar
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          isAuthenticated={isAuthenticated}
          onAuth={setIsAuthenticated}
        />
      )}
      {renderPage()}
    </div>
  );
}