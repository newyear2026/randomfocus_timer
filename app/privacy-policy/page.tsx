import Header from '@/components/Header';
import Footer from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | RandomFocus',
  description: 'RandomFocus Privacy Policy - Learn how we collect, use, and protect your data.',
};

export default function PrivacyPolicy() {
  return (
    <>
      <Header />
      <main className="pt-20 md:pt-24 min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Privacy Policy
            </h1>
            <p className="text-gray-600 mb-8">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>

            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Overview</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  RandomFocus (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your privacy. 
                  This Privacy Policy explains how we collect, use, and safeguard your information when you use our mobile application.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  <strong>App Name:</strong> RandomFocus<br />
                  <strong>Contact:</strong> jacobooh7307@gmail.com
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Information We Collect</h2>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3">2.1. Device ID (Advertising ID)</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We collect your device&apos;s Advertising ID through Google Mobile Ads. This identifier is used solely for 
                  advertising purposes and is shared with Google to display relevant advertisements within the app.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  You have the right to reset or disable your Advertising ID at any time through your device settings. 
                  Please note that disabling your Advertising ID may affect the availability of certain features or services.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">2.2. App Usage Data (Local Storage Only)</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The following data is stored locally on your device and is <strong>never transmitted to our servers</strong>:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                  <li>Timer session records</li>
                  <li>Wheel spin history</li>
                  <li>Language preferences</li>
                  <li>App settings and preferences</li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  <strong>Important:</strong> All app usage data is stored exclusively on your device using encrypted 
                  local storage (SharedPreferences). This data is not accessible to us or any third parties.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Information We Do NOT Collect</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We want to be transparent about what we do not collect. RandomFocus does not collect:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                  <li>Location information</li>
                  <li>Personal identification information (name, email, phone number, etc.)</li>
                  <li>Financial information</li>
                  <li>Health information</li>
                  <li>Contacts</li>
                  <li>Photos or videos</li>
                  <li>Any other personal information</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. How We Use Your Information</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We use the collected information for the following purposes:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                  <li><strong>App Functionality:</strong> To provide and maintain the core features of RandomFocus</li>
                  <li><strong>Advertising:</strong> To display relevant advertisements through Google Mobile Ads</li>
                  <li><strong>User Experience:</strong> To improve app performance and user experience</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Data Storage</h2>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">5.1. Local Storage Data</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  All app usage data (timer sessions, spin history, settings) is stored exclusively on your device. 
                  This data remains on your device until you uninstall the app or clear the app data.
                </p>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">5.2. Advertising ID</h3>
                <p className="text-gray-700 leading-relaxed">
                  Advertising IDs are managed according to Google Mobile Ads policies. For more information, 
                  please refer to{' '}
                  <a
                    href="https://policies.google.com/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 hover:text-indigo-800 underline"
                  >
                    Google&apos;s Privacy Policy
                  </a>
                  .
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Third-Party Services</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  RandomFocus uses the following third-party service:
                </p>
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Google Mobile Ads</h3>
                  <p className="text-gray-700 leading-relaxed mb-2">
                    We use Google Mobile Ads to display advertisements in our app. Google may collect and use 
                    your Advertising ID to show you relevant ads.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    For more information about how Google handles your data, please visit:{' '}
                    <a
                      href="https://policies.google.com/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 hover:text-indigo-800 underline"
                    >
                      https://policies.google.com/privacy
                    </a>
                  </p>
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Your Rights</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  You have the following rights regarding your data:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                  <li><strong>Advertising ID Control:</strong> You can reset or disable your Advertising ID through your device settings</li>
                  <li><strong>Data Deletion:</strong> Uninstalling the app will delete all locally stored data</li>
                  <li><strong>Inquiry:</strong> You can contact us at jacobooh7307@gmail.com with any questions or concerns</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Security</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We take data security seriously:
                </p>
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                  <li>All local data is stored exclusively on your device</li>
                  <li>We use encrypted storage (SharedPreferences) for sensitive data</li>
                  <li>No personal data is transmitted to external servers</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Children&apos;s Privacy</h2>
                <p className="text-gray-700 leading-relaxed">
                  RandomFocus does not knowingly collect personal information from children under the age of 13. 
                  If you are a parent or guardian and believe your child has provided us with personal information, 
                  please contact us immediately at jacobooh7307@gmail.com.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Changes to This Privacy Policy</h2>
                <p className="text-gray-700 leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify you of any changes by posting 
                  the new Privacy Policy on this page and updating the &quot;Last updated&quot; date. You are advised to review 
                  this Privacy Policy periodically for any changes.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Contact Us</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If you have any questions about this Privacy Policy, please contact us:
                </p>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-gray-700">
                    <strong>Email:</strong>{' '}
                    <a
                      href="mailto:jacobooh7307@gmail.com"
                      className="text-indigo-600 hover:text-indigo-800 underline"
                    >
                      jacobooh7307@gmail.com
                    </a>
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
