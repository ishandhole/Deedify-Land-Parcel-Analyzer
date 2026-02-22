import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Separator } from './ui/separator';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Plus, 
  TrendingUp, 
  TrendingDown, 
  MapPin, 
  Clock, 
  Users,
  Filter,
  Search,
  Wallet,
  AlertTriangle
} from 'lucide-react';
import type { Page } from '../App';

interface NFTMarketplaceProps {
  onNavigate: (page: Page) => void;
  onSelectProperty: (id: string) => void;
}

interface MarketplaceListing {
  id: string;
  propertyId: string;
  propertyTitle: string;
  propertyLocation: string;
  propertyImage: string;
  propertyCategory: string;
  seller: string;
  sellerName: string;
  fractionsAvailable: number;
  pricePerFraction: number;
  originalPrice: number;
  priceChange: number;
  listedDate: string;
  escrowLocked: boolean;
  totalValue: number;
}

const mockMarketplaceListings: MarketplaceListing[] = [
  {
    id: 'ml-1',
    propertyId: '1',
    propertyTitle: 'Premium Agricultural Plot A-17',
    propertyLocation: 'Pune, Maharashtra',
    propertyImage: 'https://images.unsplash.com/photo-1681999735639-da9eafbb385f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBsYW5kJTIwZmFybSUyMHBsb3R8ZW58MXx8fHwxNzU4MDQ3MDcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    propertyCategory: 'Agricultural',
    seller: '0x742d35Cc...4e45',
    sellerName: 'Investor #1247',
    fractionsAvailable: 5,
    pricePerFraction: 13500,
    originalPrice: 12000,
    priceChange: 12.5,
    listedDate: '2025-01-15',
    escrowLocked: true,
    totalValue: 67500
  },
  {
    id: 'ml-2',
    propertyId: '2',
    propertyTitle: 'Commercial Development Site B-23',
    propertyLocation: 'Gurgaon, Haryana',
    propertyImage: 'https://images.unsplash.com/photo-1685266325930-ffe4937f6eb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwbGFuZCUyMHBsb3QlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NTgwNDcwNzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    propertyCategory: 'Commercial',
    seller: '0x9a1b2c...def8',
    sellerName: 'Investor #892',
    fractionsAvailable: 8,
    pricePerFraction: 35200,
    originalPrice: 32000,
    priceChange: 10.0,
    listedDate: '2025-01-14',
    escrowLocked: true,
    totalValue: 281600
  },
  {
    id: 'ml-3',
    propertyId: '3',
    propertyTitle: 'Urban Development Plot C-45',
    propertyLocation: 'Hyderabad, Telangana',
    propertyImage: 'https://images.unsplash.com/photo-1638969992327-8f7740b8c859?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGxhbmQlMjBkZXZlbG9wbWVudCUyMHNpdGV8ZW58MXx8fHwxNzU4MDQ3MDc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    propertyCategory: 'Residential',
    seller: '0x456e7f...89ab',
    sellerName: 'Investor #2103',
    fractionsAvailable: 3,
    pricePerFraction: 22800,
    originalPrice: 24000,
    priceChange: -5.0,
    listedDate: '2025-01-16',
    escrowLocked: true,
    totalValue: 68400
  }
];

