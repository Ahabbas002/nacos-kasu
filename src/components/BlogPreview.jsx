import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight, Clock, BookOpen } from 'lucide-react';

function BlogPreview() {
  const featuredPosts = [
    {
      id: 1,
      title: "Mid-Semester Tutorial Sessions Schedule Released",
      excerpt: "Join our comprehensive tutorial sessions covering difficult courses. Free for all NACOS-KASU members!",
      author: "Academic Committee",
      date: "2024-02-15",
      category: "tutorials",
      readTime: "3 min read",
      image: "/images/blog/tutorial-sessions.jpg"
    },
    {
      id: 2,
      title: "Student-Lecturer Dialogue: Resolving Course Concerns",
      excerpt: "We successfully mediated between students and Dr. Musa regarding CSC 301 course requirements.",
      author: "Student Advocacy Team",
      date: "2024-02-12",
      category: "student-voice",
      readTime: "4 min read",
      image: "/images/blog/lecturer-dialogue.jpg"
    },
    {
      id: 3,
      title: "Sports Festival 2024: Register Your Team!",
      excerpt: "Annual NACOS-KASU Sports Festival featuring football, basketball, and e-sports competitions.",
      author: "Events Committee",
      date: "2024-02-08",
      category: "events",
      readTime: "5 min read",
      image: "/images/blog/sports-festival.jpg"
    }
  ];

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-green-800 mb-4">
            Latest Student Updates
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Stay informed about tutorials, events, and student support initiatives
          </p>
          <Link 
            to="/blog" 
            className="inline-flex items-center text-green-800 font-semibold hover:text-green-700 mt-4 group"
          >
            View All Updates
            <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Featured Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {featuredPosts.map((post) => (
            <article key={post.id} className="bg-gray-50 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 border border-gray-200">
              {/* Post Image */}
              <div className="h-48 bg-gradient-to-br from-green-600 to-green-800 flex items-center justify-center">
                <div className="text-white text-center p-4">
                  <h3 className="text-xl font-bold mb-2 line-clamp-2">{post.title}</h3>
                  <div className="flex justify-center space-x-1">
                    <span className="px-2 py-1 bg-white bg-opacity-20 rounded text-xs">
                      {post.category}
                    </span>
                  </div>
                </div>
              </div>

              {/* Post Content */}
              <div className="p-6">
                <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                  <div className="flex items-center">
                    <User size={14} className="mr-1" />
                    {post.author}
                  </div>
                  <div className="flex items-center">
                    <Calendar size={14} className="mr-1" />
                    {formatDate(post.date)}
                  </div>
                </div>

                <h3 className="font-bold text-gray-800 mb-3 line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-500">
                    <Clock size={14} className="mr-1" />
                    {post.readTime}
                  </div>
                  <Link 
                    to={`/blog/${post.id}`}
                    className="text-green-800 font-semibold hover:text-green-700 text-sm flex items-center group"
                  >
                    Read More
                    <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Quick Support Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16">
          <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-green-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="text-white" size={24} />
            </div>
            <h3 className="font-bold text-green-800 mb-2">Student Advocacy</h3>
            <p className="text-green-700 text-sm mb-4">
              Having issues with courses or lecturers? We'll advocate for you.
            </p>
            <Link 
              to="/contact" 
              className="text-green-800 font-semibold text-sm hover:text-green-700"
            >
              Report Issue →
            </Link>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-blue-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="text-white" size={24} />
            </div>
            <h3 className="font-bold text-blue-800 mb-2">Academic Support</h3>
            <p className="text-blue-700 text-sm mb-4">
              Free tutorials, study materials, and academic guidance.
            </p>
            <Link 
              to="/blog?category=tutorials" 
              className="text-blue-800 font-semibold text-sm hover:text-blue-700"
            >
              Find Help →
            </Link>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-orange-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="text-white" size={24} />
            </div>
            <h3 className="font-bold text-orange-800 mb-2">Events & Activities</h3>
            <p className="text-orange-700 text-sm mb-4">
              Join sports, workshops, and community building events.
            </p>
            <Link 
              to="/events" 
              className="text-orange-800 font-semibold text-sm hover:text-orange-700"
            >
              View Events →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BlogPreview;