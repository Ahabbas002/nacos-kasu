import { Link } from "react-router-dom"


function Hero() {
  return (
    <>

            <section className="relative bg-green-900 w-full h-screen flex flex-col items-center justify-center overflow-hidden">

                <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-[1200px] h-[600px]">
                    
                    <div className="absolute inset-0 bg-gradient-to-r from-green-500 via-transparent to-green-500 blur-[100px] opacity-70 transform scale-y-75"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-500 via-transparent to-gray-500 blur-[150px] opacity-60 transform scale-y-50"></div>
                </div>
                </div>

            
                <div className="relative z-10 text-center max-w-5xl px-4">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                    Nigeria Association of Computing Students,
                </h1>
                <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                    Kaduna Satte University.
                </h1>
                <p className="mb-6 font-semibold text-2xl text-white">
                    Empowering students through technology, innovation, and collaboration.
                </p>

                <Link to={'/about/association'}>
                    <button className="px-6 py-3 bg-white text-black font-medium rounded-3xl hover:bg-gray-200 transition">
                        Get Started
                    </button>
                </Link>
                
                </div>

            </section>

    </>
  )
}

export default Hero