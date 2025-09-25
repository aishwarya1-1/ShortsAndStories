import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, Mail, Instagram } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ContactFormProps {
  className?: string;
}

export default function ContactForm({ className = "" }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      const result = await response.json();
      
      if (result.success) {
        toast({
          title: "Message sent!",
          description: result.message,
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        toast({
          title: "Sending failed",
          description: result.message,
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Contact form submission error:', error);
      toast({
        title: "Network error",
        description: "Please check your connection and try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickContact = (type: string) => {
    console.log(`Quick contact clicked: ${type}`);
    // todo: remove mock functionality - open respective contact methods
  };

  return (
    <section className={`py-24 px-4 sm:px-6 lg:px-8 bg-muted/30 ${className}`}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-foreground mb-4" data-testid="text-contact-title">
            Let's Create Magic Together
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-contact-subtitle">
            Ready to tell your love story? Get in touch and let's start planning your perfect wedding photography experience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-2xl font-light" data-testid="text-form-title">Send us a message</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="text-sm font-medium text-muted-foreground mb-2 block">
                      Your Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      data-testid="input-name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-sm font-medium text-muted-foreground mb-2 block">
                      Email Address *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter your email"
                      data-testid="input-email"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="message" className="text-sm font-medium text-muted-foreground mb-2 block">
                    Your Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your wedding plans, preferred dates, and any specific requirements..."
                    rows={6}
                    data-testid="textarea-message"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full"
                  data-testid="button-submit"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Quick Contact Options */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-light" data-testid="text-quick-contact-title">
                  Quick Connect
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* WhatsApp */}
                <Button
                  variant="outline"
                  onClick={() => handleQuickContact('whatsapp')}
                  className="w-full justify-start gap-3"
                  data-testid="button-whatsapp"
                >
                  <MessageSquare className="h-5 w-5 text-green-600" />
                  WhatsApp Chat
                </Button>

                {/* Email */}
                <Button
                  variant="outline"
                  onClick={() => handleQuickContact('email')}
                  className="w-full justify-start gap-3"
                  data-testid="button-email"
                >
                  <Mail className="h-5 w-5 text-blue-600" />
                  Direct Email
                </Button>

                {/* Instagram */}
                <Button
                  variant="outline"
                  onClick={() => handleQuickContact('instagram')}
                  className="w-full justify-start gap-3"
                  data-testid="button-instagram"
                >
                  <Instagram className="h-5 w-5 text-pink-600" />
                  Instagram DM
                </Button>
              </CardContent>
            </Card>

            {/* Contact Info */}
            <Card>
              <CardContent className="pt-6">
                <div className="text-center space-y-3">
                  <h3 className="font-medium text-foreground" data-testid="text-response-title">
                    Response Time
                  </h3>
                  <p className="text-sm text-muted-foreground" data-testid="text-response-time">
                    We typically respond within 24 hours
                  </p>
                  <div className="pt-4 border-t">
                    <p className="text-xs text-muted-foreground" data-testid="text-availability">
                      Available for weddings across India
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}