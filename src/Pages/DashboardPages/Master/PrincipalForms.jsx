import React, { useState, useEffect } from "react";
import { Toaster, toast } from "react-hot-toast";
import AxiosInstance from "../../../Components/AxiosInstance/axiosInstance";


export default function PrincipalAdminForm() {
  const [formData, setFormData] = useState({
    full_name: "",
    designation: "principal",
    contact_email: "",
    contact_phone: "",
    message: "",
    photo: null,
    preview: null,
  });
  const [existingData, setExistingData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [allPersons, setAllPersons] = useState([]);

  useEffect(() => {
  const fetchAllPersons = async () => {
    try {
      const res = await AxiosInstance.get("principal-vice-principal/");
      setAllPersons(res.data || []);
    } catch (error) {
      console.error("Error fetching all persons:", error);
    }
  };

  fetchAllPersons();
}, []);

useEffect(() => {
  if (!formData.designation || allPersons.length === 0) return;

  setIsLoading(true);
  const matched = allPersons.find(
    (item) => item.designation === formData.designation
  );

  if (matched) {
    setExistingData(matched);
    setFormData((prev) => ({
      ...prev,
      full_name: matched.full_name || "",
      contact_email: matched.contact_email || "",
      contact_phone: matched.contact_phone || "",
      message: matched.message || "",
      preview: matched.photo || null,
    }));
  } else {
    setExistingData(null);
    setFormData((prev) => ({
      ...prev,
      full_name: "",
      contact_email: "",
      contact_phone: "",
      message: "",
      photo: null,
      preview: null,
    }));
  }

  setIsLoading(false);
}, [formData.designation, allPersons]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "photo") {
      const file = files[0];
      setFormData((prev) => ({
        ...prev,
        photo: file,
        preview: file ? URL.createObjectURL(file) : existingData?.photo || null,
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formPayload = new FormData();

    Object.keys(formData).forEach((key) => {
      if (
        formData[key] !== null &&
        formData[key] !== undefined &&
        key !== "preview"
      ) {
        formPayload.append(key, formData[key]);
      }
    });

    try {
      if (existingData) {
        // Update existing data
        await AxiosInstance.put(
          `principal-vice-principal/${existingData.id}/`,formPayload);
        toast.success(
          `${
            formData.designation === "principal"
              ? "প্রধান শিক্ষক"
              : "সহকারী প্রধান শিক্ষক"
          } তথ্য সফলভাবে আপডেট করা হয়েছে!`
        );
      } else {
        // Create new data
        await AxiosInstance.post("principal-vice-principal/",formPayload);
        toast.success(
          `${
            formData.designation === "principal"
              ? "প্রধান শিক্ষক"
              : "সহকারী প্রধান শিক্ষক"
          } তথ্য সফলভাবে সংরক্ষণ করা হয়েছে!`
        );
      }

      // Reset form except designation
      setFormData((prev) => ({
        ...prev,
        full_name: "",
        contact_email: "",
        contact_phone: "",
        message: "",
        photo: null,
        preview: null,
      }));
      if (e.target.photo) e.target.photo.value = "";
    } catch (error) {
      console.error("Error saving data:", error);
      toast.error("তথ্য সংরক্ষণে ব্যর্থ হয়েছে");
    }
  };

  return (
    <div className="max-w-2xl shadow-lg mx-auto p-8">
      <Toaster position="top-center" />
      <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
        প্রতিষ্ঠান প্রধানদের তথ্য সংরক্ষণ
      </h2>

      {isLoading && (
        <div className="text-center py-4">লোড হচ্ছে...</div>
      )}

      {formData.preview && (
        <div className="mt-2 flex justify-center">
          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-200">
            <img
              src={formData.preview}
              alt="Preview"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Designation Selector */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            পদবী*
          </label>
          <select
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            className="w-full px-3 py-2 text-sm text-gray-800 bg-white border border-gray-200 rounded focus:border-blue-400 focus:outline-none"
            required
          >
            <option value="">পদবী নির্বাচন করুন</option>
            <option value="principal">প্রধান শিক্ষক</option>
            <option value="vice_principal">সহকারী প্রধান শিক্ষক</option>
          </select>
        </div>

        {/* Show form only when designation is selected */}
        {formData.designation && (
          <>
            {/* Photo Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                ছবি
              </label>
              <input
                type="file"
                name="photo"
                accept="image/*"
                onChange={handleChange}
                className="block w-full px-3 py-2 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg file:bg-gray-200 file:text-gray-700 file:text-sm file:px-4 file:py-1 file:border-none file:rounded-full focus:border-blue-400 focus:outline-none"
              />
              <p className="mt-1 text-xs text-gray-500">
                সর্বোচ্চ ৫MB (JPEG, PNG)
              </p>
            </div>

            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                পূর্ণ নাম*
              </label>
              <input
                type="text"
                name="full_name"
                value={formData.full_name}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm text-gray-800 bg-white border border-gray-200 rounded focus:border-blue-400 focus:outline-none"
                placeholder="পূর্ণ নাম লিখুন"
                required
              />
            </div>

            {/* Contact Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  ইমেইল
                </label>
                <input
                  type="email"
                  name="contact_email"
                  value={formData.contact_email}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-sm text-gray-800 bg-white border border-gray-200 rounded focus:border-blue-400 focus:outline-none"
                  placeholder="ইমেইল ঠিকানা"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  ফোন নম্বর
                </label>
                <input
                  type="text"
                  name="contact_phone"
                  value={formData.contact_phone}
                  onChange={handleChange}
                  className="w-full px-3 py-2 text-sm text-gray-800 bg-white border border-gray-200 rounded focus:border-blue-400 focus:outline-none"
                  placeholder="মোবাইল নম্বর"
                />
              </div>
            </div>

            {/* Message Textarea */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                বার্তা/মন্তব্য
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm text-gray-800 bg-white border border-gray-200 rounded focus:border-blue-400 focus:outline-none"
                placeholder="কোনো বার্তা বা মন্তব্য লিখুন"
                rows="3"
              />
            </div>

            {/* Submit/Update Button */}
            <button
              type="submit"
              className={`w-full py-2 text-white text-sm font-medium rounded ${
                existingData
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
              disabled={isLoading}
            >
              {existingData ? "তথ্য আপডেট করুন" : "তথ্য সংরক্ষণ করুন"}
            </button>
          </>
        )}
      </form>
    </div>
  );
}