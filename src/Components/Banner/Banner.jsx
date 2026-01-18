import { useEffect, useState } from "react";
import CountUp from "react-countup"; // This import is not used in the provided code, consider removing if not needed.

const Banner = () => {
  const [isVisible, setIsVisible] = useState(false); // This state also seems unused in the provided code
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    setIsVisible(true); // This line sets it to true, but `isVisible` isn't used after that.

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index) => setCurrentSlide(index);
  const goToPrevSlide = () =>
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  const goToNextSlide = () =>
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  return (
    <div className="relative">
      {/* --- Carousel Banner Section --- */}
      <div
        id="default-carousel"
        className="relative w-full"
        data-carousel="slide"
      >
        {/*
          CHANGED HEIGHT HERE:
          The height of the banner is controlled by this Tailwind CSS class.
          Changed from h-[600px] to h-[450px] to decrease its size.
          You can adjust '450px' to any other pixel value to fine-tune the height.
        */}
        <div className="relative h-[450px] overflow-hidden">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                index === currentSlide ? "opacity-100 z-20" : "opacity-0 z-10"
              }`}
              data-carousel-item
            >
              <img
                src={slide.image}
                alt="Banner"
                className="absolute block w-full h-full object-cover object-center animate-zoom-in-out"
              />

              {/* Overlay Box for First Slide */}
              {index === 0 && (
                <>
                  {/* Semi-dark overlay only for first slide */}
                  <div className="absolute inset-0 bg-black/30 z-10"></div>
                  <div className="absolute inset-0 flex items-center justify-center z-20">
                    {/* Dark overlay for index 0 */}
                    <div className="absolute inset-0 bg-black/30 z-10"></div>

                    {/*
                      Content for the first slide (which was commented out/removed in your input)
                      I've kept this structure as it was in your previous code.
                      If you want content on the first slide, ensure slide.title and slide.subtitle
                      are defined in the 'slides' array for index 0.
                    */}
             
                  </div>
                </>
              )}

              {/* Default Overlay & Text for Other Slides */}
              {index !== 0 && (
                <>
                  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-10"></div>
                  <div className="relative z-20 flex flex-col items-start justify-center h-full px-6 md:px-20 text-white">
                    <h1 className="text-3xl md:text-5xl font-bold mb-3 drop-shadow-lg max-w-2xl">
                      {slide.title}
                    </h1>
                    <p className="text-lg md:text-xl text-white/90 mb-6 max-w-xl">
                      {slide.subtitle}
                    </p>
                    <div className="flex gap-4">
                      <button className="px-6 py-2 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-full transition-colors duration-300 shadow-md">
                        Learn More
                      </button>
                      <button className="px-6 py-2 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-full transition-colors duration-300 border border-white/30 shadow-md">
                        Take a Tour
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Indicators */}
        <div className="absolute z-30 flex -translate-x-1/2 bottom-5 left-1/2 space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`w-3 h-3 rounded-full ${
                index === currentSlide
                  ? "bg-white"
                  : "bg-white/50 hover:bg-white"
              }`}
              aria-current={index === currentSlide}
              aria-label={`Slide ${index + 1}`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>

        {/* Controls */}
        <button
          onClick={goToPrevSlide}
          className="absolute top-0 left-0 z-30 h-full px-4 group"
        >
          <span className="inline-flex items-center justify-center w-10 h-10 mt-[calc(50%-20px)] rounded-full bg-white/30 group-hover:bg-white/50">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 6 10">
              <path
                d="M5 1 1 5l4 4"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          </span>
        </button>
        <button
          onClick={goToNextSlide}
          className="absolute top-0 right-0 z-30 h-full px-4 group"
        >
          <span className="inline-flex items-center justify-center w-10 h-10 mt-[calc(50%-20px)] rounded-full bg-white/30 group-hover:bg-white/50">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 6 10">
              <path
                d="m1 9 4-4-4-4"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          </span>
        </button>
      </div>

      {/* Zoom animation keyframe */}
      <style jsx>{`
        @keyframes zoom-in-out {
          0% {
            transform: scale(1.15);
          }
          50% {
            transform: scale(1.2);
          }
          100% {
            transform: scale(1.15);
          }
        }

        .animate-zoom-in-out {
          animation: zoom-in-out 8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

const slides = [
  {
    image: "/nobo_banner.jpg",
    // Added placeholder title and subtitle for the first slide.
    // Ensure these are populated with your actual content if you intend to display them.
    title: "Inspiring Curiosity in Every Child",
    subtitle: "Where Education Meets Innovation",
  },
  // If you have more slides, add them here with their 'image', 'title', and 'subtitle' properties.
  // Example for additional slides:
  // {
  //   image: "/another_banner_image.jpg",
  //   title: "Empowering Future Leaders",
  //   subtitle: "A Legacy of Learning and Excellence Since 1981",
  // },
];

export default Banner;