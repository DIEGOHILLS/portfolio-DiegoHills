import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const [showAll, setShowAll] = useState(false);

  const projects = [
    {
      title: "ShopSmart AI – Smart Fullstack E-Commerce Store",
      description:
        "A next-gen e-commerce platform that personalizes shopping using AI-driven product recommendations. Users can browse products, manage their shopping cart, and complete secure payments. Features include user authentication, inventory management, and personalized suggestions based on user behavior.",
      technologies: [
        "React",
        "Spring Boot / Node.js",
        "MongoDB / PostgreSQL",
        "JWT auth",
        "Stripe/PayPal API",
        "AI recommendation API"
      ],
      status: "Live",
      type: "Web Application"
    },
    {
      title: "FitTrack Pro – Gamified Fitness & Health Dashboard",
      description:
        "Track workouts, calories, and progress with a gamified experience. Users earn achievements, join challenges, and share progress socially. Includes interactive charts and personalized dashboards.",
      technologies: [
        "React",
        "Node.js / Spring Boot",
        "MongoDB / PostgreSQL",
        "Chart.js",
        "Gamification logic"
      ],
      status: "In Development",
      type: "SaaS Platform"
    },
    {
      title: "ChatterBox Secure – Encrypted Social Chat App",
      description:
        "Real-time chat platform with end-to-end encryption, friend system, and file sharing. Features JWT authentication, secure messaging, and scalable architecture for multiple concurrent users.",
      technologies: [
        "MERN stack",
        "Socket.io",
        "JWT auth",
        "End-to-End Encryption"
      ],
      status: "Live",
      type: "AI Application"
    },
    {
      title: "CloudDeploy Multi – Cloud-Ready Fullstack App",
      description:
        "Demonstrates deploying a fullstack app across multiple cloud platforms. Includes Docker containerization, optional Kubernetes orchestration, auto-scaling, and monitoring. Highlights modern DevOps practices and cloud deployment skills.",
      technologies: [
        "React / Node.js / Spring Boot",
        "MongoDB / PostgreSQL",
        "AWS / GCP / Azure",
        "Docker",
        "Kubernetes (optional)"
      ],
      status: "Live",
      type: "DevOps Project"
    },
    {
      title: "TestMaster AI – Automated Testing & Quality Suite",
      description:
        "End-to-end web app testing suite with visual regression testing and AI-assisted bug detection. Integrates with CI/CD pipelines to ensure application reliability and code quality.",
      technologies: [
        "Selenium",
        "Java / JavaScript",
        "CI/CD tools",
        "AI testing libraries"
      ],
      status: "In Development",
      type: "Testing Suite"
    }
  ];

  const displayedProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A selection of projects that showcase my technical skills and problem-solving approach.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedProjects.map((project, index) => (
            <Card 
              key={index} 
              className="glass-card hover:scale-105 transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-accent/20 to-transparent"></div>
              
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge 
                    variant={project.status === "Live" ? "default" : "secondary"}
                    className="text-xs"
                  >
                    {project.status}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {project.type}
                  </Badge>
                </div>
                <CardTitle className="text-xl font-semibold group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-1">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge 
                      key={techIndex} 
                      variant="secondary" 
                      className="text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Github className="h-4 w-4 mr-2" />
                    Code
                  </Button>
                  <Button variant="hero" size="sm" className="flex-1">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          {!showAll && projects.length > 3 && (
            <Button variant="outline" size="lg" onClick={() => setShowAll(true)}>
              View All Projects
            </Button>
          )}
          {showAll && projects.length > 3 && (
            <Button variant="secondary" size="lg" onClick={() => setShowAll(false)}>
              Collapse Projects
            </Button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;