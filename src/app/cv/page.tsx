import React from "react";

const CVPage: React.FC = () => {
  return (
    <section>
      <div className="bg-white p-6 rounded shadow">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
          <div>
            <h1 className="text-3xl font-bold">Intazar Khan</h1>
            <p className="text-sky-700 font-medium">Creative Designer &amp; Innovative Thinker</p>
            <p className="text-sm text-gray-600 mt-2">Lahore, Pakistan · +92 345 5620621 · abbasnafees682@gmail.com</p>
          </div>

          <div className="text-right">
            <a href="/resume.pdf" download className="inline-block bg-sky-600 text-white px-4 py-2 rounded font-medium">
              Download CV (PDF)
            </a>
          </div>
        </div>

        {/* Summary */}
        <div className="mt-6">
          <h2 className="font-semibold text-xl">Professional Summary</h2>
          <p className="text-gray-700 mt-2">
            Intazar Khan is a creative visionary and passionate designer dedicated to transforming ideas into impactful realities.
            With a strong eye for detail and modern aesthetics, he delivers unique solutions tailored to client needs and drives measurable growth.
          </p>
        </div>

        {/* Skills */}
        <div className="mt-6 md:flex md:gap-6">
          <div className="md:flex-1">
            <h3 className="font-semibold">Core Competencies</h3>
            <ul className="list-disc pl-5 mt-2 text-gray-700 space-y-1">
              <li>Creative Solutions</li>
              <li>Project Management</li>
              <li>Brand Strategy</li>
              <li>Digital Marketing</li>
              <li>Graphic Design &amp; Branding</li>
              <li>Client Collaboration</li>
              <li>Problem Solving</li>
            </ul>
          </div>

          <div className="md:w-64 mt-6 md:mt-0">
            <h3 className="font-semibold">Availability</h3>
            <p className="text-sm text-gray-700 mt-2">
              Mon–Fri: 9:00am – 10:00pm<br/>
              Sat: 9:00am – 6:00pm<br/>
              Sun: 9:00am – 12:00pm
            </p>
          </div>
        </div>

        {/* Achievements */}
        <div className="mt-6">
          <h3 className="font-semibold">Work Highlights / Achievements</h3>
          <ul className="list-disc pl-5 mt-2 text-gray-700 space-y-2">
            <li>Doubled website traffic for a local bakery with targeted SEO and content improvements.</li>
            <li>Placed a regional law firm on Google’s first page by executing a focused local SEO strategy.</li>
            <li>Increased online sales by 40% through a custom e-commerce platform and CRO improvements.</li>
          </ul>
        </div>

        {/* Experience */}
        <div className="mt-6">
          <h3 className="font-semibold">Professional Experience</h3>
          <div className="mt-2 text-gray-700">
            <strong>Freelance Creative Designer</strong> <span className="text-sm text-gray-500"> (2019 – Present)</span>
            <p className="mt-1">
              Provide end-to-end design, branding and digital marketing services — from concept and UI/UX to implementation and performance optimization.
              Manage client communications, timelines, and deliver measurable results.
            </p>
          </div>
        </div>

        {/* Education (placeholder) */}
        <div className="mt-6">
          <h3 className="font-semibold">Education</h3>
          <p className="text-gray-700 mt-2">[Insert degree or training details here]</p>
        </div>

        <div className="mt-6 text-sm text-gray-500">
          References available upon request.
        </div>
      </div>
    </section>
  );
};

export default CVPage;
