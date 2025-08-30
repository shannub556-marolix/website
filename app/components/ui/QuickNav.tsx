'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface QuickNavProps {
  className?: string;
}

export default function QuickNav({ className = '' }: QuickNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  const quickLinks = [
    { label: 'Home', href: '/', description: 'Main page' },
    { label: 'Products & Services', href: '/products-services', description: 'Our solutions' },
    { label: 'About Us', href: '/about', description: 'Company info' },
    { label: 'Our Clients', href: '/clients', description: 'Success stories' },
    { label: 'Case Studies', href: '/case-studies', description: 'Project examples' },
    { label: 'Blog', href: '/blog', description: 'Latest insights' },
    { label: 'Careers', href: '/careers', description: 'Join our team' },
    { label: 'Contact', href: '/contact', description: 'Get in touch' },
  ];

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 bg-[#2D3748] hover:bg-[#4A5568] text-white px-4 py-2 rounded-lg transition-colors duration-200"
      >
        <span>Quick Navigation</span>
        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-80 bg-[#1A202C] border border-[#2D3748] rounded-lg shadow-lg z-50">
          <div className="p-4">
            <h3 className="text-white font-semibold mb-3">Navigate to:</h3>
            <div className="grid grid-cols-1 gap-2">
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-[#2D3748] transition-colors duration-200 group"
                  onClick={() => setIsOpen(false)}
                >
                  <div>
                    <div className="text-white font-medium group-hover:text-[#2196F3] transition-colors duration-200">
                      {link.label}
                    </div>
                    <div className="text-sm text-[#A0AEC0]">
                      {link.description}
                    </div>
                  </div>
                  <div className="text-[#A0AEC0] group-hover:text-[#2196F3] transition-colors duration-200">
                    →
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
