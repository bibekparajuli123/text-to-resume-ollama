import React from "react";
import { Link } from "react-router";

const LandingPage = () => {
  return (
    <div className="bg-base-100">
      {/* Hero Section */}
      <section className="hero min-h-screen bg-base-200">
        <div className="hero-content text-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-bold">
              Create Your Perfect Resume with AI
            </h1>
            <p className="py-6 text-lg">
              Build a professional resume in minutes. Just describe yourself in text,
              and our AI will do the rest!
            </p>
            <Link to={"/generate-resume"} className="btn btn-primary">
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-base-100">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            Why Choose Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="card bg-base-200 shadow-xl">
              <div className="card-body items-center text-center">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="card-title">Instant Resumes</h3>
                <p>
                  Generate a polished resume in under 60 seconds — no hassle, no
                  stress.
                </p>
              </div>
            </div>
            {/* Feature 2 */}
            <div className="card bg-base-200 shadow-xl">
              <div className="card-body items-center text-center">
                <div className="text-4xl mb-4">🎨</div>
                <h3 className="card-title">Customizable Designs</h3>
                <p>
                  Personalize fonts, colors, and layouts to match your unique
                  style.
                </p>
              </div>
            </div>
            {/* Feature 3 */}
            <div className="card bg-base-200 shadow-xl">
              <div className="card-body items-center text-center">
                <div className="text-4xl mb-4">🌍</div>
                <h3 className="card-title">Global Standards</h3>
                <p>
                  Optimized formats and ATS-friendly resumes trusted
                  internationally.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-base-200">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">
            What Our Colleagues Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Testimonial 1 */}
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <p>
                  "This AI resume maker saved me so much time! My resume looks
                  professional and got me multiple interviews."
                </p>
                <div className="flex items-center mt-4">
                  <div className="avatar">
                    <div className="w-12 rounded-full">
                      <img
                        src="https://randomuser.me/api/portraits/men/1.jpg"
                        alt="User"
                      />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold">Manish Dhakal</h4>
                    <p>Software Engineer</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Testimonial 2 */}
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <p>
                  "I love the templates and the ease of use. Highly recommend
                  this tool to anyone looking for a job."
                </p>
                <div className="flex items-center mt-4">
                  <div className="avatar">
                    <div className="w-12 rounded-full">
                      <img
                        src="https://randomuser.me/api/portraits/men/2.jpg"
                        alt="User"
                      />
                    </div>
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold">Bipul Basnet</h4>
                    <p>Marketing Specialist</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-base-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Create Your Resume?
          </h2>
          <p className="mb-8 text-lg">
            Join thousands of users who have landed their dream jobs with our Text to Resume AI.
          </p>
          <Link to={"/generate-resume"} className="btn btn-primary">
            Get Started Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer p-10 bg-indigo-600 text-white">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h4 className="text-xl font-bold mb-2">Text to Resume</h4>
            <p className="text-sm">
              Crafting professional resumes with the power of AI. Fast, easy,
              and effective.
            </p>
          </div>
          {/* Links */}
          <div>
            <h4 className="text-lg font-semibold mb-2">Explore</h4>
            <ul className="space-y-2">
              <li>
                <Link to={"/about"} className="hover:underline">
                  About Us
                </Link>
              </li>
              <li>
                <Link to={"/services"} className="hover:underline">
                  Features
                </Link>
              </li>
              <li>
                <Link to={"/contact"} className="hover:underline">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          {/* Legal */}
          <div>
            <h4 className="text-lg font-semibold mb-2">Legal</h4>
            <ul className="space-y-2">
              <li>
                <a href="privacy-policy" className="hover:underline">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="terms-of-service" className="hover:underline">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
          {/* Socials */}
          {/* Socials */}
          <div>
            <h4 className="text-lg font-semibold mb-2">Connect</h4>
            <div className="flex gap-4 text-2xl">
              <a
                href="https://www.linkedin.com/in/bibekprj/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:opacity-80"
              >
                🔗
              </a>
              <a
                href="https://www.instagram.com/bibek__parajuli2/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:opacity-80"
              >
                📸
              </a>
              <a
                href="mailto:bibekparajuli275@gmail.com"
                aria-label="Email"
                className="hover:opacity-80"
              >
                ✉️
              </a>
            </div>
          </div>

        </div>
        <div className="mt-10 text-center text-sm opacity-80">
          © {new Date().getFullYear()} Text to Resume. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
