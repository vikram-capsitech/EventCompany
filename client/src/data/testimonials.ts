export interface Testimonial {
  id: number;
  name: string;
  event: string;
  location: string;
  text: string;
  rating: number;
}

export const testimonialsData: Testimonial[] = [
  {
    id: 1,
    name: "Priya & Rahul Sharma",
    event: "Wedding",
    location: "Jaipur",
    text: "Rajpurohit Events made our wedding absolutely magical! The authentic Rajasthani cuisine was the highlight - our guests are still talking about the dal-baati-churma!",
    rating: 5
  },
  {
    id: 2,
    name: "Amit Patel",
    event: "Corporate Event",
    location: "Ahmedabad",
    text: "Professional service from start to finish. Their corporate event management was flawless, and the multi-cuisine spread impressed all our international clients.",
    rating: 5
  },
  {
    id: 3,
    name: "Meera Rajput",
    event: "Anniversary Celebration",
    location: "Udaipur",
    text: "The ker sangri and laal maas were absolutely authentic! Being from Rajasthan, I was skeptical, but they delivered the real taste of home. Highly recommended!",
    rating: 5
  },
  {
    id: 4,
    name: "Sunita & Kishore Agarwal",
    event: "Mehndi Ceremony",
    location: "Jodhpur",
    text: "Exceptional service for our daughter's mehndi ceremony. The live counters were a huge hit, and they accommodated all our Jain dietary requirements perfectly.",
    rating: 5
  },
  {
    id: 5,
    name: "Vikram & Kavya Singh",
    event: "Sangeet Ceremony",
    location: "Jaisalmer",
    text: "Outstanding sangeet celebration! The décor was stunning and the food was incredible. Their attention to detail and professional coordination made everything seamless.",
    rating: 5
  },
  {
    id: 6,
    name: "Deepak & Sonal Gupta",
    event: "Wedding Reception",
    location: "Mumbai",
    text: "Being from outside Rajasthan, we were worried about authenticity. Rajpurohit Events delivered exactly what we wanted - true Rajasthani hospitality and flavors!",
    rating: 5
  }
];
