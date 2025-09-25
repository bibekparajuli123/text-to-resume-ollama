import React from "react";

const About = () => {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <h1 className="text-4xl font-bold mb-8">About Text to Resume AI</h1>
      
      <p className="text-lg mb-6">
        In today’s competitive job market, having a compelling resume can make all the difference. Text to Resume AI was created to empower job seekers by simplifying the resume building process with the power of artificial intelligence. Our platform helps you craft professional, customized resumes effortlessly, saving you valuable time and increasing your chances of landing your dream job.
      </p>
      
      <p className="text-lg mb-6">
        Our AI engine analyzes the information you provide through simple text descriptions and transforms it into well-structured, eye-catching resumes. We use the latest machine learning techniques and resume best practices to ensure your document stands out both visually and in content quality.
      </p>

      <h2 className="text-3xl font-semibold mb-4">Our Vision</h2>
      <p className="text-lg mb-6">
        We believe that resume creation should be accessible to everyone, regardless of experience or technical skills. By automating the design and formatting process, we aim to eliminate the stress that often accompanies the preparation of job applications.
      </p>

      <h2 className="text-3xl font-semibold mb-4">Why Choose Us?</h2>
      <ul className="list-disc list-inside text-lg space-y-3 mb-6">
        <li><strong>User-Friendly Experience:</strong> Our platform is intuitive and straightforward, allowing even those unfamiliar with resume writing to generate quality resumes quickly.</li>
        <li><strong>Customizable Templates:</strong> Select from a variety of modern resume templates, tailor fonts, colors, and layout to fit your personal brand.</li>
        <li><strong>Optimized for ATS:</strong> We ensure your resume is formatted to pass through applicant tracking systems, the technology used by most HR departments.</li>
        <li><strong>Continuous Improvement:</strong> We constantly update our AI and templates based on user feedback and industry trends.</li>
      </ul>

      <h2 className="text-3xl font-semibold mb-4">Our Commitment</h2>
      <p className="text-lg">
        At Text to Resume AI, we are committed to helping you present your professional story in the best possible way. Whether you are a fresh graduate, a career changer, or a seasoned professional, our tools adapt to your needs, providing personalized assistance every step of the way.
      </p>
    </div>
  );
};

export default About;
