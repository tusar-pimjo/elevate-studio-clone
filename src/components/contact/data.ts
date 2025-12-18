import { Mail, MapPin, PhoneCall } from "lucide-react";

export const services = [
  {
    id: "ui-ux",
    name: "UI/UX Design",
    selected: true,
  },
  {
    id: "web-dev",
    name: "Web Development",
    selected: true,
  },
  {
    id: "branding",
    name: "Branding",
  },
  {
    id: "marketing-strategy",
    name: "Marketing Strategy",
  },
  {
    id: "app-design",
    name: "App Design",
  },
  {
    id: "others",
    name: "Others",
  },
];

export const addresses = [
  {
    id: 1,
    name: "Call us",
    description: "Speak to our friendly team",
    link: {
      href: "tel:+894022032",
      title: "+894 022 032",
    },
    icon: PhoneCall,
  },
  {
    id: 2,
    name: "Email",
    description: "Speak to our friendly team",
    link: {
      href: "mailto:hello@elevate.com",
      title: "hello@elevate.com",
    },
    icon: Mail,
  },
  {
    id: 3,
    name: "Office Address",
    description: "Visit our office today",
    link: {
      href: "https://maps.google.com/",
      title: "View on Google Maps",
    },
    icon: MapPin,
  },
];
