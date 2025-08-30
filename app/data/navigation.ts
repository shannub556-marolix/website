import { Navigation } from '../types';

export const navigation: Navigation = {
  main: [
    {
      label: 'Home',
      href: '/',
    },
    {
      label: 'Products & Services',
      href: '/products-services',
      children: [
        {
          label: 'Featured Products',
          href: '/products-services#featured-products',
        },
        {
          label: 'Our Services',
          href: '/products-services#our-services',
        },
        {
          label: 'Additional Offerings',
          href: '/products-services#additional-offerings',
        },
        {
          label: 'Custom Software Development',
          href: '/products-services#software-development',
        },
        {
          label: 'Data Analytics & Insights',
          href: '/products-services#data-analytics',
        },
        {
          label: 'Cybersecurity Solutions',
          href: '/products-services#cybersecurity',
        },
      ],
    },
    {
      label: 'About',
      href: '/about',
      children: [
        {
          label: 'About Us',
          href: '/about',
        },
        {
          label: 'Our Team',
          href: '/about#team',
        },
        {
          label: 'Our Clients',
          href: '/clients',
        },
        {
          label: 'Company Values',
          href: '/about#values',
        },
      ],
    },
    {
      label: 'Resources',
      href: '/blog',
      children: [
        {
          label: 'Blog & Insights',
          href: '/blog',
        },
        {
          label: 'Case Studies',
          href: '/case-studies',
        },
        {
          label: 'Client Success Stories',
          href: '/clients',
        },
      ],
    },
    {
      label: 'Careers',
      href: '/careers',
    },
    {
      label: 'Contact',
      href: '/contact',
    },
  ],
  footer: [
    {
      label: 'Company',
      href: '/about',
      children: [
        { label: 'About Us', href: '/about' },
        { label: 'Our Team', href: '/about#team' },
        { label: 'Our Clients', href: '/clients' },
        { label: 'Careers', href: '/careers' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      label: 'Services',
      href: '/products-services',
      children: [
        { label: 'Custom Software Development', href: '/products-services#software-development' },
        { label: 'Data Analytics & Insights', href: '/products-services#data-analytics' },
        { label: 'Cybersecurity Solutions', href: '/products-services#cybersecurity' },
      ],
    },
    {
      label: 'Resources',
      href: '/blog',
      children: [
        { label: 'Blog', href: '/blog' },
        { label: 'Case Studies', href: '/case-studies' },
        { label: 'Newsletter', href: '/newsletter' },
      ],
    },
    {
      label: 'Legal',
      href: '/legal',
      children: [
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Service', href: '/terms' },
        { label: 'Cookie Policy', href: '/cookies' },
        { label: 'GDPR', href: '/gdpr' },
      ],
    },
  ],
};
