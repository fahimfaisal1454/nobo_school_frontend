import React, { useEffect, useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react"; // Removed Send, CheckCircle as form is removed
import AxiosInstance from "../../Components/AxiosInstance/axiosInstance"; // Assuming this path is correct

export default function ContactPage() {
  const [institutionInfo, setInstitutionInfo] = useState(null); // State to store fetched institution data
  const [loading, setLoading] = useState(true); // State to manage loading status

  useEffect(() => {
    const fetchInstitutionInfo = async () => {
      try {
        setLoading(true);
        const res = await AxiosInstance.get("/institutions/"); // Fetch data from the institutions endpoint
        if (res.data && res.data.length > 0) {
          setInstitutionInfo(res.data[0]); // Assuming the API returns an array, take the first object
        } else {
          setInstitutionInfo(null); // No data found
        }
      } catch (err) {
        console.error("Failed to fetch institution info for Contact Page:", err);
        setInstitutionInfo(null); // Set to null on error
      } finally {
        setLoading(false); // Set loading to false after fetch attempt
      }
    };

    fetchInstitutionInfo();
  }, []); // Empty dependency array means this effect runs once on component mount

  // You can keep static office hours or fetch them if they become dynamic
  const officeHours = "Sunday - Thursday: 9:00 AM - 3:30 PM";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-cyan-50 to-slate-200 py-12 px-4 sm:px-6 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-cyan-400/20 rounded-full blur-3xl animate-pulse -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-slate-400/20 rounded-full blur-3xl animate-pulse translate-x-1/2 translate-y-1/2"></div>
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-cyan-300/15 rounded-full blur-3xl animate-pulse -translate-x-1/2 -translate-y-1/2"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
            Contact Us{' '}
            <span className="text-cyan-600 relative">
              Directly
              <div className="absolute bottom-0 left-0 w-full h-1 bg-cyan-400 rounded-full"></div>
            </span>
          </h1>
          <p className="text-base text-slate-600 max-w-xl mx-auto">
            Find our school's address, contact numbers, and email below.
          </p>
        </div>

        {loading ? (
          <div className="text-center text-slate-600 text-lg py-10">Loading contact information...</div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Information Display */}
            <div className="space-y-4">
              <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 shadow-xl">
                <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                  <div className="w-6 h-6 bg-cyan-400 rounded-full flex items-center justify-center mr-2">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  Our Information
                </h2>

                <div className="space-y-4">
                  {/* School Address */}
                  {institutionInfo?.address && (
                    <div className="flex items-start space-x-3 p-3 rounded-xl hover:bg-cyan-50/50 transition-all group">
                      <div className="flex-shrink-0 w-10 h-10 bg-cyan-400/20 rounded-xl flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-cyan-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-800 text-sm mb-0.5">School Address</h3>
                        <p className="text-slate-600 text-xs leading-snug">{institutionInfo.address}</p>
                        {institutionInfo.location_code && ( // Display location code if available
                          <p className="text-slate-600 text-xs leading-snug">Location Code: {institutionInfo.location_code}</p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Phone Number */}
                  {institutionInfo?.contact_phone && (
                    <div className="flex items-start space-x-3 p-3 rounded-xl hover:bg-cyan-50/50 transition-all group">
                      <div className="flex-shrink-0 w-10 h-10 bg-cyan-400/20 rounded-xl flex items-center justify-center">
                        <Phone className="w-5 h-5 text-cyan-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-800 text-sm mb-0.5">Call Us</h3>
                        <p className="text-slate-600 text-xs leading-snug">
                          <a href={`tel:${institutionInfo.contact_phone}`} className="hover:underline">
                            {institutionInfo.contact_phone}
                          </a>
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Email Address */}
                  {institutionInfo?.contact_email && (
                    <div className="flex items-start space-x-3 p-3 rounded-xl hover:bg-cyan-50/50 transition-all group">
                      <div className="flex-shrink-0 w-10 h-10 bg-cyan-400/20 rounded-xl flex items-center justify-center">
                        <Mail className="w-5 h-5 text-cyan-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-800 text-sm mb-0.5">Email</h3>
                        <p className="text-slate-600 text-xs leading-snug">
                          <a href={`mailto:${institutionInfo.contact_email}`} className="hover:underline">
                            {institutionInfo.contact_email}
                          </a>
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Office Hours (static for now, can be made dynamic if needed) */}
                  <div className="flex items-start space-x-3 p-3 rounded-xl hover:bg-cyan-50/50 transition-all group">
                    <div className="flex-shrink-0 w-10 h-10 bg-cyan-400/20 rounded-xl flex items-center justify-center">
                      <Clock className="w-5 h-5 text-cyan-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800 text-sm mb-0.5">Office Hours</h3>
                      <p className="text-slate-600 text-xs leading-snug">{officeHours}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map */}
            <div className="md:mt-0"> {/* Adjusted margin-top for larger screens */}
              <iframe
                title="Institution Map"
                className="w-full h-full min-h-[300px] rounded-3xl shadow-xl" // Added min-h for better display
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3668.262968339621!2d89.2076366!3d23.160600499999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ff10f5e7b9344f%3A0xdb7008ab51cf3b0f!2sNaba%20Kishalay%20School!5e0!3m2!1sen!2sbd!4v1753785884617!5m2!1sen!2sbd"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}