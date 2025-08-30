import { Metadata } from 'next';
import { generateSEO } from '@/components/ui/SEO';
import Breadcrumbs from '@/components/ui/Breadcrumbs';

export const metadata: Metadata = generateSEO({
  title: 'Privacy Policy | Innovatech Solutions',
  description: 'Learn about how Innovatech Solutions collects, uses, and protects your personal information in accordance with privacy laws and regulations.',
  keywords: ['privacy policy', 'data protection', 'personal information', 'GDPR', 'CCPA'],
  url: 'https://innovatech.com/privacy',
  type: 'website'
});

export default function PrivacyPolicy() {
  return (
    <>
      
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container-custom py-8">
          <Breadcrumbs 
            items={[
              { label: 'Home', href: '/' },
              { label: 'Privacy Policy', href: '/privacy' }
            ]}
          />
          
          <div className="max-w-4xl mx-auto mt-8">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-6">
                Privacy Policy
              </h1>
              
              <div className="text-gray-600 space-y-6">
                <div>
                  <p className="text-sm text-gray-500 mb-4">
                    Last updated: {new Date().toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                  
                  <p>
                    At Innovatech Solutions, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
                  </p>
                </div>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    1. Information We Collect
                  </h2>
                  <div className="space-y-3">
                    <h3 className="text-lg font-medium text-gray-800">Personal Information</h3>
                    <p>
                      We may collect personal information that you voluntarily provide to us, including:
                    </p>
                    <ul className="list-disc list-inside ml-4 space-y-1">
                      <li>Name and contact information (email, phone number, address)</li>
                      <li>Company name and job title</li>
                      <li>Information provided through contact forms or inquiries</li>
                      <li>Resume and employment information (for job applications)</li>
                    </ul>
                    
                    <h3 className="text-lg font-medium text-gray-800 mt-4">Automatically Collected Information</h3>
                    <p>
                      When you visit our website, we automatically collect certain information, including:
                    </p>
                    <ul className="list-disc list-inside ml-4 space-y-1">
                      <li>IP address and device information</li>
                      <li>Browser type and version</li>
                      <li>Pages visited and time spent on our website</li>
                      <li>Referring website information</li>
                      <li>Cookies and similar tracking technologies</li>
                    </ul>
                  </div>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    2. How We Use Your Information
                  </h2>
                  <p>
                    We use the information we collect for various purposes, including:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-1">
                    <li>Providing and improving our services</li>
                    <li>Responding to your inquiries and requests</li>
                    <li>Sending you marketing communications (with your consent)</li>
                    <li>Processing job applications</li>
                    <li>Analyzing website usage and trends</li>
                    <li>Ensuring website security and preventing fraud</li>
                    <li>Complying with legal obligations</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    3. Information Sharing and Disclosure
                  </h2>
                  <p>
                    We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except in the following circumstances:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-1">
                    <li>With your explicit consent</li>
                    <li>To comply with legal obligations or court orders</li>
                    <li>To protect our rights, property, or safety</li>
                    <li>With trusted service providers who assist us in operating our website and services</li>
                    <li>In connection with a business transfer or merger</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    4. Data Security
                  </h2>
                  <p>
                    We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    5. Cookies and Tracking Technologies
                  </h2>
                  <p>
                    We use cookies and similar tracking technologies to enhance your browsing experience, analyze website traffic, and understand where our visitors are coming from. You can control cookie settings through your browser preferences.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    6. Your Rights and Choices
                  </h2>
                  <p>
                    Depending on your location, you may have certain rights regarding your personal information, including:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-1">
                    <li>The right to access and receive a copy of your personal information</li>
                    <li>The right to rectify inaccurate personal information</li>
                    <li>The right to delete your personal information</li>
                    <li>The right to restrict or object to processing</li>
                    <li>The right to data portability</li>
                    <li>The right to withdraw consent</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    7. International Data Transfers
                  </h2>
                  <p>
                    Your personal information may be transferred to and processed in countries other than your own. We ensure that such transfers comply with applicable data protection laws and implement appropriate safeguards.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    8. Children&apos;s Privacy
                  </h2>
                  <p>
                    Our website and services are not intended for children under the age of 13. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child under 13, please contact us immediately.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    9. Changes to This Privacy Policy
                  </h2>
                  <p>
                    We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new Privacy Policy on this page and updating the &ldquo;Last updated&rdquo; date.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    10. Contact Us
                  </h2>
                  <p>
                    If you have any questions about this Privacy Policy or our privacy practices, please contact us:
                  </p>
                  <div className="bg-gray-50 p-4 rounded-lg mt-3">
                    <p className="font-medium text-gray-800">Innovatech Solutions</p>
                    <p>Email: privacy@innovatech.com</p>
                    <p>Phone: +1 (555) 123-4567</p>
                    <p>Address: 123 Innovation Drive, Tech City, TC 12345</p>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
