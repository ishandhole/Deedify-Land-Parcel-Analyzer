import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Sidebar } from './sidebar';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  PieChart, 
  Activity,
  Wallet,
  MapPin,
  Calendar,
  ExternalLink,
  Download
} from 'lucide-react';
import type { Page } from '../App';

interface DashboardProps {
  onNavigate: (page: Page) => void;
}

interface Holding {
  id: string;
  propertyTitle: string;
  propertyLocation: string;
  propertyImage: string;
  category: string;
  fractionsOwned: number;
  totalFractions: number;
  purchasePrice: number;
  currentValue: number;
  valueChange: number;
  nftTokenId: string;
  purchaseDate: string;
}

interface Transaction {
  id: string;
  type: 'buy' | 'sell';
  propertyTitle: string;
  fractions: number;
  price: number;
  date: string;
  status: 'completed' | 'pending' | 'failed';
  txHash?: string;
}

const mockHoldings: Holding[] = [
  {
    id: '1',
    propertyTitle: 'Premium Agricultural Plot A-17',
    propertyLocation: 'Pune, Maharashtra',
    propertyImage: 'https://images.unsplash.com/photo-1681999735639-da9eafbb385f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBsYW5kJTIwZmFybSUyMHBsb3R8ZW58MXx8fHwxNzU4MDQ3MDcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Agricultural',
    fractionsOwned: 10,
    totalFractions: 100,
    purchasePrice: 120000,
    currentValue: 135000,
    valueChange: 12.5,
    nftTokenId: 'DEED-A17-001',
    purchaseDate: '2025-01-10'
  },
  {
    id: '2',
    propertyTitle: 'Commercial Development Site B-23',
    propertyLocation: 'Gurgaon, Haryana',
    propertyImage: 'https://images.unsplash.com/photo-1685266325930-ffe4937f6eb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwbGFuZCUyMHBsb3QlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NTgwNDcwNzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Commercial',
    fractionsOwned: 5,
    totalFractions: 100,
    purchasePrice: 160000,
    currentValue: 176000,
    valueChange: 10.0,
    nftTokenId: 'DEED-B23-002',
    purchaseDate: '2025-01-08'
  },
  {
    id: '3',
    propertyTitle: 'Urban Development Plot C-45',
    propertyLocation: 'Hyderabad, Telangana',
    propertyImage: 'https://images.unsplash.com/photo-1638969992327-8f7740b8c859?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGxhbmQlMjBkZXZlbG9wbWVudCUyMHNpdGV8ZW58MXx8fHwxNzU4MDQ3MDc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Residential',
    fractionsOwned: 8,
    totalFractions: 100,
    purchasePrice: 192000,
    currentValue: 182400,
    valueChange: -5.0,
    nftTokenId: 'DEED-C45-003',
    purchaseDate: '2025-01-05'
  }
];

const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'buy',
    propertyTitle: 'Premium Agricultural Plot A-17',
    fractions: 10,
    price: 120000,
    date: '2025-01-10',
    status: 'completed',
    txHash: '0x742d35Cc6635C0532925a3b8F20d8E4c6a5a4e45'
  },
  {
    id: '2',
    type: 'buy',
    propertyTitle: 'Commercial Development Site B-23',
    fractions: 5,
    price: 160000,
    date: '2025-01-08',
    status: 'completed',
    txHash: '0x9a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b'
  },
  {
    id: '3',
    type: 'sell',
    propertyTitle: 'Urban Development Plot C-45',
    fractions: 2,
    price: 48000,
    date: '2025-01-15',
    status: 'pending'
  }
];

