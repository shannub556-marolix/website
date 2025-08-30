import { Metadata } from 'next';
import { generateSEO } from '@/components/ui/SEO';
import { featuredProducts, services, additionalOfferings } from '@/app/data/products-services';
import Card from '@/components/ui/Card';

export const metadata: Metadata = generateSEO({
  title: 'Our Products & Services - NovaTech Solutions',
  description: 'Explore our innovative solutions designed to drive your business forward. From cutting-edge software to expert consulting, we have the tools and expertise to help you succeed.',
  keywords: ['products', 'services', 'software development', 'consulting', 'analytics', 'cybersecurity', 'AI', 'IoT', 'blockchain'],
  url: 'https://novatech.com/products-services',
  type: 'website'
});

export default function ProductsServicesPage() {
  return (
    <div className="min-h-screen bg-[#1A202C]">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-[#1A202C] to-[#2D3748]">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Our <span className="gradient-text">Products & Services</span>
            </h1>
            <p className="text-xl text-[#E2E8F0] leading-relaxed">
              Explore our innovative solutions designed to drive your business forward. 
              From cutting-edge software to expert consulting, we have the tools and expertise to help you succeed.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section id="featured-products" className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Featured Products
            </h2>
          </div>
          
          <div className="space-y-12">
            {featuredProducts.map((product, index) => (
              <div key={product.id} className={`flex flex-col lg:flex-row gap-8 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    {product.title}
                  </h3>
                  <p className="text-lg text-[#E2E8F0] leading-relaxed mb-6">
                    {product.description}
                  </p>
                  <a href={product.cta.href} className="btn-primary">
                    {product.cta.text}
                  </a>
                </div>
                <div className="flex-1 flex justify-center">
                  <Card className="p-4 bg-white">
                    <img 
                      src={product.image} 
                      alt={product.title}
                      className="w-full h-auto max-w-sm"
                    />
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section id="our-services" className="section-padding bg-[#2D3748]">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our Services
            </h2>
          </div>
          
          <div className="space-y-12">
            {services.map((service, index) => (
              <div key={service.id} className={`flex flex-col lg:flex-row gap-8 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    {service.title}
                  </h3>
                  <p className="text-lg text-[#E2E8F0] leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <a href={service.cta.href} className="btn-primary">
                    {service.cta.text}
                  </a>
                </div>
                <div className="flex-1 flex justify-center">
                  <Card className="p-4 bg-white">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-auto max-w-sm"
                    />
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Offerings Section */}
      <section id="additional-offerings" className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Additional Offerings
            </h2>
          </div>
          
          <div className="space-y-12">
            {additionalOfferings.map((offering, index) => (
              <div key={offering.id} className={`flex flex-col lg:flex-row gap-8 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    {offering.title}
                  </h3>
                  <p className="text-lg text-[#E2E8F0] leading-relaxed mb-6">
                    {offering.description}
                  </p>
                  <a href={offering.cta.href} className="btn-primary">
                    {offering.cta.text}
                  </a>
                </div>
                <div className="flex-1 flex justify-center">
                  <Card className="p-4 bg-white">
                    <img 
                      src={offering.image} 
                      alt={offering.title}
                      className="w-full h-auto max-w-sm"
                    />
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="section-padding bg-[#1A202C] border-t border-[#2D3748]">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col md:flex-row gap-4">
              <a href="/privacy" className="text-[#A0AEC0] hover:text-white transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="/terms" className="text-[#A0AEC0] hover:text-white transition-colors duration-200">
                Terms of Service
              </a>
              <a href="/contact" className="text-[#A0AEC0] hover:text-white transition-colors duration-200">
                Contact Us
              </a>
            </div>
            <div className="text-center">
              <p className="text-[#A0AEC0]">
                © 2024 NovaTech Solutions. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
