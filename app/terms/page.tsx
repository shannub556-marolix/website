import { Metadata } from 'next';
import { generateSEO } from '@/components/ui/SEO';
import Breadcrumbs from '@/components/ui/Breadcrumbs';

export const metadata: Metadata = generateSEO({
  title: 'Terms of Service | Innovatech Solutions',
  description: 'Read the terms and conditions governing the use of Innovatech Solutions\' website and services.',
  keywords: ['terms of service', 'terms and conditions', 'legal', 'user agreement'],
  url: 'https://innovatech.com/terms',
  type: 'website'
});

export default function TermsOfService() {
  return (
    <>
      
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container-custom py-8">
          <Breadcrumbs 
            items={[
              { label: 'Home', href: '/' },
              { label: 'Terms of Service', href: '/terms' }
            ]}
          />
          
          <div className="max-w-4xl mx-auto mt-8">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-6">
                Terms of Service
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
                    These Terms of Service (&ldquo;Terms&rdquo;) govern your use of the Innovatech Solutions website and services. By accessing or using our website, you agree to be bound by these Terms. If you disagree with any part of these terms, you may not access our services.
                  </p>
                </div>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    1. Acceptance of Terms
                  </h2>
                  <p>
                    By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using this website&apos;s particular services, you shall be subject to any posted guidelines or rules applicable to such services.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    2. Use License
                  </h2>
                  <p>
                    Permission is granted to temporarily download one copy of the materials (information or software) on Innovatech Solutions&apos; website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-1">
                    <li>Modify or copy the materials</li>
                    <li>Use the materials for any commercial purpose or for any public display</li>
                    <li>Attempt to reverse engineer any software contained on the website</li>
                    <li>Remove any copyright or other proprietary notations from the materials</li>
                    <li>Transfer the materials to another person or &ldquo;mirror&rdquo; the materials on any other server</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    3. Disclaimer
                  </h2>
                  <p>
                    The materials on Innovatech Solutions&apos; website are provided on an &apos;as is&apos; basis. Innovatech Solutions makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    4. Limitations
                  </h2>
                  <p>
                    In no event shall Innovatech Solutions or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Innovatech Solutions&apos; website, even if Innovatech Solutions or a Innovatech Solutions authorized representative has been notified orally or in writing of the possibility of such damage.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    5. Accuracy of Materials
                  </h2>
                  <p>
                    The materials appearing on Innovatech Solutions&apos; website could include technical, typographical, or photographic errors. Innovatech Solutions does not warrant that any of the materials on its website are accurate, complete, or current. Innovatech Solutions may make changes to the materials contained on its website at any time without notice.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    6. Links
                  </h2>
                  <p>
                    Innovatech Solutions has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Innovatech Solutions of the site. Use of any such linked website is at the user&apos;s own risk.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    7. Modifications
                  </h2>
                  <p>
                    Innovatech Solutions may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these Terms of Service.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    8. Governing Law
                  </h2>
                  <p>
                    These terms and conditions are governed by and construed in accordance with the laws of the United States and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    9. User Conduct
                  </h2>
                  <p>
                    You agree not to use the website to:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-1">
                    <li>Violate any applicable laws or regulations</li>
                    <li>Infringe upon the rights of others</li>
                    <li>Transmit harmful, offensive, or inappropriate content</li>
                    <li>Attempt to gain unauthorized access to our systems</li>
                    <li>Interfere with the proper functioning of the website</li>
                    <li>Use automated systems to access the website</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    10. Intellectual Property
                  </h2>
                  <p>
                    The content on this website, including but not limited to text, graphics, images, logos, and software, is the property of Innovatech Solutions and is protected by copyright and other intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written consent.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    11. Privacy Policy
                  </h2>
                  <p>
                    Your privacy is important to us. Please review our Privacy Policy, which also governs your use of the website, to understand our practices.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    12. Termination
                  </h2>
                  <p>
                    We may terminate or suspend your access to our website immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    13. Severability
                  </h2>
                  <p>
                    If any provision of these Terms is held to be unenforceable or invalid, such provision will be changed and interpreted to accomplish the objectives of such provision to the greatest extent possible under applicable law and the remaining provisions will continue in full force and effect.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    14. Contact Information
                  </h2>
                  <p>
                    If you have any questions about these Terms of Service, please contact us:
                  </p>
                  <div className="bg-gray-50 p-4 rounded-lg mt-3">
                    <p className="font-medium text-gray-800">Innovatech Solutions</p>
                    <p>Email: legal@innovatech.com</p>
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
