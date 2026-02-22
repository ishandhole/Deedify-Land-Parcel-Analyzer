import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Upload, 
  FileText, 
  MapPin, 
  Calendar, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  DollarSign,
  Users,
  Trash2,
  Eye
} from 'lucide-react';
import type { Page } from '../App';

interface AdminPanelProps {
  onNavigate: (page: Page) => void;
}

interface PropertyListing {
  id: string;
  title: string;
  location: string;
  area: string;
  category: string;
  totalFractions: number;
  pricePerFraction: number;
  status: 'draft' | 'verification' | 'listed' | 'sold' | 'rejected';
  progress: number;
  listedDate: string;
  documentsUploaded: number;
  totalDocuments: number;
}

const mockListings: PropertyListing[] = [
  {
    id: '1',
    title: 'Premium Agricultural Plot A-17',
    location: 'Pune, Maharashtra',
    area: '2.5 acres',
    category: 'Agricultural',
    totalFractions: 100,
    pricePerFraction: 12000,
    status: 'listed',
    progress: 65,
    listedDate: '2025-01-10',
    documentsUploaded: 5,
    totalDocuments: 5
  },
  {
    id: '2',
    title: 'Commercial Development Site B-23',
    location: 'Gurgaon, Haryana',
    area: '1.8 acres',
    category: 'Commercial',
    totalFractions: 100,
    pricePerFraction: 32000,
    status: 'verification',
    progress: 0,
    listedDate: '2025-01-14',
    documentsUploaded: 4,
    totalDocuments: 5
  },
  {
    id: '3',
    title: 'Industrial Zone Plot D-12',
    location: 'Chennai, Tamil Nadu',
    area: '5.0 acres',
    category: 'Industrial',
    totalFractions: 100,
    pricePerFraction: 45000,
    status: 'draft',
    progress: 0,
    listedDate: '',
    documentsUploaded: 2,
    totalDocuments: 5
  }
];

