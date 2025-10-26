import { LinkedinIcon, MailIcon, TwitterIcon } from "lucide-react";

function ExecutiveCouncil() {
  const executives = [
    {
      id: 1,
      name: "Ahmad Haruna Abbas",
      position: "President",
      department: "Computer Science",
      level: "400 Level",
      image: "/images/executives/president.png",
      social: { twitter: "#", linkedin: "#", email: "president@nacos-kasu.edu.ng" }
    },
    {
      id: 2,
      name: "Abdullahi Muhammad Garba",
      position: "Vice President",
      department: "Software Engineering",
      level: "400 Level",
      image: "/images/executives/vp.png",
      social: { twitter: "#", linkedin: "#", email: "vp@nacos-kasu.edu.ng" }
    },
    {
      id: 3,
      name: "Abdullahi Muhammad Garba",
      position: "General Secretary",
      department: "Information Technology",
      level: "300 Level",
      image: "/images/executives/secretary.png",
      social: { twitter: "#", linkedin: "#", email: "secretary@nacos-kasu.edu.ng" }
    },
    {
      id: 4,
      name: "Abdullahi Muhammad Garba",
      position: "Financial Secretary",
      department: "Computer Science",
      level: "300 Level",
      image: "/images/executives/financial.png",
      social: { twitter: "#", linkedin: "#", email: "finance@nacos-kasu.edu.ng" }
    },
    {
      id: 5,
      name: "Abdullahi Muhammad Garba",
      position: "Public Relations Officer",
      department: "Cybersecurity",
      level: "300 Level",
      image: "/images/executives/pro.png",
      social: { twitter: "#", linkedin: "#", email: "pro@nacos-kasu.edu.ng" }
    },
    {
      id: 6,
      name: "Abdullahi Muhammad Garba",
      position: "Treasurer",
      department: "Software Engineering",
      level: "400 Level",
      image: "/images/executives/treasurer.png",
      social: { twitter: "#", linkedin: "#", email: "technical@nacos-kasu.edu.ng" }
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-15">
      <div className="container mx-auto px-7 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Executive Council</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet the dedicated team leading NACOS-KASU towards excellence and innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {executives.map((exec) => (
            
            <div key={exec.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              
              <div className="h-80 bg-gradient-to-r from-green-600 to-green-800 flex items-center justify-center">
                <img 
                  src={exec.image} 
                  alt={exec.name}
                  className="h-70 w-70 rounded-full border-4 border-white object-cover"
                />
              </div>
              
              <div className="p-6 text-center">

                <h3 className="text-xl font-bold text-gray-800 mb-1">{exec.name}</h3>
                <p className="text-green-800 font-semibold mb-2">{exec.position}</p>
                <p className="text-gray-600 text-sm mb-1">{exec.department}</p>
                <p className="text-gray-500 text-sm mb-4">{exec.level}</p>
                
                <div className="flex justify-center space-x-4">
                  <a href={`mailto:${exec.social.email}`} className="text-gray-400 hover:text-green-800 transition-colors">
                    <MailIcon className="w-5 h-5"/>
                  </a>
                  <a href={exec.social.twitter} className="text-gray-400 hover:text-green-800 transition-colors">
                    <TwitterIcon className="w-5 h-5"/>
                  </a>
                  <a href={exec.social.linkedin} className="text-gray-400 hover:text-green-800 transition-colors">
                    <LinkedinIcon className="w-5 h-5"/>
                  </a>
                </div>

              </div>

            </div>

          ))}
        </div>
      </div>
    </div>
  );
}

export default ExecutiveCouncil;