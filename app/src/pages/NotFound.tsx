import { Link } from 'react-router';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#F7FAFC] to-[#EDF6F9] px-4">
      <div className="text-center">
        <div className="w-24 h-24 bg-teal/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl font-bold text-teal">404</span>
        </div>
        <h1 className="font-display font-bold text-2xl text-[#1F2937] mb-2">Page not found</h1>
        <p className="text-[#6B7280] mb-8">The page you&apos;re looking for doesn&apos;t exist.</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-teal text-white font-medium rounded-2xl hover:bg-teal-500 transition-colors"
        >
          <Home className="w-4 h-4" /> Go Home
        </Link>
      </div>
    </div>
  );
}
