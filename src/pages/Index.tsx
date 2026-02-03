import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  Library, 
  BookOpen, 
  Users, 
  Shield, 
  Clock,
  ArrowRight,
  CheckCircle,
  BarChart3
} from 'lucide-react';

const features = [
  {
    icon: BookOpen,
    title: 'Book Management',
    description: 'Add, edit, and organize your entire book collection with ease.',
  },
  {
    icon: Users,
    title: 'User Roles',
    description: 'Admin, Librarian, and Student roles with specific permissions.',
  },
  {
    icon: Clock,
    title: 'Due Date Tracking',
    description: 'Automatic due date calculation and overdue notifications.',
  },
  {
    icon: BarChart3,
    title: 'Fine Calculation',
    description: 'Automated fine calculation for overdue books.',
  },
  {
    icon: Shield,
    title: 'Secure Access',
    description: 'Role-based access control for all features.',
  },
];

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg gradient-gold">
              <Library className="h-6 w-6 text-secondary-foreground" />
            </div>
            <span className="font-display text-xl font-bold">LibraryMS</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link to="/register">
              <Button className="gradient-gold text-secondary-foreground">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-6 animate-fade-in">
            <CheckCircle className="h-4 w-4" />
            Complete Library Management Solution
          </div>
          
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 animate-slide-up">
            Manage Your Library
            <span className="block text-secondary">With Elegance</span>
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 animate-slide-up">
            A modern, full-featured library management system with book tracking, 
            user management, fine calculation, and beautiful dashboards.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up">
            <Link to="/register">
              <Button size="lg" className="gradient-gold text-secondary-foreground shadow-gold">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="outline">
                View Demo
              </Button>
            </Link>
          </div>

          {/* Demo credentials */}
          <div className="mt-8 p-4 rounded-lg bg-muted/50 border inline-block animate-fade-in">
            <p className="text-sm text-muted-foreground mb-2">Quick Demo Access:</p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <code className="px-2 py-1 rounded bg-background">admin@library.com</code>
              <code className="px-2 py-1 rounded bg-background">librarian@library.com</code>
              <code className="px-2 py-1 rounded bg-background">student@library.com</code>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Password: [role]123</p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-foreground mb-4">
              Everything You Need
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A complete solution for managing your library, from book inventory to user management.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div 
                  key={feature.title}
                  className="p-6 rounded-xl bg-card border shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="p-3 rounded-lg gradient-primary inline-block mb-4">
                    <Icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 gradient-hero">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-primary-foreground mb-4">
            Ready to Transform Your Library?
          </h2>
          <p className="text-primary-foreground/80 mb-8">
            Join thousands of libraries using our platform to manage their collections efficiently.
          </p>
          <Link to="/register">
            <Button size="lg" className="gradient-gold text-secondary-foreground shadow-gold">
              Get Started Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded gradient-gold">
              <Library className="h-4 w-4 text-secondary-foreground" />
            </div>
            <span className="font-display font-semibold">LibraryMS</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 LibraryMS. Built for modern libraries.
          </p>
        </div>
      </footer>
    </div>
  );
}
