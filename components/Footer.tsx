import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-xl font-bold mb-4">RandomFocus</h3>
            <p className="text-sm text-gray-400">
              Focus with Random Timer Sessions
            </p>
            <p className="text-sm text-gray-500 mt-2">Version 1.0.0</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <p className="text-gray-400 text-sm">
              For inquiries, please contact us at:
            </p>
            <a
              href="mailto:jacobooh7307@gmail.com"
              className="text-indigo-400 hover:text-indigo-300 transition-colors text-sm"
            >
              jacobooh7307@gmail.com
            </a>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © 2024 RandomFocus. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
