import Image from "next/image";
export default function Contact() {
  console.log("Home page rendered");
  return (
 <div className="bg-white">
 <div className="bg-white">

    <div className="max-w-5xl mx-auto px-4 py-16 space-y-16">

      {/* Hero / Form Container */}
      <div className="bg-white shadow-xl rounded-lg p-10 space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-extrabold">Schedule your call or get updates</h1>
          <h2 className="text-xl text-gray-600">Your path to building a thriving business begins here.</h2>
          <p className="text-gray-500">
            You need a solid business foundation to be successful. Let's talk about how to get there.
            With IMPACT, you'll learn how to build trust with your customers and win more customers.
          </p>
        </div>

        <div className="md:flex md:space-x-8 items-start">
          {/* Video */}
          <div className="md:w-1/2 w-full min-lg:h-70 mb-6 md:mb-0">
            <div className="aspect-w-16 h-full aspect-h-9">
              <iframe
                src="https://www.youtube.com/embed/SsIVTZn4nyc?si=p0qu-CE8MUh5FDxZ"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full rounded-lg shadow-md"
              ></iframe>
            </div>
          </div>

          {/* Video Info + List */}
          <div className="md:w-1/2 w-full space-y-4">
            <h3 className="text-lg font-bold">Here’s what to expect when you schedule your call:</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>A 30-minute discovery call with a growth strategist to discuss where you are and where you want to go</li>
              <li>Personalized recommendations to improve your digital marketing and sales strategy</li>
              <li>A clear path to success for reaching your business goals</li>
            </ul>
          </div>
        </div>

        {/* Form */}
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-bold ">
            <div className="flex flex-col ">
              <label htmlFor="firstName" className="mb-1 text-gray-700">First name*</label>
              <input type="text" id="firstName" name="firstName" className="border-gray-300 border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400" required />
            </div>
            <div className="flex flex-col">
              <label htmlFor="lastName" className="mb-1 text-gray-700">Last name*</label>
              <input type="text" id="lastName" name="lastName" className="border-gray-300 border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400" required />
            </div>
            <div className="flex flex-col">
              <label htmlFor="companyEmail" className="mb-1 text-gray-700">Email address*</label>
              <input type="email" id="companyEmail" name="companyEmail" className="border-gray-300 border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400" required />
            </div>
            <div className="flex flex-col">
              <label htmlFor="phoneNumber" className="mb-1 text-gray-700">Phone number*</label>
              <input type="tel" id="phoneNumber" name="phoneNumber" className="border-gray-300 border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400" required />
            </div>
            <div className="flex flex-col">
              <label htmlFor="companyName" className="mb-1 text-gray-700">Company name (optional)</label>
              <input type="text" id="companyName" name="companyName" className="border-gray-300 border rounded-md px-3 py-2" />
            </div>
            <div className="flex flex-col">
              <label htmlFor="companyWebsite" className="mb-1 text-gray-700">Company website URL (optional)</label>
              <input type="url" id="companyWebsite" name="companyWebsite" className="border-gray-300 border rounded-md px-3 py-2" />
            </div>
            <div className="flex flex-col">
              <label htmlFor="industry" className="mb-1 text-gray-700">Industry*</label>
              <select id="industry" name="industry" className="border-gray-300 border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400" required>
                <option value="" className="" disabled selected>Please Select</option>
                <option value="technology">Technology</option>
                <option value="healthcare">Healthcare</option>
                <option value="finance">Finance</option>
                <option value="education">Education</option>
                <option value="retail">Retail</option>
                <option value="manufacturing">Manufacturing</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="flex flex-col">
              <label htmlFor="companySize" className="mb-1 text-gray-700">Company size*</label>
              <select id="companySize" name="companySize" className="border-gray-300 border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-400" required>
                <option value="" disabled selected>Please Select</option>
                <option value="1-10">1‑10 employees</option>
                <option value="11-50">11‑50 employees</option>
                <option value="51-200">51‑200 employees</option>
                <option value="201-500">201‑500 employees</option>
                <option value="501+">501+ employees</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col">
            <label htmlFor="goals" className="mb-1 text-gray-700">What are your biggest sales and marketing challenges?*</label>
            <textarea id="goals" name="goals" className="border-gray-300 border rounded-md px-3 py-2 h-32 focus:ring-2 focus:ring-blue-400" required />
          </div>

          <div className="space-y-4">
            <p className="font-medium text-gray-700">How did you hear about us? (Select all that apply)*</p>
            <div className="flex flex-col space-y-2">
              <label className="flex items-center space-x-2">
                <input type="checkbox" name="sources" value="website" className="h-4 w-4 border-gray-300 rounded" />
                <span>Need a <strong>Website</strong> for your <b>self/company</b></span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" name="sources" value="app" className="h-4 w-4 border-gray-300 rounded" />
                <span>Need a <strong>App</strong> for your <b>self/company</b></span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" name="sources" value="learning" className="h-4 w-4 border-gray-300 rounded" />
                <span>For <strong>Learning Web and App</strong> Or <b>AI</b></span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" name="agreeTerms" required className="h-4 w-4 border-gray-300 rounded" />
                <span>Agree <b><a href="/privacy-policy" className="text-blue-600 underline">Terms & Conditions</a></b></span>
              </label>
              <label className="flex items-center space-x-2">
                <input type="checkbox" name="getUpdates" className="h-4 w-4 border-gray-300 rounded" />
                <span>Get updates</span>
              </label>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition">
              Submit
            </button>
            <button type="submit" className="border border-blue-600 text-blue-600 px-6 py-2 rounded-md hover:bg-blue-50 transition">
              Book a Call
            </button>
          </div>
        </form>
      </div>

      {/* Testimonial */}
      <div className="bg-gray-100 p-8 rounded-lg shadow-inner flex flex-col md:flex-row items-center gap-6">
        <p className="text-gray-700 italic flex-1">
          “The value of the coaching … dramatically changed our selling cycle, … greatly increased trust with our customers.”
        </p>
        <div className="flex items-center space-x-4">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ezTW3cpD9TjRlwaoCYUxI3hFsser3u.png"
            alt="Ryan Malone"
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <strong className="block text-gray-900">Ryan Malone</strong>
            <span className="text-gray-500 text-sm">CEO of SmartBug Media</span>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-center">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "What's included in the first call?",
              a: "During your first 30‑minute call, we'll discuss your current business challenges, goals, and marketing strategy."
            },
            {
              q: "How long does the call last?",
              a: "The initial consultation call lasts approximately 30 minutes..."
            },
            {
              q: "Is there a cost for the first call?",
              a: "No, the initial consultation call is completely free."
            },
            {
              q: "What happens after the call?",
              a: "After the call, we'll send you a summary of our discussion..."
            },
            {
              q: "Will I receive coaching during the first call?",
              a: "While the primary purpose is to understand your business..."
            }
          ].map((item, idx) => (
            <div key={idx} className="border border-gray-200 rounded-lg p-4">
              <div className="font-medium">{item.q}</div>
              <div className="mt-2 text-gray-600">{item.a}</div>
            </div>
          ))}
        </div>
      </div>

    </div>
    </div>
    </div>

  );
}

    
