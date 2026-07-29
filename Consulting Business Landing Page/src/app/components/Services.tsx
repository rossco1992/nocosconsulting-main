import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { TrendingUp, Users, Target, Zap, BarChart3, Lightbulb } from "lucide-react";

const services = [
  {
    icon: TrendingUp,
    title: "Strategic Planning",
    description: "Develop comprehensive business strategies that drive sustainable growth and competitive advantage.",
    features: ["Market Analysis", "Growth Strategy", "Competitive Intelligence", "Strategic Roadmaps"]
  },
  {
    icon: Users,
    title: "Organizational Excellence",
    description: "Optimize your team structure, processes, and culture to maximize performance and efficiency.",
    features: ["Team Optimization", "Process Improvement", "Change Management", "Culture Development"]
  },
  {
    icon: Target,
    title: "Performance Optimization",
    description: "Identify bottlenecks and implement solutions to enhance operational efficiency and productivity.",
    features: ["Operations Analysis", "KPI Development", "Performance Metrics", "Efficiency Solutions"]
  },
  {
    icon: Zap,
    title: "Digital Transformation",
    description: "Navigate the digital landscape with technology solutions that modernize your operations.",
    features: ["Technology Strategy", "Digital Tools", "Automation", "System Integration"]
  },
  {
    icon: BarChart3,
    title: "Financial Advisory",
    description: "Make informed financial decisions with expert analysis and strategic financial planning.",
    features: ["Financial Analysis", "Budget Planning", "Investment Strategy", "Risk Assessment"]
  },
  {
    icon: Lightbulb,
    title: "Innovation Consulting",
    description: "Foster innovation and creativity to stay ahead of market trends and competition.",
    features: ["Innovation Strategy", "Product Development", "Market Research", "Trend Analysis"]
  }
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="px-4 py-2">Our Services</Badge>
          <h2 className="text-3xl md:text-4xl">Comprehensive Business Solutions</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We offer a full spectrum of consulting services designed to address every aspect of your business challenges and opportunities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription className="text-base">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}