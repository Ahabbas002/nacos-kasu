function PatronsMatrons() {
  const patrons = [
    {
      id: 1,
      name: "Prof. Muhammad Abdulkarim",
      role: "Patron",
      department: "Dean Faculty of Computing",
      qualification: "Professor in Computer Science",
      image: "/images/patrons/patron.png"
    },
    {
      id: 2,
      name: "Haj. Amina",
      role: "Matron",
      department: "Software Engineering",
      qualification: "Professor of Software Engineering",
      image: "/images/patrons/matron.png"
    }
  ];

  return (

    <div className="min-h-screen bg-gray-50 pt-12">
      <div className="container mx-auto px-7 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Patrons & Matrons</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet our esteemed patrons and matrons who guide and support NACOS-KASU.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {patrons.map((person) => (
            <div key={person.id} className="bg-white rounded-lg shadow-lg overflow-hidden">

              <div className="h-100 bg-gradient-to-r from-green-600 to-green-800 flex flex-col items-center justify-center">
                
                <img 
                  src={person.image} 
                  alt={person.name}
                  className="h-70 w-70 rounded-full border-2 border-white object-cover"
                />

                <div className="text-white text-center">
                  <div className="text-2xl font-bold my-3">{person.name}</div>
                  <div className="text-lg">{person.role}</div>
                </div>
              </div>
              <div className="p-6 text-center">
                <p className="text-gray-600 mb-2">{person.department}</p>
                <p className="text-gray-500 text-sm">{person.qualification}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

  );

}

export default PatronsMatrons;