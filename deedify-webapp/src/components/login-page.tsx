import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { InputOTP, InputOTPGroup, InputOTPSlot } from './ui/input-otp';
import { ArrowLeft, Wallet, Mail } from 'lucide-react';
import type { Page } from '../App';

interface LoginPageProps {
  onNavigate: (page: Page) => void;
  onAuth: (authenticated: boolean) => void;
}

export function LoginPage({ onNavigate, onAuth }: LoginPageProps) {
  const [loginMethod, setLoginMethod] = useState<'choice' | 'email' | 'wallet' | 'otp'>('choice');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otpValue, setOtpValue] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Redirect to OTP verification
    setLoginMethod('otp');
  };

  const handleOTPVerification = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpValue.length === 6) {
      onAuth(true);
      onNavigate('dashboard');
    }
  };

  const handleWalletConnect = () => {
    // Placeholder for wallet connection logic
    // In real implementation, this would connect to Phantom/Backpack
    onAuth(true);
    onNavigate('dashboard');
  };

  const handleGoogleLogin = () => {
    // Placeholder for Google OAuth
    onAuth(true);
    onNavigate('dashboard');
  };

  const renderChoice = () => (
    <div className="space-y-4">
      <Button
        onClick={handleGoogleLogin}
        variant="outline"
        className="w-full h-12 text-base"
      >
        <div className="flex items-center space-x-3">
          <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs">G</div>
          <span>Continue with Google</span>
        </div>
      </Button>

      <Button
        onClick={() => setLoginMethod('wallet')}
        variant="outline"
        className="w-full h-12 text-base"
        style={{ borderColor: '#2F80ED', color: '#2F80ED' }}
      >
        <Wallet className="w-5 h-5 mr-3" />
        Connect Solana Wallet
      </Button>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <Separator className="w-full" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">Or</span>
        </div>
      </div>

      <Button
        onClick={() => setLoginMethod('email')}
        variant="outline"
        className="w-full h-12 text-base"
      >
        <Mail className="w-5 h-5 mr-3" />
        Continue with Email
      </Button>
    </div>
  );

  const renderEmailForm = () => (
    <form onSubmit={handleEmailLogin} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>
      <Button 
        type="submit" 
        className="w-full h-12"
        style={{ backgroundColor: '#27AE60' }}
      >
        {isSignUp ? 'Create Account' : 'Sign In'}
      </Button>
      <div className="text-center">
        <button
          type="button"
          onClick={() => setIsSignUp(!isSignUp)}
          className="text-sm text-muted-foreground hover:underline"
        >
          {isSignUp ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
        </button>
      </div>
    </form>
  );

  const renderWallet = () => (
    <div className="space-y-6 text-center">
      <div className="space-y-4">
        <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center" style={{ backgroundColor: '#2F80ED' }}>
          <Wallet className="w-8 h-8 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold">Connect Your Wallet</h3>
          <p className="text-muted-foreground">Choose your preferred Solana wallet to continue</p>
        </div>
      </div>

      <div className="space-y-3">
        <Button
          onClick={handleWalletConnect}
          className="w-full h-12"
          style={{ backgroundColor: '#2F80ED' }}
        >
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 bg-purple-600 rounded-full"></div>
            <span>Connect Phantom Wallet</span>
          </div>
        </Button>
        <Button
          onClick={handleWalletConnect}
          variant="outline"
          className="w-full h-12"
        >
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 bg-orange-500 rounded-full"></div>
            <span>Connect Backpack Wallet</span>
          </div>
        </Button>
      </div>
    </div>
  );

  const renderOTP = () => (
    <form onSubmit={handleOTPVerification} className="space-y-6 text-center">
      <div className="space-y-2">
        <h3 className="text-lg font-semibold">Verify Your Email</h3>
        <p className="text-muted-foreground">
          We've sent a 6-digit code to {email}
        </p>
      </div>

      <div className="flex justify-center">
        <InputOTP 
          maxLength={6} 
          value={otpValue} 
          onChange={setOtpValue}
        >
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      </div>

      <Button 
        type="submit" 
        className="w-full h-12"
        style={{ backgroundColor: '#27AE60' }}
        disabled={otpValue.length !== 6}
      >
        Verify & Continue
      </Button>

      <div className="text-center">
        <button
          type="button"
          className="text-sm text-muted-foreground hover:underline"
        >
          Didn't receive the code? Resend
        </button>
      </div>
    </form>
  );

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-muted/30">
      <div className="w-full max-w-md">
        <Card className="shadow-xl">
          <CardHeader className="text-center space-y-4">
            <div className="flex items-center justify-center space-x-2">
              <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: '#27AE60' }}>
                <div className="w-full h-full flex items-center justify-center text-white font-semibold">D</div>
              </div>
              <span className="text-xl font-semibold">Deedify</span>
            </div>
            <CardTitle>
              {loginMethod === 'choice' && (isSignUp ? 'Create Account' : 'Welcome Back')}
              {loginMethod === 'email' && (isSignUp ? 'Create Account' : 'Sign In')}
              {loginMethod === 'wallet' && 'Connect Wallet'}
              {loginMethod === 'otp' && 'Two-Factor Authentication'}
            </CardTitle>
            <CardDescription>
              {loginMethod === 'choice' && 'Choose how you\'d like to access your account'}
              {loginMethod === 'email' && 'Enter your credentials to continue'}
              {loginMethod === 'wallet' && 'Connect your Solana wallet to get started'}
              {loginMethod === 'otp' && 'Enter the verification code sent to your email'}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {loginMethod !== 'choice' && (
              <Button
                variant="ghost"
                onClick={() => setLoginMethod('choice')}
                className="w-full justify-start p-0 h-auto text-muted-foreground hover:text-foreground"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to login options
              </Button>
            )}

            {loginMethod === 'choice' && renderChoice()}
            {loginMethod === 'email' && renderEmailForm()}
            {loginMethod === 'wallet' && renderWallet()}
            {loginMethod === 'otp' && renderOTP()}
          </CardContent>
        </Card>

        <div className="text-center mt-6">
          <button
            onClick={() => onNavigate('landing')}
            className="text-sm text-muted-foreground hover:underline"
          >
            Back to homepage
          </button>
        </div>
      </div>
    </div>
  );
}