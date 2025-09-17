import Navigation from "@/components/navigation";
import FlightSearchForm from "@/components/flight-search-form";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section with Flight Search */}
      <section className="relative py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-primary/70 hero-background" />
        <div className="relative max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Your Journey Starts Here
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Find and book the best flights worldwide with our advanced search system
            </p>
          </div>

          <FlightSearchForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-lg font-bold">SkyBook</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Your trusted partner for seamless flight booking experiences worldwide.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2 text-sm">
                <a href="#search" className="text-muted-foreground hover:text-primary transition-colors block">Book Flight</a>
                <a href="#bookings" className="text-muted-foreground hover:text-primary transition-colors block">My Bookings</a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors block">Flight Status</a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors block">Check-in</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <div className="space-y-2 text-sm">
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors block">Contact Us</a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors block">FAQ</a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors block">Travel Insurance</a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors block">Baggage Info</a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect With Us</h4>
              <div className="text-sm text-muted-foreground">
                <p>24/7 Customer Support</p>
                <p className="font-semibold">1-800-SKYBOOK</p>
              </div>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center">
            <div className="text-sm text-muted-foreground">
              © 2024 SkyBook. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm text-muted-foreground mt-4 md:mt-0">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
