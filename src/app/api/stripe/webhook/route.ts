// import { NextResponse } from "next/server"
// import { headers } from "next/headers"
// import { stripe } from "@/lib/stripe"
// import { db } from "@/lib/db"
// import Stripe from "stripe"

// export async function POST(req: Request) {
//   const body = await req.text()
//   const signature = headers().get("Stripe-Signature")!

//   let event: Stripe.Event

//   try {
//     event = stripe.webhooks.constructEvent(
//       body,
//       signature,
//       process.env.STRIPE_WEBHOOK_SECRET!
//     )
//   } catch (err: any) {
//     console.error("Webhook signature verification failed:", err.message)
//     return NextResponse.json(
//       { error: "Invalid signature" },
//       { status: 400 }
//     )
//   }

//   // Handle the event
//   if (event.type === "checkout.session.completed") {
//     const session = event.data.object as Stripe.Checkout.Session

//     const orderId = session.metadata?.orderId

//     if (!orderId) {
//       return NextResponse.json(
//         { error: "Order ID not found" },
//         { status: 400 }
//       )
//     }

//     // Update order status
//     await db.order.update({
//       where: { id: orderId },
//       data: {
//         status: "paid",
//         stripePaymentId: session.payment_intent as string,
//       }
//     })

//     // TODO: Send email notification to user
//     console.log("Payment successful for order:", orderId)
//   }

//   return NextResponse.json({ received: true })
// }


import { NextResponse } from "next/server"
import { headers } from "next/headers"
import { stripe } from "@/lib/stripe"
import { db } from "@/lib/db"
import { sendCourseAccessEmail } from "@/lib/email"
import Stripe from "stripe"

export async function POST(req: Request) {
  const body = await req.text()
  const signature = headers().get("Stripe-Signature")!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "Unknown error"
    console.error("Webhook signature verification failed:", errorMessage)
    return NextResponse.json(
      { error: "Invalid signature" },
      { status: 400 }
    )
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session

    const orderId = session.metadata?.orderId
    const userId = session.metadata?.userId
    const courseId = session.metadata?.courseId

    if (!orderId || !userId || !courseId) {
      return NextResponse.json(
        { error: "Missing metadata" },
        { status: 400 }
      )
    }

    // Update order status
    await db.order.update({
      where: { id: orderId },
      data: {
        status: "paid",
        stripePaymentId: session.payment_intent as string,
      }
    })

    // Get user and course details
    const user = await db.user.findUnique({ where: { id: userId } })
    const course = await db.course.findUnique({ where: { id: courseId } })

    if (user && course) {
      // Send access email
      await sendCourseAccessEmail({
        to: user.email,
        courseName: course.title,
        courseUrl: `${process.env.NEXTAUTH_URL}/course-content/${course.id}`,
      })

      console.log("Payment successful and email sent for order:", orderId)
    }
  }

  return NextResponse.json({ received: true })
}