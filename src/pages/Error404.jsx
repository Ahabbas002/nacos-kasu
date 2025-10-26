import { Link } from 'react-router-dom';
import { Home, ArrowLeft, AlertCircle, Users, BookOpen } from 'lucide-react';

function Error404() {
  const popularLinks = [
    { path: '/', label: 'Home', icon: <Home size={18} /> },
    { path: '/events', label: 'Events', icon: <BookOpen size={18} /> },
    { path: '/blog', label: 'Blog', icon: <BookOpen size={18} /> },
    { path: '/about/association', label: 'About Us', icon: <Users size={18} /> },
    { path: '/gallery', label: 'Gallery', icon: <BookOpen size={18} /> },
    { path: '/contact', label: 'Contact', icon: <BookOpen size={18} /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-gray-100 pt-20">
      <div className="container mx-auto px-4 sm:px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Main Error Content */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="w-32 h-32 bg-red-100 rounded-full flex items-center justify-center">
                  <AlertCircle className="text-red-600" size={64} />
                </div>
                <div className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full w-12 h-12 flex items-center justify-center text-2xl font-bold">
                  404
                </div>
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
              Page Not Found
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
              Oops! The page you're looking for seems to have taken a break. 
              It might have been moved, deleted, or you entered the wrong URL.
            </p>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 max-w-2xl mx-auto mb-8">
              <div className="flex items-start">
                <AlertCircle className="text-yellow-600 mt-1 mr-3 flex-shrink-0" size={20} />
                <div className="text-left">
                  <h3 className="font-semibold text-yellow-800 mb-2">Student Support Tip</h3>
                  <p className="text-yellow-700 text-sm">
                    If you're looking for academic support, tutorials, or need help with course issues, 
                    please visit our <Link to="/blog" className="font-semibold underline">Blog</Link> or 
                    <Link to="/contact" className="font-semibold underline ml-1">Contact</Link> page for assistance.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              to="/"
              className="inline-flex items-center justify-center px-8 py-4 bg-green-800 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl"
            >
              <Home size={20} className="mr-3" />
              Back to Homepage
            </Link>
            
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-800 font-semibold rounded-lg hover:bg-gray-50 transition-colors border border-gray-300 shadow-lg hover:shadow-xl"
            >
              <ArrowLeft size={20} className="mr-3" />
              Go Back
            </button>
          </div>

          {/* Popular Links Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Popular Pages You Might Be Looking For
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {popularLinks.map((link, index) => (
                <Link
                  key={index}
                  to={link.path}
                  className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-green-50 hover:border-green-200 border border-transparent transition-all duration-300 group"
                >
                  <span className="text-green-700 mr-3 group-hover:scale-110 transition-transform">
                    {link.icon}
                  </span>
                  <span className="font-semibold text-gray-700 group-hover:text-green-800">
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Support */}
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">
              Still need help? Our student support team is here for you.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center text-green-800 font-semibold hover:text-green-700 transition-colors"
            >
              <Users size={20} className="mr-2" />
              Contact Student Support
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="fixed bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-green-600 to-green-800 opacity-10"></div>
    </div>
  );
}

export default Error404;