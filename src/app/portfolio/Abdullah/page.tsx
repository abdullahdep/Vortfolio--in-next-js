import Image from "next/image";
export default function Abdullah() {
  console.log("Home page rendered");
  return (
  <><section className="py-12 bg-gradient-to-r from-blue-50 to-blue-100 mt-[-25]">
          <div className="max-w-9xl mx-20 px-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">

                  {/* LEFT CONTENT */}
                  <div className="space-y-5">
                      {/* Badge */}
                      <span className="text-blue-600 px-4 py-1 text-sm font-bold ">
                          About Me
                      </span>

                      {/* Heading */}
                      <h1 className="text-4xl font-bold leading-tight">
                          AI &amp; Full Stack Developer
                      </h1>

                      {/* Description */}
                      <p className="text-lg text-gray-700">
                          Dynamic and results-driven AI and Machine Learning professional with
                          expertise in full-stack development. Passionate about creating
                          innovative solutions using cutting-edge technologies.
                      </p>

                      {/* Buttons */}
                      <div className="flex gap-4 w-lg">
                          <a
                              href="contact"
                              className="bg-blue-600  text-white px-6 py-2 rounded-lg font-semibold shadow hover:bg-blue-700 transition"
                          >
                              Get in Touch
                          </a>

                          <a
                              href="https://drive.usercontent.google.com/download?id=1YWQApnyy-KsOEDBbPW2c-zVfZmAfZU95&export=download&authuser=0"
                              download
                              className="border border-yellow-400 text-yellow-500 px-6 py-2 rounded-lg font-semibold hover:bg-yellow-400 hover:text-black transition"
                          >
                              Download CV
                          </a>
                      </div>
                  </div>

                  {/* RIGHT IMAGE  */}
                  <div className="flex justify-center">
                      <Image
                          src="https://lh3.googleusercontent.com/pw/AP1GczPAIp1R8Z4BR5nocKb50YGczLHOEmWvLw1iv74ws4Zp8FAiT-VXsSEcle9Ub3rSONykg80xFZ-CcD0lpVL4xClHCs3sB72lDxGg6b6JD4RIBrev2ZstGbMn4-OlKeYSIbxdwEPJOyFWZgyGZEptzkE=w950-h633-s-no-gm?authuser=0"
                          alt="Profile picture"
                          className="rounded-3xl shadow-lg w-full max-w-md object-cover"
                          width={1920} height={1080} />
                  </div>

              </div>
          </div>
      </section><div className="max-w-6xl mx-auto px-4 py-10">

              {/* -------------------- Professional Summary -------------------- */}
              <section className="mb-10">
                  <h2 className="text-3xl font-bold text-[#0066FF] mb-4">Professional Summary</h2>
                  <div className="bg-white shadow-md p-6 rounded-lg">
                      <p className="text-gray-700 leading-relaxed">
                          Dynamic and results-driven AI and Machine Learning professional with a strong foundation
                          in software development and data analysis. Completed the IBM Full Stack Software
                          Development Course and the IBM AI Engineering Certification, enhancing my ability to
                          develop robust applications and implement AI solutions. Proficient in leveraging
                          machine learning techniques to solve complex problems and drive innovation. Seeking to
                          contribute my expertise in a challenging AI Associate Engineer role.
                      </p>
                  </div>
              </section>

              {/* -------------------- Education -------------------- */}
              <section className="mb-10">
                  <h2 className="text-3xl font-bold mb-4 text-[#0066FF]">Education</h2>
                  <div className="bg-white shadow-md p-6 rounded-lg space-y-6">

                      <div>
                          <h3 className="text-xl font-semibold ">IBM Full Stack Software Development</h3>
                          <ul className="list-disc ml-6 text-gray-700">
                              <li>Mastered front-end & back-end technologies (HTML, CSS, JavaScript, Node.js, Express.js).</li>
                              <li>Developed full-stack applications with focus on UX & responsive design.</li>
                          </ul>
                      </div>

                      <div>
                          <h3 className="text-xl font-semibold">Bachelor of Science</h3>
                          <p className="text-[#0066FF] italic">Virtual University | 2020 - 2024</p>
                          <ul className="list-disc ml-6 text-gray-700">
                              <li>Relevant Coursework: AI, ML, Deep Learning, Data Science, NLP</li>
                          </ul>
                      </div>

                  </div>
              </section>

              {/* -------------------- Technical Skills -------------------- */}
              <section className="mb-10">
                  <h2 className="text-3xl font-bold mb-4 text-[#0066FF]">Technical Skills</h2>
                  <div className="bg-white shadow-md p-6 rounded-lg">
                      <ul className="space-y-2 text-gray-700">
                          <li><strong>Programming Languages:</strong> Python, JavaScript, Bash</li>
                          <li><strong>Machine Learning Libraries:</strong> Scikit-learn, TensorFlow, Keras, PyTorch</li>
                          <li><strong>Web Development:</strong> HTML, CSS, JavaScript, Node.js, Express.js, MongoDB, Next.js, Django</li>
                          <li><strong>Data Analysis Tools:</strong> Pandas, NumPy, Matplotlib, Seaborn</li>
                          <li><strong>NLP:</strong> NLTK, SpaCy</li>
                          <li><strong>Cloud Services:</strong> Microsoft Azure AI</li>
                          <li><strong>Statistical Analysis:</strong> Descriptive Stats, Probability, EDA</li>
                          <li><strong>Soft Skills:</strong> Teamwork, Communication, Problem-solving, Adaptability</li>
                      </ul>
                  </div>
              </section>

              {/* -------------------- Architecture Expertise -------------------- */}
              <section className="mb-10">
                  <h2 className="text-3xl font-bold mb-6 text-[#0066FF]">Architecture Expertise</h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ">

                      {/* Card Component */}
                      {[
                          {
                              icon: "fas fa-cube",
                              title: "Monolithic Architecture",
                              items: [
                                  "Developed end-to-end Django applications",
                                  "Implemented secure authentication systems",
                                  "Optimized DB performance",
                                  "Technologies: Django, PostgreSQL, Redis",
                              ],
                          },
                          {
                              icon: "fas fa-layer-group",
                              title: "N-Tier Architecture",
                              items: [
                                  "Designed scalable multi-layer applications",
                                  "Clear separation of concerns",
                                  "Built API layers",
                                  "Technologies: Next.js, Express.js, MongoDB",
                              ],
                          },
                          {
                              icon: "fas fa-microchip",
                              title: "Microservices Architecture",
                              items: [
                                  "Containerized microservices with Docker",
                                  "Service discovery & API gateway",
                                  "Message queue communication",
                                  "Technologies: Docker, Kubernetes, RabbitMQ",
                              ],
                          },
                          {
                              icon: "fas fa-building",
                              title: "Multi-tenant Architecture",
                              items: [
                                  "Database-per-tenant & shared DB",
                                  "Tenant isolation & resource control",
                                  "Scalable tenant provisioning",
                                  "Technologies: Azure, AWS, Django-tenant",
                              ],
                          },
                          {
                              icon: "fas fa-brain",
                              title: "AI Pipeline Architecture",
                              items: [
                                  "End-to-end ML pipelines",
                                  "Automated training workflows",
                                  "Real-time inference systems",
                                  "Technologies: TensorFlow, MLflow, Azure ML",
                              ],
                          },
                          {
                              icon: "fas fa-rocket",
                              title: "JAMstack Architecture",
                              items: [
                                  "High-performance static sites",
                                  "Serverless + headless CMS",
                                  "CI/CD for deployment",
                                  "Technologies: Next.js, Vercel, Netlify, Strapi",
                              ],
                          },
                      ].map((card, index) => (
                          <div key={index} className="bg-white shadow-md rounded-lg p-6">
                              <div className="text-3xl text-white bg-[#0066FF] w-15 p-3 rounded-lg shadow-lg mb-3">
                                  <i className={card.icon}></i>
                              </div>
                              <h3 className="text-xl font-semibold mb-2">{card.title}</h3>
                              <ul className="list-disc ml-6 text-gray-700 space-y-1">
                                  {card.items.map((li, idx) => (
                                      <li key={idx}>{li}</li>
                                  ))}
                              </ul>
                          </div>
                      ))}

                  </div>
              </section>

              {/* -------------------- Projects -------------------- */}
              <section className="mb-10">
                  <h2 className="text-3xl font-bold mb-4 text-[#0066FF]">Project Experience</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                      {[
                          {
                              title: "Natural Language Processing Model",
                              items: [
                                  "Developed NLP model using TensorFlow for text normalization and entity recognition.",
                                  "Achieved strong performance through testing & validation.",
                              ],
                          },
                          {
                              title: "Machine Learning Predictive Analysis",
                              items: [
                                  "Designed predictive model using regression techniques.",
                                  "Utilized Scikit-learn for model training & evaluation.",
                              ],
                          },
                          {
                              title: "Full-Stack Web Application Development",
                              items: [
                                  "Built Node.js + Express backend and React frontend.",
                                  "Implemented authentication and MongoDB storage.",
                              ],
                          },
                          {
                              title: "Image Classification with CNNs",
                              items: [
                                  "Built CNN achieving strong accuracy on CIFAR-10 dataset.",
                                  "Used data augmentation for better performance.",
                              ],
                          },
                      ].map((proj, index) => (
                          <div key={index} className="bg-white shadow-md p-6 rounded-lg">
                              <h3 className="text-xl font-semibold mb-2">{proj.title}</h3>
                              <ul className="list-disc ml-6 text-gray-700 space-y-1">
                                  {proj.items.map((li, idx) => (
                                      <li key={idx}>{li}</li>
                                  ))}
                              </ul>
                          </div>
                      ))}

                  </div>
              </section>

              {/* -------------------- Certifications -------------------- */}
              <section>
                  <h2 className="text-3xl font-bold mb-4 text-[#0066FF]">Certifications</h2>
                  <div className="bg-white shadow-md p-6 rounded-lg">
                      <ul className="list-disc ml-6 text-gray-700 space-y-2">
                          <li>Microsoft Azure AI Associate Certification</li>
                          <li>IBM Full Stack Software Development Certification</li>
                          <li>IBM AI Engineering Certification</li>
                      </ul>
                  </div>
              </section>

          </div></>


  );
}
