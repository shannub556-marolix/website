import { Metadata } from 'next';
import { generateSEO } from '@/components/ui/SEO';

export const metadata: Metadata = generateSEO({
  title: 'About Us - Innovatech Solutions',
  description: 'Learn about Innovatech Solutions, our mission, vision, and the talented team behind our innovative technology solutions.',
  keywords: ['about us', 'company', 'team', 'mission', 'vision', 'technology company', 'Innovatech Solutions'],
  url: 'https://innovatech.com/about',
  type: 'website'
});

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#121820]">
      {/* Hero Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              About <span className="gradient-text">Innovatech Solutions</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Innovatech Solutions was founded in 2010 with a vision to revolutionize the tech industry. 
              Starting as a small startup, we&apos;ve grown into a leading provider of innovative solutions, 
              driven by our commitment to excellence and customer satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-8 md:py-4">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
            <p className="text-lg text-gray-300 leading-relaxed mb-12">
              Our mission is to empower businesses with cutting-edge technology that drives growth and efficiency. 
              We strive to deliver solutions that are not only innovative but also practical and user-friendly.
            </p>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-8 md:py-4">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-6">Our Vision</h2>
            <p className="text-lg text-gray-300 leading-relaxed mb-12">
              We envision a future where technology seamlessly integrates into every aspect of business, 
              enhancing productivity and creating new opportunities. Innovatech Solutions aims to be at 
              the forefront of this transformation, shaping the future of technology.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-8 md:py-4">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-6">Our Values</h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              At Innovatech Solutions, we are guided by core values of innovation, integrity, and collaboration. 
              We believe in fostering a culture of creativity, ethical practices, and teamwork to achieve our 
              goals and exceed customer expectations.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Meet Our Team
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Ethan Carter - CEO */}
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                EC
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Ethan Carter</h3>
              <p className="text-blue-400 font-medium">CEO</p>
            </div>

            {/* Sophia Bennett - CTO */}
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                SB
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Sophia Bennett</h3>
              <p className="text-blue-400 font-medium">CTO</p>
            </div>

            {/* Liam Harper - Head of Marketing */}
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                LH
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Liam Harper</h3>
              <p className="text-blue-400 font-medium">Head of Marketing</p>
            </div>

            {/* Olivia Foster - Lead Designer */}
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                OF
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Olivia Foster</h3>
              <p className="text-blue-400 font-medium">Lead Designer</p>
            </div>

            {/* Noah Clark - Senior Developer */}
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                NC
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Noah Clark</h3>
              <p className="text-blue-400 font-medium">Senior Developer</p>
            </div>

            {/* Ava Reed - Product Manager */}
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                AR
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Ava Reed</h3>
              <p className="text-blue-400 font-medium">Product Manager</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-[#1A202C]">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Work With Us?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Let&apos;s discuss how our team can help transform your business with innovative technology solutions.
          </p>
          <a href="/contact" className="btn-primary">
            Get In Touch
          </a>
        </div>
      </section>
    </div>
  );
}
