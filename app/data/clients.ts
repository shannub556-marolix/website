export interface Client {
  id: string;
  name: string;
  logo: string;
  industry: string;
  description: string;
  website?: string;
}

export interface Testimonial {
  id: string;
  clientId: string;
  author: string;
  position: string;
  company: string;
  quote: string;
  avatar: string;
  rating: number;
}

export const clients: Client[] = [
  {
    id: 'tech-innovators',
    name: 'Tech Innovators Inc',
    logo: '/logos/tech-innovators.svg',
    industry: 'Technology',
    description: 'Leading technology company specializing in innovative software solutions.',
    website: 'https://techinnovators.com'
  },
  {
    id: 'global-solutions',
    name: 'Global Solutions Corp',
    logo: '/logos/global-solutions.svg',
    industry: 'Consulting',
    description: 'Global consulting firm providing strategic business solutions worldwide.',
    website: 'https://globalsolutions.com'
  },
  {
    id: 'future-dynamics',
    name: 'Future Dynamics Ltd',
    logo: '/logos/future-dynamics.svg',
    industry: 'Research & Development',
    description: 'Cutting-edge R&D company focused on future technologies and innovations.',
    website: 'https://futuredynamics.com'
  },
  {
    id: 'pinnacle-ventures',
    name: 'Pinnacle Ventures LLC',
    logo: '/logos/pinnacle-ventures.svg',
    industry: 'Venture Capital',
    description: 'Venture capital firm investing in high-growth technology startups.',
    website: 'https://pinnacleventures.com'
  },
  {
    id: 'strategic-alliances',
    name: 'Strategic Alliances',
    logo: '/logos/strategic-alliances.svg',
    industry: 'Strategic Consulting',
    description: 'Strategic consulting firm helping businesses form powerful partnerships.',
    website: 'https://strategicalliances.com'
  },
  {
    id: 'visionary-enterprises',
    name: 'Visionary Enterprises',
    logo: '/logos/visionary-enterprises.svg',
    industry: 'Innovation',
    description: 'Innovation-driven company focused on visionary business solutions.',
    website: 'https://visionaryenterprises.com'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 'testimonial-1',
    clientId: 'tech-innovators',
    author: 'Sarah Chen',
    position: 'CEO',
    company: 'Tech Innovators Inc',
    quote: 'NovaTech Solutions has been instrumental in transforming our digital strategy. Their innovative approach and dedication to excellence have significantly boosted our market presence.',
    avatar: '/avatars/sarah-chen.svg',
    rating: 5
  },
  {
    id: 'testimonial-2',
    clientId: 'global-solutions',
    author: 'David Lee',
    position: 'Managing Director',
    company: 'Global Solutions Corp',
    quote: 'Working with NovaTech Solutions has been a game-changer for our company. Their expertise and commitment to delivering results are truly commendable.',
    avatar: '/avatars/david-lee.svg',
    rating: 5
  },
  {
    id: 'testimonial-3',
    clientId: 'future-dynamics',
    author: 'Emily Carter',
    position: 'Founder',
    company: 'Future Dynamics Ltd',
    quote: 'The team at NovaTech Solutions is incredibly talented and professional. Their solutions have not only met but exceeded our expectations, driving substantial growth for our business.',
    avatar: '/avatars/emily-carter.svg',
    rating: 5
  }
];

export const clientStats = {
  totalClients: 150,
  industries: 12,
  countries: 25,
  satisfactionRate: 98
};
