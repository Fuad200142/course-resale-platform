// import { getServerSession } from "next-auth"
// import { authOptions } from "@/lib/auth"
// import { redirect } from "next/navigation"
// import { db } from "@/lib/db"
// import Link from "next/link"

// export default async function DashboardPage() {
//   const session = await getServerSession(authOptions)

//   if (!session) {
//     redirect("/login")
//   }

//   const orders = await db.order.findMany({
//     where: {
//       userId: session.user.id,
//       status: "paid"
//     },
//     include: {
//       course: true
//     },
//     orderBy: {
//       createdAt: "desc"
//     }
//   })

//   return (
//     <div className="min-h-screen py-12">
//       <div className="container mx-auto px-4">
//         <h1 className="text-4xl font-bold mb-8">My Dashboard</h1>
        
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
//           <div className="bg-white p-6 rounded-lg shadow">
//             <h3 className="text-gray-500 text-sm mb-2">Courses Owned</h3>
//             <p className="text-3xl font-bold">{orders.length}</p>
//           </div>
//           <div className="bg-white p-6 rounded-lg shadow">
//             <h3 className="text-gray-500 text-sm mb-2">Total Spent</h3>
//             <p className="text-3xl font-bold">
//               ${(orders.reduce((sum, order) => sum + order.amount, 0) / 100).toFixed(2)}
//             </p>
//           </div>
//           <div className="bg-white p-6 rounded-lg shadow">
//             <h3 className="text-gray-500 text-sm mb-2">Member Since</h3>
//             <p className="text-xl font-bold">
//               {new Date(session.user.id).toLocaleDateString()}
//             </p>
//           </div>
//         </div>

//         <h2 className="text-2xl font-bold mb-6">My Courses</h2>
        
//         {orders.length === 0 ? (
//           <div className="text-center py-12">
//             <p className="text-gray-600 mb-4">You haven't purchased any courses yet.</p>
//             <Link
//               href="/courses"
//               className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 inline-block"
//             >
//               Browse Courses
//             </Link>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {orders.map((order) => (
//               <div key={order.id} className="bg-white rounded-lg shadow overflow-hidden">
//                 {order.course.imageUrl && (
//                   <img
//                     src={order.course.imageUrl}
//                     alt={order.course.title}
//                     className="w-full h-48 object-cover"
//                   />
//                 )}
//                 <div className="p-6">
//                   <h3 className="text-xl font-bold mb-2">{order.course.title}</h3>
//                   <p className="text-gray-600 mb-4 line-clamp-2">
//                     {order.course.description}
//                   </p>
//                   <Link
//                     href={`/course-content/${order.course.id}`}
//                     className="block w-full text-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//                   >
//                     Start Learning
//                   </Link>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import Link from "next/link"
import Image from "next/image"

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/login")
  }

  // Get user data including created date
  const user = await db.user.findUnique({
    where: {
      id: session.user.id
    }
  })

  if (!user) {
    redirect("/login")
  }

  const orders = await db.order.findMany({
    where: {
      userId: session.user.id,
      status: "paid"
    },
    include: {
      course: true
    },
    orderBy: {
      createdAt: "desc"
    }
  })

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">My Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm mb-2">Courses Owned</h3>
            <p className="text-3xl font-bold">{orders.length}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm mb-2">Total Spent</h3>
            <p className="text-3xl font-bold">
              ${(orders.reduce((sum, order) => sum + order.amount, 0) / 100).toFixed(2)}
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm mb-2">Member Since</h3>
            <p className="text-xl font-bold">
              {new Intl.DateTimeFormat('en-US', {
                month: 'long',
                year: 'numeric'
              }).format(user.createdAt)}
            </p>
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-6">My Courses</h2>
        
        {orders.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">You haven&apos;t purchased any courses yet.</p>
            <Link
              href="/courses"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 inline-block"
            >
              Browse Courses
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-lg shadow overflow-hidden">
                {order.course.imageUrl && (
                  <Image
                    src={order.course.imageUrl}
                    alt={order.course.title}
                    width={400}
                    height={200}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{order.course.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {order.course.description}
                  </p>
                  <Link
                    href={`/course-content/${order.course.id}`}
                    className="block w-full text-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                  >
                    Start Learning
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}