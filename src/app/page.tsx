import Image from 'next/image'

export default function Home() {
  const technologies = [
    { name: 'React', image: '/images/tech/react.svg' },
    { name: 'Next.js', image: '/images/tech/nextjs.svg' },
    { name: 'TypeScript', image: '/images/tech/typescript.svg' },
    { name: 'Tailwind CSS', image: '/images/tech/tailwind.svg' }
  ]

  const paymentMethods = [
    { name: 'Visa', image: '/images/payments/visa.svg' },
    { name: 'Mastercard', image: '/images/payments/mastercard.svg' },
    { name: 'American Express', image: '/images/payments/amex.svg' },
    { name: 'Stripe', image: '/images/payments/stripe.svg' }
  ]

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Master Web Development
            </h1>
            <p className="text-xl mb-8">
              Learn from industry experts and build real-world projects
            </p>
            <a
              href="/courses"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Browse Courses
            </a>
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Technologies You'll Learn
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {technologies.map((tech) => (
              <div
                key={tech.name}
                className="flex flex-col items-center p-6 bg-white rounded-lg shadow-sm"
              >
                <div className="relative w-16 h-16 mb-4">
                  <Image
                    src={tech.image}
                    alt={tech.name}
                    fill
                    className="object-contain"
                  />
                </div>
                <h3 className="text-lg font-semibold">{tech.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Methods Section */}
      <section className="py-16 border-t">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8">
            Secure Payment Methods
          </h2>
          <div className="flex justify-center items-center gap-8 flex-wrap">
            {paymentMethods.map((payment) => (
              <div key={payment.name} className="relative w-24 h-12">
                <Image
                  src={payment.image}
                  alt={payment.name}
                  fill
                  className="object-contain"
                />
              </div>
            ))}
          </div>
          <p className="text-center text-gray-600 mt-4">
            Powered by Stripe secure payment processing
          </p>
        </div>
      </section>
    </main>
  )
}
