"use client"

import { useEffect, useState } from "react"
import { supabase } from "@/app/supabaseClient"
import { useParams } from "next/navigation"

export default function SingleAuction() {
  const { id } = useParams()

  const [auction, setAuction] = useState<any>(null)
  const [bidAmount, setBidAmount] = useState("")
  const [bidderName, setBidderName] = useState("")
  const [bids, setBids] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [timeLeft, setTimeLeft] = useState("")

  // 🔹 STEP 1 — Fetch auction
  useEffect(() => {
    async function fetchAuction() {
      const { data } = await supabase
        .from("auctions")
        .select("*")
        .eq("id", id)
        .single()

      setAuction(data)
    }

    if (id) fetchAuction()
  }, [id])

  // 🔹 STEP 2 — Fetch bids
  useEffect(() => {
    async function fetchBids() {
      const { data } = await supabase
        .from("bids")
        .select("*")
        .eq("auction_id", id)
        .order("created_at", { ascending: false })

      setBids(data || [])
    }

    if (id) fetchBids()
  }, [id, auction])

  // 🔹 STEP 3 — Countdown timer
  useEffect(() => {
    if (!auction) return

    const endTime =
      new Date(auction.created_at).getTime() + 24 * 60 * 60 * 1000

    const interval = setInterval(() => {
      const now = new Date().getTime()
      const distance = endTime - now

      if (distance <= 0) {
        setTimeLeft("Auction Ended")
        clearInterval(interval)
        return
      }

      const hours = Math.floor(distance / (1000 * 60 * 60))
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((distance % (1000 * 60)) / 1000)

      setTimeLeft(`${hours}h ${minutes}m ${seconds}s`)
    }, 1000)

    return () => clearInterval(interval)
  }, [auction])

  // 🔹 STEP 4 — Place bid
  async function placeBid() {
    if (!auction) return

    if (timeLeft === "Auction Ended") {
      alert("Auction has ended")
      return
    }

    const newPrice = Number(bidAmount)

    if (!bidderName) {
      alert("Enter bidder name")
      return
    }

    if (!newPrice) {
      alert("Enter valid amount")
      return
    }

    if (newPrice <= auction.current_price) {
      alert("Bid must be higher than current price")
      return
    }

    setLoading(true)

    const { error: bidError } = await supabase
      .from("bids")
      .insert([
        {
          auction_id: auction.id,
          bidder_name: bidderName,
          bid_amount: newPrice,
        },
      ])

    if (bidError) {
      console.error(bidError)
      alert("Error placing bid")
      setLoading(false)
      return
    }

    await supabase
      .from("auctions")
      .update({ current_price: newPrice })
      .eq("id", auction.id)

    setAuction({ ...auction, current_price: newPrice })
    setBidAmount("")
    setBidderName("")
    setLoading(false)
  }

  if (!auction)
    return <div className="text-white p-10 bg-black">Loading...</div>

  return (
    <div className="text-white p-10 min-h-screen bg-black">
      <h1 className="text-4xl mb-6">{auction.car_name}</h1>

      <p className="mb-2">{auction.description}</p>

      <p className="text-red-400 mb-4">⏳ {timeLeft}</p>

      <h2 className="text-2xl mb-6">
        Current Price: ₹{auction.current_price}
      </h2>

      <div className="flex gap-4 mb-10">
        <input
          type="text"
          value={bidderName}
          onChange={(e) => setBidderName(e.target.value)}
          placeholder="Your name"
          className="bg-white text-black p-2 rounded"
        />

        <input
          type="number"
          value={bidAmount}
          onChange={(e) => setBidAmount(e.target.value)}
          placeholder="Enter your bid"
          className="bg-white text-black p-2 rounded"
        />

        <button
          onClick={placeBid}
          disabled={loading}
          className="bg-white text-black px-4 py-2 hover:bg-gray-300 transition"
        >
          {loading ? "Placing..." : "Place Bid"}
        </button>
      </div>

      <h3 className="text-xl mb-4">📜 Bid History</h3>

      <div className="space-y-2">
        {bids.map((bid) => (
          <div
            key={bid.id}
            className="border border-gray-700 p-3 rounded"
          >
            <p>👤 {bid.bidder_name}</p>
            <p>₹{bid.bid_amount}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
