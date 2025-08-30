export interface Product {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  features: string[];
  cta: {
    text: string;
    href: string;
  };
}

export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  features: string[];
  cta: {
    text: string;
    href: string;
  };
}

export interface AdditionalOffering {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  features: string[];
  cta: {
    text: string;
    href: string;
  };
}

// Featured Products
export const featuredProducts: Product[] = [
  {
    id: 'advanced-analytics-platform',
    title: 'Advanced Analytics Platform',
    description: 'Gain deep insights into your business performance with our powerful analytics platform. Track key metrics, identify trends, and make data-driven decisions.',
    image: '/images/products/analytics-platform.svg',
    category: 'Analytics',
    features: [
      'Real-time data visualization',
      'Custom dashboard creation',
      'Predictive analytics',
      'Multi-source data integration',
      'Advanced reporting tools',
      'Mobile-responsive design'
    ],
    cta: {
      text: 'Learn More',
      href: '/products/advanced-analytics'
    }
  },
  {
    id: 'cloud-infrastructure-management',
    title: 'Cloud Infrastructure Management',
    description: 'Optimize your cloud resources and reduce costs with our comprehensive management solutions. Ensure scalability, security, and reliability for your applications.',
    image: '/images/products/cloud-infrastructure.svg',
    category: 'Cloud',
    features: [
      'Multi-cloud management',
      'Cost optimization',
      'Security monitoring',
      'Auto-scaling capabilities',
      'Performance monitoring',
      'Disaster recovery'
    ],
    cta: {
      text: 'Learn More',
      href: '/products/cloud-infrastructure'
    }
  }
];

// Our Services
export const services: Service[] = [
  {
    id: 'digital-transformation-consulting',
    title: 'Digital Transformation Consulting',
    description: 'Transform your business for the digital age with our expert consulting services. We help you leverage technology to improve efficiency, enhance customer experience, and drive growth.',
    image: '/images/services/digital-transformation.svg',
    category: 'Consulting',
    features: [
      'Technology strategy development',
      'Process optimization',
      'Change management',
      'Digital roadmap planning',
      'ROI analysis',
      'Implementation support'
    ],
    cta: {
      text: 'Learn More',
      href: '/services/digital-transformation'
    }
  },
  {
    id: 'custom-software-development',
    title: 'Custom Software Development',
    description: 'Build tailored software solutions to meet your unique business needs. Our experienced developers create high-quality, scalable applications that deliver results.',
    image: '/images/services/software-development.svg',
    category: 'Development',
    features: [
      'Custom web applications',
      'Mobile app development',
      'API development',
      'Database design',
      'Cloud integration',
      'Ongoing maintenance'
    ],
    cta: {
      text: 'Learn More',
      href: '/services/software-development'
    }
  },
  {
    id: 'cybersecurity-solutions',
    title: 'Cybersecurity Solutions',
    description: 'Protect your business from cyber threats with our robust security solutions. We offer comprehensive services to safeguard your data and ensure business continuity.',
    image: '/images/services/cybersecurity.svg',
    category: 'Security',
    features: [
      'Security assessments',
      'Penetration testing',
      'Security infrastructure',
      'Compliance management',
      'Incident response',
      'Security training'
    ],
    cta: {
      text: 'Learn More',
      href: '/services/cybersecurity'
    }
  }
];

// Additional Offerings
export const additionalOfferings: AdditionalOffering[] = [
  {
    id: 'ai-machine-learning',
    title: 'AI and Machine Learning Solutions',
    description: 'Harness the power of AI and machine learning to automate processes, gain insights, and create innovative products and services.',
    image: '/images/offerings/ai-machine-learning.svg',
    category: 'AI/ML',
    features: [
      'Predictive modeling',
      'Natural language processing',
      'Computer vision',
      'Recommendation systems',
      'Process automation',
      'Data mining'
    ],
    cta: {
      text: 'Learn More',
      href: '/offerings/ai-machine-learning'
    }
  },
  {
    id: 'iot-solutions',
    title: 'IoT Solutions',
    description: 'Connect your devices and systems with our IoT solutions. Monitor performance, automate tasks, and gain real-time insights from your connected assets.',
    image: '/images/offerings/iot-solutions.svg',
    category: 'IoT',
    features: [
      'Device connectivity',
      'Real-time monitoring',
      'Data collection',
      'Automation workflows',
      'Security protocols',
      'Analytics dashboard'
    ],
    cta: {
      text: 'Learn More',
      href: '/offerings/iot-solutions'
    }
  },
  {
    id: 'blockchain-development',
    title: 'Blockchain Development',
    description: 'Explore the potential of blockchain technology with our development services. Create secure, transparent, and decentralized applications for various use cases.',
    image: '/images/offerings/blockchain.svg',
    category: 'Blockchain',
    features: [
      'Smart contract development',
      'DeFi applications',
      'NFT platforms',
      'Supply chain solutions',
      'Cryptocurrency integration',
      'Security auditing'
    ],
    cta: {
      text: 'Learn More',
      href: '/offerings/blockchain'
    }
  }
];
