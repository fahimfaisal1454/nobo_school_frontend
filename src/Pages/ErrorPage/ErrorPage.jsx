import React from 'react';

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F0E6D2] to-[#E0D0B0] p-4 sm:p-6">
      <div
        className="bg-white rounded-xl shadow-2xl p-8 md:p-12 text-center max-w-lg w-full transform transition-all duration-500 ease-in-out hover:scale-105"
        style={{
          backgroundImage: "url('https://i.postimg.cc/Qtk2vCBp/Gemini-Generated-Image-5xjil75xjil75xji.png')", // Updated background image
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Error Icon/Illustration */}
        <div className="mb-6">
          <span className="text-8xl md:text-9xl text-red-500 animate-bounce-slow inline-block" role="img" aria-label="crying-face">
            😢
          </span>
        </div>

        {/* Error Title */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
          দুঃখিত! কিছু ভুল হয়েছে।
        </h1>

        {/* Error Message */}
        <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-md mx-auto">
          আমরা দুঃখিত, একটি অপ্রত্যাশিত ত্রুটি ঘটেছে।
          <br />
          অনুগ্রহ করে পরে আবার চেষ্টা করুন অথবা হোমপেজে ফিরে যান।
        </p>

        {/* Call to Action Button */}
        <a
          href="/" // Link to your homepage
          className="inline-flex items-center px-8 py-3 bg-[#C7A36F] text-white font-semibold rounded-full shadow-lg hover:bg-[#A38259] transition duration-300 ease-in-out transform hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#C7A36F] focus:ring-opacity-75"
        >
          হোমপেজে ফিরে যান
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="ml-2 -mr-1 w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
          </svg>
        </a>

        {/* Optional: Error Code or additional info */}
        <div className="mt-8 text-sm text-gray-500">
          <p>ত্রুটি কোড: 404 / 500 (উদাহরণ)</p>
          <p>যদি সমস্যা থেকে যায়, সহায়তার জন্য যোগাযোগ করুন।</p>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
