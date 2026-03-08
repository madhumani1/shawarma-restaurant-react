import { useState } from 'react'
import heroImg from './assets/shawarma-hero-1.jpeg'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'



export default function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="bg-[#712c04] text-[#F5E6D3] min-h-screen">

      {/* Navbar */}
      <nav className="bg-pshwrma-black text-pshwrma-white px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-pshwrma-gold">Shawarma Palace</h1>
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;

        <ul className="hidden md:flex gap-10 font-medium">
          <li className="hover:text-[#D4AF37] cursor-pointer transition">Home</li>
          <li className="hover:text-[#D4AF37] cursor-pointer transition">Menu</li>
          <li className="hover:text-[#D4AF37] cursor-pointer transition">About</li>
          <li className="hover:text-[#D4AF37] cursor-pointer transition">Contact</li>
        </ul>&nbsp;&nbsp;

        <button className="bg-pshwrma-gold text-pshwrma-black px-6 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition">
          Order Online
        </button>
      </nav>

      {/* Hero Section */}
      <section
        className="relative h-[85vh] flex items-center justify-center text-center"
        style={{
          backgroundImage: `url(${heroImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gray-800/60"></div>
      
      {/* Hero Content */}
      <div className="relative z-10 max-w-3xl px-6"></div>  
      
      <h2 className="text-5xl md:text-6xl font-extrabold text-bright-white drop-shadow-lg">
        Shawarma Done Right
      </h2>
      
      <p className="text-white font-extrabold mt-6 text-lg leading-relaxed drop-shadow-lg">
        Fresh Mediterranean flavor your way — grilled to perfection every time.
      </p>
      
      <button className="mt-10 bg-amber-500 text-white px-8 py-3 rounded-xl text-lg font-bold hover:bg-amber-400 hover:scale-110 transition shadow-xl">
  View Menu
</button>
    </section>

  </div>
  );
}


