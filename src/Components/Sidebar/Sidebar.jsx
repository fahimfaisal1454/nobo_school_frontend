import { useState, useEffect } from "react"; // Import useEffect
import { Link, NavLink } from "react-router-dom";
import { IoIosLogOut } from "react-icons/io";
import { AiFillHome } from "react-icons/ai";
import { MdSettings, MdExpandMore, MdExpandLess } from "react-icons/md";
import { PiBuildingsDuotone } from "react-icons/pi";
import { FiPhone } from "react-icons/fi";
import { FaImages, FaUserTie, FaUserGraduate } from "react-icons/fa6";
import { FaChalkboardTeacher } from "react-icons/fa";
import { RiTeamFill } from "react-icons/ri";
import { BsClipboardData } from "react-icons/bs";
import nl from '../../assets/images/nobologo.jpg'

import { useUser } from "../../Providers/UserProvider";
import AxiosInstance from "../AxiosInstance/axiosInstance"; // Import AxiosInstance

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [siteMenuOpen, setSiteMenuOpen] = useState(false);
  const [defaultMenuOpen, setDefaultMenuOpen] = useState(false);
  const [institution, setInstitution] = useState(null); // New state for institution data

  const toggleSidebar = () => setCollapsed(!collapsed);
  const { signOut } = useUser();

  useEffect(() => {
    const fetchInstitutionData = async () => {
      try {
        const response = await AxiosInstance.get("/institutions/"); // Fetch institution data
        if (response.data && response.data.length > 0) {
          setInstitution(response.data[0]); // Set the first institution object
        } else {
          setInstitution(null);
        }
      } catch (error) {
        console.error("Error fetching institution data for sidebar:", error);
        setInstitution(null);
      }
    };
    fetchInstitutionData();
  }, []); // Empty dependency array means this runs once on component mount


  const handleLogout = () => {
    signOut();
    window.location.href = "/"; // Consider using navigate("/login") with a message as in Header, for consistency
  };

  const navLinkStyle = ({ isActive }) =>
    `flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-200 ${
      isActive ? "bg-[#C7A36F]" : "hover:bg-[#C7A36F]"
    } text-white ${collapsed ? "justify-center text-base px-1" : ""}`;

  return (
    <aside
      className={`h-screen bg-[#C7A36F] text-white flex flex-col ${
        collapsed ? "w-16" : "w-64"
      } transition-all duration-300`}
    >
      {/* 🟫 Top Section */}
      <div className="relative">
        <div className="flex items-center px-4 py-4">
          <Link to="/" className="flex items-center gap-2">
            <img
              src={institution?.logo || nl} // Use fetched logo, fallback to local
              alt={institution?.name || "logo"} // Use fetched name, fallback to "logo"
              className={`object-cover rounded-full transition-all duration-300 ${
                collapsed ? "w-10 h-10" : "w-12 h-12"
              }`}
            />
            {!collapsed && (
              <span className="text-sm font-bold leading-tight">
                {institution?.name || "নব কিশলয় স্কুল যশোর"} {/* Use fetched name, fallback to default */}
              </span>
            )}
          </Link>

        </div>
        <button
          onClick={toggleSidebar}
          className="absolute -right-3 top-1/2 transform -translate-y-1/2 bg-white text-[#C7A36F] rounded-full shadow-md border border-[#C7A36F] hover:bg-[#f0e7dd] w-6 h-6 flex items-center justify-center"
          title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {collapsed ? "➡️" : "⬅️"}
        </button>
      </div>

      {/* 🟫 Middle Section */}
      <div className="flex-grow px-2 overflow-auto space-y-1">
        {/* 🔸 Site Config Menu */}
        <div>
          <button
            onClick={() => setSiteMenuOpen(!siteMenuOpen)}
            className="flex gap-3 w-full px-3 py-2 text-white rounded-md hover:bg-[#C7A36F]"
            title="সাইট কনফিগারেশন"
          >
            <MdSettings className="text-xl" />
            {!collapsed && <span>সাইট কনফিগারেশন</span>}
            {!collapsed && (
              <span className="ml-auto">
                {siteMenuOpen ? <MdExpandLess /> : <MdExpandMore />}
              </span>
            )}
          </button>

          <div
            className={`transition-all duration-300 overflow-hidden ${
              siteMenuOpen ? "max-h-[500px]" : "max-h-0"
            } ${collapsed ? "pl-0" : "pl-4"}`}
          >
            <NavLink to="/dashboard/college-info" className={navLinkStyle}>
              <PiBuildingsDuotone className="text-lg" />
              {!collapsed && "স্কুল তথ্য"}
            </NavLink>
            <NavLink to="/dashboard/principal-info" className={navLinkStyle}>
              <FaUserTie className="text-lg" />
              {!collapsed && "প্রধান শিক্ষক/সহকারী প্রধান শিক্ষক"}
            </NavLink>
            <NavLink to="/dashboard/add-committee" className={navLinkStyle}>
              <FaUserTie className="text-lg" />
              {!collapsed && "কমিটি সদস্য"}
            </NavLink>
            <NavLink to="/dashboard/gallery-upload" className={navLinkStyle}>
              <FaImages className="text-lg" />
              {!collapsed && "গ্যালারি ছবি"}
            </NavLink>
            <NavLink to="/dashboard/add-class" className={navLinkStyle}>
              <FaImages className="text-lg" />
              {!collapsed && "শ্রেণি যোগ করুন"}
            </NavLink>
            <NavLink to="/dashboard/add-subject" className={navLinkStyle}>
              <FaImages className="text-lg" />
              {!collapsed && "বিষয় যোগ করুন"}
            </NavLink>
          </div>
        </div>

        {/* 🔸 Notice */}
        <NavLink to="/dashboard/add-notices" className={navLinkStyle}>
          <BsClipboardData className="text-lg" />
          {!collapsed && "নোটিশ"}
        </NavLink>

        {/* 🔸 Default Info */}
        <div>
          <button
            onClick={() => setDefaultMenuOpen(!defaultMenuOpen)}
            className="flex gap-3 w-full px-3 py-2 text-white rounded-md hover:bg-[#C7A36F]"
            title="ডিফল্ট"
          >
            <MdSettings className="text-xl" />
            {!collapsed && <span>ডিফল্ট</span>}
            {!collapsed && (
              <span className="ml-auto">
                {defaultMenuOpen ? <MdExpandLess /> : <MdExpandMore />}
              </span>
            )}
          </button>

          <div
            className={`transition-all duration-300 overflow-hidden ${
              defaultMenuOpen ? "max-h-[500px]" : "max-h-0"
            } ${collapsed ? "pl-0" : "pl-4"}`}
          >
            <NavLink to="/dashboard/student-info-form" className={navLinkStyle}>
              <FaUserGraduate className="text-lg" />
              {!collapsed && "শিক্ষার্থীর তথ্য "}
            </NavLink>
            <NavLink to="/dashboard/teacher-info-form" className={navLinkStyle}>
              <FaChalkboardTeacher className="text-lg" />
              {!collapsed && "শিক্ষকের তথ্য"}
            </NavLink>
            <NavLink to="/dashboard/staff-info-form" className={navLinkStyle}>
              <RiTeamFill className="text-lg" />
              {!collapsed && "কর্মচারীর তথ্য"}
            </NavLink>
          </div>
        </div>
      </div>

      {/* 🟫 Bottom Section */}
      <div className="px-2 py-4 border-t border-[#af895d]">
        <NavLink to="/" className={navLinkStyle}>
          <AiFillHome className="text-lg" />
          {!collapsed && "হোম"}
        </NavLink>
        <button
          onClick={handleLogout}
          className={`flex items-center gap-2 px-3 py-2 w-full rounded-md hover:bg-[#C7A36F] transition-all duration-200 ${
            collapsed ? "justify-center" : ""
          }`}
          title="লগআউট"
        >
          <IoIosLogOut className="text-lg" />
          {!collapsed && <span>লগআউট</span>}
        </button>
      </div>
    </aside>
  );
}