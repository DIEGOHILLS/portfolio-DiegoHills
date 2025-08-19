import { Card, CardContent } from "@/components/ui/card";
import { Mail, MapPin, MessageCircle } from "lucide-react";

const Contact = () => {
  const contactInfo = [
     {
    icon: Mail,
    label: "Email",
    value: "hillsdiego33@gmail.com",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=hillsdiego33@gmail.com"
  },
    {
      icon: MapPin,
      label: "Location",
      value: "Johannesburg, South Africa",
      href: null
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "+27 74 051 2319",
      href: "https://wa.me/27740512319"
    }
  ];

  return (
    <section id="contact" className="py-20 px-6 bg-card/20">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Let's <span className="accent-gradient-text">Connect</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-16">
            Ready to bring your ideas to life? Let's discuss how we can work together 
            to create something amazing.
          </p>
          
          {/* Contact Information */}
          <div className="max-w-2xl mx-auto space-y-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              const content = (
                <Card className="glass-card hover:shadow-lg transition-all duration-300 group">
                  <CardContent className="p-6 flex items-center justify-center space-x-4">
                    <div className="p-3 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-lg">{info.label}</p>
                      <p className="text-muted-foreground">{info.value}</p>
                    </div>
                  </CardContent>
                </Card>
              );
              
              return info.href ? (
                <a key={index} href={info.href} className="block" target="_blank" rel="noopener noreferrer">
                  {content}
                </a>
              ) : (
                <div key={index}>
                  {content}
                </div>
              );
            })}
            
            <Card className="glass-card p-6 text-center mt-8">
              <h4 className="font-semibold mb-2">Response Time</h4>
              <p className="text-muted-foreground text-sm">
                I typically respond within 24 hours. For urgent inquiries, 
                feel free to reach out via WhatsApp.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;