import { NavLink } from "react-router-dom";
import { MapPin, Mail, Twitter, Linkedin, Instagram } from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="bg-green-800 text-white opacity-90">
        {/* Main Footer Content */}
        <div className="container mx-auto px-7 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Brand Section */}
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <img src={'/images/NACOS.png'} className="w-auto h-12 mr-3" alt="NACOS Logo"/>
                <span className="text-2xl font-bold">NACOS-KASU</span>
              </div>
              <p className="text-gray-300 mb-4 max-w-md">
                Nigeria Association of Computing Students, Kaduna State University. 
                Empowering students through technology, innovation, and collaboration.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  <Twitter size={24} />
                </a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  <Linkedin size={24} />
                </a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  <Instagram size={24} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><NavLink to="/" className="text-gray-300 hover:text-white transition-colors">Home</NavLink></li>
                <li><NavLink to="/about/association" className="text-gray-300 hover:text-white transition-colors">About</NavLink></li>
                <li><NavLink to="/events" className="text-gray-300 hover:text-white transition-colors">Events</NavLink></li>
                <li><NavLink to="/gallery" className="text-gray-300 hover:text-white transition-colors">Gallery</NavLink></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-start">
                  <MapPin size={20} className="mr-2 mt-0.5 flex-shrink-0" />
                  Kaduna State University
                </li>
                <li className="flex items-start">
                  <Mail size={20} className="mr-2 mt-0.5 flex-shrink-0" />
                  nacos@kasu.edu.ng
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-green-700">
          <div className="container mx-auto px-7 py-4">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-300 text-sm mb-2 md:mb-0">
                © {currentYear} NACOS-KASU. All rights reserved.
              </p>
              <div className="flex space-x-6 text-gray-300 text-sm">
                <NavLink to="/gallery" className="hover:text-white transition-colors">Gallery</NavLink>
                <NavLink to="/blog" className="hover:text-white transition-colors">Blog</NavLink>
                <NavLink to="/contact" className="hover:text-white transition-colors">Contact</NavLink>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer