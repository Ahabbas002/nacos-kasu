import { NavLink, useNavigate } from "react-router-dom"
import { useState } from "react"
import { Menu, X, ChevronDown, ChevronUp, Home, Users, Calendar, Image, BookOpen, Phone, UserCog, GraduationCap, History} from "lucide-react"

function NavBar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isAboutOpen, setIsAboutOpen] = useState(false)
  const [isMobileAboutOpen, setIsMobileAboutOpen] = useState(false)
  const navigate = useNavigate()

  const activeLink = ({ isActive }) => 
    isActive ?
      'text-white bg-green-700 px-3 py-2 rounded-md font-semibold transition-colors flex items-center' :
      'text-white hover:bg-green-700 px-3 py-2 rounded-md font-semibold transition-colors flex items-center'

  const mobileActiveLink = ({ isActive }) =>
    isActive ?
      'text-green-800 bg-green-100 px-4 py-3 rounded-lg font-semibold transition-colors flex items-center' :
      'text-white hover:bg-gray-100 px-4 py-3 rounded-lg font-semibold transition-colors flex items-center'

  const handleAboutSelect = (value) => {
    if (value) {
      navigate(value)
      setIsAboutOpen(false)
      setIsMobileMenuOpen(false)
      setIsMobileAboutOpen(false)
    }
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
    setIsMobileAboutOpen(false)
  }

  const toggleMobileAbout = () => {
    setIsMobileAboutOpen(!isMobileAboutOpen)
  }

  // About submenu items with icons
  const aboutItems = [
    { path: '/about/association', label: 'Association', icon: <Users size={18} /> },
    { path: '/about/executive-council', label: 'Executive Council', icon: <UserCog size={18} /> },
    { path: '/about/patrons-matrons', label: 'Patrons/Matrons', icon: <GraduationCap size={18} /> },
    { path: '/about/past-presidents', label: 'Past Presidents', icon: <History size={18} /> }
  ]

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-green-800 shadow-lg z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-19">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <NavLink 
                to="/" 
                className="flex items-center space-x-2 group"
                onClick={closeMobileMenu}
              >
                <img 
                  src="/images/NACOS.png" 
                  className="h-8 w-auto sm:h-10 transition-transform group-hover:scale-105" 
                  alt="NACOS Logo"
                />
                <span className="text-white text-lg sm:text-xl lg:text-2xl font-bold">
                  NACOS-KASU
                </span>
              </NavLink>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:block">
              <div className="ml-10 flex items-baseline space-x-1">
                <NavLink to="/" className={activeLink}>
                  <Home size={18} className="mr-2" />
                  Home
                </NavLink>

                {/* About Dropdown for Desktop */}
                <div className="relative">
                  <button
                    className="text-white hover:bg-green-700 px-3 py-2 rounded-md font-semibold flex items-center transition-colors group"
                    onMouseEnter={() => setIsAboutOpen(true)}
                    onMouseLeave={() => setIsAboutOpen(false)}
                  >
                    <Users size={18} className="mr-2" />
                    About
                    <ChevronDown size={16} className="ml-1 transition-transform group-hover:rotate-180" />
                  </button>
                  
                  {isAboutOpen && (
                    <div 
                      className="absolute left-0 mt-2 w-64 bg-white rounded-lg shadow-xl py-2 z-50 border border-gray-200"
                      onMouseEnter={() => setIsAboutOpen(true)}
                      onMouseLeave={() => setIsAboutOpen(false)}
                    >
                      {aboutItems.map((item) => (
                        <button
                          key={item.path}
                          onClick={() => handleAboutSelect(item.path)}
                          className="w-full text-left px-4 py-3 text-green-700 hover:bg-green-50 hover:text-green-800 text-sm font-medium transition-colors flex items-center"
                        >
                          <span className="mr-3 text-green-700">{item.icon}</span>
                          {item.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <NavLink to="/events" className={activeLink}>
                  <Calendar size={18} className="mr-2" />
                  Events
                </NavLink>

                <NavLink to="/gallery" className={activeLink}>
                  <Image size={18} className="mr-2" />
                  Gallery
                </NavLink>

                <NavLink to="/blog" className={activeLink}>
                  <BookOpen size={18} className="mr-2" />
                  Blog
                </NavLink>

                <NavLink to="/contact" className={activeLink}>
                  <Phone size={18} className="mr-2" />
                  Contact
                </NavLink>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={toggleMobileMenu}
                className="inline-flex items-center justify-center p-3 rounded-md text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white transition-colors"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                {isMobileMenuOpen ? (
                  <X className="block h-6 w-6" />
                ) : (
                  <Menu className="block h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="px-4 pt-2 pb-6 space-y-1 bg-green-700 border-t border-green-600">
            {/* Home */}
            <NavLink 
              to="/" 
              className={mobileActiveLink}
              onClick={closeMobileMenu}
            >
              <Home size={20} className="mr-3" />
              Home
            </NavLink>

            {/* About with dropdown */}
            <div className="space-y-1">
              <button
                onClick={toggleMobileAbout}
                className="w-full text-left text-white hover:bg-gray-100 px-4 py-3 rounded-lg font-semibold transition-colors flex items-center justify-between"
              >
                <div className="flex items-center">
                  <Users size={20} className="mr-3" />
                  About
                </div>
                {isMobileAboutOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
              
              <div className={`ml-4 space-y-1 transition-all duration-300 ${
                isMobileAboutOpen ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
              }`}>
                {aboutItems.map((item) => (
                  <button
                    key={item.path}
                    onClick={() => handleAboutSelect(item.path)}
                    className="w-full text-left text-white hover:bg-gray-50 px-4 py-3 rounded-lg text-sm font-medium transition-colors flex items-center"
                  >
                    <span className="mr-3 text-green-700">{item.icon}</span>
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Events */}
            <NavLink 
              to="/events" 
              className={mobileActiveLink}
              onClick={closeMobileMenu}
            >
              <Calendar size={20} className="mr-3" />
              Events
            </NavLink>

            {/* Gallery */}
            <NavLink 
              to="/gallery" 
              className={mobileActiveLink}
              onClick={closeMobileMenu}
            >
              <Image size={20} className="mr-3" />
              Gallery
            </NavLink>

            {/* Blog */}
            <NavLink 
              to="/blog" 
              className={mobileActiveLink}
              onClick={closeMobileMenu}
            >
              <BookOpen size={20} className="mr-3" />
              Blog
            </NavLink>

            {/* Contact */}
            <NavLink 
              to="/contact" 
              className={mobileActiveLink}
              onClick={closeMobileMenu}
            >
              <Phone size={20} className="mr-3" />
              Contact
            </NavLink>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-transparent z-40 lg:hidden"
          onClick={closeMobileMenu}
        />
      )}
    </>
  )
}

export default NavBar