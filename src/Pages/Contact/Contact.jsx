import { useState } from 'react';
import emailjs from 'emailjs-com';
import { TiSocialFacebook } from "react-icons/ti";
import { FaLinkedinIn, FaGithub, FaGlobe } from "react-icons/fa";
import AOS from 'aos';
import 'aos/dist/aos.css';

AOS.init({ duration: 2500 });

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const templateParams = {
      to_name: 'Your Destination Name',
      from_name: formData.name,
      form_email: formData.email,
      message: formData.message,
    };

    emailjs
      .send(
        'service_s7el5y4',
        'template_9conkst',
        templateParams,
        'xAxl8ywPdY2FJQpFD'
      )
      .then((response) => {
        console.log('Email sent successfully:', response);
      })
      .catch((error) => {
        console.error('Error sending email:', error);
      });
  };

  return (
    <div data-aos="fade-up" className="mt-12 px-4 max-w-7xl mx-auto">
      <h3 className="text-3xl font-bold text-center text-textStrong mb-10">Contact Me</h3>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Left info panel */}
        <div className="flex-1 bg-cream rounded-xl p-8 shadow-lg">
          <h2 className="text-2xl font-semibold text-dustyroseDark mb-4">Let's Connect!</h2>
          <p className="text-textStrong mb-6">
            Feel free to contact me through LinkedIn, Facebook, or send a message via the form.
          </p>
          <div className="flex gap-5 text-dustyroseDark text-3xl">
            <a
              href="https://www.facebook.com/saiba.roy.92"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-dustyrose transition-colors"
              aria-label="Facebook"
            >
              <TiSocialFacebook />
            </a>
            <a
              href="https://www.linkedin.com/in/hira-biswas-8293b52a4"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-dustyrose transition-colors"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
            {/* Example additional links */}
            <a
              href="https://github.com/hiraBiswas"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-dustyrose transition-colors"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
        
          </div>
        </div>

        {/* Right contact form */}
        <div className="flex-1 bg-cream rounded-xl p-8 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block mb-1 font-medium text-textStrong" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
                className="w-full px-4 py-2 rounded border border-dustyroseDark focus:outline-none focus:ring-2 focus:ring-peach"
              />
            </div>
            <div>
              <label className="block mb-1 font-medium text-textStrong" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Your email"
                className="w-full px-4 py-2 rounded border border-dustyroseDark focus:outline-none focus:ring-2 focus:ring-peach"
              />
            </div>
            <div>
              <label className="block mb-1 font-medium text-textStrong" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Your message"
                rows={5}
                className="w-full px-4 py-2 rounded border border-dustyroseDark focus:outline-none focus:ring-2 focus:ring-peach resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-dustyroseDark hover:bg-dustyrose text-cream font-semibold py-3 rounded transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
