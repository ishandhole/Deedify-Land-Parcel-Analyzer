import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { PropertyCard } from './property-card';
import { Search, Filter, MapPin } from 'lucide-react';
import type { Page } from '../App';
import { mockProperties } from '../data/properties';

interface PropertyListingsProps {
  onNavigate: (page: Page) => void;
  onSelectProperty: (id: string) => void;
}


export function PropertyListings({ onNavigate, onSelectProperty }: PropertyListingsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<string>('all');

  const filteredProperties = mockProperties.filter(property => {
    const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         property.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || property.category === selectedCategory;
    const matchesCity = selectedCity === 'all' || property.location.includes(selectedCity);
    const matchesPrice = priceRange === 'all' || 
      (priceRange === 'low' && property.pricePerFraction <= 20000) ||
      (priceRange === 'mid' && property.pricePerFraction > 20000 && property.pricePerFraction <= 40000) ||
      (priceRange === 'high' && property.pricePerFraction > 40000);

    return matchesSearch && matchesCategory && matchesCity && matchesPrice;
  });

  const handlePropertySelect = (id: string) => {
    onSelectProperty(id);
    onNavigate('property-detail');
  };

  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Gurgaon', 'Nashik'];
  const categories = ['Agricultural', 'Commercial', 'Residential', 'Industrial'];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Browse <span style={{ color: '#27AE60' }}>Land Parcels</span>
        </h1>
        <p className="text-muted-foreground">
          Discover premium land investment opportunities across India
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-4">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by property name or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedCity} onValueChange={setSelectedCity}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="City" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Cities</SelectItem>
                {cities.map(city => (
                  <SelectItem key={city} value={city}>{city}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={priceRange} onValueChange={setPriceRange}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Price Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Prices</SelectItem>
                <SelectItem value="low">Under ₹20K</SelectItem>
                <SelectItem value="mid">₹20K - ₹40K</SelectItem>
                <SelectItem value="high">Above ₹40K</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Active Filters */}
        <div className="flex flex-wrap gap-2">
          {selectedCategory !== 'all' && (
            <Badge variant="secondary" className="flex items-center gap-1">
              {selectedCategory}
              <button onClick={() => setSelectedCategory('all')} className="ml-1 hover:text-destructive">
                ×
              </button>
            </Badge>
          )}
          {selectedCity !== 'all' && (
            <Badge variant="secondary" className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {selectedCity}
              <button onClick={() => setSelectedCity('all')} className="ml-1 hover:text-destructive">
                ×
              </button>
            </Badge>
          )}
          {priceRange !== 'all' && (
            <Badge variant="secondary" className="flex items-center gap-1">
              {priceRange === 'low' && 'Under ₹20K'}
              {priceRange === 'mid' && '₹20K - ₹40K'}
              {priceRange === 'high' && 'Above ₹40K'}
              <button onClick={() => setPriceRange('all')} className="ml-1 hover:text-destructive">
                ×
              </button>
            </Badge>
          )}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <h2 className="text-xl font-semibold">
            {filteredProperties.length} Properties Found
          </h2>
          {filteredProperties.length === 0 && (
            <Badge variant="outline">No results</Badge>
          )}
        </div>
        
        <Button variant="outline" className="flex items-center gap-2">
          <Filter className="w-4 h-4" />
          Sort by Price
        </Button>
      </div>

      {/* Property Grid */}
      {filteredProperties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProperties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onSelect={handlePropertySelect}
              onInvest={(id) => {
                onSelectProperty(id);
                onNavigate('property-detail');
              }}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
            <Search className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No properties found</h3>
          <p className="text-muted-foreground mb-4">
            Try adjusting your search criteria or browse all properties
          </p>
          <Button 
            variant="outline"
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
              setSelectedCity('all');
              setPriceRange('all');
            }}
          >
            Clear All Filters
          </Button>
        </div>
      )}

      {/* Load More Button */}
      {filteredProperties.length > 0 && (
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Load More Properties
          </Button>
        </div>
      )}
    </div>
  );
}