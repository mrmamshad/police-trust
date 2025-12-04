import React from "react"

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/Videos/video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Gradient Overlay - from bottom to top like BIDA */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

      {/* Content - aligned left */}
      <div className="relative z-10 flex h-full items-center">
        <div className="container mx-auto px-6 lg:px-16">
          {/* Heading */}
          <h1 className="text-2xl lg:text-4xl  font-bold text-white leading-tight mb-4 font-['Roboto_Condensed']">
            BANGLADESH POLICE
          </h1>

          {/* Subtitle */}
          <p className="text-lg lg:text-2xl font-semibold text-white mb-12 font-['Roboto_Condensed']">
            YOUR SAFETY, OUR COMMITMENT
          </p>

          {/* Stats Row - simple left aligned */}
          <div className="flex flex-col md:flex-row gap-6  md:gap-12 text-white text-lg font-medium mb-12">
            <span className="border-r-2 border-white">6%+ AVERAGE GDP GROWTH (2010–2024)</span>
            <span className="border-r-2 border-white" >34M MAC POPULATION</span>
            <span>YOUNG DYNAMIC WORKFORCE – MEDIAN AGE OF 26 YEARS</span>
          </div>

          {/* Button */}
          <button className="bg-white text-red-600 px-8 py-3 font-semibold text-lg tracking-wide hover:bg-red-600 hover:text-white transition">
            EXPLORE OPPORTUNITIES
          </button>
        </div>
      </div>
    </section>
  )
}
