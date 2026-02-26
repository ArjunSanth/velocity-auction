"use client"
import { useEffect, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Link from "next/link"
export default function Home() {
  const [scrolled, setScrolled] = useState(false)
const { scrollY } = useScroll()
const scale = useTransform(scrollY, [0, 500], [1, 1.1])
const heroScale = useTransform(scrollY, [0, 400], [1, 0.9])

useEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY > 50)
  }

  window.addEventListener("scroll", handleScroll)
  return () => window.removeEventListener("scroll", handleScroll)
}, [])

  return (
    <main className="relative bg-black text-white overflow-x-hidden">

      {/* Navbar */}
  <nav
  className={`fixed top-0 left-0 w-full z-20 flex justify-between items-center px-10 py-6 text-white transition-all duration-500 ${
    scrolled
      ? "bg-black/90 backdrop-blur-md shadow-lg"
      : "bg-transparent"
  }`}
>


    <h1 className="text-xl font-extrabold tracking-[0.3em]">
      VELOCITY
    </h1>
 <div className="space-x-8 hidden md:flex text-sm uppercase tracking-wider">

  <Link href="/models" className="hover:text-gray-300 transition">
    Models
  </Link>

  <Link href="/auction" className="hover:text-gray-300 transition">
    auction
  </Link>

  <Link href="/technology" className="hover:text-gray-300 transition">
    Technology
  </Link>

  <Link href="/contact" className="hover:text-gray-300 transition">
    Contact
  </Link>

</div>


  </nav>
      
      {/* Hero Section */}
      <motion.section
  initial={{ opacity: 1 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 1 }}
  className="relative isolate h-screen w-screen overflow-hidden flex items-center justify-center"

>



        {/* Background Video */}
        <motion.video
  autoPlay
  loop
  muted
  playsInline
  style={{ scale }}
  className="absolute top-0 left-0 w-full h-full object-cover"
>


          <source src="/car.mp4" type="video/mp4" />
        </motion.video>


        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black" />


        {/* Hero Text */}
        <motion.div
          style={{ scale: heroScale }}
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="relative text-center z-10"
        >
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight leading-[0.95]">
            Unleash the Machine
          </h1>
          <p className="mt-8 text-lg text-gray-400 tracking-wide uppercase">
            Precision engineered for dominance.
          </p>
        </motion.div>
{/* Scroll Indicator */}
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 1.5, duration: 1 }}
  className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
>
  <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center">
    <motion.div
      animate={{ y: [0, 10, 0] }}
      transition={{ repeat: Infinity, duration: 1.5 }}
      className="w-1 h-3 bg-white rounded-full mt-2"
    />
  </div>
</motion.div>

      </motion.section>
      
<motion.section
  className="relative isolate h-screen w-screen overflow-hidden"
  initial={{ opacity: 0.6, scale: 0.98 }}
  whileInView={{ opacity: 1, scale: 1 }}
  transition={{ duration: 1.2 }}
>

  
  {/* Background Video */}
  <video
    autoPlay
    loop
    muted
    playsInline
    className="absolute top-0 left-0 w-full h-full object-cover"
  >
    <source src="/secondcar.mp4" type="video/mp4" />
  </video>

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/60" />

  {/* Content */}
  <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
    <div>
      <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.05]">
        Engineered for Performance
      </h2>
      <p className="mt-8 text-lg text-gray-400 tracking-wide uppercase max-w-2xl mx-auto">
        Built with precision aerodynamics and track-ready engineering.
      </p>
    </div>
  </div>

</motion.section>
{/* Models Section */}
  <motion.h2
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    viewport={{ once: true }}
    className="text-5xl md:text-7xl font-extrabold tracking-tight text-center mb-24"
>

  
    Our Machines
  </motion.h2>

  <section className="relative bg-black py-16 px-10">
    <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
    {[
  {
    image: "model1.jpg",
  },
  {
    image: "model2.jpg",
  },
  {
    image: "model3.jpg",
  }
].map((model, i) => (
  <Link href={`/models/x${i + 1}`} key={i}>
    <motion.div

        whileHover={{ rotateX: 5, rotateY: -5, scale: 1.05 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative group rounded-3xl overflow-hidden cursor-pointer"
      >
        <div className="relative h-[400px] overflow-hidden">
          <img
  src={`/${model.image}`}

            className="w-full h-full object-cover"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

        <div className="absolute bottom-6 left-0 right-0 text-center z-10">
          <h3 className="text-3xl font-bold tracking-wide mb-6">
            Velocity X{i + 1}
          </h3>
          <motion.button
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="w-full bg-white text-black py-3 rounded-full font-semibold tracking-wide transition hover:bg-gray-200"
>
  Explore
</motion.button>

        </div>

      </motion.div>
  </Link>
    ))}
</div>
  </section>

</main>
)
}

