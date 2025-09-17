import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Plane, Bell, ChevronDown } from "lucide-react";
import { currentUser } from "@/lib/types";

export default function Navigation() {
  const [location] = useLocation();

  return (
    <nav className="bg-card border-b border-border shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="flex items-center space-x-2" data-testid="link-home">
              <Plane className="text-primary text-2xl" />
              <span className="text-xl font-bold text-foreground">SkyBook</span>
            </Link>
            <nav className="hidden md:flex space-x-6">
              <Link 
                href="/" 
                className={`${location === '/' ? 'text-primary' : 'text-muted-foreground hover:text-primary'} transition-colors`}
                data-testid="link-book-flight"
              >
                Book Flight
              </Link>
              <Link 
                href="/bookings" 
                className={`${location === '/bookings' ? 'text-primary' : 'text-muted-foreground hover:text-primary'} transition-colors`}
                data-testid="link-my-bookings"
              >
                My Bookings
              </Link>
              <Link 
                href="/admin" 
                className={`${location === '/admin' ? 'text-primary' : 'text-muted-foreground hover:text-primary'} transition-colors`}
                data-testid="link-admin"
              >
                Admin
              </Link>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" data-testid="button-notifications">
              <Bell className="h-5 w-5 text-muted-foreground" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-2" data-testid="button-user-menu">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <span className="hidden md:inline text-sm font-medium" data-testid="text-username">
                    {currentUser.name}
                  </span>
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem data-testid="button-profile">Profile</DropdownMenuItem>
                <DropdownMenuItem data-testid="button-settings">Settings</DropdownMenuItem>
                <DropdownMenuItem data-testid="button-logout">Logout</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
}
