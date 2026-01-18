import React, { useEffect, useState } from "react";
import AxiosInstance from "../AxiosInstance/axiosInstance";

const CommitteeSection = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await AxiosInstance.get("committee-members/");
        setMembers(res.data);
      } catch (err) {
        console.error(err);
        setError("কমিটির তথ্য লোড করা যায়নি।");
      } finally {
        setLoading(false);
      }
    })();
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

  if (members.length === 0) {
    return (
      <div className="text-center text-gray-600 dark:text-gray-400 py-10">
        <p>কোনো কমিটির সদস্য পাওয়া যায়নি।</p>
      </div>
    );
  }

  return (
    <section
      className="py-14 px-4 sm:px-6 lg:px-8 min-h-screen dark:bg-gray-950"
      style={{ backgroundColor: "#E7EEFF" }}  // light-mode bg
    >
      <div className="">
        {/* Heading: darker for contrast */}
        {/* <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-slate-800 dark:text-white tracking-tight mb-10">
          ম্যানেজিং কমিটির সকল সদস্য
        </h2> */}
        <h1 className="text-center text-4xl mb-2 bg-[#C7A36F] py-3 text-white">
  ম্যানেজিং কমিটির সকল সদস্য
</h1>


        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
          {members.map((member) => (
            <div
              key={member.id}
              className="bg-white dark:bg-slate-900/90 border border-black/5 dark:border-white/10 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition p-6 text-center"
            >
              <div
  key={member.id}
  className="bg-white dark:bg-slate-900/90 border border-black/5 dark:border-white/10 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition p-6 text-center"
>

                <img
                  src={
                    member.photo ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      member.full_name
                    )}&background=random&color=fff&size=256&bold=true`
                  }
                  alt={member.full_name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      member.full_name
                    )}&background=random&color=fff&size=256&bold=true`;
                  }}
                />
              </div>

              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {member.full_name}
              </h3>

              {/* role chip */}
              {member.role && (
                <div className="inline-block mt-1 mb-3 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                  {member.role}
                </div>
              )}

              {member.contact_email && (
                <p className="text-sm text-slate-600 dark:text-slate-300 flex items-center justify-center gap-2">
                  <span>📧</span>
                  <span className="truncate">{member.contact_email}</span>
                </p>
              )}
              {member.contact_phone && (
                <p className="text-sm text-slate-600 dark:text-slate-300 flex items-center justify-center gap-2 mt-1">
                  <span>☎️</span>
                  <span className="truncate">{member.contact_phone}</span>
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommitteeSection;
