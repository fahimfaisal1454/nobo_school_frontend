import { useState } from "react";
import AxiosInstance from "../../Components/AxiosInstance/axiosInstance";
import { useNavigate, Link } from "react-router-dom";
import { useUser } from "../../Providers/UserProvider";
import { Eye, EyeOff } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import nl from '../../assets/images/nobologo.jpg'

const Login = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { refreshUser } = useUser(); // Assuming this function exists in your UserProvider
  

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await AxiosInstance.post("token/", form);
      localStorage.setItem("access_token", res.data.access);
      refreshUser(); 
      toast.success("লগইন সফল হয়েছে! ✅");
      navigate("/");
    } catch (err) {
      console.error("Login error:", err.response?.data);
      toast.error(err.response?.data?.detail || "লগইন ব্যর্থ হয়েছে ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F0E6D2] to-[#E0D0B0] p-4 sm:p-6">
      <Toaster position="top-center" />
      <div className="max-w-sm w-full p-6 sm:p-8 bg-white rounded-xl shadow-2xl border border-[#C7A36F] transform transition-all duration-300 hover:scale-[1.01]">
        {/* School Logo */}
        <div className="flex justify-center mb-4">
          <img
            src={nl} // Assuming your school logo is at the root public folder
            alt="Nabakisholay School Logo"
            className="h-20 w-20 object-contain rounded-full border-2 border-[#C7A36F] p-1"
          />
        </div>

        {/* School Name / Login Title */}
        <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-6 text-[#C7A36F]">
          নব কিশলয় স্কুল যশোর
          <p className="text-base font-semibold text-gray-700 mt-1">লগইন করুন</p>
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              ইউজারনেম
            </label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              required
              placeholder="আপনার ইউজারনেম লিখুন"
              className="mt-1 w-full px-3 py-2 rounded-md border border-gray-300 text-sm text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#C7A36F] focus:border-[#C7A36F]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              পাসওয়ার্ড
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                placeholder="আপনার পাসওয়ার্ড লিখুন"
                className="mt-1 w-full px-3 py-2 rounded-md border border-gray-300 text-sm text-gray-800 placeholder-gray-500 pr-10 focus:outline-none focus:ring-2 focus:ring-[#C7A36F] focus:border-[#C7A36F]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors duration-200"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full text-base bg-[#C7A36F] text-white py-2.5 rounded-md font-semibold shadow-md hover:bg-[#A38259] transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "লগইন হচ্ছে..." : "লগইন করুন"}
          </button>
        </form>

        <p className="text-sm text-center mt-6 text-gray-700">
          কোনো অ্যাকাউন্ট নেই?{" "}
          <Link
            to="/register"
            className="text-[#C7A36F] hover:underline font-medium"
          >
            এখানে নিবন্ধন করুন
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
