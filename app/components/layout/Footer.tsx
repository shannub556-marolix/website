import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#121820] text-white border-t border-[#2D3748]">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-center py-6">
          <div className="text-gray-300 text-sm mb-4 md:mb-0">
            © {currentYear} Innovatech Solutions. All rights reserved.
          </div>
          
          <div className="flex space-x-6">
            <Link 
              href="/privacy" 
              className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
            >
              Privacy Policy
            </Link>
            <Link 
              href="/terms" 
              className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
