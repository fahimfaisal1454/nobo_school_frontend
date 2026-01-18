import React, { useEffect, useState } from "react";
import AxiosInstance from "../../Components/AxiosInstance/axiosInstance";
import { toast, Toaster } from "react-hot-toast";

export default function About() {
  const [institutionInfo, setInstitutionInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInstitutionInfo = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await AxiosInstance.get("/institutions/");
        if (res.data && res.data.length > 0) {
          setInstitutionInfo(res.data[0]);
        } else {
          setInstitutionInfo(null);
          toast.info("No institution information found.");
        }
      } catch (err) {
        console.error("Error fetching institution info for About page:", err);
        setError("Failed to load institution information.");
        console.error("Failed to load institution information ❌");
      } finally {
        setIsLoading(false);
      }
    };

    fetchInstitutionInfo();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-6 lg:p-8">
      <Toaster position="top-center" />

      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden transform transition-all duration-300 hover:scale-[1.01]">
        <div
  className="p-6 text-white text-center"
  style={{ background: 'linear-gradient(to right, #C7A36F, #C7A36F)' }}
>
  <h2 className="text-3xl font-extrabold flex items-center justify-center gap-3">
    <span role="img" aria-label="school-emoji">🏫</span> আমাদের সম্পর্কে
  </h2>
</div>

        <div className="p-6 md:p-10">
          {isLoading ? (
            <div className="text-center py-10">
              <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-sky-600 mx-auto"></div>
              <p className="mt-4 text-lg text-gray-700">তথ্য লোড হচ্ছে...</p>
            </div>
          ) : error ? (
            <div className="text-center py-10 text-red-600 bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-lg font-medium">{error}</p>
            </div>
          ) : !institutionInfo ? (
            <div className="text-center py-10 text-gray-600 bg-gray-50 border border-gray-200 rounded-lg p-4">
              <p className="text-lg font-medium">প্রতিষ্ঠানের কোনো তথ্য উপলব্ধ নেই।</p>
              <p className="mt-2 text-md">দয়া করে ড্যাশবোর্ড থেকে প্রতিষ্ঠানের তথ্য যোগ করুন।</p>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Institution Name */}
              <div className="text-center">
                <h3 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
                  {institutionInfo.name || "প্রতিষ্ঠানের নাম উপলব্ধ নেই"}
                </h3>
              </div>

              {/* Institution Image */}
              {institutionInfo.institution_image && (
                <div className="relative w-full h-64 sm:h-80 rounded-lg overflow-hidden shadow-lg">
                  <img
                    src={institutionInfo.institution_image}
                    alt="Institution Building"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/800x320/e0e7ff/3f51b5?text=Institution+Image"; }}
                  />
                  {institutionInfo.logo && (
                    <div className="absolute top-4 left-4 bg-white p-2 rounded-full shadow-lg">
                      <img
                        src={institutionInfo.logo}
                        alt="Institution Logo"
                        className="h-16 w-16 object-contain"
                        onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/64x64/cccccc/333333?text=Logo"; }}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* History */}
              {institutionInfo.history && (
                <div className="bg-blue-50 p-6 rounded-lg shadow-inner">
                  <h4 className="text-xl font-semibold text-blue-800 mb-3 border-b-2 border-blue-300 pb-2">ইতিহাস:</h4>
                  <p className="text-gray-800 leading-relaxed text-lg whitespace-pre-wrap">
                    {institutionInfo.history}
                  </p>
                </div>
              )}

              {/* Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Address */}
                {institutionInfo.address && (
                  <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                    <h4 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
                      <span role="img" aria-label="address-icon">📍</span> ঠিকানা:
                    </h4>
                    <p className="text-gray-700 text-base">{institutionInfo.address}</p>
                  </div>
                )}

                {/* Contact Info */}
                {(institutionInfo.contact_email || institutionInfo.contact_phone) && (
                  <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                    <h4 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
                      <span role="img" aria-label="contact-icon">📞</span> যোগাযোগ:
                    </h4>
                    {institutionInfo.contact_email && (
                      <p className="text-gray-700 text-base">ইমেইল: <a href={`mailto:${institutionInfo.contact_email}`} className="text-blue-600 hover:underline">{institutionInfo.contact_email}</a></p>
                    )}
                    {institutionInfo.contact_phone && (
                      <p className="text-gray-700 text-base">ফোন: <a href={`tel:${institutionInfo.contact_phone}`} className="text-blue-600 hover:underline">{institutionInfo.contact_phone}</a></p>
                    )}
                  </div>
                )}

                {/* Government Approval Info */}
                {(institutionInfo.government_approval_number || institutionInfo.government_approval_date) && (
                  <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 col-span-1 md:col-span-2">
                    <h4 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
                      <span role="img" aria-label="approval-icon">✅</span> সরকারি অনুমোদন:
                    </h4>
                    {institutionInfo.government_approval_number && (
                      <p className="text-gray-700 text-base">নম্বর: {institutionInfo.government_approval_number}</p>
                    )}
                    {institutionInfo.government_approval_date && (
                      <p className="text-gray-700 text-base">তারিখ: {institutionInfo.government_approval_date}</p>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
