import { db } from "@/lib/db"
import CourseDetail from "./course-detail"
import { notFound } from "next/navigation"

async function getCourse(courseId: string) {
  if (!courseId) throw new Error("Course ID is required")
  
  const course = await db.course.findUnique({
    where: { id: courseId }
  })

  if (!course) {
    return null
  }

  return course
}

export default async function CourseDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const course = await getCourse(params.id)

  if (!course) {
    notFound()
  }

  // Transform the course data to match the expected type
  const courseData = {
    id: course.id,
    title: course.title,
    description: course.description,
    price: course.price,
    imageUrl: course.imageUrl || undefined,
    content: course.content || undefined
  }
  
  return <CourseDetail course={courseData} />
}