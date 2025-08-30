import { BlogPost } from '../types';

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "The Future of Work: Embracing Remote Collaboration",
    slug: "future-of-work-remote-collaboration",
    excerpt: "Explore the evolving landscape of remote work and discover strategies for effective collaboration in distributed teams.",
    content: "Full article content about remote collaboration...",
    author: {
      name: "Ethan Carter",
      image: "/team/ethan-carter.jpg"
    },
    publishedAt: "2024-01-15",
    updatedAt: "2024-01-15",
    tags: ["Remote Work", "Collaboration", "Future of Work"],
    image: "/blog/remote-work-office.jpg",
    readTime: 8,
    isFeatured: true
  },
  {
    id: "2",
    title: "5 Ways to Boost Your Productivity with AI Tools",
    slug: "boost-productivity-ai-tools",
    excerpt: "Learn how to leverage AI tools to enhance your productivity and streamline your workflow.",
    content: "Full article content about AI productivity tools...",
    author: {
      name: "Sophia Bennett",
      image: "/team/sophia-bennett.jpg"
    },
    publishedAt: "2024-01-10",
    updatedAt: "2024-01-10",
    tags: ["AI", "Productivity", "Tools"],
    image: "/blog/ai-productivity.jpg",
    readTime: 6
  },
  {
    id: "3",
    title: "The Ultimate Guide to Cybersecurity in the Digital Age",
    slug: "ultimate-guide-cybersecurity",
    excerpt: "Protect your business from cyber threats with our comprehensive guide to cybersecurity.",
    content: "Full article content about cybersecurity...",
    author: {
      name: "Noah Clark",
      image: "/team/noah-clark.jpg"
    },
    publishedAt: "2024-01-08",
    updatedAt: "2024-01-08",
    tags: ["Cybersecurity", "Security", "Digital Protection"],
    image: "/blog/cybersecurity.jpg",
    readTime: 12
  },
  {
    id: "4",
    title: "Mastering Data Analytics: Techniques and Best Practices",
    slug: "mastering-data-analytics",
    excerpt: "Unlock the power of data with our expert guide to data analytics techniques.",
    content: "Full article content about data analytics...",
    author: {
      name: "Ava Reed",
      image: "/team/ava-reed.jpg"
    },
    publishedAt: "2024-01-05",
    updatedAt: "2024-01-05",
    tags: ["Data Analytics", "Business Intelligence", "Analytics"],
    image: "/blog/data-analytics.jpg",
    readTime: 10
  },
  {
    id: "5",
    title: "The Rise of Cloud Computing: Benefits and Implementation",
    slug: "rise-of-cloud-computing",
    excerpt: "Discover the advantages of cloud computing and how to implement it effectively.",
    content: "Full article content about cloud computing...",
    author: {
      name: "Liam Harper",
      image: "/team/liam-harper.jpg"
    },
    publishedAt: "2024-01-03",
    updatedAt: "2024-01-03",
    tags: ["Cloud Computing", "Technology", "Implementation"],
    image: "/blog/cloud-computing.jpg",
    readTime: 9
  },
  {
    id: "6",
    title: "Innovations in Software Development: Trends to Watch",
    slug: "software-development-trends",
    excerpt: "Stay ahead of the curve with the latest trends and innovations in software development.",
    content: "Full article content about software development trends...",
    author: {
      name: "Olivia Foster",
      image: "/team/olivia-foster.jpg"
    },
    publishedAt: "2024-01-01",
    updatedAt: "2024-01-01",
    tags: ["Software Development", "Innovation", "Trends"],
    image: "/blog/software-development.jpg",
    readTime: 7
  }
];

export const getFeaturedPost = (): BlogPost | undefined => {
  return blogPosts.find(post => post.isFeatured);
};

export const getLatestPosts = (count: number = 5): BlogPost[] => {
  return blogPosts
    .filter(post => !post.isFeatured)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, count);
};