export function AdminPanel({ onNavigate }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState('create');
  const [dragActive, setDragActive] = useState(false);
  
  // New listing form state
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    city: '',
    area: '',
    category: '',
    description: '',
    features: '',
    totalFractions: 100,
    marketPrice: 0,
    documents: [] as File[]
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft': return 'bg-gray-100 text-gray-800';
      case 'verification': return 'bg-yellow-100 text-yellow-800';
      case 'listed': return 'bg-green-100 text-green-800';
      case 'sold': return 'bg-blue-100 text-blue-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'draft': return <Clock className="w-4 h-4" />;
      case 'verification': return <AlertCircle className="w-4 h-4" />;
      case 'listed': return <CheckCircle className="w-4 h-4" />;
      case 'sold': return <Users className="w-4 h-4" />;
      case 'rejected': return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const newFiles = Array.from(e.dataTransfer.files);
      setFormData(prev => ({
        ...prev,
        documents: [...prev.documents, ...newFiles]
      }));
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFormData(prev => ({
        ...prev,
        documents: [...prev.documents, ...newFiles]
      }));
    }
  };

  const removeDocument = (index: number) => {
    setFormData(prev => ({
      ...prev,
      documents: prev.documents.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Submitting property:', formData);
    // In real app, submit to API
  };

  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Gurgaon', 'Nashik', 'Kolkata', 'Ahmedabad'];
  const categories = ['Agricultural', 'Commercial', 'Residential', 'Industrial'];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Land Owner <span style={{ color: '#27AE60' }}>Panel</span>
        </h1>
        <p className="text-muted-foreground">
          List your land for fractional investment and track performance
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Properties</p>
                <p className="text-2xl font-bold">3</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold">₹7.8L</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Investors</p>
                <p className="text-2xl font-bold">247</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg. Completion</p>
                <p className="text-2xl font-bold">22%</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="create">Create New Listing</TabsTrigger>
          <TabsTrigger value="manage">Manage Properties</TabsTrigger>
        </TabsList>

        <TabsContent value="create" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>List Your Land Property</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="title">Property Title</Label>
                      <Input
                        id="title"
                        placeholder="e.g., Premium Agricultural Plot A-17"
                        value={formData.title}
                        onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="location">Full Address</Label>
                      <Textarea
                        id="location"
                        placeholder="Survey No., Village, District, State, PIN"
                        value={formData.location}
                        onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="city">City</Label>
                        <Select value={formData.city} onValueChange={(value) => setFormData(prev => ({ ...prev, city: value }))}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select City" />
                          </SelectTrigger>
                          <SelectContent>
                            {cities.map(city => (
                              <SelectItem key={city} value={city}>{city}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="area">Area</Label>
                        <Input
                          id="area"
                          placeholder="e.g., 2.5 acres"
                          value={formData.area}
                          onChange={(e) => setFormData(prev => ({ ...prev, area: e.target.value }))}
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="category">Property Category</Label>
                      <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select Category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map(category => (
                            <SelectItem key={category} value={category}>{category}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        placeholder="Describe your property, location benefits, soil quality, etc."
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                        className="h-24"
                      />
                    </div>

                    <div>
                      <Label htmlFor="features">Key Features (one per line)</Label>
                      <Textarea
                        id="features"
                        placeholder="Water bore well access&#10;Fertile soil&#10;Road frontage&#10;Electricity connection"
                        value={formData.features}
                        onChange={(e) => setFormData(prev => ({ ...prev, features: e.target.value }))}
                        className="h-24"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="fractions">Total Fractions</Label>
                        <Input
                          id="fractions"
                          type="number"
                          min="10"
                          max="1000"
                          value={formData.totalFractions}
                          onChange={(e) => setFormData(prev => ({ ...prev, totalFractions: Number(e.target.value) }))}
                        />
                      </div>

                      <div>
                        <Label htmlFor="price">Market Price (₹)</Label>
                        <Input
                          id="price"
                          type="number"
                          min="0"
                          placeholder="1200000"
                          value={formData.marketPrice}
                          onChange={(e) => setFormData(prev => ({ ...prev, marketPrice: Number(e.target.value) }))}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Document Upload */}
                <div className="space-y-4">
                  <Label>Property Documents</Label>
                  <div 
                    className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                      dragActive ? 'border-primary bg-primary/10' : 'border-muted-foreground/30 hover:border-primary/50'
                    }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                  >
                    <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <div className="space-y-2">
                      <p className="text-lg font-medium">Drag and drop your documents here</p>
                      <p className="text-muted-foreground">or</p>
                      <Button type="button" variant="outline" onClick={() => document.getElementById('file-input')?.click()}>
                        Browse Files
                      </Button>
                      <input
                        id="file-input"
                        type="file"
                        multiple
                        accept=".pdf,.jpg,.jpeg,.png"
                        className="hidden"
                        onChange={handleFileInput}
                      />
                    </div>
                    <p className="text-sm text-muted-foreground mt-4">
                      Supported: PDF, JPG, PNG (Max 10MB each)
                    </p>
                  </div>

                  {/* Uploaded Documents */}
                  {formData.documents.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="font-medium">Uploaded Documents</h4>
                      <div className="space-y-2">
                        {formData.documents.map((file, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center space-x-3">
                              <FileText className="w-5 h-5 text-blue-600" />
                              <div>
                                <div className="font-medium">{file.name}</div>
                                <div className="text-sm text-muted-foreground">
                                  {(file.size / 1024 / 1024).toFixed(2)} MB
                                </div>
                              </div>
                            </div>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => removeDocument(index)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex space-x-4">
                  <Button type="button" variant="outline" className="flex-1">
                    Save as Draft
                  </Button>
                  <Button type="submit" style={{ backgroundColor: '#27AE60' }} className="flex-1">
                    Submit for Verification
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="manage" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Your Property Listings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {mockListings.map((listing) => (
                  <div key={listing.id} className="p-6 border rounded-lg space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-3">
                          <h3 className="text-lg font-semibold">{listing.title}</h3>
                          <Badge className={getStatusColor(listing.status)}>
                            <div className="flex items-center space-x-1">
                              {getStatusIcon(listing.status)}
                              <span>{listing.status.charAt(0).toUpperCase() + listing.status.slice(1)}</span>
                            </div>
                          </Badge>
                        </div>
                        <div className="flex items-center text-muted-foreground text-sm space-x-4">
                          <div className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {listing.location}
                          </div>
                          <span>•</span>
                          <span>{listing.area}</span>
                          <span>•</span>
                          <span>{listing.category}</span>
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <Eye className="w-4 h-4 mr-2" />
                          View
                        </Button>
                        {listing.status === 'draft' && (
                          <Button size="sm" variant="outline">
                            Edit
                          </Button>
                        )}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Price per Fraction</p>
                        <p className="font-semibold">₹{listing.pricePerFraction.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Total Fractions</p>
                        <p className="font-semibold">{listing.totalFractions}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Documents</p>
                        <p className="font-semibold">{listing.documentsUploaded}/{listing.totalDocuments}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Listed Date</p>
                        <p className="font-semibold">
                          {listing.listedDate ? new Date(listing.listedDate).toLocaleDateString() : 'Not listed'}
                        </p>
                      </div>
                    </div>

                    {listing.status === 'listed' && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Investment Progress</span>
                          <span>{listing.progress}% funded</span>
                        </div>
                        <Progress value={listing.progress} className="h-2" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}