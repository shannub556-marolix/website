import { ArrowRight } from 'lucide-react';

interface RelatedPage {
  title: string;
  description: string;
  href: string;
  category: string;
}

interface RelatedPagesProps {
  pages: RelatedPage[];
  title?: string;
  className?: string;
}

export default function RelatedPages({ 
  pages, 
  title = "Related Pages", 
  className = '' 
}: RelatedPagesProps) {
  return (
    <section className={`bg-[#2D3748] rounded-xl p-6 ${className}`}>
      <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
      <div className="space-y-4">
        {pages.map((page, index) => (
          <a
            key={index}
            href={page.href}
            className="block p-4 bg-[#1A202C] rounded-lg hover:bg-[#4A5568] transition-colors duration-200 group"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-xs bg-[#2196F3] text-white px-2 py-1 rounded-full">
                    {page.category}
                  </span>
                </div>
                <h4 className="text-white font-semibold mb-1 group-hover:text-[#2196F3] transition-colors duration-200">
                  {page.title}
                </h4>
                <p className="text-sm text-[#A0AEC0]">
                  {page.description}
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#A0AEC0] group-hover:text-[#2196F3] transition-colors duration-200 flex-shrink-0 ml-4" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
