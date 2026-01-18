import { useState } from "react";
import AxiosInstance from "../../Components/AxiosInstance/axiosInstance";
import { useNavigate, Link } from "react-router-dom";
import toast, { Toaster } from 'react-hot-toast';
import { Eye, EyeOff } from "lucide-react";
import nl from '../../assets/images/nobologo.jpg'

const Register = () => {
  // State to manage form input values
  const [form, setForm] = useState({
    username: "",
    email: "",
    full_name: "",
    phone: "",
    password: "",
    password2: "", // This field is now sent to the backend
    profile_picture: null
  });
  // States to toggle password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  // State to manage loading status during form submission
  const [loading, setLoading] = useState(false);
  // Hook for programmatic navigation
  const navigate = useNavigate();

  // Handles changes to form inputs (text and file)
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "profile_picture") {
      // If the input is a file, store the file object
      setForm({ ...form, [name]: files[0] });
    } else {
      // For text inputs, update the corresponding form field
      setForm({ ...form, [name]: value });
    }
  };

  // Handles form submission
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission behavior
    setLoading(true); // Set loading state to true

    // Client-side validation: Check if passwords match (now password and password2)
    if (form.password !== form.password2) {
      toast.error("পাসওয়ার্ড এবং নিশ্চিত পাসওয়ার্ড মেলে না!"); // Toast message for mismatch
      setLoading(false); // Stop loading
      return; // Prevent form submission
    }

    // Create FormData object to send multipart/form-data (required for file uploads)
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      formData.append(key, value);
    });

    try {
      // Make a POST request to the backend registration endpoint
      // Ensure 'register/' matches your Django backend URL configuration
      await AxiosInstance.post("register/", formData);
      toast.success("নিবন্ধন সফল হয়েছে! অনুগ্রহ করে লগইন করুন।"); // Success toast
      navigate("/login"); // Navigate to login page on successful registration
    } catch (error) {
      // Log the full error response from the backend for debugging
      console.error("Registration error:", error.response?.data || error.message);

      let errorMessage = "নিবন্ধন ব্যর্থ হয়েছে।"; // Default error message

      // Detailed error handling based on backend response structure (Django REST Framework common errors)
      if (error.response?.data) {
        const backendErrors = error.response.data;
        let collectedMessages = []; // Array to collect all specific error messages

        // Check for specific field errors and add them to collectedMessages
        if (backendErrors.username) {
          collectedMessages.push(`ইউজারনেম: ${backendErrors.username.join(', ')}`);
        }
        if (backendErrors.email) {
          collectedMessages.push(`ইমেইল: ${backendErrors.email.join(', ')}`);
        }
        if (backendErrors.password) {
          collectedMessages.push(`পাসওয়ার্ড: ${backendErrors.password.join(', ')}`);
        }
        if (backendErrors.password2) {
          collectedMessages.push(`পাসওয়ার্ড নিশ্চিতকরণ: ${backendErrors.password2.join(', ')}`);
        }
        if (backendErrors.full_name) {
          collectedMessages.push(`পূর্ণ নাম: ${backendErrors.full_name.join(', ')}`);
        }
        if (backendErrors.phone) {
          collectedMessages.push(`ফোন: ${backendErrors.phone.join(', ')}`);
        }
        if (backendErrors.profile_picture) {
          collectedMessages.push(`প্রোফাইল ছবি: ${backendErrors.profile_picture.join(', ')}`);
        }
        if (backendErrors.non_field_errors) {
          collectedMessages.push(`সাধারণ ত্রুটি: ${backendErrors.non_field_errors.join(', ')}`);
        }
        if (backendErrors.detail) {
          collectedMessages.push(backendErrors.detail);
        }

        // If specific errors were collected, join them with a separator.
        // Otherwise, check if the backend error is a simple string.
        // Fallback to a generic message or stringify the unknown error object.
        if (collectedMessages.length > 0) {
          errorMessage = collectedMessages.join(' | '); // Join multiple errors for display
        } else if (typeof backendErrors === 'string') {
          errorMessage = backendErrors;
        } else {
          // Fallback for any other unexpected object structure, stringify for debugging
          errorMessage = `একটি অজানা ত্রুটি হয়েছে: ${JSON.stringify(backendErrors)}`;
        }
      }
      toast.error(errorMessage); // Display the error message
    } finally {
      setLoading(false); // Always stop loading, regardless of success or failure
    }
  };

  // Common Tailwind CSS classes for input fields to reduce repetition
  const inputStyle = "mt-1 w-full px-3 py-2 rounded-md border border-gray-300 text-sm text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#C7A36F] focus:border-[#C7A36F]";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#F0E6D2] to-[#E0D0B0] p-4 sm:p-6">
      <Toaster position="top-center" /> {/* Toaster component for displaying toast notifications */}

      <div className="max-w-xl w-full p-4 sm:p-6 bg-white rounded-xl shadow-2xl border border-[#C7A36F] transform transition-all duration-300 hover:scale-[1.01]">
        {/* School Logo */}
        <div className="flex justify-center mb-4">
          <img
            src={nl}// Assuming your school logo is at the root public folder
            alt="Nabakisholay School Logo"
            className="h-20 w-20 object-contain rounded-full border-2 border-[#C7A36F] p-1"
          />
        </div>

        {/* School Name / Register Title */}
        <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-4 text-[#C7A36F]">
          নব কিশলয় স্কুল যশোর
          <p className="text-base font-semibold text-gray-700 mt-1">নিবন্ধন করুন</p> {/* Translated "Register" */}
        </h2>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Two-column layout for most form fields on medium screens and larger */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Username Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700">ইউজারনেম*</label>
              <input type="text" name="username" value={form.username} onChange={handleChange} required placeholder="john_doe" className={inputStyle} />
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700">ইমেইল*</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="john@example.com" className={inputStyle} />
            </div>

            {/* Full Name Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700">পূর্ণ নাম</label>
              <input type="text" name="full_name" value={form.full_name} onChange={handleChange} placeholder="John Doe" className={inputStyle} />
            </div>

            {/* Phone Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700">ফোন নম্বর</label>
              <input type="text" name="phone" value={form.phone} onChange={handleChange} placeholder="01XXXXXXXXX" className={inputStyle} />
            </div>

            {/* Password Input with Toggle */}
            <div>
              <label className="block text-sm font-medium text-gray-700">পাসওয়ার্ড*</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  placeholder="********"
                  className={inputStyle + " pr-10"} // Added pr-10 for eye icon
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors duration-200"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Confirm Password Input with Toggle */}
            <div>
              <label className="block text-sm font-medium text-gray-700">পাসওয়ার্ড নিশ্চিত করুন*</label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="password2"
                  value={form.password2}
                  onChange={handleChange}
                  required
                  placeholder="********"
                  className={inputStyle + " pr-10"} // Added pr-10 for eye icon
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors duration-200"
                  aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
          </div> {/* End of two-column grid */}

          {/* Profile Picture Input (kept full width as it's a file input) */}
          <div>
            <label className="block text-sm font-medium text-gray-700">প্রোফাইল ছবি</label>
            <input
              type="file"
              name="profile_picture"
              accept="image/jpeg, image/png, image/jpg, image/webp"
              onChange={handleChange}
              className="block w-full px-3 py-1.5 mt-1 text-sm text-gray-600 bg-white border border-gray-300 rounded file:bg-gray-200 file:text-gray-700 file:border-none file:rounded-full focus:outline-none focus:ring-2 focus:ring-[#C7A36F] focus:border-[#C7A36F]"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full text-base bg-[#C7A36F] text-white py-2.5 rounded-md font-semibold shadow-md hover:bg-[#A38259] transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "নিবন্ধন করা হচ্ছে..." : "নিবন্ধন করুন"}
          </button>
        </form>

        {/* Login Link */}
        <p className="mt-6 text-sm text-center text-gray-700"> {/* Adjusted mt-4 to mt-6 for consistency with Login page */}
          ইতিমধ্যে একটি অ্যাকাউন্ট আছে?{" "}
          <Link to="/login" className="text-[#C7A36F] hover:underline font-medium">লগইন করুন</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
