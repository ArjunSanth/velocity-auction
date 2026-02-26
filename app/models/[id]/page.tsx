"use client"

import { useParams } from "next/navigation"
import Link from "next/link"

const carData = {

  // ===== VELOCITY PROJECT CARS =====
  x1: {
    name: "Velocity X1",
    image: "/model1.jpg",
    specs: { hp: "720 HP", speed: "340 km/h", accel: "0-100 in 2.9s" }
  },

  x2: {
    name: "Velocity X2",
    image: "/model2.jpg",
    specs: { hp: "680 HP", speed: "325 km/h", accel: "0-100 in 3.1s" }
  },

  x3: {
    name: "Velocity X3",
    image: "/model3.jpg",
    specs: { hp: "750 HP", speed: "350 km/h", accel: "0-100 in 2.7s" }
  },

  // ===== SUPER CARS =====
  porsche: {
    name: "Porsche 911 GT3 RS",
    image: "/porsche.jpg",
    specs: { hp: "518 HP", speed: "296 km/h", accel: "0-100 in 3.2s" }
  },

  ferrari: {
    name: "Ferrari F8 Tributo",
    image: "/ferrari.jpg",
    specs: { hp: "710 HP", speed: "340 km/h", accel: "0-100 in 2.9s" }
  },

  lambo: {
    name: "Lamborghini Huracán EVO",
    image: "/lambo.jpg",
    specs: { hp: "631 HP", speed: "325 km/h", accel: "0-100 in 2.9s" }
  },

  gtr: {
    name: "Nissan GT-R R35",
    image: "/gtr.jpg",
    specs: { hp: "565 HP", speed: "315 km/h", accel: "0-100 in 2.8s" }
  },

  mclaren: {
    name: "McLaren 720S",
    image: "/mclaren.jpg",
    specs: { hp: "710 HP", speed: "341 km/h", accel: "0-100 in 2.8s" }
  },

  aventador: {
    name: "Lamborghini Aventador SVJ",
    image: "/aventador.jpg",
    specs: { hp: "759 HP", speed: "350 km/h", accel: "0-100 in 2.8s" }
  },

  chiron: {
    name: "Bugatti Chiron",
    image: "/chiron.jpg",
    specs: { hp: "1500 HP", speed: "420 km/h", accel: "0-100 in 2.4s" }
  },

  supra: {
    name: "Toyota Supra MK5",
    image: "/supra.jpg",
    specs: { hp: "382 HP", speed: "250 km/h", accel: "0-100 in 4.1s" }
  },

  audi: {
    name: "Audi R8 V10",
    image: "/audi.jpg",
    specs: { hp: "602 HP", speed: "331 km/h", accel: "0-100 in 3.2s" }
  },

  jesko: {
    name: "Koenigsegg Jesko",
    image: "/jesko.jpg",
    specs: { hp: "1600 HP", speed: "480 km/h", accel: "0-100 in 2.5s" }
  }
}

export default function ModelPage() {
  const params = useParams()
  const id = params.id as keyof typeof carData
  const car = carData[id]

  if (!car) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Model not found
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white relative">

      <img
        src={car.image}
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center">
        <h1 className="text-5xl mb-8">{car.name}</h1>

        <div className="grid md:grid-cols-3 gap-10 text-lg">
          <div>
            <p>Horsepower</p>
            <p className="text-2xl">{car.specs.hp}</p>
          </div>
          <div>
            <p>Top Speed</p>
            <p className="text-2xl">{car.specs.speed}</p>
          </div>
          <div>
            <p>Acceleration</p>
            <p className="text-2xl">{car.specs.accel}</p>
          </div>
        </div>

        <Link href="/models">
          <button className="mt-10 px-8 py-3 border rounded-full hover:bg-white hover:text-black transition">
            Back
          </button>
        </Link>
      </div>
    </div>
  )
}
