import { Course } from "@prisma/client"
import Link from "next/link"
import Image from "next/image"

interface CourseCardProps {
  course: Course
  purchased?: boolean
}

export default function CourseCard({ course, purchased = false }: CourseCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {course.imageUrl && (
        <div className="relative h-48 w-full">
          <Image
            src={course.imageUrl}
            alt={course.title}
            fill
            className="object-cover"
          />
        </div>
      )}
      <div className="p-4">
        <h3 className="text-lg font-semibold mb-2">{course.title}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {course.description}
        </p>
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold">
            ${(course.price / 100).toFixed(2)}
          </span>
          <Link
            href={`/courses/${course.id}`}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            {purchased ? "View Course" : "Learn More"}
          </Link>
        </div>
      </div>
    </div>
  )
}