export function NFTMarketplace({ onNavigate, onSelectProperty }: NFTMarketplaceProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [priceSort, setPriceSort] = useState<string>('desc');
  const [showCreateListing, setShowCreateListing] = useState(false);
  
  // Create listing form state
  const [newListing, setNewListing] = useState({
    propertyId: '',
    fractions: 1,
    price: 0
  });

  const filteredListings = mockMarketplaceListings.filter(listing => {
    const matchesSearch = listing.propertyTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.propertyLocation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || listing.propertyCategory === selectedCategory;
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    if (priceSort === 'asc') return a.pricePerFraction - b.pricePerFraction;
    return b.pricePerFraction - a.pricePerFraction;
  });

  const handleBuyNow = (listingId: string) => {
    console.log('Buying listing:', listingId);
    // In real app, initiate purchase flow
  };

  const handleCreateListing = () => {
    console.log('Creating listing:', newListing);
    setShowCreateListing(false);
    // In real app, submit to API
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Agricultural': return '#27AE60';
      case 'Commercial': return '#2F80ED';
      case 'Residential': return '#F39C12';
      case 'Industrial': return '#9B59B6';
      default: return '#95A5A6';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">
            NFT <span style={{ color: '#27AE60' }}>Marketplace</span>
          </h1>
          <p className="text-muted-foreground">
            Trade fractional land NFTs with other investors
          </p>
        </div>
        
        <Dialog open={showCreateListing} onOpenChange={setShowCreateListing}>
          <DialogTrigger asChild>
            <Button style={{ backgroundColor: '#27AE60' }} className="mt-4 md:mt-0">
              <Plus className="w-4 h-4 mr-2" />
              List Fractions
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>List Your Fractions for Sale</DialogTitle>
              <DialogDescription>
                Create a marketplace listing to sell your land fractions
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="property">Select Property</Label>
                <Select value={newListing.propertyId} onValueChange={(value) => setNewListing({...newListing, propertyId: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose from your holdings" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Premium Agricultural Plot A-17 (10 fractions)</SelectItem>
                    <SelectItem value="2">Commercial Development Site B-23 (5 fractions)</SelectItem>
                    <SelectItem value="3">Urban Development Plot C-45 (8 fractions)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="fractions">Number of Fractions to Sell</Label>
                <Input
                  id="fractions"
                  type="number"
                  min="1"
                  max="10"
                  value={newListing.fractions}
                  onChange={(e) => setNewListing({...newListing, fractions: Number(e.target.value)})}
                />
              </div>
              
              <div>
                <Label htmlFor="price">Price per Fraction (₹)</Label>
                <Input
                  id="price"
                  type="number"
                  min="0"
                  value={newListing.price}
                  onChange={(e) => setNewListing({...newListing, price: Number(e.target.value)})}
                />
              </div>

              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-start space-x-2">
                  <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="font-medium text-yellow-800 mb-1">Escrow Notice</p>
                    <p className="text-yellow-700">
                      Your fractions will be locked in escrow until sale completion or listing removal.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setShowCreateListing(false)}
                >
                  Cancel
                </Button>
                <Button 
                  style={{ backgroundColor: '#27AE60' }}
                  className="flex-1"
                  onClick={handleCreateListing}
                >
                  Create Listing
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search marketplace listings..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex gap-3">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Agricultural">Agricultural</SelectItem>
                <SelectItem value="Commercial">Commercial</SelectItem>
                <SelectItem value="Residential">Residential</SelectItem>
                <SelectItem value="Industrial">Industrial</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={priceSort} onValueChange={setPriceSort}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Sort by Price" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="desc">Price: High to Low</SelectItem>
                <SelectItem value="asc">Price: Low to High</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Market Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Listings</p>
                <p className="text-2xl font-bold">{filteredListings.length}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Volume</p>
                <p className="text-2xl font-bold">₹4.2L</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg. Price Change</p>
                <p className="text-2xl font-bold text-green-600">+5.8%</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Properties</p>
                <p className="text-2xl font-bold">12</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Listings Grid */}
      {filteredListings.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredListings.map((listing) => (
            <Card key={listing.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <ImageWithFallback
                  src={listing.propertyImage}
                  alt={listing.propertyTitle}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 left-3">
                  <Badge 
                    style={{ backgroundColor: getCategoryColor(listing.propertyCategory) }}
                    className="text-white"
                  >
                    {listing.propertyCategory}
                  </Badge>
                </div>
                <div className="absolute top-3 right-3">
                  <Badge variant="secondary" className="bg-black/70 text-white border-0">
                    {listing.fractionsAvailable} fractions
                  </Badge>
                </div>
              </div>

              <CardContent className="p-4 space-y-4">
                <div>
                  <h3 
                    className="font-semibold text-lg mb-1 cursor-pointer hover:text-primary transition-colors"
                    onClick={() => {
                      onSelectProperty(listing.propertyId);
                      onNavigate('property-detail');
                    }}
                  >
                    {listing.propertyTitle}
                  </h3>
                  <div className="flex items-center text-muted-foreground text-sm">
                    <MapPin className="w-4 h-4 mr-1" />
                    {listing.propertyLocation}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Price per fraction:</span>
                    <span className="font-semibold">₹{listing.pricePerFraction.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Original price:</span>
                    <span className="text-sm">₹{listing.originalPrice.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Price change:</span>
                    <div className={`flex items-center text-sm ${listing.priceChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {listing.priceChange >= 0 ? (
                        <TrendingUp className="w-3 h-3 mr-1" />
                      ) : (
                        <TrendingDown className="w-3 h-3 mr-1" />
                      )}
                      {listing.priceChange >= 0 ? '+' : ''}{listing.priceChange.toFixed(1)}%
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-muted-foreground">
                    <Clock className="w-4 h-4 mr-1" />
                    Listed {formatDate(listing.listedDate)}
                  </div>
                  <div className="flex items-center">
                    <Wallet className="w-4 h-4 mr-1 text-muted-foreground" />
                    <span className="text-xs font-mono">{listing.seller}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm text-muted-foreground">Total Value:</span>
                    <span className="font-bold">₹{listing.totalValue.toLocaleString()}</span>
                  </div>
                  
                  <Button 
                    className="w-full"
                    style={{ backgroundColor: '#27AE60' }}
                    onClick={() => handleBuyNow(listing.id)}
                  >
                    Buy Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1606500307322-61cf2c98aab3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbXB0eSUyMGxhbmQlMjBtYXJrZXRwbGFjZSUyMHJlc2FsZXxlbnwxfHx8fDE3NTgwNDczNjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Empty marketplace"
            className="w-32 h-32 mx-auto mb-4 rounded-lg opacity-50 object-cover"
          />
          <h3 className="text-lg font-semibold mb-2">No listings found</h3>
          <p className="text-muted-foreground mb-4">
            Try adjusting your search criteria or check back later for new listings
          </p>
          <Button 
            variant="outline"
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
            }}
          >
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  );
}