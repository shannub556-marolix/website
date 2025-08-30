import { Metadata } from 'next';
import { generateSEO } from '@/components/ui/SEO';
import { getFeaturedPost, getLatestPosts } from '@/data/blog';

export const metadata: Metadata = generateSEO({
  title: 'Resources - Innovatech Solutions',
  description: 'Stay ahead with our latest insights and resources. Explore articles on technology trends, productivity tips, and industry best practices.',
  keywords: ['resources', 'blog', 'technology insights', 'productivity', 'cybersecurity', 'data analytics', 'cloud computing'],
  url: 'https://innovatech.com/resources',
  type: 'website'
});

export default function ResourcesPage() {
  const featuredPost = getFeaturedPost();
  const latestPosts = getLatestPosts(5);

  return (
    <div className="min-h-screen bg-[#121820]">
      {/* Hero Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Resources
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Stay ahead with our latest insights and resources.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search resources"
                className="w-full pl-10 pr-4 py-3 bg-[#1A202C] border border-[#2D3748] rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      {featuredPost && (
        <section className="section-padding">
          <div className="container-custom">
            <h2 className="text-3xl font-bold text-white mb-8">Featured</h2>
            <div className="bg-[#1A202C] rounded-xl overflow-hidden shadow-lg">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Featured Image */}
                <div className="relative h-64 lg:h-auto">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="w-16 h-16 bg-white/20 rounded-lg mx-auto mb-4 flex items-center justify-center">
                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <p className="text-sm opacity-75">Featured Article</p>
                    </div>
                  </div>
                </div>
                
                {/* Featured Content */}
                <div className="p-8 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {featuredPost.title}
                  </h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {featuredPost.author.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-gray-400 text-sm">{featuredPost.author.name}</span>
                    </div>
                    <a href={`/blog/${featuredPost.slug}`} className="btn-primary">
                      Read More
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Latest Articles Section */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-white mb-8">Latest Articles</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {latestPosts.map((post) => (
              <article key={post.id} className="bg-[#1A202C] rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                {/* Article Image */}
                <div className="relative h-48 bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="w-12 h-12 bg-white/20 rounded-lg mx-auto mb-3 flex items-center justify-center">
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-xs opacity-75">Article</p>
                  </div>
                </div>
                
                {/* Article Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-300 text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                        {post.author.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-gray-400 text-xs">{post.author.name}</span>
                    </div>
                    <span className="text-gray-400 text-xs">{post.readTime} min read</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center space-x-2">
            <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <button className="w-10 h-10 flex items-center justify-center bg-blue-600 text-white rounded-full font-medium">
              1
            </button>
            <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
              2
            </button>
            <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
              3
            </button>
            <span className="text-gray-400">...</span>
            <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
              10
            </button>
            
            <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
