import { useState } from 'react';
import { Calendar, MapPin, Users, Clock, BookOpen, Shield, Heart, Trophy, ArrowRight, Filter, Search } from 'lucide-react';

function Events() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const eventCategories = [
    { id: 'all', name: 'All Events', icon: <Calendar size={16} /> },
    { id: 'tutorials', name: 'Tutorial Sessions', icon: <BookOpen size={16} /> },
    { id: 'academic', name: 'Academic Support', icon: <BookOpen size={16} /> },
    { id: 'advocacy', name: 'Student Advocacy', icon: <Shield size={16} /> },
    { id: 'sports', name: 'Sports & Wellness', icon: <Trophy size={16} /> },
    { id: 'social', name: 'Social Events', icon: <Users size={16} /> },
    { id: 'workshops', name: 'Workshops', icon: <BookOpen size={16} /> }
  ];

  const events = [
    {
      id: 1,
      title: "Mid-Semester Programming Tutorials",
      description: "Free programming tutorials covering Java, Python, and Web Development for all computing students.",
      date: "2024-03-15",
      time: "2:00 PM - 4:00 PM",
      venue: "Computer Lab 3",
      category: "tutorials",
      type: "free",
      attendees: 45,
      status: "past",
      image: "/images/events/programming-tutorials.jpg",
      organizer: "Academic Committee",
      action: "Join Session",
      urgent: true,
      tags: ["Programming", "Free", "Tutorial", "Hands-on"]
    },
    {
      id: 2,
      title: "Student-Lecturer Dialogue Session",
      description: "Open forum to discuss course challenges and academic concerns with department lecturers.",
      date: "2024-03-18",
      time: "10:00 AM - 12:00 PM",
      venue: "Lecture Hall A",
      category: "advocacy",
      type: "free",
      attendees: 80,
      status: "past",
      image: "/images/events/dialogue-session.jpg",
      organizer: "Student Advocacy Team",
      action: "Register to Speak",
      urgent: true,
      tags: ["Dialogue", "Advocacy", "Course Issues", "Mediation"]
    },
    {
      id: 3,
      title: "NACOS-KASU Sports Festival 2024",
      description: "Annual sports competition featuring football, basketball, table tennis, and e-sports tournaments.",
      date: "2024-03-22",
      time: "8:00 AM - 6:00 PM",
      venue: "University Sports Complex",
      category: "sports",
      type: "free",
      attendees: 200,
      status: "past",
      image: "/images/events/sports-festival.jpg",
      organizer: "Events Committee",
      action: "Register Team",
      urgent: false,
      tags: ["Sports", "Competition", "Wellness", "Teams"]
    },
    {
      id: 4,
      title: "Course Representatives Meeting",
      description: "Monthly meeting for class representatives to discuss student concerns and plan advocacy strategies.",
      date: "2024-03-08",
      time: "1:00 PM - 3:00 PM",
      venue: "NACOS-KASU Office",
      category: "advocacy",
      type: "free",
      attendees: 15,
      status: "past",
      image: "/images/events/rep-meeting.jpg",
      organizer: "Executive Council",
      action: "View Minutes",
      urgent: false,
      tags: ["Representation", "Meeting", "Advocacy", "Planning"]
    },
    {
      id: 5,
      title: "Web Development Bootcamp",
      description: "Intensive 2-day bootcamp covering HTML, CSS, JavaScript, and React for beginners.",
      date: "2025-11-01",
      time: "9:00 AM - 4:00 PM",
      venue: "ICT Building Lab",
      category: "workshops",
      type: "free",
      attendees: 30,
      status: "upcoming",
      image: "/images/events/web-bootcamp.jpg",
      organizer: "Technical Team",
      action: "Apply Now",
      urgent: false,
      tags: ["Web Development", "Bootcamp", "Hands-on", "Free"]
    },
    {
      id: 6,
      title: "Past Questions Compilation Session",
      description: "Collaborative session to compile and organize past questions for all computing courses.",
      date: "2025-11-01",
      time: "2:00 PM - 4:00 PM",
      venue: "Computer Lab 1",
      category: "academic",
      type: "free",
      attendees: 20,
      status: "upcoming",
      image: "/images/events/past-questions.jpg",
      organizer: "Education Department",
      action: "Volunteer",
      urgent: false,
      tags: ["Past Questions", "Study Materials", "Collaboration", "Resources"]
    }
  ];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFilter = activeFilter === 'all' || event.category === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const upcomingEvents = filteredEvents.filter(event => event.status === 'upcoming');
  const pastEvents = filteredEvents.filter(event => event.status === 'past');

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      'tutorials': 'bg-purple-100 text-purple-800',
      'academic': 'bg-blue-100 text-blue-800',
      'advocacy': 'bg-green-100 text-green-800',
      'sports': 'bg-orange-100 text-orange-800',
      'social': 'bg-pink-100 text-pink-800',
      'workshops': 'bg-indigo-100 text-indigo-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 sm:px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-green-800 mb-4">NACOS-KASU Events & Activities</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join our student-focused events designed to support your academic journey, address your concerns, and build our community.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="max-w-6xl mx-auto mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-lg p-4 text-center shadow-sm">
              <Calendar className="mx-auto text-green-800 mb-2" size={32} />
              <div className="text-2xl font-bold text-gray-800">{events.filter(e => e.status === 'upcoming').length}</div>
              <div className="text-sm text-gray-600">Upcoming Events</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-sm">
              <BookOpen className="mx-auto text-green-800 mb-2" size={32} />
              <div className="text-2xl font-bold text-gray-800">{events.filter(e => e.category === 'tutorials').length}</div>
              <div className="text-sm text-gray-600">Tutorial Sessions</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-sm">
              <Shield className="mx-auto text-green-800 mb-2" size={32} />
              <div className="text-2xl font-bold text-gray-800">{events.filter(e => e.category === 'advocacy').length}</div>
              <div className="text-sm text-gray-600">Advocacy Events</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-sm">
              <Users className="mx-auto text-green-800 mb-2" size={32} />
              <div className="text-2xl font-bold text-gray-800">{events.reduce((sum, event) => sum + event.attendees, 0)}+</div>
              <div className="text-sm text-gray-600">Students Reached</div>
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
                placeholder="Search events, tutorials, workshops..."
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
                value={activeFilter}
                onChange={(e) => setActiveFilter(e.target.value)}
              >
                {eventCategories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Urgent Events */}
        {upcomingEvents.filter(event => event.urgent).length > 0 && (
          <div className="max-w-6xl mx-auto mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="text-red-500 mr-2">⚠️</span>
              Urgent Events - Immediate Attention Needed
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {upcomingEvents.filter(event => event.urgent).map((event) => (
                <div key={event.id} className="bg-red-50 border border-red-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getCategoryColor(event.category)}`}>
                      {eventCategories.find(cat => cat.id === event.category)?.name}
                    </span>
                    <span className="text-red-600 text-sm font-semibold bg-red-100 px-2 py-1 rounded">URGENT</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{event.title}</h3>
                  <p className="text-gray-600 mb-4">{event.description}</p>
                  <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                      <Calendar size={16} className="mr-2" />
                      {formatDate(event.date)}
                    </div>
                    <div className="flex items-center">
                      <Clock size={16} className="mr-2" />
                      {event.time}
                    </div>
                    <div className="flex items-center">
                      <MapPin size={16} className="mr-2" />
                      {event.venue}
                    </div>
                    <div className="flex items-center">
                      <Users size={16} className="mr-2" />
                      {event.attendees} attending
                    </div>
                  </div>
                  <button className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center justify-center">
                    {event.action}
                    <ArrowRight size={16} className="ml-2" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Upcoming Events */}
        <div className="max-w-6xl mx-auto mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Upcoming Events</h2>
          {upcomingEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-100">
                  {/* Event Header */}
                  <div className="h-48 bg-gradient-to-br from-green-600 to-green-800 flex items-center justify-center p-4">
                    <div className="text-white text-center">
                      <h3 className="text-xl font-bold mb-2 line-clamp-2">{event.title}</h3>
                      <div className="flex justify-center space-x-1 flex-wrap">
                        {event.tags.slice(0, 2).map((tag, index) => (
                          <span key={index} className="px-2 py-1 bg-green-800 rounded text-xs mb-1">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Event Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(event.category)}`}>
                        {eventCategories.find(cat => cat.id === event.category)?.name}
                      </span>
                      <span className="text-green-600 text-sm font-semibold">FREE</span>
                    </div>

                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {event.description}
                    </p>

                    <div className="space-y-2 text-sm text-gray-600 mb-4">
                      <div className="flex items-center">
                        <Calendar size={14} className="mr-2" />
                        {formatDate(event.date)}
                      </div>
                      <div className="flex items-center">
                        <Clock size={14} className="mr-2" />
                        {event.time}
                      </div>
                      <div className="flex items-center">
                        <MapPin size={14} className="mr-2" />
                        {event.venue}
                      </div>
                      <div className="flex items-center">
                        <Users size={14} className="mr-2" />
                        {event.attendees} Slot
                      </div>
                    </div>

                    <button className="w-full bg-green-800 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center group">
                      {event.action}
                      <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-xl">
              <Calendar size={64} className="mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No upcoming events</h3>
              <p className="text-gray-500">Check back later for new events and activities.</p>
            </div>
          )}
        </div>

        {/* Past Events */}
        {pastEvents.length > 0 && (
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Past Events</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pastEvents.map((event) => (
                <div key={event.id} className="bg-gray-100 rounded-xl p-6 border border-gray-200">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(event.category)}`}>
                      {eventCategories.find(cat => cat.id === event.category)?.name}
                    </span>
                    <span className="text-gray-500 text-sm">Completed</span>
                  </div>
                  <h3 className="font-bold text-gray-800 mb-2">{event.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{event.description}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>{formatDate(event.date)}</span>
                    <span>{event.attendees} attended</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="max-w-6xl mx-auto mt-16 bg-gradient-to-r from-green-800 to-green-600 rounded-2xl p-8 md:p-12 text-white text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Want to Suggest an Event?</h2>
          <p className="text-green-100 text-lg mb-8 max-w-2xl mx-auto">
            Have an idea for a tutorial, workshop, or activity that would benefit computing students? We'd love to hear from you!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-green-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Suggest an Event
            </button>
            <button className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-800 transition-colors">
              Become a Facilitator
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Events;