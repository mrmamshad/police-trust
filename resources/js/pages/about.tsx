import React from 'react';
import SiteLayout from '../layouts/SiteLayout';

export default function AboutPage() {
  return (
    <SiteLayout>
      {/* Intro */}
      <section className="bg-white py-14 md:py-20">
        <div className="container mx-auto px-4">
          <h1 className="mb-4 text-4xl font-extrabold text-gray-900 md:text-5xl">
            About <span className="text-blue-700">Us</span>
          </h1>
          <p className="max-w-4xl text-lg leading-relaxed text-gray-700">
            Police Trust Construction & Development Limited operates under the auspices of the Bangladesh Police Kallyan Trust, a welfare trust dedicated to serving police personnel and their families. Headquartered in Dhaka, the company brings the trust’s commitment to integrity and public service into the realm of construction, contributing to the safety, development, and infrastructure of national institutions.
          </p>
        </div>
      </section>

      {/* Quote Banner */}
      <section className="bg-stone-50 py-10">
        <div className="container mx-auto px-4">
          <div className="rounded-xl border bg-white p-8 text-center shadow-sm md:p-10">
            <h3 className="mx-auto max-w-5xl text-2xl font-extrabold leading-snug text-gray-900 md:text-3xl">
              OUR PASSION FOR BUILDING AND OUR COMMITMENT TO CLIENTS SHAPE WHAT WE DO, WHO WE ARE, AND HOW WE DELIVER… EVERY TIME.
            </h3>
          </div>
        </div>
      </section>

      {/* What We Do / How Do We Do It */}
      <section className="bg-white py-14 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
              <h2 className="mb-4 text-3xl font-extrabold text-gray-900">
                <span className="border-b-4 border-blue-700 pb-1">What</span> We Do?
              </h2>
              <p className="text-gray-700 leading-relaxed">
                The company delivers comprehensive construction and development services to both public and private sector clients, with a notable focus on critical law enforcement infrastructure. Clients include Police Headquarters, specialized units like SB and CID, the Bangladesh Police Academy, the Police Staff College, Naval Police, and various commercial establishments. Their licensed capabilities span from land layout to turnkey execution, supported by authorized expertise.
              </p>
            </div>
            <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
              <h2 className="mb-4 text-3xl font-extrabold text-gray-900">
                <span className="border-b-4 border-blue-700 pb-1">How</span> Do We Do It?
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Every project is expertly overseen by skilled engineers and seasoned managers, ensuring rigorous quality control, efficient project delivery, and client satisfaction. From initial design and estimation, coordinating tenders and procurement to site execution and handover, the process is closely monitored at every stage—integrating technical precision, safety standards, and responsiveness to stakeholder needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="relative py-16 md:py-24">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=1600&auto=format&fit=crop')" }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative container mx-auto px-4">
          <div className="max-w-5xl">
            <h2 className="mb-6 text-4xl font-extrabold text-white">
              Our <span className="text-blue-300">Vision</span>
            </h2>
            <p className="text-lg leading-relaxed text-white/90">
              To be the leading construction and development company, driven by modern principles and advanced technologies, delivering projects that uphold the highest international standards. We are committed to uncompromising quality, exceptional customer satisfaction, and innovative solutions that provide lasting value and meet the evolving needs of our clients.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="relative py-16 md:py-24">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1501045661006-fcebe0257c3f?q=80&w=1600&auto=format&fit=crop')" }}
        />
        <div className="absolute inset-0 bg-[#05263A]/80" />
        <div className="relative container mx-auto px-4">
          <div className="max-w-5xl text-white">
            <h2 className="mb-6 text-4xl font-extrabold">
              Our <span className="text-blue-300">Mission</span>
            </h2>
            <div className="space-y-4 text-lg leading-relaxed text-white/95">
              <p>
                To be a leading construction company and the preferred choice of customers by achieving excellence in quality and delivering value-added projects on time. We are committed to providing the highest level of service in the construction industry, offering superior craftsmanship on every project we undertake.
              </p>
              <p>
                We strive to innovate continuously, adopting state-of-the-art technologies, advanced methods, and high-quality materials to enhance productivity and cost efficiency. Our mission includes fostering a highly competent, diverse, and results-driven team, motivated to achieve excellence in all aspects of their work.
              </p>
              <p>
                We are dedicated to building a strong safety culture focused on reducing accident frequency and severity, aiming for zero incidents. Furthermore, we proactively identify and mitigate environmental impacts, ensuring full compliance with all applicable environmental standards and regulations.
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
