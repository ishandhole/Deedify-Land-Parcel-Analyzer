import React from 'react';
import { Progress } from './ui/progress';
import { Users, Clock, Target } from 'lucide-react';

interface FractionProgressBarProps {
  totalFractions: number;
  soldFractions: number;
  reservedFractions?: number;
  targetCompletion?: string;
  minimumInvestment?: number;
}

export function FractionProgressBar({ 
  totalFractions, 
  soldFractions, 
  reservedFractions = 0,
  targetCompletion = "Q2 2025",
  minimumInvestment = 1
}: FractionProgressBarProps) {
  const soldPercentage = (soldFractions / totalFractions) * 100;
  const reservedPercentage = (reservedFractions / totalFractions) * 100;
  const availablePercentage = 100 - soldPercentage - reservedPercentage;
  const availableFractions = totalFractions - soldFractions - reservedFractions;

  const getStatusColor = () => {
    if (soldPercentage >= 90) return '#27AE60'; // Green - Almost complete
    if (soldPercentage >= 60) return '#2F80ED'; // Blue - Good progress
    if (soldPercentage >= 30) return '#F39C12'; // Orange - Moderate
    return '#95A5A6'; // Gray - Early stage
  };

  const getStatusText = () => {
    if (soldPercentage >= 90) return "Almost Complete";
    if (soldPercentage >= 60) return "Strong Interest";
    if (soldPercentage >= 30) return "Good Progress";
    return "Early Stage";
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Users className="w-5 h-5" style={{ color: getStatusColor() }} />
          <h3 className="font-semibold">Fractional Ownership</h3>
        </div>
        <div className="text-right">
          <div 
            className="text-sm font-semibold"
            style={{ color: getStatusColor() }}
          >
            {getStatusText()}
          </div>
          <div className="text-xs text-muted-foreground">
            {soldPercentage.toFixed(1)}% Complete
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="relative">
          <Progress 
            value={soldPercentage} 
            className="h-6"
            style={{ '--progress-background': getStatusColor() } as React.CSSProperties}
          />
          {reservedFractions > 0 && (
            <div 
              className="absolute top-0 h-6 bg-yellow-400 opacity-60 rounded-r"
              style={{ 
                left: `${soldPercentage}%`,
                width: `${reservedPercentage}%`
              }}
            />
          )}
        </div>
        
        {/* Legend */}
        <div className="flex justify-between text-xs">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <div 
                className="w-3 h-3 rounded"
                style={{ backgroundColor: getStatusColor() }}
              />
              <span>Sold ({soldFractions})</span>
            </div>
            {reservedFractions > 0 && (
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-yellow-400 rounded" />
                <span>Reserved ({reservedFractions})</span>
              </div>
            )}
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-gray-200 rounded" />
              <span>Available ({availableFractions})</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-4 pt-2">
        <div className="text-center p-3 bg-muted/30 rounded-lg">
          <div className="text-lg font-bold" style={{ color: getStatusColor() }}>
            {soldFractions}
          </div>
          <div className="text-xs text-muted-foreground">Fractions Sold</div>
        </div>
        
        <div className="text-center p-3 bg-muted/30 rounded-lg">
          <div className="text-lg font-bold text-foreground">
            {availableFractions}
          </div>
          <div className="text-xs text-muted-foreground">Available</div>
        </div>
        
        <div className="text-center p-3 bg-muted/30 rounded-lg">
          <div className="text-lg font-bold text-foreground">
            {totalFractions}
          </div>
          <div className="text-xs text-muted-foreground">Total Supply</div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="flex items-center justify-between pt-2 border-t">
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Target className="w-4 h-4" />
            <span>Min: {minimumInvestment} fraction{minimumInvestment > 1 ? 's' : ''}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>Target: {targetCompletion}</span>
          </div>
        </div>
      </div>

      {/* Investment Alert */}
      {availableFractions <= 10 && availableFractions > 0 && (
        <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-orange-800">
              Only {availableFractions} fractions remaining!
            </span>
          </div>
        </div>
      )}

      {availableFractions === 0 && (
        <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span className="text-sm font-medium text-green-800">
              Fully Subscribed - Check marketplace for resale opportunities
            </span>
          </div>
        </div>
      )}
    </div>
  );
}