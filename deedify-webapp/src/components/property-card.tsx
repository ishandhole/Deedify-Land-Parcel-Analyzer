import React from 'react';
import { Card, CardContent, CardFooter } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { MapPin, TrendingUp, Users } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { PropertyData } from '../data/properties';

interface PropertyCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "property"> {
  property: PropertyData;
  onSelect: (id: string) => void;
  onInvest?: (id: string) => void;
}

export function PropertyCard({ property, onSelect, onInvest, ...props }: PropertyCardProps) {
  const soldPercentage = (property.soldFractions / property.totalFractions) * 100;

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
    <Card className="group cursor-pointer hover:shadow-lg transition-all duration-300 overflow-hidden">
      <div className="relative" onClick={() => onSelect(property.id)}>
        <ImageWithFallback
          src={property.image}
          alt={property.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3">
          <Badge
            style={{ backgroundColor: getCategoryColor(property.category) }}
            className="text-white"
          >
            {property.category}
          </Badge>
        </div>
        <div className="absolute top-3 right-3">
          <Badge variant="secondary" className="bg-black/70 text-white border-0">
            {property.area}
          </Badge>
        </div>
      </div>

      <CardContent className="p-4 space-y-3" onClick={() => onSelect(property.id)}>
        <div>
          <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
            {property.title}
          </h3>
          <div className="flex items-center text-muted-foreground text-sm">
            <MapPin className="w-4 h-4 mr-1" />
            {property.location}
          </div>
        </div>

        {/* AI Valuation */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center text-sm">
              <TrendingUp className="w-4 h-4 mr-1" style={{ color: '#27AE60' }} />
              <span className="font-medium">AI Valuation</span>
            </div>
            <span className="text-sm font-medium" style={{ color: '#27AE60' }}>
              ₹{property.aiValuation.low.toLocaleString()} - ₹{property.aiValuation.high.toLocaleString()}
            </span>
          </div>
          <div className="text-center text-sm text-muted-foreground">
            Mid: ₹{property.aiValuation.mid.toLocaleString()}
          </div>
        </div>

        {/* Price per fraction */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Price per fraction</span>
          <span className="font-semibold">₹{property.pricePerFraction.toLocaleString()}</span>
        </div>

        {/* Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-1" />
              <span>Ownership</span>
            </div>
            <span className="font-medium">{soldPercentage.toFixed(1)}% sold</span>
          </div>
          <Progress value={soldPercentage} className="h-2" />
          <div className="text-xs text-muted-foreground text-center">
            {property.soldFractions} of {property.totalFractions} fractions sold
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button
          className="w-full"
          style={{ backgroundColor: '#27AE60' }}
          onClick={(e) => {
            e.stopPropagation();
            onInvest?.(property.id);
          }}
        >
          Invest Now
        </Button>
      </CardFooter>
    </Card>
  );
}