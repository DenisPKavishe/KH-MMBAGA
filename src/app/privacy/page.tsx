"use client";

import { useEffect } from 'react';
import Link from 'next/link';

export default function PrivacyPage() {
  useEffect(() => {
    const handleScroll = () => {
      const reveals = document.querySelectorAll('.reveal-section');
      reveals.forEach((reveal) => {
        const windowHeight = window.innerHeight;
        const revealTop = reveal.getBoundingClientRect().top;
        const revealPoint = 150;
        if (revealTop < windowHeight - revealPoint) {
          reveal.classList.add('visible');
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full min-h-[40vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1556742049-0cfed2f4d31d?q=80&w=2070&auto=format&fit=crop"
            alt="Privacy Policy"
            className="w-full h-full object-cover object-center brightness-40"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative z-10 text-center px-4">
          <div className="reveal-section transition-all duration-700">
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4">Privacy Policy</h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
              How we collect, use, and protect your personal information
            </p>
            <p className="text-sm text-gray-300 mt-4">Last Updated: January 1, 2025</p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10">
            
            {/* Introduction */}
            <div className="reveal-section transition-all duration-700 delay-100 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">1. Introduction</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                At KH MMBAGA Construction and Supplier ("we," "our," or "us"), your privacy is important to us. This Privacy Policy explains how we collect, use, disclose, and safeguard your personal information when you visit our website, use our services, or interact with us.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We are committed to protecting your personal information and complying with applicable data protection laws in Tanzania. Please read this policy carefully to understand our practices regarding your personal data.
              </p>
            </div>

            {/* Information We Collect */}
            <div className="reveal-section transition-all duration-700 delay-200 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">2. Information We Collect</h2>
              <p className="text-gray-600 leading-relaxed mb-3">We may collect the following types of information:</p>
              
              <h3 className="text-xl font-semibold text-gray-800 mt-4 mb-2">Personal Information You Provide:</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                <li>Name, email address, phone number, and physical address</li>
                <li>Company name and job title (for business clients)</li>
                <li>Payment information (bank details, mobile money numbers)</li>
                <li>Project details and requirements</li>
                <li>Communications and correspondence with us</li>
                <li>Account credentials if you register on our website</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-800 mt-4 mb-2">Information Automatically Collected:</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                <li>IP address and device information</li>
                <li>Browser type and version</li>
                <li>Pages visited and time spent on our website</li>
                <li>Referring website addresses</li>
                <li>Cookies and similar tracking technologies</li>
              </ul>
            </div>

            {/* How We Use Your Information */}
            <div className="reveal-section transition-all duration-700 delay-300 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">3. How We Use Your Information</h2>
              <p className="text-gray-600 leading-relaxed mb-3">We use your personal information for the following purposes:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>To provide and deliver our construction and supply services</li>
                <li>To process payments and manage orders</li>
                <li>To communicate with you about projects, orders, and inquiries</li>
                <li>To send quotes, invoices, and project updates</li>
                <li>To improve our website, products, and services</li>
                <li>To respond to your questions and customer service requests</li>
                <li>To send promotional materials and newsletters (with your consent)</li>
                <li>To comply with legal obligations and enforce our terms</li>
                <li>To detect and prevent fraud or security issues</li>
              </ul>
            </div>

            {/* Legal Basis for Processing */}
            <div className="reveal-section transition-all duration-700 delay-400 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">4. Legal Basis for Processing</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                We process your personal information based on one or more of the following legal grounds:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li><strong>Contract Performance:</strong> To fulfill our contractual obligations to you</li>
                <li><strong>Legitimate Interests:</strong> To improve our services and operate our business</li>
                <li><strong>Consent:</strong> When you have given explicit consent for specific purposes</li>
                <li><strong>Legal Compliance:</strong> To comply with applicable laws and regulations</li>
              </ul>
            </div>

            {/* Information Sharing and Disclosure */}
            <div className="reveal-section transition-all duration-700 delay-500 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">5. Information Sharing and Disclosure</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                We do not sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li><strong>Service Providers:</strong> With third-party vendors who assist us in operating our business (payment processors, delivery services, IT support)</li>
                <li><strong>Legal Requirements:</strong> When required by law, court order, or government regulation</li>
                <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
                <li><strong>With Your Consent:</strong> When you have given explicit permission to share your information</li>
                <li><strong>Protection of Rights:</strong> To protect our rights, property, safety, or that of others</li>
              </ul>
            </div>

            {/* Data Security */}
            <div className="reveal-section transition-all duration-700 delay-600 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">6. Data Security</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Secure socket layer (SSL) encryption for data transmission</li>
                <li>Access controls and authentication protocols</li>
                <li>Regular security assessments and updates</li>
                <li>Secure storage systems with limited access</li>
                <li>Employee training on data protection practices</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-3">
                While we strive to protect your personal information, no method of transmission over the internet or electronic storage is 100% secure. We cannot guarantee absolute security.
              </p>
            </div>

            {/* Data Retention */}
            <div className="reveal-section transition-all duration-700 delay-700 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">7. Data Retention</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Generally, we retain:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4 mt-2">
                <li>Customer information: For the duration of our business relationship plus 5 years</li>
                <li>Transaction records: For 7 years as required by tax and accounting regulations</li>
                <li>Website usage data: For up to 12 months</li>
                <li>Inquiry and communication records: For 3 years</li>
              </ul>
            </div>

            {/* Your Rights */}
            <div className="reveal-section transition-all duration-700 delay-800 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">8. Your Rights</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                Depending on applicable law, you may have the following rights regarding your personal information:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li><strong>Access:</strong> Request a copy of your personal information we hold</li>
                <li><strong>Correction:</strong> Request correction of inaccurate or incomplete information</li>
                <li><strong>Deletion:</strong> Request deletion of your personal information (subject to legal obligations)</li>
                <li><strong>Restriction:</strong> Request restriction of processing your information</li>
                <li><strong>Objection:</strong> Object to processing based on legitimate interests</li>
                <li><strong>Data Portability:</strong> Request transfer of your data to another organization</li>
                <li><strong>Withdraw Consent:</strong> Withdraw consent at any time (where processing is based on consent)</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-3">
                To exercise any of these rights, please contact us using the information in Section 14. We will respond to your request within 30 days.
              </p>
            </div>

            {/* Cookies and Tracking Technologies */}
            <div className="reveal-section transition-all duration-700 delay-900 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">9. Cookies and Tracking Technologies</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                We use cookies and similar tracking technologies to enhance your experience on our website. Cookies are small text files placed on your device that help us:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Remember your preferences and settings</li>
                <li>Analyze website traffic and usage patterns</li>
                <li>Improve website performance and functionality</li>
                <li>Provide relevant content and advertisements</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-3">
                You can control cookies through your browser settings. Most browsers allow you to refuse cookies or alert you when cookies are being sent. However, disabling cookies may affect your ability to use certain features of our website.
              </p>
              <p className="text-gray-600 leading-relaxed mt-2">
                Types of cookies we use:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4 mt-1">
                <li><strong>Essential Cookies:</strong> Required for basic website functionality</li>
                <li><strong>Analytics Cookies:</strong> Help us understand how visitors use our site</li>
                <li><strong>Preference Cookies:</strong> Remember your settings and preferences</li>
              </ul>
            </div>

            {/* Children's Privacy */}
            <div className="reveal-section transition-all duration-700 delay-1000 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">10. Children's Privacy</h2>
              <p className="text-gray-600 leading-relaxed">
                Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us, and we will promptly delete such information.
              </p>
            </div>

            {/* International Data Transfers */}
            <div className="reveal-section transition-all duration-700 delay-1100 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">11. International Data Transfers</h2>
              <p className="text-gray-600 leading-relaxed">
                Your information may be transferred to and stored on servers located outside of Tanzania. We will take all steps reasonably necessary to ensure your data is treated securely and in accordance with this Privacy Policy. By using our services, you consent to such transfers.
              </p>
            </div>

            {/* Third-Party Links */}
            <div className="reveal-section transition-all duration-700 delay-1200 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">12. Third-Party Links</h2>
              <p className="text-gray-600 leading-relaxed">
                Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these external sites. We encourage you to read the privacy policies of any third-party websites you visit.
              </p>
            </div>

            {/* Changes to This Privacy Policy */}
            <div className="reveal-section transition-all duration-700 delay-1300 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">13. Changes to This Privacy Policy</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. We will notify you of any material changes by:
              </p>
              <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
                <li>Posting the updated policy on our website</li>
                <li>Updating the "Last Updated" date at the top of this policy</li>
                <li>Sending email notifications to registered users (for significant changes)</li>
              </ul>
              <p className="text-gray-600 leading-relaxed mt-3">
                We encourage you to review this Privacy Policy periodically to stay informed about how we protect your information.
              </p>
            </div>

            {/* Contact Information */}
            <div className="reveal-section transition-all duration-700 delay-1400 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">14. Contact Information</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
              </p>
              <div className="bg-gray-50 rounded-xl p-6 mt-4">
                <p className="text-gray-700 mb-2">
                  <i className="fas fa-building text-primary w-6"></i> <strong>KH MMBAGA Construction and Supplier</strong>
                </p>
                <p className="text-gray-700 mb-2">
                  <i className="fas fa-map-marker-alt text-primary w-6"></i> Plot 45, Nyerere Road, Arusha, Tanzania
                </p>
                <p className="text-gray-700 mb-2">
                  <i className="fas fa-phone text-primary w-6"></i> +255 756 000 123
                </p>
                <p className="text-gray-700 mb-2">
                  <i className="fas fa-envelope text-primary w-6"></i> privacy@khmmbaga.co.tz
                </p>
                <p className="text-gray-700">
                  <i className="fas fa-globe text-primary w-6"></i> www.khmmbaga.co.tz
                </p>
              </div>
            </div>

            {/* Complaint Procedure */}
            <div className="reveal-section transition-all duration-700 delay-1500 mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">15. Complaint Procedure</h2>
              <p className="text-gray-600 leading-relaxed mb-3">
                If you believe we have not complied with this Privacy Policy or applicable data protection laws, you may file a complaint:
              </p>
              <ol className="list-decimal list-inside text-gray-600 space-y-2 ml-4">
                <li>Contact us directly using the information above</li>
                <li>We will investigate your complaint and respond within 30 days</li>
                <li>If you are not satisfied with our response, you may contact the relevant data protection authority in Tanzania</li>
              </ol>
            </div>

            {/* Acknowledgment */}
            <div className="reveal-section transition-all duration-700 delay-1600 mt-8 pt-6 border-t border-gray-200">
              <p className="text-gray-500 text-sm text-center">
                By using KH MMBAGA's website and services, you acknowledge that you have read, understood, and agree to this Privacy Policy.
              </p>
              <p className="text-gray-400 text-xs text-center mt-4">
                © 2025 KH MMBAGA Construction and Supplier. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Note */}
      <section className="py-8 bg-primary/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-gray-600 text-sm">
            <i className="fas fa-shield-alt text-primary mr-2"></i>
            This Privacy Policy was last updated on January 1, 2025.
          </p>
        </div>
      </section>

      <style jsx>{`
        .reveal-section {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .reveal-section.visible {
          opacity: 1;
          transform: translateY(0);
        }
        
        .delay-100 { transition-delay: 0.1s; }
        .delay-200 { transition-delay: 0.2s; }
        .delay-300 { transition-delay: 0.3s; }
        .delay-400 { transition-delay: 0.4s; }
        .delay-500 { transition-delay: 0.5s; }
        .delay-600 { transition-delay: 0.6s; }
        .delay-700 { transition-delay: 0.7s; }
        .delay-800 { transition-delay: 0.8s; }
        .delay-900 { transition-delay: 0.9s; }
        .delay-1000 { transition-delay: 1.0s; }
        .delay-1100 { transition-delay: 1.1s; }
        .delay-1200 { transition-delay: 1.2s; }
        .delay-1300 { transition-delay: 1.3s; }
        .delay-1400 { transition-delay: 1.4s; }
        .delay-1500 { transition-delay: 1.5s; }
        .delay-1600 { transition-delay: 1.6s; }
      `}</style>
    </>
  );
}