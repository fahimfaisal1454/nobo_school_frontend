import { useEffect, useState } from "react";
import { CalendarDays, Download } from "lucide-react";
import AxiosInstance from "../AxiosInstance/axiosInstance";

export default function Notice() {
  const [notices, setNotices] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const resultsPerPage = 6;

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        setLoading(true);
        const response = await AxiosInstance.get("notices/");
        const data = response.data;

        const formattedData = data.map((notice) => ({
          id: notice.id,
          title: notice.title,
          description: notice.description,
          date: new Date(notice.date).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
          // ✅ FIXED
          downloadLink: notice.file || null,
        }));

        setNotices(formattedData.reverse());
      } catch (error) {
        console.error("Error fetching notices:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNotices();
  }, []);

  // 🔍 Search
  const filteredNotices = notices.filter((notice) =>
    notice.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 📄 Pagination
  const totalPages = Math.ceil(filteredNotices.length / resultsPerPage);
  const indexOfLastResult = currentPage * resultsPerPage;
  const indexOfFirstResult = indexOfLastResult - resultsPerPage;
  const currentResults = filteredNotices.slice(
    indexOfFirstResult,
    indexOfLastResult
  );

  return (
    <div className="pt-0 pb-10">
      <div className="max-w-5xl border border-slate-400 rounded-sm p-5 mt-6 mx-auto">
        <h1 className="text-3xl font-bold text-[#0a3b68] mb-4 text-center border-b pb-2">
          স্কুল নোটিশ বোর্ড
        </h1>

        {/* 🔍 Search */}
        <input
          type="text"
          placeholder="Search notices..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          className="border border-slate-400 p-[6px] rounded-md w-1/3 mb-4"
        />

        {/* ⏳ Loader */}
        {loading ? (
          <div className="text-center text-gray-500">Loading notices...</div>
        ) : (
          <div className="space-y-4">
            {currentResults.map((notice) => (
              <div
                key={notice.id}
                className="flex justify-between items-center p-4 border-b border-slate-400"
              >
                <div>
                  <div className="flex items-center text-gray-600 text-sm mb-1">
                    <CalendarDays className="w-4 h-4 mr-2" />
                    {notice.date}
                  </div>

                  <div className="text-gray-800 font-medium">
                    {notice.title}
                  </div>

                  {notice.description && (
                    <div className="text-xs text-gray-500 italic">
                      {notice.description}
                    </div>
                  )}
                </div>

                {/* ⬇ Download */}
                {notice.downloadLink ? (
                  <a
                    href={notice.downloadLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 bg-[#0a3b68] hover:bg-[#0a2068] text-white px-3 py-1 rounded-sm"
                  >
                    <Download size={16} />
                    Download
                  </a>
                ) : (
                  <span className="text-gray-400 text-sm italic">
                    No attachment
                  </span>
                )}
              </div>
            ))}

            {currentResults.length === 0 && (
              <div className="text-center text-gray-500">
                No notices found.
              </div>
            )}
          </div>
        )}

        {/* 📄 Pagination */}
        {!loading && totalPages > 1 && (
          <div className="flex justify-center items-center mt-6 gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 border rounded-sm disabled:text-gray-400"
            >
              Prev
            </button>

            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-3 py-1 border rounded-sm ${
                  currentPage === i + 1
                    ? "bg-[#0a3b68] text-white"
                    : ""
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() =>
                setCurrentPage((p) => Math.min(p + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className="px-3 py-1 border rounded-sm disabled:text-gray-400"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
