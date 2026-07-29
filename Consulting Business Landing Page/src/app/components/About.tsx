import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const stats = [
  { number: "15+", label: "Years of Experience" },
  { number: "500+", label: "Projects Completed" },
  { number: "98%", label: "Client Satisfaction" },
  { number: "50+", label: "Team Members" }
];

const values = [
  {
    title: "Excellence",
    description: "We deliver exceptional results by maintaining the highest standards in everything we do."
  },
  {
    title: "Innovation",
    description: "We embrace cutting-edge solutions and creative thinking to solve complex challenges."
  },
  {
    title: "Integrity",
    description: "We build trust through transparency, honesty, and ethical business practices."
  },
  {
    title: "Partnership",
    description: "We work closely with clients as true partners in their success journey."
  }
];

export function About() {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="outline" className="px-4 py-2">About ConsultPro</Badge>
              <h2 className="text-3xl md:text-4xl">
                Trusted Partners in Your Business Success
              </h2>
              <p className="text-lg text-muted-foreground">
                With over 15 years of experience, ConsultPro has been at the forefront of business 
                transformation, helping companies across industries achieve sustainable growth and 
                operational excellence.
              </p>
              <p className="text-muted-foreground">
                Our team of seasoned consultants brings deep industry knowledge, proven methodologies, 
                and a passion for driving results. We don't just provide recommendations – we partner 
                with you to implement solutions that create lasting impact.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl text-primary mb-1">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1690264421892-46e3af5c3455?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjB0ZWFtJTIwY29sbGFib3JhdGlvbnxlbnwxfHx8fDE3NTUyNzIwMzN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Team collaboration"
                className="rounded-2xl shadow-lg w-full h-[300px] object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map((value, index) => (
                <Card key={index} className="border-0 bg-muted/30">
                  <CardContent className="p-4">
                    <h4 className="mb-2">{value.title}</h4>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}