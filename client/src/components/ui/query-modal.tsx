import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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
import { MessageCircle, Send, X } from "lucide-react";

export default function QueryModal() {
  const [isOpen, setIsOpen] = useState(false);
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
    if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      toast({
        title: "Invalid Phone Number",
        description: "Please enter a valid Indian phone number (10 digits starting with 6-9)",
        variant: "destructive",
      });
      return;
    }

    // TODO: Replace with actual API call
    console.log("Query Form Data:", formData);
    
    toast({
      title: "Query Submitted!",
      description: "Thank you for your inquiry. We'll get back to you within 24 hours.",
    });
    
    // Reset form and close modal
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
    setIsOpen(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // This component is triggered by the hero button, so we don't need DialogTrigger
  // Instead, we'll expose a way for the parent to control the modal
  useEffect(() => {
    const handleQueryModal = (e: CustomEvent) => {
      setIsOpen(true);
    };

    window.addEventListener('openQueryModal' as any, handleQueryModal);
    return () => window.removeEventListener('openQueryModal' as any, handleQueryModal);
  }, []);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto" data-testid="query-modal">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-bold text-secondary flex items-center gap-2">
            <MessageCircle className="w-6 h-6 text-primary" />
            Raise a Query
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="query-name" className="text-secondary font-medium">
                Name *
              </Label>
              <Input
                id="query-name"
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                required
                className="mt-2"
                data-testid="query-input-name"
              />
            </div>
            <div>
              <Label htmlFor="query-phone" className="text-secondary font-medium">
                Phone *
              </Label>
              <Input
                id="query-phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                pattern="[6-9]\d{9}"
                required
                className="mt-2"
                placeholder="10 digits starting with 6-9"
                data-testid="query-input-phone"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="query-email" className="text-secondary font-medium">
              Email
            </Label>
            <Input
              id="query-email"
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              className="mt-2"
              data-testid="query-input-email"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="query-eventType" className="text-secondary font-medium">
                Event Type
              </Label>
              <Select
                value={formData.eventType}
                onValueChange={(value) => handleInputChange("eventType", value)}
              >
                <SelectTrigger className="mt-2" data-testid="query-select-event-type">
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
              <Label htmlFor="query-guestCount" className="text-secondary font-medium">
                Guest Count
              </Label>
              <Input
                id="query-guestCount"
                type="number"
                min="1"
                value={formData.guestCount}
                onChange={(e) => handleInputChange("guestCount", e.target.value)}
                className="mt-2"
                data-testid="query-input-guest-count"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="query-location" className="text-secondary font-medium">
                City/State
              </Label>
              <Input
                id="query-location"
                type="text"
                value={formData.location}
                onChange={(e) => handleInputChange("location", e.target.value)}
                className="mt-2"
                data-testid="query-input-location"
              />
            </div>
            <div>
              <Label htmlFor="query-eventDate" className="text-secondary font-medium">
                Event Date
              </Label>
              <Input
                id="query-eventDate"
                type="date"
                value={formData.eventDate}
                onChange={(e) => handleInputChange("eventDate", e.target.value)}
                className="mt-2"
                data-testid="query-input-event-date"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="query-message" className="text-secondary font-medium">
              Message
            </Label>
            <Textarea
              id="query-message"
              value={formData.message}
              onChange={(e) => handleInputChange("message", e.target.value)}
              rows={4}
              className="mt-2"
              placeholder="Tell us about your event requirements..."
              data-testid="query-input-message"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <Button
              type="submit"
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
              data-testid="submit-query-form"
            >
              <Send className="w-4 h-4 mr-2" />
              Submit Query
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsOpen(false)}
              className="px-6"
              data-testid="cancel-query-form"
            >
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
