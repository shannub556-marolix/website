import { Metadata } from 'next';
import { generateSEO } from './components/ui/SEO';
import { Settings, TrendingUp, Shield } from 'lucide-react';

export const metadata: Metadata = generateSEO({
  title: 'Innovatech Solutions - Empowering Businesses with Cutting-Edge Technology',
  description: 'Innovatech Solutions is at the forefront of technological advancement, providing bespoke solutions that drive growth and efficiency for businesses across industries.',
  keywords: ['technology', 'software development', 'data analytics', 'cybersecurity', 'business solutions', 'innovation'],
  url: 'https://innovatech.com',
  type: 'website'
});

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#121820] text-white" style={{ backgroundColor: '#121820', color: 'white' }}>
      {/* Hero Section */}
      <section className="relative py-20 bg-[#121820]">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-[#004D40] to-[#121820] rounded-2xl p-12 md:p-16 text-center">
              <h1 className="text-4xl md:text-6xl lg:text-5.5xl font-bold text-white mb-6 leading-tight">
                Empowering Businesses with Cutting-Edge Technology
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed max-w-3xl mx-auto">
                Innovatech Solutions is at the forefront of technological advancement, providing bespoke solutions that drive growth and efficiency for businesses across industries.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="/services" 
                  className="bg-[#2196F3] hover:bg-blue-600 text-white font-semibold py-4 px-8 rounded-lg transition-colors duration-200 text-lg inline-flex items-center justify-center"
                >
                  Explore Our Services
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Offerings Section */}
      <section className="py-20 bg-[#121820]">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Our Core Offerings
              </h2>
              <p className="text-xl text-gray-200 leading-relaxed text-left">
                We specialize in delivering innovative solutions tailored to meet the unique challenges of your business. Our core offerings include:
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Custom Software Development */}
              <div className="bg-[#1A202C] rounded-lg p-8 border border-[#2D3748] hover:border-blue-600 transition-colors duration-200">
                <div className="mb-6">
                  <div className="w-12 h-12 bg-[#2196F3] rounded-lg mb-4 flex items-center justify-center">
                    <Settings className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Custom Software Development
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    Crafting bespoke software solutions that align perfectly with your business objectives, ensuring seamless integration and optimal performance.
                  </p>
                </div>
              </div>

              {/* Data Analytics & Insights */}
              <div className="bg-[#1A202C] rounded-lg p-8 border border-[#2D3748] hover:border-blue-600 transition-colors duration-200">
                <div className="mb-6">
                  <div className="w-12 h-12 bg-[#2196F3] rounded-lg mb-4 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Data Analytics & Insights
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    Transforming raw data into actionable insights, empowering informed decision-making and strategic growth.
                  </p>
                </div>
              </div>

              {/* Cybersecurity Solutions */}
              <div className="bg-[#1A202C] rounded-lg p-8 border border-[#2D3748] hover:border-blue-600 transition-colors duration-200">
                <div className="mb-6">
                  <div className="w-12 h-12 bg-[#2196F3] rounded-lg mb-4 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Cybersecurity Solutions
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    Protecting your digital assets with robust cybersecurity measures, ensuring data integrity and business continuity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#121820]">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              Connect with our team of experts to discuss your specific needs and explore how Innovatech Solutions can help you achieve your goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="/contact" 
                className="bg-[#2196F3] hover:bg-blue-600 text-white font-semibold py-4 px-8 rounded-lg transition-colors duration-200 text-lg inline-flex items-center justify-center"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
