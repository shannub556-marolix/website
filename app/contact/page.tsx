import { Metadata } from 'next';
import { generateSEO } from '@/components/ui/SEO';
import { contactInfo } from '@/app/data/contact';
import { Send, Twitter, Linkedin, Github } from 'lucide-react';

export const metadata: Metadata = generateSEO({
  title: 'Contact Us - NovaTech Solutions',
  description: 'We\'re here to help. Reach out to us for any inquiries or support.',
  keywords: ['contact', 'get in touch', 'support', 'consultation', 'technology services'],
  url: 'https://novatech.com/contact',
  type: 'website'
});

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#1A202C]">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-[#1A202C] to-[#2D3748]">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Contact <span className="gradient-text">Us</span>
            </h1>
            <p className="text-xl text-[#E2E8F0] leading-relaxed">
              We&apos;re here to help. Reach out to us for any inquiries or support.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            <form className="space-y-6">
              <div>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 bg-[#2D3748] border border-[#4A5568] rounded-lg focus:ring-2 focus:ring-[#2196F3] focus:border-transparent transition-colors duration-200 text-white placeholder-[#A0AEC0]"
                  placeholder="Your Name"
                />
              </div>
              
              <div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 bg-[#2D3748] border border-[#4A5568] rounded-lg focus:ring-2 focus:ring-[#2196F3] focus:border-transparent transition-colors duration-200 text-white placeholder-[#A0AEC0]"
                  placeholder="Your Email"
                />
              </div>
              
              <div>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  className="w-full px-4 py-3 bg-[#2D3748] border border-[#4A5568] rounded-lg focus:ring-2 focus:ring-[#2196F3] focus:border-transparent transition-colors duration-200 text-white placeholder-[#A0AEC0]"
                  placeholder="Subject"
                />
              </div>
              
              <div>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  className="w-full px-4 py-3 bg-[#2D3748] border border-[#4A5568] rounded-lg focus:ring-2 focus:ring-[#2196F3] focus:border-transparent transition-colors duration-200 text-white placeholder-[#A0AEC0] resize-none"
                  placeholder="Your Message"
                ></textarea>
              </div>
              
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="btn-primary"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="section-padding bg-[#2D3748]">
        <div className="container-custom">
          <div className="bg-white rounded-xl overflow-hidden shadow-lg">
            <div className="aspect-video bg-gray-100">
              {/* San Francisco Map - Using a placeholder that looks like the map in the image */}
              <div className="w-full h-full bg-gradient-to-br from-blue-100 to-green-100 relative">
                {/* Map overlay with San Francisco landmarks */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-gray-800 mb-2">San Francisco</div>
                    <div className="text-gray-600">California</div>
                  </div>
                </div>
                
                {/* Landmark indicators */}
                <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-red-500 rounded-full"></div>
                <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="absolute bottom-1/4 right-1/4 w-2 h-2 bg-yellow-500 rounded-full"></div>
                
                {/* Road lines */}
                <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-300"></div>
                <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gray-300"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="section-padding bg-[#1A202C] border-t border-[#2D3748]">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {/* Connect With Us */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Connect With Us</h3>
              <div className="space-y-3">
                <a 
                  href={contactInfo.social.twitter} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 text-[#E2E8F0] hover:text-[#2196F3] transition-colors duration-200"
                >
                  <Twitter className="w-5 h-5 flex-shrink-0" />
                  <span>Twitter</span>
                </a>
                <a 
                  href={contactInfo.social.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 text-[#E2E8F0] hover:text-[#2196F3] transition-colors duration-200"
                >
                  <Linkedin className="w-5 h-5 flex-shrink-0" />
                  <span>LinkedIn</span>
                </a>
                <a 
                  href={contactInfo.social.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 text-[#E2E8F0] hover:text-[#2196F3] transition-colors duration-200"
                >
                  <Github className="w-5 h-5 flex-shrink-0" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

            {/* Center - Privacy Policy */}
            <div className="text-center">
              <a href="/privacy" className="text-[#A0AEC0] hover:text-white transition-colors duration-200">
                Privacy Policy
              </a>
            </div>

            {/* Right - Terms of Service */}
            <div className="text-right">
              <a href="/terms" className="text-[#A0AEC0] hover:text-white transition-colors duration-200">
                Terms of Service
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center mt-8 pt-8 border-t border-[#2D3748]">
            <p className="text-[#A0AEC0]">
              @2024 NovaTech Solutions. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
