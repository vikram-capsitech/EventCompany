import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Send,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    eventType: "",
    guestCount: "",
    location: "",
    eventDate: "",
    message: "",
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate Indian phone number
    if (formData.phone && !/^[6-9]\d{9}$/.test(formData.phone)) {
      toast({
        title: "Invalid Phone Number",
        description: "Please enter a valid Indian phone number (10 digits starting with 6-9)",
        variant: "destructive",
      });
      return;
    }

    // TODO: Replace with actual API call
    console.log("Contact Form Data:", formData);
    
    toast({
      title: "Message Sent!",
      description: "Thank you for your inquiry. We'll get back to you soon.",
    });
    
    // Reset form
    setFormData({
      name: "",
      phone: "",
      email: "",
      eventType: "",
      guestCount: "",
      location: "",
      eventDate: "",
      message: "",
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone Numbers",
      content: (
        <div>
          <a
            href="tel:+919680490601"
            className="text-muted-foreground hover:text-primary transition-colors block"
            data-testid="contact-phone-1"
          >
            +91 96804 90601
          </a>
          <a
            href="tel:+919414135795"
            className="text-muted-foreground hover:text-primary transition-colors block"
            data-testid="contact-phone-2"
          >
            +91 94141 35795
          </a>
        </div>
      ),
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      content: (
        <a
          href="https://wa.me/919680490601"
          className="text-muted-foreground hover:text-primary transition-colors"
          data-testid="contact-whatsapp"
        >
          +91 96804 90601
        </a>
      ),
    },
    {
      icon: Mail,
      title: "Email",
      content: (
        <a
          href="mailto:info@rajpurohitevents.com"
          className="text-muted-foreground hover:text-primary transition-colors"
          data-testid="contact-email"
        >
          info@rajpurohitevents.com
        </a>
      ),
    },
    {
      icon: MapPin,
      title: "Service Areas",
      content: (
        <div className="text-muted-foreground">
          Gujarat & Rajasthan (Primary)
          <br />
          Available across India for Taste of Rajasthan
        </div>
      ),
    },
    {
      icon: Clock,
      title: "Business Hours",
      content: (
        <div className="text-muted-foreground">
          Monday - Sunday: 9:00 AM - 10:00 PM
          <br />
          Emergency: 24/7 for booked events
        </div>
      ),
    },
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Get In <span className="custom-saffron">Touch</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Ready to plan your perfect event? Contact us for a consultation and let us
            bring the authentic taste of Rajasthan to your celebration.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display text-2xl font-bold text-foreground mb-8">
              Contact Information
            </h3>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-body font-semibold text-foreground mb-2">
                      {info.title}
                    </h4>
                    {info.content}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display text-2xl font-bold text-foreground mb-8">
              Send us a Message
            </h3>
            
            <form
              onSubmit={handleSubmit}
              className="space-y-6 bg-muted rounded-xl p-8"
              data-testid="contact-form"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name" className="text-foreground font-medium">
                    Name *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    required
                    className="mt-2"
                    data-testid="input-name"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-foreground font-medium">
                    Phone *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    pattern="[6-9]\d{9}"
                    required
                    className="mt-2"
                    placeholder="10 digits starting with 6-9"
                    data-testid="input-phone"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="email" className="text-foreground font-medium">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className="mt-2"
                  data-testid="input-email"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="eventType" className="text-foreground font-medium">
                    Event Type
                  </Label>
                  <Select
                    value={formData.eventType}
                    onValueChange={(value) => handleInputChange("eventType", value)}
                  >
                    <SelectTrigger className="mt-2" data-testid="select-event-type">
                      <SelectValue placeholder="Select Event Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="wedding">Wedding</SelectItem>
                      <SelectItem value="reception">Reception</SelectItem>
                      <SelectItem value="corporate">Corporate Event</SelectItem>
                      <SelectItem value="birthday">Birthday Party</SelectItem>
                      <SelectItem value="anniversary">Anniversary</SelectItem>
                      <SelectItem value="sangeet">Sangeet</SelectItem>
                      <SelectItem value="mehndi">Mehndi</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="guestCount" className="text-foreground font-medium">
                    Guest Count
                  </Label>
                  <Input
                    id="guestCount"
                    type="number"
                    min="1"
                    value={formData.guestCount}
                    onChange={(e) => handleInputChange("guestCount", e.target.value)}
                    className="mt-2"
                    data-testid="input-guest-count"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="location" className="text-foreground font-medium">
                    City/State
                  </Label>
                  <Input
                    id="location"
                    type="text"
                    value={formData.location}
                    onChange={(e) => handleInputChange("location", e.target.value)}
                    className="mt-2"
                    data-testid="input-location"
                  />
                </div>
                <div>
                  <Label htmlFor="eventDate" className="text-foreground font-medium">
                    Event Date
                  </Label>
                  <Input
                    id="eventDate"
                    type="date"
                    value={formData.eventDate}
                    onChange={(e) => handleInputChange("eventDate", e.target.value)}
                    className="mt-2"
                    data-testid="input-event-date"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="message" className="text-foreground font-medium">
                  Message
                </Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  rows={4}
                  className="mt-2"
                  placeholder="Tell us about your event requirements..."
                  data-testid="input-message"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 text-lg font-semibold"
                data-testid="submit-contact-form"
              >
                <Send className="w-5 h-5 mr-2" />
                Send Message
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
