import Link from "next/link";
import React from "react";

const HomePage: React.FC = () => {
  return (
    <section>
      {/* Hero with picture */}
      <div className="bg-white rounded-lg shadow-lg p-6 md:flex md:items-center md:gap-6">
        <div className="w-40 h-40 md:w-48 md:h-48 flex-shrink-0 mx-auto md:mx-0">
          {/* Place your photo at public/profile.jpg */}
          <img
            src="/abc.jpg"
            alt="Intazar Khan"
            className="w-full h-full object-cover rounded-full border-4 border-sky-500"
          />
        </div>

        <div className="mt-4 md:mt-0 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-extrabold">Intazar Khan</h1>
          <p className="text-sky-700 font-medium mt-1">Creative Designer &amp; Innovative Thinker</p>

          <p className="mt-3 text-gray-700 max-w-xl">
            Transforming ideas into reality — I craft modern brand experiences, digital products,
            and marketing solutions that deliver measurable results. Passionate about design, strategy,
            and building efficient workflows to help clients grow.
          </p>

          <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 justify-center md:justify-start">
            <Link href="/cv" className="bg-sky-600 text-white px-4 py-2 rounded font-semibold shadow">
              View CV
            </Link>
            <a href="/resume.pdf" download className="border border-sky-600 text-sky-600 px-4 py-2 rounded font-medium">
              Download PDF
            </a>
            <Link href="/projects" className="text-sm text-gray-600 underline">See Projects</Link>
          </div>
        </div>
      </div>

      {/* Quick cards */}
      <div className="mt-8 grid md:grid-cols-3 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold">Core</h3>
          <p className="text-sm text-gray-600 mt-2">Next.js · TypeScript · TailwindCSS</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold">Contact</h3>
          <p className="text-sm text-gray-600 mt-2">+92 345 5620621 · abbasnafees682@gmail.com</p>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold">Location</h3>
          <p className="text-sm text-gray-600 mt-2">Lahore, Pakistan</p>
        </div>
      </div>

      {/* Featured highlights */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">Work Highlights</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-4 rounded shadow">
            <h4 className="font-semibold">Doubled website traffic</h4>
            <p className="text-sm text-gray-600 mt-1">Increased visibility for a local bakery.</p>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h4 className="font-semibold">Top Google ranking</h4>
            <p className="text-sm text-gray-600 mt-1">Placed a regional law firm on the first page.</p>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <h4 className="font-semibold">+40% E-commerce sales</h4>
            <p className="text-sm text-gray-600 mt-1">Custom platform that boosted sales for a retailer.</p>
          </div>
        </div>
      </section>
    </section>
  );
};

export default HomePage;
