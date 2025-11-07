import { db } from "@/lib/db"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import CourseCard from "@/componets/course-card"
import { Course, Order } from "@prisma/client"

type OrderWithCourse = Order & {
  course: Course
}

export default async function MyCoursesPage() {
  const session = await getServerSession(authOptions)

  if (!session?.user?.id) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">Please log in to view your courses</p>
      </div>
    )
  }

  const purchasedCourses = await db.order.findMany({
    where: {
      userId: session.user.id,
      status: "paid"
    },
    include: {
      course: true
    }
  })

  if (!purchasedCourses.length) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">You have not purchased any courses yet</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">My Courses</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {purchasedCourses.map((order: OrderWithCourse) => (
          <CourseCard
            key={order.course.id}
            course={order.course}
            purchased={true}
          />
        ))}
      </div>
    </div>
  )
}