import { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const galleryItems = [
    {
      id: 1,
      title: "Dean of the Faculty with EXCOS",
      category: "meeting",
      image: "/images/gallery/EXCUS-DEEN.jpg",
      date: "2025-09-02",
      description: "EXCOS meeting with the newly appointed Deen cogratulating him for his new position"
    },
    {
      id: 2,
      title: "Dean of the Faculty with EXCOS",
      category: "meeting",
      image: "/images/gallery/EXCUS-DEEN1.jpg",
      date: "2025-09-02",
      description: "EXCOS meeting with the newly appointed Deen cogratulating him for his new position"
    },
    {
      id: 3,
      title: "Dean of the Faculty with EXCOS",
      category: "meeting",
      image: "/images/gallery/EXCUS-DEEN2.jpg",
      date: "2025-09-02",
      description: "EXCOS meeting with the newly appointed Deen cogratulating him for his new position"
    },
    {
      id: 4,
      title: "Dean of the Faculty with EXCOS",
      category: "meeting",
      image: "/images/gallery/EXCUS-DEEN3.jpg",
      date: "2025-09-02",
      description: "EXCOS meeting with the newly appointed Deen cogratulating him for his new position"
    },
    {
      id: 5,
      title: "Student Lecture",
      category: "events",
      image: "/images/gallery/allstaracademy.jpg",
      date: "2025-06-24",
      description: "AllStar Academy Educating Students on Web3 Development, PHASE ONE"
    }
    ,
    {
      id: 6,
      title: "Student Lecture",
      category: "events",
      image: "/images/gallery/allstaracademy1.jpg",
      date: "2025-06-24",
      description: "Mr. Indomietable Web3 Development Educator"
    },
    {
      id: 7,
      title: "Student Lecture",
      category: "events",
      image: "/images/gallery/allstaracademy2.jpg",
      date: "2025-06-24",
      description: "Students Leaders with AllStar Academy Staffs"
    },
    {
      id: 8,
      title: "Student Lecture",
      category: "events",
      image: "/images/gallery/allstaracademy3.jpg",
      date: "2025-06-24",
      description: "Educating Students on Web3 Development"
    },
    {
      id: 9,
      title: "Student Lecture",
      category: "events",
      image: "/images/gallery/allstaracademy4.jpg",
      date: "2025-06-24",
      description: "Educating Students on Web3 Development"
    },
    {
      id: 10,
      title: "Student Lecture",
      category: "events",
      image: "/images/gallery/allstaracademy5.jpg",
      date: "2025-06-24",
      description: "Educating Students on Web3 Development"
    },
    {
      id: 11,
      title: "Student Lecture",
      category: "events",
      image: "/images/gallery/allstaracademy6.jpg",
      date: "2025-09-03",
      description: "AllStar Academy Educating Students on Web3 Development, PHASE 2"
    },
    {
      id: 12,
      title: "Student Lecture",
      category: "events",
      image: "/images/gallery/allstaracademy7.jpg",
      date: "2025-09-03",
      description: "Educating Students on Web3 Development"
    },
    {
      id: 13,
      title: "Student Lecture",
      category: "events",
      image: "/images/gallery/allstaracademy8.jpg",
      date: "2025-09-03",
      description: "Educating Students on Web3 Development"
    },
    {
      id: 14,
      title: "Student Lecture",
      category: "events",
      image: "/images/gallery/allstaracademy9.jpg",
      date: "2025-09-03",
      description: "Educating Students on Web3 Development"
    },
    {
      id: 15,
      title: "Student Lecture",
      category: "events",
      image: "/images/gallery/allstaracademy10.jpg",
      date: "2025-09-03",
      description: "Educating Students on Web3 Development"
    },
    {
      id: 16,
      title: "Student Lecture",
      category: "events",
      image: "/images/gallery/allstaracademy11.jpg",
      date: "2025-09-03",
      description: "Educating Students on Web3 Development"
    },
    {
      id: 17,
      title: "Student Lecture",
      category: "events",
      image: "/images/gallery/allstaracademy12.jpg",
      date: "2025-09-03",
      description: "Educating Students on Web3 Development"
    },
    {
      id: 18,
      title: "Student Lecture",
      category: "events",
      image: "/images/gallery/allstaracademy13.jpg",
      date: "2025-09-03",
      description: "Educating Students on Web3 Development"
    },
    {
      id: 19,
      title: "Diamond Project",
      category: "workshop",
      image: "/images/gallery/diamondproject.jpg",
      date: "2025-08-07",
      description: "Enlightening Students About Diamond Project"
    },
    {
      id: 20,
      title: "Diamond Project",
      category: "workshop",
      image: "/images/gallery/diamondproject1.jpg",
      date: "2025-08-07",
      description: "Enlightening Students About Diamond Project"
    },
    {
      id: 21,
      title: "Diamond Project",
      category: "workshop",
      image: "/images/gallery/diamondproject2.jpg",
      date: "2025-08-07",
      description: "Enlightening Students About Diamond Project"
    },
    {
      id: 22,
      title: "Diamond Project",
      category: "workshop",
      image: "/images/gallery/diamondproject3.jpg",
      date: "2025-08-07",
      description: "Enlightening Students About Diamond Project"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Photos' },
    { id: 'events', name: 'Events' },
    { id: 'workshop', name: 'Workshops' },
    { id: 'hackathon', name: 'Hackathons' },
    { id: 'meeting', name: 'meeting' },
    { id: 'competition', name: 'Competitions' },
    { id: 'visit', name: 'Industry Visits' }
  ];

  const filteredItems = galleryItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = activeFilter === 'all' || item.category === activeFilter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gray-50 pt-15">
      <div className="container mx-auto px-7 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Gallery</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore moments from our events, workshops, and activities through the lens.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search photos..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Filter Dropdown */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <select
                className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 appearance-none bg-white"
                value={activeFilter}
                onChange={(e) => setActiveFilter(e.target.value)}
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-8xl mx-auto">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => setSelectedImage(item)}
            >
              <div className="h-64 bg-gradient-to-br from-green-600 to-green-800 flex flex-col items-center justify-center">
                
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="h-70 w-full overflow-hidden object-cover"
                />

                <div className="text-white text-center p-2">
                  <div className="text-lg font-semibold mb-1">{item.title}</div>
                  <div className="text-sm opacity-90">{item.description}</div>
                </div>

              </div>

              <div className="p-4">
                <div className="flex justify-between items-center text-sm text-gray-600">
                  <span className="capitalize">{item.category}</span>
                  <span>{new Date(item.date).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <Search size={64} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No photos found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-4xl max-h-full overflow-auto">
            <div className="p-4 border-b flex justify-between items-center">
              <h3 className="text-xl font-semibold">{selectedImage.title}</h3>
              <button 
                onClick={() => setSelectedImage(null)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-6">
              <div className="h-96 bg-gradient-to-br from-green-600 to-green-800 flex flex-col items-center justify-center mb-4 rounded">
                
                <img 
                  src={selectedImage.image} 
                  alt={selectedImage.name}
                  className="h-screen w-screen overflow-hidden object-cover"
                />

              </div>
              <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                <div>
                  <strong>Category:</strong> {selectedImage.category}
                </div>
                <div>
                  <strong>Date:</strong> {new Date(selectedImage.date).toLocaleDateString()}
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default Gallery;