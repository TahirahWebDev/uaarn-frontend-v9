import Link from "next/link";

export default function CareerSection() {
  return (
    <div className="w-full bg-white px-6 py-20 flex flex-col items-center">
      
      {/* Main Heading + Subtitle */}
      <div className="max-w-3xl text-center">
        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 leading-tight">
          Career Mentor<br className="sm:hidden" />
        </h1>

        <p className="text-slate-600 text-lg mt-6 leading-relaxed">
          Get personalized career guidance and skill mentorship 
          to achieve your professional goals.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/career-quiz"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
          >
            Start Career Quiz
          </Link>

          <Link
            href="/ai-mentor"
            className="px-6 py-3 border border-slate-300 rounded-lg font-medium hover:bg-slate-100 transition"
          >
            Meet AI Mentor
          </Link>

          <Link
            href="/learning-path"
            className="px-6 py-3 border border-slate-300 rounded-lg font-medium hover:bg-slate-100 transition"
          >
            Get Learning Path
          </Link>
        </div>
      </div>

      {/* Recommended Skills Section */}
      <div className="w-full max-w-5xl mt-24 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

        {/* Text Section */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Recommended Skills for Jobs
          </h2>

          <p className="text-slate-600 mt-3 leading-relaxed">
            Improve your skills to increase job opportunities in international job market.
          </p>

          <ul className="mt-6 space-y-3 text-slate-700">
            <li className="flex items-center gap-2">
              ✅ Web Development
            </li>
            <li className="flex items-center gap-2">
              ✅ Digital Marketing
            </li>
            <li className="flex items-center gap-2">
              ✅ Data Analysis
            </li>
          </ul>
        </div>

        {/* Illustration */}
        <div className="flex justify-center lg:justify-end">
          <img
            src="/your-image.png"
            alt="Career Illustration"
            className="w-72 sm:w-96"
          />
        </div>
      </div>

      {/* Career Quiz */}
      <div className="w-full max-w-5xl mt-20 grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* Left Button */}
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Career Quiz
          </h2>

          <p className="text-slate-600 mt-2">
            Take the quiz to find the best career fit.
          </p>

          <Link
            href="/career-quiz"
            className="inline-block mt-5 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Take the quiz
          </Link>
        </div>

        {/* Right Options Card */}
        <div className="bg-white shadow-lg rounded-2xl p-6 border">
          <p className="text-slate-900 font-medium mb-4">
            Which field are you interested in?
          </p>

          <div className="space-y-3 text-slate-700">
            <label className="flex items-center gap-2">
              <input type="radio" name="career" />
              Technology
            </label>

            <label className="flex items-center gap-2">
              <input type="radio" name="career" />
              Freelancing
            </label>

            <label className="flex items-center gap-2">
              <input type="radio" name="career" />
              Government
            </label>

            <label className="flex items-center gap-2">
              <input type="radio" name="career" />
              Arts and Design
            </label>
          </div>
        </div>

      </div>
    </div>
  );
}
