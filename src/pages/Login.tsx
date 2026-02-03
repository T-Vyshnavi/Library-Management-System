import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Library, BookOpen, ArrowRight, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        toast.success('Welcome back!');
        navigate('/dashboard');
      } else {
        toast.error('Invalid email or password');
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const demoLogin = async (role: 'admin' | 'librarian' | 'student') => {
    const credentials = {
      admin: { email: 'admin@library.com', password: 'admin123' },
      librarian: { email: 'librarian@library.com', password: 'librarian123' },
      student: { email: 'student@library.com', password: 'student123' },
    };

    setEmail(credentials[role].email);
    setPassword(credentials[role].password);
    setIsLoading(true);

    const success = await login(credentials[role].email, credentials[role].password);
    if (success) {
      toast.success(`Logged in as ${role}`);
      navigate('/dashboard');
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side - Hero */}
      <div className="hidden lg:flex lg:w-1/2 gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-secondary blur-3xl" />
          <div className="absolute bottom-40 right-20 w-96 h-96 rounded-full bg-secondary blur-3xl" />
        </div>
        
        <div className="relative z-10 flex flex-col justify-center px-12 lg:px-20">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 rounded-xl gradient-gold shadow-gold">
              <Library className="h-8 w-8 text-secondary-foreground" />
            </div>
            <h1 className="font-display text-3xl font-bold text-primary-foreground">LibraryMS</h1>
          </div>
          
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-primary-foreground leading-tight mb-6">
            Manage Your Library <br />
            <span className="text-secondary">Effortlessly</span>
          </h2>
          
          <p className="text-primary-foreground/80 text-lg max-w-md mb-8">
            A complete library management solution with book tracking, user management, 
            and automated fine calculation.
          </p>

          <div className="flex flex-wrap gap-4">
            {['Book Management', 'User Roles', 'Fine Tracking'].map((feature) => (
              <div key={feature} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-primary-foreground text-sm">
                <BookOpen className="h-4 w-4" />
                {feature}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="p-2 rounded-lg gradient-gold">
              <Library className="h-6 w-6 text-secondary-foreground" />
            </div>
            <h1 className="font-display text-2xl font-bold">LibraryMS</h1>
          </div>

          <Card className="shadow-xl">
            <CardHeader className="text-center">
              <CardTitle className="font-display text-2xl">Welcome Back</CardTitle>
              <CardDescription>Sign in to your account to continue</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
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
                  className="w-full gradient-gold text-secondary-foreground hover:opacity-90"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      Sign In
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-6">
                <p className="text-center text-sm text-muted-foreground mb-3">Quick Demo Access</p>
                <div className="grid grid-cols-3 gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => demoLogin('admin')}
                    disabled={isLoading}
                  >
                    Admin
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => demoLogin('librarian')}
                    disabled={isLoading}
                  >
                    Librarian
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => demoLogin('student')}
                    disabled={isLoading}
                  >
                    Student
                  </Button>
                </div>
              </div>

              <p className="mt-6 text-center text-sm text-muted-foreground">
                Don't have an account?{' '}
                <Link to="/register" className="text-primary font-medium hover:underline">
                  Sign up
                </Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