export function Dashboard({ onNavigate }: DashboardProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const totalInvestment = mockHoldings.reduce((sum, holding) => sum + holding.purchasePrice, 0);
  const totalCurrentValue = mockHoldings.reduce((sum, holding) => sum + holding.currentValue, 0);
  const totalGainLoss = totalCurrentValue - totalInvestment;
  const totalGainLossPercentage = (totalGainLoss / totalInvestment) * 100;

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Agricultural': return '#27AE60';
      case 'Commercial': return '#2F80ED';
      case 'Residential': return '#F39C12';
      case 'Industrial': return '#9B59B6';
      default: return '#95A5A6';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="flex h-screen bg-background">
      <Sidebar 
        currentPage="dashboard" 
        onNavigate={onNavigate} 
        collapsed={sidebarCollapsed}
      />
      
      <div className="flex-1 overflow-auto">
        <div className="container mx-auto p-6">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">
              Portfolio <span style={{ color: '#27AE60' }}>Dashboard</span>
            </h1>
            <p className="text-muted-foreground">
              Track your land investments and portfolio performance
            </p>
          </div>

          {/* Portfolio Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Investment</p>
                    <p className="text-2xl font-bold">₹{(totalInvestment / 100000).toFixed(1)}L</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Current Value</p>
                    <p className="text-2xl font-bold">₹{(totalCurrentValue / 100000).toFixed(1)}L</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                    <Wallet className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Gain/Loss</p>
                    <p className={`text-2xl font-bold ${totalGainLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {totalGainLoss >= 0 ? '+' : ''}₹{Math.abs(totalGainLoss).toLocaleString()}
                    </p>
                  </div>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${totalGainLoss >= 0 ? 'bg-green-100' : 'bg-red-100'}`}>
                    {totalGainLoss >= 0 ? (
                      <TrendingUp className="w-6 h-6 text-green-600" />
                    ) : (
                      <TrendingDown className="w-6 h-6 text-red-600" />
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Properties</p>
                    <p className="text-2xl font-bold">{mockHoldings.length}</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                    <PieChart className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Holdings</TabsTrigger>
              <TabsTrigger value="transactions">Transactions</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Wallet className="w-5 h-5 mr-2" />
                    My Holdings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockHoldings.map((holding) => (
                      <div key={holding.id} className="flex items-center space-x-4 p-4 border rounded-lg hover:shadow-md transition-shadow">
                        <ImageWithFallback
                          src={holding.propertyImage}
                          alt={holding.propertyTitle}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className="font-semibold truncate">{holding.propertyTitle}</h3>
                            <Badge 
                              style={{ backgroundColor: getCategoryColor(holding.category) }}
                              className="text-white text-xs"
                            >
                              {holding.category}
                            </Badge>
                          </div>
                          <div className="flex items-center text-sm text-muted-foreground mb-2">
                            <MapPin className="w-3 h-3 mr-1" />
                            {holding.propertyLocation}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {holding.fractionsOwned} of {holding.totalFractions} fractions • {holding.nftTokenId}
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="font-semibold">₹{holding.currentValue.toLocaleString()}</div>
                          <div className={`text-sm flex items-center ${holding.valueChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {holding.valueChange >= 0 ? (
                              <TrendingUp className="w-3 h-3 mr-1" />
                            ) : (
                              <TrendingDown className="w-3 h-3 mr-1" />
                            )}
                            {holding.valueChange >= 0 ? '+' : ''}{holding.valueChange.toFixed(1)}%
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Cost: ₹{holding.purchasePrice.toLocaleString()}
                          </div>
                        </div>

                        <div className="flex flex-col space-y-2">
                          <Button size="sm" variant="outline">
                            View Details
                          </Button>
                          <Button size="sm" style={{ backgroundColor: '#27AE60' }} className="text-white">
                            Sell Fractions
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="transactions" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Activity className="w-5 h-5 mr-2" />
                    Transaction History
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Type</TableHead>
                        <TableHead>Property</TableHead>
                        <TableHead>Fractions</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockTransactions.map((transaction) => (
                        <TableRow key={transaction.id}>
                          <TableCell>
                            <Badge variant={transaction.type === 'buy' ? 'default' : 'secondary'}>
                              {transaction.type.toUpperCase()}
                            </Badge>
                          </TableCell>
                          <TableCell className="font-medium">
                            {transaction.propertyTitle}
                          </TableCell>
                          <TableCell>{transaction.fractions}</TableCell>
                          <TableCell>₹{transaction.price.toLocaleString()}</TableCell>
                          <TableCell>
                            <div className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1 text-muted-foreground" />
                              {new Date(transaction.date).toLocaleDateString()}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(transaction.status)}>
                              {transaction.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              {transaction.txHash && (
                                <Button size="sm" variant="outline">
                                  <ExternalLink className="w-3 h-3" />
                                </Button>
                              )}
                              <Button size="sm" variant="outline">
                                <Download className="w-3 h-3" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Portfolio Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {['Agricultural', 'Commercial', 'Residential'].map((category, index) => {
                        const categoryHoldings = mockHoldings.filter(h => h.category === category);
                        const categoryValue = categoryHoldings.reduce((sum, h) => sum + h.currentValue, 0);
                        const percentage = (categoryValue / totalCurrentValue) * 100;
                        
                        return (
                          <div key={category} className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div 
                                className="w-4 h-4 rounded"
                                style={{ backgroundColor: getCategoryColor(category) }}
                              />
                              <span className="font-medium">{category}</span>
                            </div>
                            <div className="text-right">
                              <div className="font-semibold">₹{categoryValue.toLocaleString()}</div>
                              <div className="text-sm text-muted-foreground">{percentage.toFixed(1)}%</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Performance Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span>Total Return</span>
                        <span className={`font-semibold ${totalGainLossPercentage >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {totalGainLossPercentage >= 0 ? '+' : ''}{totalGainLossPercentage.toFixed(2)}%
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Best Performer</span>
                        <span className="font-semibold text-green-600">+12.5%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Total Fractions</span>
                        <span className="font-semibold">{mockHoldings.reduce((sum, h) => sum + h.fractionsOwned, 0)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Avg. Hold Period</span>
                        <span className="font-semibold">8 days</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}