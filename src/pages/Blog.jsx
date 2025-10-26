import { useState } from 'react';
import { Calendar, User, ArrowRight, Search, Filter, Clock, Users, BookOpen, Heart, MessageCircle, Shield, GraduationCap, Trophy } from 'lucide-react';

function Blog() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activePost, setActivePost] = useState(null);

  const blogCategories = [
    { id: 'all', name: 'All Updates', icon: <BookOpen size={16} /> },
    { id: 'academic-support', name: 'Academic Support', icon: <GraduationCap size={16} /> },
    { id: 'student-voice', name: 'Student Voice', icon: <Users size={16} /> },
    { id: 'tutorials', name: 'Tutorial Sessions', icon: <BookOpen size={16} /> },
    { id: 'events', name: 'Events & Activities', icon: <Trophy size={16} /> },
    { id: 'materials', name: 'Study Materials', icon: <BookOpen size={16} /> },
    { id: 'advocacy', name: 'Student Advocacy', icon: <Shield size={16} /> },
    { id: 'wellness', name: 'Student Wellness', icon: <Heart size={16} /> }
  ];

  const blogPosts = [
    {
      id: 1,
      title: "Mid-Semester Tutorial Sessions Schedule Released",
      excerpt: "Join our comprehensive tutorial sessions covering difficult courses. Free for all NACOS-KASU members!",
      content: "We've organized tutorial sessions for the most challenging courses this semester...",
      author: "Academic Committee",
      authorRole: "NACOS-KASU Team",
      date: "2024-02-15",
      category: "tutorials",
      readTime: "3 min read",
      image: "/images/blog/tutorial-sessions.jpg",
      tags: ["Tutorials", "Academic Support", "Free Classes", "Study Help"],
      urgent: true,
      action: "View Schedule"
    },
    {
      id: 2,
      title: "Student-Lecturer Dialogue: Resolving Course Concerns",
      excerpt: "We successfully mediated between students and Dr. Musa regarding CSC 301 course requirements.",
      content: "After receiving multiple concerns from students about CSC 301...",
      author: "Student Advocacy Team",
      authorRole: "NACOS-KASU Executive",
      date: "2024-02-12",
      category: "student-voice",
      readTime: "4 min read",
      image: "/images/blog/lecturer-dialogue.jpg",
      tags: ["Advocacy", "Course Issues", "Mediation", "Student Welfare"],
      urgent: false,
      action: "Read Resolution"
    },
    {
      id: 3,
      title: "Past Questions & Study Materials Now Available",
      excerpt: "Download compiled past questions and study materials for all computing courses.",
      content: "We've compiled past questions and study materials from various sources...",
      author: "Education Department",
      authorRole: "NACOS-KASU Team",
      date: "2024-02-10",
      category: "materials",
      readTime: "2 min read",
      image: "/images/blog/study-materials.jpg",
      tags: ["Study Materials", "Past Questions", "Resources", "Downloads"],
      urgent: true,
      action: "Download Now"
    },
    {
      id: 4,
      title: "Sports Festival 2024: Register Your Team!",
      excerpt: "Annual NACOS-KASU Sports Festival featuring football, basketball, and e-sports competitions.",
      content: "Get ready for the most exciting sports event of the semester...",
      author: "Events Committee",
      authorRole: "NACOS-KASU Team",
      date: "2024-02-08",
      category: "events",
      readTime: "5 min read",
      image: "/images/blog/sports-festival.jpg",
      tags: ["Sports", "Wellness", "Competition", "Registration"],
      urgent: false,
      action: "Register Team"
    },
    {
      id: 5,
      title: "How to Approach Difficult Lecturers: A Guide",
      excerpt: "Learn effective strategies for communicating with lecturers about academic challenges.",
      content: "Many students face challenges when approaching lecturers...",
      author: "Student Support Unit",
      authorRole: "NACOS-KASU Executive",
      date: "2024-02-05",
      category: "academic-support",
      readTime: "6 min read",
      image: "/images/blog/lecturer-communication.jpg",
      tags: ["Communication", "Guidance", "Academic Help", "Tips"],
      urgent: false,
      action: "Learn More"
    },
    {
      id: 6,
      title: "Mental Health Awareness Week Activities",
      excerpt: "Join us for stress management sessions, counseling, and wellness activities.",
      content: "Your mental health matters! We've organized a week of activities...",
      author: "Welfare Committee",
      authorRole: "NACOS-KASU Team",
      date: "2024-02-03",
      category: "wellness",
      readTime: "4 min read",
      image: "/images/blog/mental-health.jpg",
      tags: ["Wellness", "Mental Health", "Support", "Activities"],
      urgent: true,
      action: "View Schedule"
    },
    {
      id: 7,
      title: "Course Representation: We Need Your Feedback",
      excerpt: "Share your course challenges with your class reps for collective action.",
      content: "Your class representatives are collecting feedback about course difficulties...",
      author: "Class Representatives",
      authorRole: "Student Leaders",
      date: "2024-02-01",
      category: "student-voice",
      readTime: "3 min read",
      image: "/images/blog/feedback.jpg",
      tags: ["Feedback", "Representation", "Course Issues", "Action"],
      urgent: false,
      action: "Submit Feedback"
    },
    {
      id: 8,
      title: "Programming Bootcamp: From Zero to Hero",
      excerpt: "Free intensive programming bootcamp for beginners and intermediate students.",
      content: "Master programming fundamentals with our 4-week intensive bootcamp...",
      author: "Technical Team",
      authorRole: "NACOS-KASU Experts",
      date: "2024-01-28",
      category: "tutorials",
      readTime: "3 min read",
      image: "/images/blog/programming-bootcamp.jpg",
      tags: ["Programming", "Bootcamp", "Free Training", "Skills"],
      urgent: false,
      action: "Apply Now"
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      'academic-support': 'bg-blue-100 text-blue-800',
      'student-voice': 'bg-green-100 text-green-800',
      'tutorials': 'bg-purple-100 text-purple-800',
      'events': 'bg-orange-100 text-orange-800',
      'materials': 'bg-indigo-100 text-indigo-800',
      'advocacy': 'bg-red-100 text-red-800',
      'wellness': 'bg-pink-100 text-pink-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-15">
      <div className="container mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">NACOS-KASU Student Support Hub</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your voice, your support, your success. Stay updated with academic help, events, and student advocacy.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="max-w-6xl mx-auto mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg p-4 text-center shadow-sm">
              <Users className="mx-auto text-green-800 mb-2" size={32} />
              <div className="text-2xl font-bold text-gray-800">500+</div>
              <div className="text-sm text-gray-600">Students Helped</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-sm">
              <GraduationCap className="mx-auto text-green-800 mb-2" size={32} />
              <div className="text-2xl font-bold text-gray-800">50+</div>
              <div className="text-sm text-gray-600">Tutorial Sessions</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-sm">
              <Shield className="mx-auto text-green-800 mb-2" size={32} />
              <div className="text-2xl font-bold text-gray-800">30+</div>
              <div className="text-sm text-gray-600">Issues Resolved</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-sm">
              <Trophy className="mx-auto text-green-800 mb-2" size={32} />
              <div className="text-2xl font-bold text-gray-800">15+</div>
              <div className="text-sm text-gray-600">Events Monthly</div>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="max-w-6xl mx-auto mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search for tutorials, events, support..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <select
                className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 appearance-none bg-white min-w-[200px]"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {blogCategories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Urgent Announcements */}
        {filteredPosts.filter(post => post.urgent).length > 0 && (
          <div className="max-w-6xl mx-auto mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="text-red-500 mr-2">⚠️</span>
              Urgent Announcements
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredPosts.filter(post => post.urgent).map((post) => (
                <div key={post.id} className="bg-red-50 border border-red-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getCategoryColor(post.category)}`}>
                      {blogCategories.find(cat => cat.id === post.category)?.name}
                    </span>
                    <span className="text-red-500 text-sm font-semibold">URGENT</span>
                  </div>
                  <h3 className="font-bold text-gray-800 mb-2">{post.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{formatDate(post.date)}</span>
                    <button className="bg-red-600 text-white px-3 py-1 rounded text-sm font-semibold hover:bg-red-700 transition-colors">
                      {post.action}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Main Content Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <article key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 border border-gray-100">
                {/* Category Badge */}
                <div className="p-4 pb-0">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(post.category)}`}>
                    {blogCategories.find(cat => cat.id === post.category)?.icon}
                    <span className="ml-1">
                      {blogCategories.find(cat => cat.id === post.category)?.name}
                    </span>
                  </span>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-bold text-gray-800 mb-2 line-clamp-2 leading-tight">
                    {post.title}
                  </h3>

                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                    <div className="flex items-center">
                      <User size={12} className="mr-1" />
                      {post.author}
                    </div>
                    <div className="flex items-center">
                      <Calendar size={12} className="mr-1" />
                      {formatDate(post.date)}
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {post.tags.slice(0, 2).map((tag, index) => (
                      <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Button */}
                  <button className="w-full bg-green-800 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center group">
                    {post.action}
                    <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-12 max-w-6xl mx-auto">
            <Search size={64} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No updates found</h3>
            <p className="text-gray-500 mb-6">Try adjusting your search or filter criteria.</p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 max-w-md mx-auto">
              <h4 className="font-semibold text-green-800 mb-2">Need Help?</h4>
              <p className="text-green-700 text-sm mb-4">
                Can't find what you're looking for? Contact our support team directly.
              </p>
              <button className="bg-green-800 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-700 transition-colors">
                Get Help Now
              </button>
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="max-w-6xl mx-auto mt-12 bg-gradient-to-r from-green-800 to-green-600 rounded-2xl p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Need Immediate Assistance?</h2>
          <p className="text-green-100 mb-6 max-w-2xl mx-auto">
            Having issues with courses, lecturers, or need academic support? Our team is here to help you succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Report an Issue
            </button>
            <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-800 transition-colors">
              Join Tutorial
            </button>
            <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-800 transition-colors">
              Suggest Event
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Blog;