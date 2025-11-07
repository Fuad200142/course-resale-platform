"use client"

import { useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"

interface CourseDetailProps {
  course: {
    id: string
    title: string
    description: string
    price: number
    imageUrl?: string
    content?: string
  }
}

export default function CourseDetail({ course }: CourseDetailProps) {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handlePurchase = async () => {
    if (status === "unauthenticated") {
      router.push(`/login?callbackUrl=/courses/${course.id}`)
      return
    }

    setLoading(true)

    try {
      const res = await fetch("/api/stripe/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId: course.id }),
      })

      const data = await res.json()

      if (data.url) {
        window.location.href = data.url
      } else {
        alert(data.error || "Failed to create checkout session")
      }
    } catch (error) {
      console.error("Purchase error:", error)
      alert("An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {course.imageUrl && (
            <img
              src={course.imageUrl}
              alt={course.title}
              className="w-full h-96 object-cover rounded-lg mb-8"
            />
          )}
          
          <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
          
          <div className="bg-gray-50 p-6 rounded-lg mb-8">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-600 mb-2">Price</p>
                <p className="text-4xl font-bold text-blue-600">
                  ${(course.price / 100).toFixed(2)}
                </p>
              </div>
              <button
                onClick={handlePurchase}
                disabled={loading}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 text-lg"
              >
                {loading ? "Processing..." : "Buy Now"}
              </button>
            </div>
          </div>

          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold mb-4">Course Description</h2>
            <p className="text-gray-700 mb-8">{course.description}</p>
            
            {course.content && (
              <>
                <h2 className="text-2xl font-bold mb-4">What You'll Learn</h2>
                <div className="text-gray-700">{course.content}</div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
