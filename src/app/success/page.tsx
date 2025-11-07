// "use client"

// import { useEffect, useState } from "react"
// import { useSearchParams } from "next/navigation"
// import Link from "next/link"

// export default function SuccessPage() {
//   const searchParams = useSearchParams()
//   const sessionId = searchParams.get("session_id")
//   const [verified, setVerified] = useState(false)

//   useEffect(() => {
//     if (sessionId) {
//       // Optionally verify the session
//       fetch(`/api/stripe/verify-session?session_id=${sessionId}`)
//         .then(res => res.json())
//         .then(data => {
//           if (data.success) {
//             setVerified(true)
//           }
//         })
//         .catch(err => console.error(err))
//     }
//   }, [sessionId])

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50">
//       <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
//         <div className="mb-6">
//           <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
//             <svg
//               className="w-12 h-12 text-green-500"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M5 13l4 4L19 7"
//               />
//             </svg>
//           </div>
//           <h1 className="text-3xl font-bold text-gray-900 mb-2">
//             Payment Successful!
//           </h1>
//           <p className="text-gray-600">
//             Thank you for your purchase. You now have access to your course.
//           </p>
//         </div>

//         <div className="space-y-4">
//           <Link
//             href="/my-courses"
//             className="block w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
//           >
//             Go to My Courses
//           </Link>
//           <Link
//             href="/courses"
//             className="block w-full bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200"
//           >
//             Browse More Courses
//           </Link>
//         </div>

//         <p className="mt-6 text-sm text-gray-500">
//           A confirmation email has been sent to your email address.
//         </p>
//       </div>
//     </div>
//   )
// }

"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"

export default function SuccessPage() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get("session_id")
  const [verified, setVerified] = useState(false)

  useEffect(() => {
    if (sessionId) {
      // Optionally verify the session
      fetch(`/api/stripe/verify-session?session_id=${sessionId}`)
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setVerified(true)
          }
        })
        .catch(err => console.error(err))
    }
  }, [sessionId])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <div className="mb-6">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-12 h-12 text-green-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Payment Successful!
          </h1>
          <p className="text-gray-600">
            {verified
              ? "Thank you for your purchase. Your payment has been verified and you now have access to your course."
              : "Thank you for your purchase. We are verifying your payment..."}
          </p>
        </div>

        <div className="space-y-4">
          <Link
            href="/my-courses"
            className="block w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Go to My Courses
          </Link>
          <Link
            href="/courses"
            className="block w-full bg-gray-100 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200"
          >
            Browse More Courses
          </Link>
        </div>

        <p className="mt-6 text-sm text-gray-500">
          A confirmation email has been sent to your email address.
        </p>
      </div>
    </div>
  )
}