import React from "react";

const ProjectsPage: React.FC = () => {
  const projects = [
    {
      title: "Enterprise Dashboard",
      desc: "Next.js + TypeScript dashboard with real-time analytics",
      img: "/paib.jpg",
    },
    {
      title: "E-commerce paltform",
      desc: "Custom storefront with conversion optimization",
      img: "/tdc.png",
    },
    {
      title: "PWA Task Manager",
      desc: "Offline-first progressive web app",
      img: "/khan.jpg",
    },
  ];

  return (
    <section>
      <h1 className="text-2xl font-bold mb-4">Projects</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <article key={p.title} className="bg-white p-4 rounded shadow">
            <img src={p.img} alt={p.title} className="w-full h-44 object-cover rounded mb-3" />
            <h3 className="font-semibold">{p.title}</h3>
            <p className="text-sm text-gray-600 mt-1">{p.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProjectsPage;
