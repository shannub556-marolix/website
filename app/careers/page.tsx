import { Metadata } from 'next';
import { generateSEO } from '@/components/ui/SEO';
import { jobOpenings, cultureValues } from '@/data/careers';

export const metadata: Metadata = generateSEO({
  title: 'Careers - Innovatech Solutions',
  description: 'Join our team of passionate technologists. Explore career opportunities at Innovatech Solutions and be part of our mission to transform businesses through technology.',
  keywords: ['careers', 'jobs', 'employment', 'work with us', 'join our team', 'technology careers', 'Innovatech Solutions'],
  url: 'https://innovatech.com/careers',
  type: 'website'
});

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-[#121820]">
      {/* Hero Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Join Our <span className="gradient-text">Team</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Explore opportunities to shape the future with us. We&apos;re looking for passionate 
              individuals who thrive on innovation and collaboration.
            </p>
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
            Open Positions
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {jobOpenings.map((job) => (
              <div key={job.id} className="bg-[#1A202C] rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                {/* Job Image */}
                <div className="relative h-48 bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-16 h-16 bg-white/20 rounded-lg mx-auto mb-4 flex items-center justify-center">
                      <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-sm opacity-75">Position</p>
                  </div>
                </div>
                
                {/* Job Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {job.title}
                  </h3>
                  <p className="text-gray-300 text-sm mb-4">
                    {job.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-blue-400 text-xs font-medium">{job.location}</span>
                    <span className="text-gray-400 text-xs">{job.type}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Culture Section */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
            Our Culture
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {cultureValues.map((value) => (
              <div key={value.id} className="bg-[#1A202C] rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                {/* Culture Image */}
                <div className="relative h-48 bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-4xl mb-4">{value.icon}</div>
                    <p className="text-sm opacity-75">Culture Value</p>
                  </div>
                </div>
                
                {/* Culture Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-[#1A202C]">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join Innovatech Solutions and be part of a team that&apos;s shaping the future of technology.
          </p>
          <a href="/contact" className="btn-primary">
            Explore All Openings
          </a>
        </div>
      </section>
    </div>
  );
}
