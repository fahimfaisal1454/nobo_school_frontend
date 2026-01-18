import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaUserCircle, FaSignInAlt, FaSignOutAlt } from "react-icons/fa";
import nl from "../../assets/images/nobologo.jpg";
import { ChevronDown } from "lucide-react";
import { useUser } from "../../Providers/UserProvider";
import AxiosInstance from "../AxiosInstance/axiosInstance"; // Corrected path

const Header = () => {
  const [institution, setInstitution] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);
  const { user, signOut } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchInstitutionData = async () => {
      try {
        const response = await AxiosInstance.get("/institutions/");

        if (response.data && response.data.length > 0) {
          setInstitution(response.data[0]);
        } else {
          setInstitution(null);
        }
      } catch (error) {
        console.error("Error fetching institution data:", error);
        setInstitution(null);
      }
    };
    fetchInstitutionData();
  }, []);

  // --- Original Colors Restored ---
  const primaryColor = "#C7A36F";
  const darkShade = "#795C45";
  const lightShade = "#F5F0EB";
  const mutedWhite = "text-white/80";
  // --- End Original Colors ---

  const navLinks = [
    { name: "হোম", path: "/" },
    { name: "আমাদের সম্পর্কে", path: "/about" },
    { name: "নোটিশ", path: "/notices" },
    { name: "পরিচালনা কমিটি", path: "/committee-members" },
    { name: "রুটিন", path: "/routine" },
    { name: "ফলাফল", path: "/results" },
    { name: "Dashboard", path: "/dashboard" },
  ];

  const handleLogout = async () => {
    try {
      signOut();
      navigate("/login", {
        state: {
          message: "সফলভাবে লগআউট করা হয়েছে",
          messageType: "success",
        },
      });
    } catch (error) {
      console.error("Logout error:", error);
      navigate("/login", {
        state: {
          message: "লগআউট করতে সমস্যা হয়েছে",
          messageType: "error",
        },
      });
    }
  };

  return (
    <header
      className={`bg-[${primaryColor}] text-white sticky top-0 z-50 shadow-lg`}
    >
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo and School Name */}
          <NavLink to="/" className="flex items-center space-x-3 group">
            <div className="flex items-center justify-center w-16 h-16 bg-white rounded-full p-1 shadow-md group-hover:shadow-lg transition-shadow">
              <img
                src={institution?.logo || nl}
                alt={institution?.name || "Naba Kishalay School Logo"}
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div className="text-left">
              <h1 className="text-lg font-bold tracking-tight text-white group-hover:text-white transition-colors">
                {institution?.name || "নব কিশলয় স্কুল যশোর"}
              </h1>
              <p className={`text-xs ${mutedWhite}`}>
                {institution?.established || "স্থাপিত ১৯৮১ খ্রিঃ"}
              </p>
            </div>
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden h-12 bg-white/90 backdrop-blur-sm rounded-2xl text-black lg:flex items-center space-x-1 shadow-md">
            {navLinks
              .filter(
                (link) => link.name !== "Dashboard" || user?.role === "Admin"
              )
              .map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `relative px-5 py-2 text-sm font-medium rounded-3xl transition-all duration-200 hover:bg-[${lightShade}]
                    ${
                      isActive
                        ? `text-[${darkShade}] font-semibold bg-[${lightShade}] shadow-inner`
                        : `text-gray-700 hover:text-[${darkShade}]`
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
          </nav>

          {/* Login/Profile/Logout - Desktop */}
          <div className="hidden lg:flex items-center relative group">
            {user ? (
              <button
                onClick={handleLogout}
                className="ml-4 flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
              >
                <FaSignOutAlt />
                <span>লগআউট</span>
              </button>
            ) : (
              <NavLink
                to="/login"
                className="flex items-center gap-2 px-4 py-2 bg-yellow-500 text-white rounded-full hover:bg-yellow-600 transition-colors"
              >
                <FaSignInAlt />
                <span>Login</span>
              </NavLink>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-4">
            <NavLink
              to="/login"
              className="flex items-center justify-center w-10 h-10 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
              title="Login"
            >
              <FaUserCircle className="text-xl text-white" />
            </NavLink>
            <button className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-white/20 focus:outline-none transition-colors">
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden bg-[${primaryColor}]`}>
        <div className="px-2 pt-2 pb-3 space-y-1">
          {navLinks
            .filter(
              (link) => link.name !== "Dashboard" || user?.role === "Admin"
            )
            .map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `block px-3 py-3 rounded-md text-sm font-medium transition-all mx-1
                  ${
                    isActive
                      ? "text-white bg-white/20 shadow-inner"
                      : "text-white hover:text-white hover:bg-white/10"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

          {user ? (
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-3 py-3 rounded-md text-sm font-medium text-red-200 hover:bg-white/20 transition-colors mx-1 mt-2"
            >
              <FaSignOutAlt />
              <span>লগআউট</span>
            </button>
          ) : (
            <NavLink
              to="/login"
              className="flex items-center space-x-2 px-3 py-3 rounded-md text-sm font-medium text-white hover:bg-white/20 transition-colors mx-1 mt-2"
            >
              <FaSignInAlt />
              <span>Login</span>
            </NavLink>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
