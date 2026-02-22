import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { TrendingUp, Brain, DollarSign } from 'lucide-react';

interface ValuationData {
  low: number;
  mid: number;
  high: number;
}

interface ValuationWidgetProps {
  valuation: ValuationData;
  currentPrice?: number;
  confidence?: number;
  lastUpdated?: string;
  growthRatePercentage?: number;
  investmentRecommendation?: string;
}

export function ValuationWidget({
  valuation,
  currentPrice,
  confidence = 85,
  lastUpdated = "2 hours ago",
  growthRatePercentage,
  investmentRecommendation
}: ValuationWidgetProps) {
  const range = valuation.high - valuation.low;
  const midPosition = ((valuation.mid - valuation.low) / range) * 100;
  const currentPosition = currentPrice ? ((currentPrice - valuation.low) / range) * 100 : null;

  const formatCurrency = (amount: number) => {
    return `₹${(amount / 100000).toFixed(1)}L`;
  };

  const getConfidenceColor = (conf: number) => {
    if (conf >= 80) return '#27AE60';
    if (conf >= 60) return '#F39C12';
    return '#E74C3C';
  };

  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-lg" style={{ backgroundColor: '#27AE60' }}>
              <Brain className="w-5 h-5 text-white" />
            </div>
            <CardTitle className="text-lg">AI Valuation</CardTitle>
          </div>
          <div className="flex flex-col items-end gap-2">
            <Badge
              variant="secondary"
              style={{ backgroundColor: getConfidenceColor(confidence), color: 'white' }}
            >
              {confidence}% Confidence
            </Badge>
            {investmentRecommendation && (
              <Badge
                variant="outline"
                className={
                  investmentRecommendation.includes('Buy') ? 'border-green-500 text-green-600' :
                    investmentRecommendation.includes('Hold') ? 'border-yellow-500 text-yellow-600' :
                      'border-red-500 text-red-600'
                }
              >
                AI Suggests: {investmentRecommendation}
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Price Range Visualization */}
        <div className="space-y-4">
          <div className="relative">
            {/* Background bar */}
            <div className="h-8 bg-gradient-to-r from-red-100 via-yellow-100 to-green-100 rounded-lg relative overflow-hidden">
              {/* Mid point indicator */}
              <div
                className="absolute top-0 w-1 h-full bg-gray-600 z-10"
                style={{ left: `${midPosition}%` }}
              />

              {/* Current price indicator */}
              {currentPosition !== null && (
                <div
                  className="absolute top-0 w-1 h-full z-20"
                  style={{
                    left: `${currentPosition}%`,
                    backgroundColor: '#2F80ED'
                  }}
                />
              )}
            </div>

            {/* Range labels */}
            <div className="flex justify-between mt-2 text-sm">
              <div className="text-left">
                <div className="font-semibold text-red-600">Low</div>
                <div>{formatCurrency(valuation.low)}</div>
              </div>
              <div className="text-center">
                <div className="font-semibold" style={{ color: '#27AE60' }}>Mid</div>
                <div>{formatCurrency(valuation.mid)}</div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-green-600">High</div>
                <div>{formatCurrency(valuation.high)}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Current vs AI Comparison */}
        {currentPrice && (
          <div className="space-y-3">
            <h4 className="font-semibold flex items-center">
              <DollarSign className="w-4 h-4 mr-2" />
              Price Analysis
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="text-sm text-muted-foreground">Current Price</div>
                <div className="font-semibold text-lg">{formatCurrency(currentPrice)}</div>
              </div>
              <div className="text-center p-3 bg-muted/50 rounded-lg">
                <div className="text-sm text-muted-foreground">AI Mid Value</div>
                <div className="font-semibold text-lg">{formatCurrency(valuation.mid)}</div>
              </div>
            </div>

            {/* Value indication */}
            <div className="text-center flex justify-center gap-4">
              {currentPrice < valuation.mid ? (
                <Badge style={{ backgroundColor: '#27AE60' }} className="text-white">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  Potential Upside: {formatCurrency(valuation.mid - currentPrice)}
                </Badge>
              ) : currentPrice > valuation.mid ? (
                <Badge variant="destructive">
                  Premium: {formatCurrency(currentPrice - valuation.mid)}
                </Badge>
              ) : (
                <Badge variant="secondary">
                  Fair Value
                </Badge>
              )}

              {growthRatePercentage && (
                <Badge variant="outline" className="border-blue-500 text-blue-600">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  Expected Growth: {growthRatePercentage}% (5 Yrs)
                </Badge>
              )}
            </div>
          </div>
        )}

        {/* Methodology */}
        <div className="space-y-3">
          <h4 className="font-semibold">Valuation Factors</h4>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm">Location Premium</span>
              <Progress value={75} className="w-24 h-2" />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Market Trends</span>
              <Progress value={60} className="w-24 h-2" />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Development Potential</span>
              <Progress value={90} className="w-24 h-2" />
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Infrastructure</span>
              <Progress value={70} className="w-24 h-2" />
            </div>
          </div>
        </div>

        {/* Update info */}
        <div className="pt-3 border-t text-center">
          <p className="text-xs text-muted-foreground">
            Last updated {lastUpdated} • Powered by Deedify AI
          </p>
        </div>
      </CardContent>
    </Card>
  );
}