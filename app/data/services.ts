import { Service } from '../types';

export const services: Service[] = [
  {
    id: "software-development",
    title: "Custom Software Development",
    description: "Crafting bespoke software solutions that align perfectly with your business objectives, ensuring seamless integration and optimal performance.",
    icon: "Settings",
    features: [
      "Custom Web Applications",
      "Mobile App Development",
      "Enterprise Software",
      "API Development",
      "Database Design",
      "Cloud Integration",
      "Performance Optimization",
      "Maintenance & Support"
    ],
    cta: {
      text: "Get Started",
      href: "/contact"
    }
  },
  {
    id: "data-analytics",
    title: "Data Analytics & Insights",
    description: "Transforming raw data into actionable insights, empowering informed decision-making and strategic growth.",
    icon: "TrendingUp",
    features: [
      "Data Collection & Processing",
      "Business Intelligence",
      "Predictive Analytics",
      "Data Visualization",
      "Performance Dashboards",
      "Real-time Analytics",
      "Machine Learning",
      "Data Strategy Consulting"
    ],
    cta: {
      text: "Learn More",
      href: "/services#data-analytics"
    }
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity Solutions",
    description: "Protecting your digital assets with robust cybersecurity measures, ensuring data integrity and business continuity.",
    icon: "Shield",
    features: [
      "Security Audits",
      "Penetration Testing",
      "Security Infrastructure",
      "Compliance Management",
      "Incident Response",
      "Security Training",
      "Threat Monitoring",
      "Data Protection"
    ],
    cta: {
      text: "Secure Your Business",
      href: "/contact"
    }
  }
];
