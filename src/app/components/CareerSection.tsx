'use client'
import Link from 'next/link'

export default function CareerSection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-5xl sm:text-6xl font-bold text-gray-900">
          Your AI Career Mentor
        </h1>
        <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
          Get personalized career advice, skill roadmaps, CV rewriting, interview prep, and freelancing tips — all powered by AI.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/ai-mentor" className="px-8 py-4 bg-primary text-white rounded-xl font-semibold hover:bg-blue-700 transition text-lg">
            Start Free Session
          </Link>
        </div>

        <div className="mt-20 grid md:grid-cols-3 gap-8">
          {[
            { title: "Career Discovery", desc: "Find your perfect path" },
            { title: "90-Day Roadmaps", desc: "Step-by-step learning plans" },
            { title: "CV & Interview Help", desc: "Land your dream job" }
          ].map((item) => (
            <div key={item.title} className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900">{item.title}</h3>
              <p className="mt-3 text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}