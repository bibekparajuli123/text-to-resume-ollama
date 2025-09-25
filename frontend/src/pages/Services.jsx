import React from "react";

const Services = () => {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <h1 className="text-4xl font-bold mb-8">Our Services</h1>

      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4">AI-Powered Resume Generation</h2>
        <p className="text-lg mb-4">
          Our state-of-the-art AI algorithms transform your simple text descriptions into comprehensive resumes. By analyzing your skills, experience, and goals, the AI crafts content that highlights your strengths and achievements tailored to your target job.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4">Customizable Resume Templates</h2>
        <p className="text-lg mb-4">
          Choose from a diverse set of professionally designed resume templates that you can fully customize. Adjust layout, font styles, colors, and sections to perfectly match your personal brand and industry standards.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4">ATS-Friendly Formatting</h2>
        <p className="text-lg mb-4">
          Applicant Tracking Systems (ATS) filter many job applications automatically. Our resumes are optimized with proper formatting, clean structure, and relevant keywords to help your resume pass ATS scans and reach recruiters.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-3xl font-semibold mb-4">Download & Export Options</h2>
        <p className="text-lg mb-4">
          Once your resume is generated, download it instantly in multiple formats including PDF, DOCX, and plain text. Our platform also supports exporting for easy sharing and printing.
        </p>
      </section>

      <section>
        <h2 className="text-3xl font-semibold mb-4">Expert Tips & Job Search Resources</h2>
        <p className="text-lg mb-4">
          Beyond resume creation, we provide expert writing tips, interview advice, and sample resumes curated by industry professionals to assist you in landing interviews and excelling throughout your job search journey.
        </p>
      </section>
    </div>
  );
};

export default Services;
