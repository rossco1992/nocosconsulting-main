import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    content: "+1 (555) 123-4567",
    description: "Mon-Fri 9am-6pm EST"
  },
  {
    icon: Mail,
    title: "Email",
    content: "contact@consultpro.com",
    description: "We'll respond within 24 hours"
  },
  {
    icon: MapPin,
    title: "Office",
    content: "123 Business Plaza, Suite 456",
    description: "New York, NY 10001"
  },
  {
    icon: Clock,
    title: "Consultation",
    content: "Free 30-minute session",
    description: "Book your strategy call today"
  }
];

export function Contact() {
  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="px-4 py-2">Get Started</Badge>
          <h2 className="text-3xl md:text-4xl">Ready to Transform Your Business?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Let's discuss how we can help you achieve your business goals. Schedule a consultation or get in touch with our team.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl mb-4">Let's Start the Conversation</h3>
              <p className="text-muted-foreground mb-6">
                Whether you're looking to optimize operations, drive growth, or navigate change, 
                our team is here to help. Contact us today for a free consultation.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <Card key={index} className="border-0 bg-muted/30">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <info.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium mb-1">{info.title}</h4>
                        <p className="text-sm mb-1">{info.content}</p>
                        <p className="text-xs text-muted-foreground">{info.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1542744094-24638eff58bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHN0cmF0ZWd5JTIwY29uc3VsdGluZ3xlbnwxfHx8fDE3NTUyMDAwNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Business strategy consultation"
                className="rounded-2xl w-full h-[200px] object-cover"
              />
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Send us a Message</CardTitle>
              <CardDescription>
                Fill out the form below and we'll get back to you within 24 hours.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm mb-2">First Name</label>
                  <Input id="firstName" placeholder="John" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm mb-2">Last Name</label>
                  <Input id="lastName" placeholder="Doe" />
                </div>
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm mb-2">Email</label>
                <Input id="email" type="email" placeholder="john@company.com" />
              </div>
              
              <div>
                <label htmlFor="company" className="block text-sm mb-2">Company</label>
                <Input id="company" placeholder="Your Company" />
              </div>
              
              <div>
                <label htmlFor="service" className="block text-sm mb-2">Service Interest</label>
                <Input id="service" placeholder="e.g., Strategic Planning, Digital Transformation" />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm mb-2">Message</label>
                <Textarea 
                  id="message" 
                  placeholder="Tell us about your business challenges and goals..."
                  rows={4}
                />
              </div>
              
              <Button className="w-full">
                Send Message
              </Button>
              
              <p className="text-xs text-muted-foreground text-center">
                By submitting this form, you agree to our privacy policy and terms of service.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}