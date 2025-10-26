import { useState } from 'react';
import { Users, GraduationCap, Shield, Heart, MessageCircle, BookOpen, Trophy, Target } from 'lucide-react';

function AboutAssociation() {
  const [activeTab, setActiveTab] = useState('mission');

  const tabContent = {
    mission: {
      title: "Our Mission",
      content: "To serve as the unified voice and support system for computing students at Kaduna State University, providing academic assistance, student advocacy, and community development through collaborative initiatives and technological innovation.",
      icon: <Target className="text-green-400" size={24} />
    },
    vision: {
      title: "Our Vision", 
      content: "To create an empowered community of computing students who excel academically, develop professionally, and support each other through collective action and mutual growth.",
      icon: <Users className="text-green-400" size={24} />
    },
    values: {
      title: "Our Values",
      content: "Student Welfare, Academic Excellence, Collective Advocacy, Innovation, Integrity, and Community Development guide everything we do at NACOS-KASU.",
      icon: <Heart className="text-green-400" size={24} />
    }
  };

  const services = [
    {
      icon: <Shield size={32} className="text-green-800" />,
      title: "Student Advocacy",
      description: "We serve as your voice with lecturers and administration, addressing course concerns and academic challenges on your behalf.",
      examples: ["Lecturer mediation", "Course requirement appeals", "Academic policy representation"]
    },
    {
      icon: <GraduationCap size={32} className="text-green-800" />,
      title: "Academic Support",
      description: "Comprehensive academic assistance including tutorials, study materials, and exam preparation resources.",
      examples: ["Free tutorial sessions", "Past questions compilation", "Study groups organization"]
    },
    {
      icon: <BookOpen size={32} className="text-green-800" />,
      title: "Learning Resources",
      description: "Access to curated study materials, programming resources, and learning platforms for all computing courses.",
      examples: ["Course materials", "Programming resources", "Research papers"]
    },
    {
      icon: <MessageCircle size={32} className="text-green-800" />,
      title: "Student Representation",
      description: "We represent student interests in departmental meetings and ensure your concerns are heard and addressed.",
      examples: ["Departmental meetings", "Student feedback collection", "Policy implementation"]
    },
    {
      icon: <Trophy size={32} className="text-green-800" />,
      title: "Events & Activities",
      description: "Organizing events that promote both academic growth and mental wellness through sports and social activities.",
      examples: ["Sports festivals", "Programming competitions", "Social gatherings"]
    },
    {
      icon: <Heart size={32} className="text-green-800" />,
      title: "Student Welfare",
      description: "Supporting student mental health and overall well-being through various initiatives and support systems.",
      examples: ["Mental health awareness", "Stress management", "Peer support"]
    }
  ];

  const achievements = [
    {
      number: "500+",
      title: "Students Supported",
      description: "Active members receiving academic and welfare support"
    },
    {
      number: "50+",
      title: "Issues Resolved",
      description: "Successfully mediated student-lecturer concerns"
    },
    {
      number: "50+",
      title: "Tutorial Sessions",
      description: "Free academic support sessions organized"
    },
    {
      number: "6",
      title: "Years of Service",
      description: "Dedicated to student development since 2018"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="container mx-auto px-4 sm:px-6 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-green-800 mb-6">
            About NACOS-KASU
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            The Nigeria Association of Computing Students at Kaduna State University - 
            Your dedicated support system, academic partner, and unified voice since 2018.
          </p>
        </div>

        {/* What We Do Section */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">What We Do For Students</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              NACOS-KASU is more than just an association - we're your support system, your advocates, 
              and your partners in academic success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-green-100 rounded-lg mr-4">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{service.title}</h3>
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.examples.map((example, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-500">
                      <div className="w-2 h-2 bg-green-800 rounded-full mr-3"></div>
                      {example}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Mission, Vision & Values */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-3 bg-green-800">
              {Object.keys(tabContent).map((tab) => (
                <button
                  key={tab}
                  className={`flex items-center justify-center py-6 px-4 font-semibold text-center transition-all duration-300 ${
                    activeTab === tab
                      ? 'bg-green-900 text-white shadow-inner'
                      : 'bg-green-800 text-green-100 hover:bg-green-700'
                  }`}
                  onClick={() => setActiveTab(tab)}
                >
                  <span className="mr-3">{tabContent[tab].icon}</span>
                  {tabContent[tab].title}
                </button>
              ))}
            </div>
            
            <div className="p-8 md:p-12">
              <div className="flex items-start">
                <div className="flex-shrink-0 mr-6">
                  {tabContent[activeTab].icon}
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
                    {tabContent[activeTab].title}
                  </h2>
                  <p className="text-gray-600 text-lg md:text-xl leading-relaxed">
                    {tabContent[activeTab].content}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements & Impact */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Impact</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Measurable results of our commitment to student success and community development
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
                <div className="text-3xl md:text-4xl font-bold text-green-800 mb-2">
                  {achievement.number}
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">{achievement.title}</h3>
                <p className="text-sm text-gray-600">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* How We Help Section */}
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-r from-green-800 to-green-600 rounded-2xl p-8 md:p-12 text-white">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">How We Can Help You</h2>
              <p className="text-green-100 text-lg max-w-2xl mx-auto">
                Whether you're facing academic challenges, need support with lecturers, or want to get involved in our community, we're here for you.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-green-800 bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
                <h3 className="text-xl font-semibold mb-4">For Academic Issues</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    Difficult courses or understanding lectures
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    Need past questions and study materials
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    Challenges with course requirements
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    Seeking tutorial sessions
                  </li>
                </ul>
              </div>

              <div className="bg-green-800 bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
                <h3 className="text-xl font-semibold mb-4">For Student Welfare</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    Issues with lecturers or course delivery
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    Need representation in departmental matters
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    Want to participate in events and activities
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    Seeking mental health and wellness support
                  </li>
                </ul>
              </div>
            </div>

            <div className="text-center mt-8">
              <p className="text-green-100 mb-6">
                Ready to get help or get involved?
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-green-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Contact Our Team
                </button>
                <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-800 transition-colors">
                  Join Our Community
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutAssociation;