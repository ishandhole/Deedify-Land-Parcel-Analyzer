import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { ValuationWidget } from './valuation-widget';
import { FractionProgressBar } from './fraction-progress-bar';
import { ImageWithFallback } from './figma/ImageWithFallback';
import {
  ArrowLeft,
  MapPin,
  Calendar,
  FileText,
  Download,
  Wallet,
  CreditCard,
  Share,
  Heart,
  TrendingUp,
  Shield,
  Users,
  ExternalLink,
  Copy
} from 'lucide-react';
import type { Page } from '../App';
import { getPropertyById } from '../data/properties';

interface PropertyDetailProps {
  propertyId: string | null;
  onNavigate: (page: Page) => void;
}


export function PropertyDetail({ propertyId, onNavigate }: PropertyDetailProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [investmentAmount, setInvestmentAmount] = useState(1);
  const [showBuyDialog, setShowBuyDialog] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'crypto' | 'fiat' | null>(null);

  const property = propertyId ? getPropertyById(propertyId) : null;

  // Add state for dynamic AI valuation
  const [aiData, setAiData] = useState<{
    valuation: { low: number; mid: number; high: number } | null;
    growth: number | null;
    recommendation: string | null;
    confidence: number | null;
  }>({
    valuation: property?.aiValuation || null,
    growth: null,
    recommendation: null,
    confidence: 85
  });

  React.useEffect(() => {
    if (!property) return;
    const fetchAiData = async () => {
      try {
        const res = await fetch('http://localhost:8000/api/predict', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            location: property.location,
            category: property.category,
            area: parseFloat(property.area) || 1.0,
          })
        });
        const data = await res.json();
        if (data.status === 'success') {
          setAiData({
            valuation: data.predicted_price,
            growth: data.growth_rate_percentage,
            recommendation: data.investment_recommendation,
            confidence: data.confidence_score
          });
        }
      } catch (err) {
        console.error("AI Backend not reachable, using mocked fallback.");
      }
    };
    fetchAiData();
  }, [property]);

  if (!property) {
    return (
      <div className="container mx-auto px-4 py-6">
        <Button
          variant="ghost"
          onClick={() => onNavigate('listings')}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Listings
        </Button>
        <div className="text-center py-16">
          <h2 className="text-2xl font-semibold mb-4">Property Not Found</h2>
          <p className="text-muted-foreground mb-6">The property you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => onNavigate('listings')}>
            Browse Properties
          </Button>
        </div>
      </div>
    );
  }

  const handleInvestment = (method: 'crypto' | 'fiat') => {
    setPaymentMethod(method);
    setShowBuyDialog(true);
  };

  const calculateInvestmentTotal = () => {
    return investmentAmount * property.pricePerFraction;
  };

  const marketplaceOffers = [
    { id: 1, seller: '0x12...34ab', fractions: 5, price: 13500, priceChange: 12.5 },
    { id: 2, seller: '0x56...78cd', fractions: 3, price: 13200, priceChange: 10.0 },
    { id: 3, seller: '0x9a...bcef', fractions: 8, price: 13800, priceChange: 15.0 }
  ];

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={() => onNavigate('listings')}
        className="mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Listings
      </Button>

      {/* Property Header */}
      <div className="grid lg:grid-cols-3 gap-8 mb-8">
        {/* Main Image */}
        <div className="lg:col-span-2">
          <div className="relative rounded-xl overflow-hidden">
            <ImageWithFallback
              src={property.image}
              alt={property.title}
              className="w-full h-64 md:h-96 object-cover"
            />
            <div className="absolute top-4 left-4">
              <Badge
                style={{ backgroundColor: '#27AE60' }}
                className="text-white text-sm"
              >
                {property.category}
              </Badge>
            </div>
            <div className="absolute top-4 right-4 flex space-x-2">
              <Button size="sm" variant="secondary">
                <Heart className="w-4 h-4" />
              </Button>
              <Button size="sm" variant="secondary">
                <Share className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Property Info & Quick Actions */}
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2">{property.title}</h1>
            <div className="flex items-center text-muted-foreground mb-4">
              <MapPin className="w-4 h-4 mr-1" />
              <span>{property.location}</span>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <div className="text-sm text-muted-foreground">Area</div>
                <div className="font-semibold">{property.area}</div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Price per Fraction</div>
                <div className="font-semibold">₹{property.pricePerFraction.toLocaleString()}</div>
              </div>
            </div>

            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>Listed {new Date(property.listingDate).toLocaleDateString()}</span>
            </div>
          </div>

          {/* Quick Investment */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Investment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="investment">Number of Fractions</Label>
                <Input
                  id="investment"
                  type="number"
                  min="1"
                  max={property.totalFractions - property.soldFractions - property.reservedFractions}
                  value={investmentAmount}
                  onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                  className="mt-1"
                />
              </div>

              <div className="p-3 bg-muted/50 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Total Investment:</span>
                  <span className="font-bold text-lg">₹{calculateInvestmentTotal().toLocaleString()}</span>
                </div>
              </div>

              <div className="space-y-2">
                <Button
                  className="w-full"
                  style={{ backgroundColor: '#2F80ED' }}
                  onClick={() => handleInvestment('crypto')}
                >
                  <Wallet className="w-4 h-4 mr-2" />
                  Buy with USDC
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => handleInvestment('fiat')}
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  Buy with INR
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Tabs Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="valuation">Valuation</TabsTrigger>
          <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>About This Property</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {property.description}
                </p>
                <div className="space-y-2">
                  <h4 className="font-semibold">Key Features:</h4>
                  <ul className="space-y-1">
                    {property.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Ownership Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Ownership Status</CardTitle>
              </CardHeader>
              <CardContent>
                <FractionProgressBar
                  totalFractions={property.totalFractions}
                  soldFractions={property.soldFractions}
                  reservedFractions={property.reservedFractions}
                  targetCompletion={property.targetCompletion}
                  minimumInvestment={property.minimumInvestment}
                />
              </CardContent>
            </Card>
          </div>

          {/* Property Details */}
          <Card>
            <CardHeader>
              <CardTitle>Property Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">Location</h4>
                  <p className="text-sm text-muted-foreground mb-2">{property.fullAddress}</p>
                  {property.coordinates && (
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      <span>{property.coordinates.lat.toFixed(4)}, {property.coordinates.lng.toFixed(4)}</span>
                      <Button size="sm" variant="ghost" className="h-6 px-2">
                        <ExternalLink className="w-3 h-3" />
                      </Button>
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="font-semibold mb-2">NFT Contract</h4>
                  <div className="flex items-center gap-2">
                    <p className="text-sm text-muted-foreground font-mono">
                      {property.nftContract.slice(0, 8)}...{property.nftContract.slice(-8)}
                    </p>
                    <Button size="sm" variant="ghost" className="h-6 px-2">
                      <Copy className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Token ID</h4>
                  <div className="flex items-center gap-2">
                    <p className="text-sm text-muted-foreground font-mono">{property.tokenId}</p>
                    <Button size="sm" variant="ghost" className="h-6 px-2">
                      <Copy className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
                {property.soilType && (
                  <div>
                    <h4 className="font-semibold mb-2">Soil Type</h4>
                    <p className="text-sm text-muted-foreground">{property.soilType}</p>
                  </div>
                )}
                {property.waterSource && (
                  <div>
                    <h4 className="font-semibold mb-2">Water Source</h4>
                    <p className="text-sm text-muted-foreground">{property.waterSource}</p>
                  </div>
                )}
                <div>
                  <h4 className="font-semibold mb-2">Minimum Investment</h4>
                  <p className="text-sm text-muted-foreground">{property.minimumInvestment} fraction(s)</p>
                </div>
              </div>

              {property.nearbyAmenities && property.nearbyAmenities.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-semibold mb-3">Nearby Amenities</h4>
                  <div className="grid md:grid-cols-2 gap-3">
                    {property.nearbyAmenities.map((amenity, index) => (
                      <div key={index} className="flex items-center text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2" />
                        {amenity}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                Legal Documents
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {property.documents.map((doc, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-red-600" />
                      </div>
                      <div>
                        <div className="font-medium">{doc.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {doc.type} • {doc.size}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {doc.verified && (
                        <Badge style={{ backgroundColor: '#27AE60' }} className="text-white">
                          <Shield className="w-3 h-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                      <Button size="sm" variant="outline">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="valuation" className="space-y-6">
          <ValuationWidget
            valuation={aiData.valuation || property.aiValuation}
            currentPrice={property.pricePerFraction * property.totalFractions}
            confidence={aiData.confidence || 85}
            lastUpdated="Just now"
            growthRatePercentage={aiData.growth || undefined}
            investmentRecommendation={aiData.recommendation || undefined}
          />
        </TabsContent>

        <TabsContent value="marketplace" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Resale Offers
              </CardTitle>
            </CardHeader>
            <CardContent>
              {marketplaceOffers.length > 0 ? (
                <div className="space-y-3">
                  {marketplaceOffers.map((offer) => (
                    <div key={offer.id} className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition-shadow">
                      <div className="flex items-center space-x-4">
                        <div>
                          <div className="font-medium">{offer.fractions} fractions</div>
                          <div className="text-sm text-muted-foreground">
                            Seller: {offer.seller}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">₹{offer.price.toLocaleString()}/fraction</div>
                        <div className="text-sm flex items-center" style={{ color: '#27AE60' }}>
                          <TrendingUp className="w-3 h-3 mr-1" />
                          +{offer.priceChange}%
                        </div>
                      </div>
                      <Button
                        style={{ backgroundColor: '#27AE60' }}
                        className="text-white"
                      >
                        Buy Now
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  No resale offers available yet
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Investment Dialog */}
      <Dialog open={showBuyDialog} onOpenChange={setShowBuyDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {paymentMethod === 'crypto' ? 'Buy with USDC' : 'Buy with INR'}
            </DialogTitle>
            <DialogDescription>
              Complete your investment in {property.title}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 bg-muted/50 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span>Fractions:</span>
                <span className="font-semibold">{investmentAmount}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span>Price per fraction:</span>
                <span className="font-semibold">₹{property.pricePerFraction.toLocaleString()}</span>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between items-center">
                <span className="font-semibold">Total:</span>
                <span className="font-bold text-lg">₹{calculateInvestmentTotal().toLocaleString()}</span>
              </div>
            </div>

            {paymentMethod === 'crypto' ? (
              <div className="space-y-4">
                <div className="p-4 border-2 border-dashed border-muted-foreground/30 rounded-lg text-center">
                  <Wallet className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    Connect your Solana wallet to proceed with USDC payment
                  </p>
                </div>
                <Button className="w-full" style={{ backgroundColor: '#2F80ED' }}>
                  Connect Wallet & Pay
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 border-2 border-dashed border-muted-foreground/30 rounded-lg text-center">
                  <CreditCard className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">
                    You'll be redirected to Razorpay for secure INR payment
                  </p>
                </div>
                <Button className="w-full" style={{ backgroundColor: '#27AE60' }}>
                  Proceed to Payment
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}