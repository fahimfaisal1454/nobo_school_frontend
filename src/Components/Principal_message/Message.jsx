import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import axiosInstance from '../../Components/AxiosInstance/axiosInstance';
import { toast, Toaster } from "react-hot-toast";

const Message = () => {
  const [principalData, setPrincipalData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      offset: 150,
      easing: 'ease-in-out',
    });

    const fetchPrincipalData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await axiosInstance.get("principal-vice-principal/");
        let fetchedPrincipal = null;

        if (response.data) {
          if (Array.isArray(response.data)) {
            fetchedPrincipal = response.data.find(item => item.designation === 'principal');
          } else {
            fetchedPrincipal = response.data;
          }
        }

        setPrincipalData(fetchedPrincipal);

        if (!fetchedPrincipal) {
          toast.info("কোনো প্রধান শিক্ষকের তথ্য খুঁজে পাওয়া যায়নি।");
        }

      } catch (err) {
        console.error("Error fetching principal data:", err);
        setError("প্রধান শিক্ষকের তথ্য লোড করতে সমস্যা হয়েছে।");
        console.error("প্রধান শিক্ষকের তথ্য লোড করতে সমস্যা হয়েছে।");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPrincipalData();
  }, []);

  return (
    <section className="relative mt-16 px-4 sm:px-6 py-10 lg:py-16 bg-white">
      <Toaster position="top-center" />

      <div
        className="max-w-5xl mx-auto relative bg-white/90 backdrop-blur-md border border-[#C7A36F] rounded-lg shadow-md p-6 md:p-10"
        data-aos="fade-up"
        style={{
          backgroundImage: "url('https://i.postimg.cc/Qtk2vCBp/Gemini-Generated-Image-5xjil75xjil75xji.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {isLoading ? (
          <div className="text-center py-10">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#C7A36F] mx-auto"></div>
            <p className="mt-2 text-black">প্রধান শিক্ষকের তথ্য লোড হচ্ছে...</p>
          </div>
        ) : error ? (
          <div className="text-center py-10 text-black">
            <p>{error}</p>
          </div>
        ) : !principalData ? (
          <div className="text-center py-10 text-black">
            <p>কোনো প্রধান শিক্ষকের তথ্য উপলব্ধ নেই।</p>
            <p>দয়া করে ড্যাশবোর্ড থেকে প্রধান শিক্ষকের তথ্য যোগ করুন।</p>
          </div>
        ) : (
          <>
            <div
              className="absolute -top-10 -left-10 w-32 h-36 md:w-40 md:h-48 rounded-lg overflow-hidden shadow-xl border-4 border-[#C7A36F] z-20"
              data-aos="fade-right"
            >
              <img
                src={principalData?.photo || "/principal.jpg"}
                alt={principalData?.full_name || "Principal"}
                className="w-full h-full object-cover object-top"
                loading="lazy"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://placehold.co/160x192/cccccc/333333?text=No+Image";
                }}
              />
              <div className="absolute bottom-0 left-0 right-0 bg-[#C7A36F]/90 text-white text-center py-1 text-xs font-semibold">
                {principalData?.designation === "principal" ? "প্রধান শিক্ষক" : "সহকারী প্রধান শিক্ষক"}
              </div>
            </div>

            <div className="md:pl-40 pt-8">
              <h2 className="text-2xl md:text-3xl font-bold text-black pb-2 mb-4 relative inline-block group">
                {principalData?.designation === "principal" ? "প্রধান শিক্ষকের বার্তা" : "সহকারী প্রধান শিক্ষকের বার্তা"}
                <span className="absolute bottom-0 left-0 w-0 h-1 bg-[#C7A36F] transition-all duration-500 group-hover:w-full"></span>
              </h2>

              <div className="space-y-4 text-black text-[16px] leading-relaxed">
                {principalData?.message ? (
                  principalData.message.split('\n').map((paragraph, idx) => (
                    <p key={idx} data-aos="fade-up" data-aos-delay={`${300 + idx * 100}`}>
                      {paragraph}
                    </p>
                  ))
                ) : (
                  <p data-aos="fade-up" data-aos-delay="300">
                    কোনো বার্তা উপলব্ধ নেই।
                  </p>
                )}
              </div>

              <div
                className="flex flex-col sm:flex-row sm:items-center gap-3 mt-6"
                data-aos="fade-up"
                data-aos-delay="600"
              >
                <div className="w-12 h-1 bg-[#C7A36F]"></div>
                <div>
                  <p className="text-black font-bold text-lg">
                    — {principalData?.full_name}
                  </p>
                  <p className="text-black text-sm font-medium">
                    {principalData?.designation === "principal" ? "প্রধান শিক্ষক" : "সহকারী প্রধান শিক্ষক"}
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Message;
