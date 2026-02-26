"use client"
import Link from "next/link"

const cars = [
  { id: "porsche", name: "Porsche 911 GT3 RS", image: "/porsche.jpg", hp: "518 HP" },
  { id: "ferrari", name: "Ferrari F8 Tributo", image: "/ferrari.jpg", hp: "710 HP" },
  { id: "lamborghini", name: "Lamborghini Huracán EVO", image: "/lambo.jpg", hp: "631 HP" },
  { id: "gtr", name: "Nissan GT-R R35", image: "/gtr.jpg", hp: "565 HP" },
  { id: "mclaren", name: "McLaren 720S", image: "/mclaren.jpg", hp: "710 HP" },
  { id: "aventador", name: "Lamborghini Aventador SVJ", image: "/aventador.jpg", hp: "759 HP" },
  { id: "chiron", name: "Bugatti Chiron", image: "/chiron.jpg", hp: "1500 HP" },
  { id: "supra", name: "Toyota Supra MK5", image: "/supra.jpg", hp: "382 HP" },
  { id: "audi", name: "Audi R8 V10", image: "/audi.jpg", hp: "602 HP" },
  { id: "jesko", name: "Koenigsegg Jesko", image: "/jesko.jpg", hp: "1600 HP" },
]

export default function ModelsPage() {
  return (
    <div className="min-h-screen bg-black text-white px-10 py-20">
      <h1 className="text-5xl mb-16 text-center">Our Models</h1>

      <div className="grid md:grid-cols-3 gap-10">
        {cars.map((car) => (
          <Link key={car.id} href={`/models/${car.id}`}>
            <div className="bg-neutral-900 p-8 rounded-3xl hover:scale-105 transition duration-300 cursor-pointer">
              <h2 className="text-2xl mb-2">{car.name}</h2>
              <p className="text-gray-400">{car.hp}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
