import { useEffect, useState } from "react";
import AxiosInstance from "../AxiosInstance/axiosInstance";

export default function Faculty() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchFaculty = async () => {
    try {
      setLoading(true);
      const response = await AxiosInstance.get("teachers/");
      setTeachers(response.data);
    } catch (error) {
      console.error("Error fetching faculty:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaculty();
  }, []);

  return (
    <div className=" px-3 py-8">
      
     <h1 className="text-center text-4xl mb-2 bg-[#C7A36F] py-3 text-white">
  শিক্ষকদের তালিকা ২০২৫
</h1>


      {loading ? (
        <p className="text-center text-lg">লোড হচ্ছে...</p>
      ) : (
        <>
          <TeacherTable teachers={teachers} />
        </>
      )}
    </div>
  );
}

function TeacherTable({ teachers }) {
  return (
    <div className="px-4 md:px-10 lg:px-20 py-6">
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 justify-items-center">
        {teachers.length > 0 ? (
          teachers.map((t, index) => (
            <div
              key={t.id || index}
              className="w-[200px] sm:w-[220px] bg-white rounded-2xl shadow-md p-4 text-center text-black"
            >
              <div className="w-48 h-48 mx-auto mb-3">
                <img
                  src={t.photo}
                  alt={t.full_name}
                  className="w-full h-full object-cover rounded-2xl border-4 border-white"
                />
              </div>
              <h3 className="text-base font-semibold">{t.full_name || "—"}</h3>
              <p className="text-sm text-black mb-2">{t.designation || "—"}</p>
              <div className="text-xs text-black space-y-1 text-left mt-2">
                <p>
                  <strong>বিষয়:</strong> {t.subject || "—"}
                </p>
                <p>
                  <strong>ফোন:</strong> {t.contact_phone || "—"}
                </p>
                <p>
                  <strong>ইমেইল:</strong> {t.contact_email || "—"}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">
            কোনো তথ্য পাওয়া যায়নি
          </p>
        )}
      </div>
    </div>
  );
}