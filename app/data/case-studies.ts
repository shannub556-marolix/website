import { CaseStudy, Testimonial } from '../types';

export const caseStudies: CaseStudy[] = [
  {
    id: "1",
    title: "Streamlining Operations for a Major Retailer",
    client: "RetailCo",
    description: "Innovatech Solutions implemented a custom ERP system for a leading retail chain, resulting in a 30% reduction in operational costs and improved inventory management.",
    challenge: "The retail chain was struggling with inefficient inventory management, high operational costs, and lack of real-time data visibility across multiple locations.",
    solution: "We developed a comprehensive ERP system with real-time inventory tracking, automated reorder processes, and integrated point-of-sale systems.",
    results: [
      "30% reduction in operational costs",
      "Improved inventory accuracy by 95%",
      "Real-time data visibility across all locations",
      "Streamlined supply chain management"
    ],
    image: "/case-studies/retail-operations.jpg",
    category: "Enterprise Solutions",
    technologies: ["React", "Node.js", "PostgreSQL", "AWS", "Docker"],
    date: "2023-08-15"
  },
  {
    id: "2",
    title: "Enhancing Customer Engagement for a Financial Institution",
    client: "FinanceCorp",
    description: "We developed a mobile app for a financial institution that increased customer engagement by 45% and improved customer satisfaction scores.",
    challenge: "The financial institution needed to modernize their customer experience and increase engagement in an increasingly digital banking landscape.",
    solution: "We created a feature-rich mobile banking app with personalized recommendations, secure transactions, and intuitive user interface.",
    results: [
      "45% increase in customer engagement",
      "Improved customer satisfaction scores",
      "Reduced support ticket volume by 60%",
      "Increased mobile banking adoption"
    ],
    image: "/case-studies/financial-app.jpg",
    category: "Mobile Development",
    technologies: ["React Native", "TypeScript", "Firebase", "Stripe API", "AWS"],
    date: "2023-09-22"
  },
  {
    id: "3",
    title: "Transforming Healthcare with AI-Powered Solutions",
    client: "HealthTech",
    description: "Innovatech Solutions created an AI-powered diagnostic tool for a healthcare provider, leading to faster and more accurate diagnoses and improved patient outcomes.",
    challenge: "Healthcare providers needed faster and more accurate diagnostic tools to improve patient care and reduce diagnosis time.",
    solution: "We developed an AI-powered diagnostic system that analyzes medical images and patient data to provide accurate preliminary diagnoses.",
    results: [
      "Faster diagnosis times by 70%",
      "Improved diagnostic accuracy by 85%",
      "Enhanced patient outcomes",
      "Reduced healthcare costs"
    ],
    image: "/case-studies/healthcare-ai.jpg",
    category: "AI & Machine Learning",
    technologies: ["Python", "TensorFlow", "React", "Docker", "Google Cloud"],
    date: "2023-10-10"
  },
  {
    id: "4",
    title: "Boosting Productivity for a Manufacturing Company",
    client: "ManufacturePro",
    description: "Our team implemented a smart automation system for a manufacturing company, boosting productivity by 25% and reducing downtime.",
    challenge: "The manufacturing company faced production inefficiencies, frequent equipment downtime, and lack of predictive maintenance capabilities.",
    solution: "We implemented an IoT-based smart automation system with predictive maintenance, real-time monitoring, and automated quality control.",
    results: [
      "25% increase in productivity",
      "Reduced downtime by 40%",
      "Improved quality control accuracy",
      "Predictive maintenance implementation"
    ],
    image: "/case-studies/manufacturing-automation.jpg",
    category: "IoT & Automation",
    technologies: ["Python", "IoT Sensors", "React", "Azure", "Machine Learning"],
    date: "2023-11-05"
  }
];

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Chen",
    role: "CEO",
    company: "RetailCo",
    content: "Innovatech Solutions transformed our retail operations. Their ERP system has significantly reduced our costs and improved efficiency. Highly recommend!",
    image: "/testimonials/sarah-chen.jpg",
    rating: 5
  },
  {
    id: "2",
    name: "David Lee",
    role: "VP of Finance",
    company: "FinanceCorp",
    content: "The mobile app developed by Innovatech Solutions has been a game-changer for our customer engagement. We've seen a remarkable increase in satisfaction.",
    image: "/testimonials/david-lee.jpg",
    rating: 4
  },
  {
    id: "3",
    name: "Dr. Emily Wong",
    role: "Chief Medical Officer",
    company: "HealthTech",
    content: "The AI diagnostic tool from Innovatech Solutions has revolutionized our healthcare services. It's faster, more accurate, and has improved patient care.",
    image: "/testimonials/emily-wong.jpg",
    rating: 5
  }
];
