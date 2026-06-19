import { ArrowRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/ey-hero-main.jpg';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="EY Professional Consulting" 
          className="w-full h-full object-cover opacity-30 scale-100 hover:scale-105 transition-transform duration-700 ease-in-out"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent transition-all duration-500"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-up transition-all duration-500 ease-in-out">
            <div className="space-y-4">
              <h1 className="heading-xl text-primary-foreground hover:scale-105 transition-transform duration-500">
                Building a better
                <span className="block gradient-text-yellow hover:brightness-125 transition-all duration-500">
                  working world
                </span>
              </h1>
              <p className="body-lg text-muted-foreground max-w-2xl hover:text-primary-foreground transition-colors duration-300">
                We help you achieve your ambitions by making business work better. 
                From assurance to consulting, from tax to transactions — we deliver 
                exceptional service that builds trust and confidence in the capital markets.
              </p>
            </div>
            
            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg" 
                className="bg-ey-yellow hover:bg-ey-yellow-dark text-primary font-semibold group transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
              >
                Explore our services
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              
              <Button 
                size="lg"
                className="bg-black text-white border-none hover:bg-gray-900 transition-all duration-300 transform hover:scale-105 hover:shadow-lg group"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch our story
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-ey-yellow/20">
              {[
                { value: "700k+", label: "People worldwide" },
                { value: "150+", label: "Countries served" },
                { value: "#1", label: "Global consulting" }
              ].map((stat, idx) => (
                <div 
                  key={idx} 
                  className="text-center lg:text-left transition-all duration-300 transform hover:scale-110"
                >
                  <div className="text-2xl font-bold text-ey-yellow">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Placeholder for extra content */}
          <div className="hidden lg:block"></div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-ey-yellow rounded-full flex justify-center items-start">
          <div className="w-1 h-3 bg-ey-yellow rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
