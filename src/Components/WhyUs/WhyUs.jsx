import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const WhyUs = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 120,
      easing: "ease-out-quad",
    });
  }, []);

  const highlights = [
    {
      icon: "🎓",
      title: "Quality Education",
      desc: "We provide a strong academic foundation with a focus on understanding and excellence.",
    },
    {
      icon: "👨‍🏫",
      title: "Experienced Teachers",
      desc: "Our teachers are dedicated professionals who inspire and guide every student with care.",
    },
    {
      icon: "🏫",
      title: "Safe & Friendly Campus",
      desc: "A secure and welcoming environment where every child feels supported and valued.",
    },
    {
      icon: "📚",
      title: "Modern Teaching Methods",
      desc: "We use engaging and up-to-date methods to make learning enjoyable and effective.",
    },
    {
      icon: "🤝",
      title: "Community Engagement",
      desc: "We foster strong relationships with parents to ensure every child's success.",
    },
    {
      icon: "🏆",
      title: "Track Record of Success",
      desc: "Thousands of alumni have excelled in academics, careers, and life.",
    },
  ];

  return (
    <section
      className="relative mx-auto py-14 px-4 sm:px-6 overflow-hidden rounded-lg"
      style={{
        backgroundImage:
          "url('https://i.postimg.cc/fTG2pSLv/blob-scene-haikei-1.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      data-aos="fade-up"
    >
      {/* Optional overlay for better readability */}
      <div className="absolute inset-0 pointer-events-none rounded-lg"></div>

      <div className="relative max-w-7xl mx-auto text-center text-white">
        <h2
          className="text-2xl md:text-3xl font-bold inline-block mb-10 relative px-4 text-cyan-500 overflow-hidden"
          data-aos="fade-down"
        >
          What Makes Us Stand Out
          {/* Animated underline */}
          <span className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-400 animate-move-bg" />
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-100  bg-opacity-90 rounded-xl shadow-md p-5 border border-white/50 hover:border-cyan-400 transition-colors duration-300 max-w-sm mx-auto flex gap-2"
              data-aos="fade-up"
              data-aos-delay={100 * idx}
            >
              {/* Tick icon bigger and bolder */}
              <div className=" text-cyan-400 w-8 h-8 flex  items-center justify-center font-extrabold text-5xl mb-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                  className="w-8 h-8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>

              <div className="flex flex-col ">
                {/* Icon and title in one line */}
                <div className="flex items-center gap-3 text-slate-900">
                  <div className="text-3xl">{item.icon}</div>
                  <h3 className="text-xl  font-semibold">{item.title}</h3>
                </div>

                {/* Description */}
                <p className="text-left text-black text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
