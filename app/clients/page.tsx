import { Metadata } from 'next';
import { generateSEO } from '@/components/ui/SEO';
import { clients, testimonials, clientStats } from '@/app/data/clients';
import Card from '@/components/ui/Card';
import { Star } from 'lucide-react';

export const metadata: Metadata = generateSEO({
  title: 'Our Valued Clients & Partners - NovaTech Solutions',
  description: 'We\'re proud to collaborate with industry leaders and innovative companies, driving mutual success and growth.',
  keywords: ['clients', 'partners', 'testimonials', 'success stories', 'business partners', 'technology clients'],
  url: 'https://novatech.com/clients',
  type: 'website'
});

export default function ClientsPage() {
  return (
    <div className="min-h-screen bg-[#1A202C]">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-[#1A202C] to-[#2D3748]">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Our Valued <span className="gradient-text">Clients & Partners</span>
            </h1>
            <p className="text-xl text-[#E2E8F0] leading-relaxed">
              We&apos;re proud to collaborate with industry leaders and innovative companies, 
              driving mutual success and growth.
            </p>
          </div>
        </div>
      </section>

      {/* Client Stats Section */}
      <section className="section-padding bg-[#2D3748]">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#2196F3] mb-2">
                {clientStats.totalClients}+
              </div>
              <div className="text-[#E2E8F0]">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#2196F3] mb-2">
                {clientStats.industries}
              </div>
              <div className="text-[#E2E8F0]">Industries</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#2196F3] mb-2">
                {clientStats.countries}
              </div>
              <div className="text-[#E2E8F0]">Countries</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#2196F3] mb-2">
                {clientStats.satisfactionRate}%
              </div>
              <div className="text-[#E2E8F0]">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Logos Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Client Logos
            </h2>
            <p className="text-lg text-[#E2E8F0] max-w-2xl mx-auto">
              Trusted by leading companies across various industries
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {clients.map((client) => (
              <Card key={client.id} className="text-center hover:scale-105 transition-transform duration-200">
                <div className="flex flex-col items-center justify-center h-24">
                  <div className="w-16 h-16 mb-3 flex items-center justify-center">
                    <img 
                      src={client.logo} 
                      alt={`${client.name} logo`}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <h3 className="text-sm font-semibold text-[#1A202C] line-clamp-2">
                    {client.name}
                  </h3>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials Section */}
      <section className="section-padding bg-[#2D3748]">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Client Testimonials
            </h2>
            <p className="text-lg text-[#E2E8F0] max-w-2xl mx-auto">
              Hear what our clients have to say about working with us
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="bg-[#F8F0E3] border-0">
                <div className="flex flex-col h-full">
                  {/* Rating */}
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  
                  {/* Quote */}
                  <blockquote className="text-[#1A202C] text-lg leading-relaxed mb-6 flex-grow">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>
                  
                  {/* Author */}
                  <div className="flex items-center">
                    <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                      <img 
                        src={testimonial.avatar} 
                        alt={testimonial.author}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-semibold text-[#1A202C]">
                        {testimonial.author}
                      </div>
                      <div className="text-sm text-[#6B7280]">
                        {testimonial.position}, {testimonial.company}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Join Our Success Stories?
            </h2>
            <p className="text-xl text-[#E2E8F0] mb-8">
              Let&apos;s discuss how we can help transform your business with innovative technology solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary">
                Get Started Today
              </a>
              <a href="/case-studies" className="btn-outline">
                View Case Studies
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
