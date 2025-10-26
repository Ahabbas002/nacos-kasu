function PastPresidents() {
  const presidents = [
    {
      id: 1,
      name: "Abubakar Kawu Geidam",
      tenure: "2020/2021",
      achievement: "Pioneer President of NACOS-KASU. He contrubuted to the growth and development of the Association.",
      image: "/images/presidents/geidam-2020.png"
    },
    {
      id: 2,
      name: "Abdurasheed Bashir",
      tenure: "2021-2022",
      achievement: "Established coding bootcamps",
      image: "/images/presidents/geidam-2020.png"
    },
    {
      id: 3,
      name: "Mohammad Dogarawa",
      tenure: "2022-2023",
      achievement: "Digital transformation initiative",
      image: "/images/presidents/geidam-2020.png"
    },
    {
      id: 4,
      name: "Sani Isma'il Buhari",
      tenure: "2023-2024",
      achievement: "Digital transformation initiative",
      image: "/images/presidents/geidam-2020.png"
    },
    {
      id: 5,
      name: "Ahmad Haruna Abbas",
      tenure: "2024-2025",
      achievement: "Digital transformation initiative",
      image: "/images/presidents/geidam-2020.png"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-12">
      <div className="container mx-auto px-7 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Past Presidents</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Celebrating the leaders who have shaped NACOS-KASU over the years.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {presidents.map((president) => (
            <div key={president.id} className="bg-white rounded-lg shadow-lg overflow-hidden">

              <div className="h-80 bg-gradient-to-r from-green-600 to-green-800 flex flex-col items-center justify-center">
                
                <img 
                  src={president.image} 
                  alt={president.name}
                  className="h-50 w-50 rounded-full border-2 border-white object-cover"
                />

                <div className="text-white text-center my-3">
                  <div className="text-xl font-bold">{president.name}</div>
                  <div className="text-lg">{president.tenure}</div>
                </div>

              </div>

              <div className="p-6 text-center">
                <p className="text-gray-600">{president.achievement}</p>
              </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PastPresidents;