// Heading.jsx
import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import AxiosInstance from "../AxiosInstance/axiosInstance";
import { Link } from "react-router-dom"; // Import Link from react-router-dom

const Heading = () => {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const res = await AxiosInstance.get("notices/");
        setNotices(res.data.reverse()); // show newest first
      } catch (err) {
        console.error("Failed to fetch notices:", err);
      }
    };

    fetchNotices();
  }, []);

  // Function to format the date to show only month and year
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  return (
    <div className="bg-slate-50 text-[#C7A36F] py-1">
      <Marquee speed={60} pauseOnHover gradient={false}>
        {notices.length > 0 ? (
          notices.map((notice, index) => (
            <span key={index} className="mx-6">
              📢 {notice.title} — {formatDate(notice.date)}
              {/* Changed the Link to go to the main /notices page */}
              <Link to="/notices" className="ml-2 underline hover:no-underline">
                Read More
              </Link>
            </span>
          ))
        ) : (
          <span className="mx-6">📢 কোনো নোটিশ পাওয়া যায়নি।</span>
        )}
      </Marquee>
    </div>
  );
};

export default Heading;