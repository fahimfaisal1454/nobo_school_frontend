import React, { useEffect, useState } from "react";
import AxiosInstance from "../../Components/AxiosInstance/axiosInstance";

const Staff = () => {
  const [staffs, setStaffs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStaffs = async () => {
      try {
        setLoading(true);
        const res = await AxiosInstance.get("staff/");
        setStaffs(res.data || []);
      } catch (err) {
        console.error(err);
        setError("স্টাফদের তথ্য লোড করা যায়নি।");
      } finally {
        setLoading(false);
      }
    };
    fetchStaffs();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-40">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-blue-500 border-t-transparent"></div>
        <span className="ml-3 text-gray-700 dark:text-gray-300">লোড হচ্ছে...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-500 py-10">
        <p>{error}</p>
        <p>দয়া করে পরে আবার চেষ্টা করুন।</p>
      </div>
    );
  }

  if (!staffs.length) {
    return (
      <div className="text-center text-gray-600 dark:text-gray-400 py-10">
        <p>কোনো স্টাফ সদস্য পাওয়া যায়নি।</p>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#E7EEFF] dark:bg-gray-950">
      {/* Full-width golden heading bar */}
      <div className="bg-[#C7A36F] py-4 shadow-md">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-white">
          স্টাফবৃন্দের তালিকা
        </h2>
      </div>

      {/* Content area with blue background */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
          {staffs.map((staff) => (
            <div
              key={staff.id}
              className="bg-white dark:bg-slate-900/90 border border-black/5 dark:border-white/10 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition p-6 text-center"
            >
              <div className="w-28 h-28 mx-auto mb-4 rounded-full overflow-hidden ring-4 ring-blue-500/30 dark:ring-blue-400/30 bg-gray-200 dark:bg-slate-700">
                <img
                  src={
                    staff.photo ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      staff.full_name || "Staff"
                    )}&background=random&color=fff&size=256&bold=true`
                  }
                  alt={staff.full_name || "স্টাফ"}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      staff.full_name || "Staff"
                    )}&background=random&color=fff&size=256&bold=true`;
                  }}
                />
              </div>

              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {staff.full_name}
              </h3>

              {staff.designation && (
                <div className="inline-block mt-1 mb-3 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                  {staff.designation}
                </div>
              )}

              {staff.contact_email && (
                <p className="text-sm text-slate-700 dark:text-slate-300 flex items-center justify-center gap-2">
                  <span>📧</span>
                  <span className="truncate">{staff.contact_email}</span>
                </p>
              )}
              {staff.contact_phone && (
                <p className="text-sm text-slate-700 dark:text-slate-300 flex items-center justify-center gap-2 mt-1">
                  <span>☎️</span>
                  <span className="truncate">{staff.contact_phone}</span>
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Staff;
