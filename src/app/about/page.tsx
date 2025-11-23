'use client'

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";



export default function About() {
  console.log("About page rendered");
   const faqs = [
    {
      question: "What services do you offer?",
      answer:
        "I specialize in full-stack development, AI & machine learning solutions, and project management. Additionally, I have expertise in various software architectures like monolithic, microservices, and multi-tenant systems.",
    },
    {
      question: "What technologies do you use?",
      answer:
        "I work with a wide range of technologies, including React.js, Next.js, Python, Django, TensorFlow, PyTorch, Docker, Kubernetes, and cloud platforms like AWS, Azure, and GCP.",
    },
    {
      question: "How can I contact you for a project?",
      answer:
        "You can reach me via email at abdullah8j03@gmail.com or connect with me on LinkedIn. My contact details are also listed in the Hero section above.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(0);

  
  return (

<main className="">
<div className="h-[30vh] bg-[#0066FF] -mt-[25px] flex flex-col items-center justify-center text-center gap-4">

  {/* Title */}
  <p className="font-black text-white text-4xl min-md:text-2xl">Vortfolio</p>

  {/* Contact Info */}
  <div className="flex flex-wrap text-white gap-4 justify-center">
    <Link href="https://maps.app.goo.gl/WYPhRybT4UkXmARH7">
      <address className="flex items-center gap-2">
        <i className="fas fa-map-marker-alt"></i> Lahore, Pakistan
      </address>
    </Link>

    <Link href="tel:+923258262310" className="flex items-center gap-2">
      <i className="fas fa-phone"></i> +923258262310
    </Link>

    <Link href="mailto:abdullah8j03@gmail.com" className="flex items-center gap-2">
      <i className="fas fa-envelope"></i> abdullah8j03@gmail.com
    </Link>
  </div>

  {/* Social Icons */}
  <div className="flex text-white gap-6 text-2xl">
    <a href="https://www.linkedin.com/in/abdullah-ai-dev/" target="_blank" className="hover:text-gray-200">
      <i className="fab fa-linkedin"></i>
    </a>

    <a href="https://github.com/abdullahdep" target="_blank" className="hover:text-gray-200">
      <i className="fab fa-github"></i>
    </a>
  </div>

</div>


<div className="min-md:mx-30">




<section className="py-20 mt-[-40]">
  <div className="container  px-4">
    <div className="grid gap-8 md:grid-cols-3">
      {/* <!-- Experience Cards --> */}

      
      <div className="bg-white shadow-sm rounded-lg p-6 flex flex-col h-full">
        <div className="mb-4 text-white p-3 w-11 rounded-xl text-sm bg-[#0066FF]">
          <i className="fas fa-code"></i>
        </div>
        <h3 className="text-xl font-semibold mb-3">Full Stack Development</h3>
        <p className="text-gray-500 mb-4">
          Proficient in both front-end and back-end development using modern frameworks and technologies.
        </p>
        <ul className="feature-list list-disc list-inside text-gray-600 space-y-1">
          <li>HTML5, CSS3, JavaScript</li>
          <li>React.js, Next.js</li>
          <li>Python, Django</li>
          <li>MongoDB, PostgreSQL</li>
        </ul>
      </div>

      <div className="bg-white shadow-sm rounded-lg p-6 flex flex-col h-full">
        <div className="mb-4 text-white p-3 w-11 rounded-xl bg-[#0066FF] text-sm">
          <i className="fas fa-brain"></i>
        </div>
        <h3 className="text-xl font-semibold mb-3">AI &amp; Machine Learning</h3>
        <p className="text-gray-500 mb-4">
          Experienced in developing and implementing machine learning solutions.
        </p>
        <ul className="list-disc list-inside text-gray-600 space-y-1">
          <li>TensorFlow, PyTorch</li>
          <li>Natural Language Processing</li>
          <li>Computer Vision</li>
          <li>Deep Learning</li>
        </ul>
      </div>

      <div className="bg-white shadow-sm rounded-lg p-6 flex flex-col h-full">
        <div className="mb-4 text-white p-3 w-11 rounded-xl text-sm bg-[#0066FF]">
          <i className="fas fa-project-diagram"></i>
        </div>
        <h3 className="text-xl font-semibold mb-3">Project Management</h3>
        <p className="text-gray-500 mb-4">
          Strong background in managing and delivering complex technical projects.
        </p>
        <ul className="list-disc list-inside text-gray-600 space-y-1">
          <li>Agile Methodology</li>
          <li>Team Leadership</li>
          <li>Problem Solving</li>
          <li>Technical Documentation</li>
        </ul>
      </div>
    </div>
  </div>
</section>
<div className="w-full border drop-shadow-2xl z-0"></div>

<section className="py-20  grid">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-bold text-center mb-12">Architecture Expertise</h2>

    <div className="grid gap-8 lg:grid-cols-3 md:grid-cols-2">
      {/* Monolithic Architecture */}
      <div className="transition-all duration-70 hover:-translate-y-2 bg-white shadow-lg rounded-lg p-6 flex flex-col h-full">
        <div className="text-white p-3 w-11 rounded-xl bg-[#0066FF] text-xl mb-4">
          <i className="fas fa-cube"></i>
        </div>
        <h3 className="text-xl font-semibold mb-4 ">Monolithic Architecture</h3>
        <ul className="list-disc list-inside text-gray-600 mb-4 space-y-1">
          <li>Single Codebase Solutions</li>
          <li>Integrated Systems</li>
          <li>Traditional Development</li>
          <li>Simplified Deployment</li>
        </ul>
        <div className="flex flex-wrap gap-2 mt-auto">
          <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-3 py-1 rounded-full">Django</span>
          <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-3 py-1 rounded-full">Spring Boot</span>
          <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-3 py-1 rounded-full">Laravel</span>
        </div>
      </div>

      {/* Microservices Architecture */}
      <div className="transition-all duration-70 hover:-translate-y-2 bg-white shadow-lg rounded-lg p-6 flex flex-col h-full">
        <div className="text-white p-3 w-11 rounded-xl bg-[#0066FF] text-xl mb-4">
          <i className="fas fa-microchip"></i>
        </div>
        <h3 className="text-xl font-semibold mb-4">Microservices Architecture</h3>
        <ul className="list-disc list-inside text-gray-600 mb-4 space-y-1">
          <li>Distributed Systems</li>
          <li>Service Discovery</li>
          <li>API Gateway Integration</li>
          <li>Container Orchestration</li>
        </ul>
        <div className="flex flex-wrap gap-2 mt-auto">
          <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-3 py-1 rounded-full">Docker</span>
          <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-3 py-1 rounded-full">Kubernetes</span>
          <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-3 py-1 rounded-full">Spring Cloud</span>
        </div>
      </div>

      {/* Multi-tenant Architecture */}
      <div className=" transition-all duration-70 hover:-translate-y-2 bg-white shadow-lg rounded-lg p-6 flex flex-col h-full">
        <div className="text-white p-3 w-11 rounded-xl bg-[#0066FF] text-xl mb-4">
          <i className="fas fa-building"></i>
        </div>
        <h3 className="text-xl font-semibold mb-4">Multi-tenant Architecture</h3>
        <ul className="list-disc list-inside text-gray-600 mb-4 space-y-1">
          <li>Shared Infrastructure</li>
          <li>Data Isolation</li>
          <li>Tenant Management</li>
          <li>Resource Optimization</li>
        </ul>
        <div className="flex flex-wrap gap-2 mt-auto">
          <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-3 py-1 rounded-full">AWS</span>
          <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-3 py-1 rounded-full">Azure</span>
          <span className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-3 py-1 rounded-full">GCP</span>
        </div>
      </div>
    </div>
  </div>
</section>

</div>
  <section className="p-16">
      <div className="w-full mx-auto px-4 ">
        <h2 className="text-center text-3xl font-bold mb-10">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4 ">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className=""
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full text-left px-6 py-4 flex justify-between items-center font-medium "
              >
                {faq.question}
                <span className="text-xl">
                  {openIndex === index ? "➖" : "➕"}
                </span>
              </button>

              {openIndex === index && (
                <div className="px-6 max-md:p-12 py-2  border  border-[#0066FF] rounded-full text-gray-700 animate-fadeIn  shadow-md shadow-blue-300/80 ">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
    </main>
  );
}
