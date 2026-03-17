import './App.css'
import Card from './components/card'

function App() {

  return (
    <>
    {/* <div className='flex gap-3 m-5 p-5'>
      {[1, 2, 3, 4].map((_, i) => <Card key={i} />)}
    </div> */}
    <section className="w-full min-h-screen flex items-center justify-center bg-linear-to-br from-[#0b0016] via-[#140021] to-[#1a002b] p-6">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Image Section */}
        <div className="relative">
          {/* Image */}
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            <img
              src="/vite.svg" // replace with your image
              alt="Apple Vision Pro HR Software"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Glassmorphism Card (Overlapping) */}
          <div className="absolute -right-100 bottom-12 backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 shadow-xl max-w-2xl">
            <p className="text-gray-200 leading-relaxed">
              A futuristic HR software concept designed for Apple Vision Pro,
              built in Figma to reimagine attendance, leave tracking, and
              employee experience — all in one immersive interface.
            </p>
          </div>
        </div>

        {/* Content Section */}
        <div className="text-white">
          <p className="text-purple-400 font-medium mb-3">
            Featured Project
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold leading-tight mb-8">
            Apple Vision Pro – HR Software Design
          </h2>

          {/* Icon */}
          <button className="w-10 h-10 flex items-center justify-center rounded-full border border-white/30 hover:bg-white/10 transition">
            🌐
          </button>
        </div>

      </div>
    </section>
    </>
  )
}

export default App
