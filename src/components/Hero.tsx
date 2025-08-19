import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="block text-foreground">Diego</span>
            <span className="block gradient-text">Hills</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-4 animate-slide-in-left">
            Full Stack Developer
          </p>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed animate-slide-in-right">
            Based in Johannesburg, South Africa. Crafting exceptional digital experiences 
            with modern technologies and passionate about creating solutions that make a difference.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-scale-in">
            <Button 
              variant="hero" 
              size="lg" 
              className="min-w-[160px]"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View My Work
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="min-w-[160px]"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Contact Me
            </Button>
          </div>
          
          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-12 animate-fade-in">
            <Button 
              variant="ghost" 
              size="icon" 
              className="hover:text-primary transition-colors"
              asChild
            >
              <a href="https://github.com/DIEGOHILLS" target="_blank" rel="noopener noreferrer">
                <Github className="h-6 w-6" />
              </a>
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="hover:text-primary transition-colors"
              asChild
            >
              <a href="https://www.linkedin.com/in/diego-ahmed-hills-876325208/" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-6 w-6" />
              </a>
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="hover:text-primary transition-colors"
              asChild
            >
              <a href="https://wa.me/27740512319" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-6 w-6" />
              </a>
            </Button>
            <Button 
  variant="ghost" 
  size="icon" 
  className="hover:text-primary transition-colors"
  asChild
>
  <a
    href="https://mail.google.com/mail/?view=cm&fs=1&to=hillsdiego33@gmail.com"
    target="_blank"
    rel="noopener noreferrer"
  >
    <Mail className="h-6 w-6" />
  </a>
</Button>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="h-6 w-6 text-muted-foreground" />
        </div>
      </div>
    </section>
  );
};

export default Hero;