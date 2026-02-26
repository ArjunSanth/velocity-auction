"use client"

import { useEffect, useState } from "react"
import { supabase } from "../supabaseClient"
import Link from "next/link"

export default function AuctionPage() {
  const [auctions, setAuctions] = useState<any[]>([])

  useEffect(() => {
  async function fetchAuctions() {
    const { data, error } = await supabase
      .from("auctions")
      .select("*")
      .order("created_at", { ascending: false })

    if (error) {
      console.error(error)
      return
    }

    setAuctions(data)
  }

  fetchAuctions()
}, [])

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-4xl mb-8">Live Auctions</h1>

      <div className="grid gap-6">
        {auctions.map((auction) => (
          <Link
            key={auction.id}
            href={`/auction/${auction.id}`}
            className="border p-6 hover:bg-gray-900 transition"
          >
            <h2 className="text-2xl">{auction.car_name}</h2>
            <p>{auction.description}</p>
            <p className="mt-2 text-lg">
              Current Price: ₹{auction.current_price}
            </p>
          </Link>
        ))}
      </div>
    </div>
  )
}
