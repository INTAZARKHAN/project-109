import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-4xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-sm">
          © {new Date().getFullYear()} Intazar Khan — Built with Next.js · TypeScript · TailwindCSS
        </div>
        <div className="text-sm">
          <a className="hover:text-white" href="/resume.pdf">Download Resume</a>
          <span className="mx-2">·</span>
          <a className="hover:text-white" href="mailto:abbasnafees682@gmail.com">abbasnafees682@gmail.com</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
