import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import AxiosInstance from "../../../Components/AxiosInstance/axiosInstance";

export default function AddNotice() {
  const [notices, setNotices] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    file: null,
  });
  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState(null);
  const [currentFile, setCurrentFile] = useState(null); // ✅ store existing file

  const fetchNotices = async () => {
    try {
      const res = await AxiosInstance.get("notices/");
      setNotices(res.data.reverse());
    } catch {
      toast.error("নোটিশ লোড করতে ব্যর্থ ❌");
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "image/jpg",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Only PDF or image files are allowed ❌");
      e.target.value = null;
      return;
    }

    setFormData((prev) => ({ ...prev, file }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description || "");

    // ✅ only send file if user selected a new one
    if (formData.file) {
      data.append("file", formData.file);
    }

    try {
      if (editMode) {
        await AxiosInstance.put(`notices/${editId}/`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("নোটিশ আপডেট হয়েছে ✅");
      } else {
        await AxiosInstance.post("notices/", data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("নোটিশ যুক্ত হয়েছে ✅");
      }

      resetForm();
      fetchNotices();
    } catch {
      toast.error("নোটিশ সংরক্ষণ করতে ব্যর্থ ❌");
    }
  };

  const editNotice = (notice) => {
    setFormData({
      title: notice.title,
      description: notice.description || "",
      file: null, // ❌ never prefill file input
    });
    setCurrentFile(notice.file); // ✅ show existing file
    setEditMode(true);
    setEditId(notice.id);
    document.getElementById("notice_modal").showModal();
  };

  const deleteNotice = async (id) => {
    try {
      await AxiosInstance.delete(`notices/${id}/`);
      toast.success("নোটিশ মুছে ফেলা হয়েছে ✅");
      fetchNotices();
    } catch {
      toast.error("নোটিশ মুছে ফেলতে ব্যর্থ ❌");
    }
  };

  const resetForm = () => {
    setFormData({ title: "", description: "", file: null });
    setEditMode(false);
    setEditId(null);
    setCurrentFile(null);
    document.getElementById("notice_modal").close();
  };

  const truncate = (text, max = 40) =>
    text?.length > max ? `${text.slice(0, max)}...` : text;

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-GB");

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-700">📌 সকল নোটিশ</h2>
        <button
          onClick={() => {
            resetForm();
            document.getElementById("notice_modal").showModal();
          }}
          className="btn btn-sm bg-sky-600 text-white"
        >
          + Add Notice
        </button>
      </div>

      <div className="overflow-x-auto border rounded-lg shadow">
        <table className="table table-sm">
          <thead className="bg-blue-500 text-white">
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Date</th>
              <th>Description</th>
              <th>File</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {notices.map((notice, i) => (
              <tr key={notice.id}>
                <td>{i + 1}</td>
                <td>{notice.title}</td>
                <td>{formatDate(notice.date)}</td>
                <td>{truncate(notice.description || "N/A")}</td>
                <td>
                  {notice.file ? (
                    <a
                      href={notice.file}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-600 underline"
                    >
                      View
                    </a>
                  ) : (
                    "N/A"
                  )}
                </td>
                <td className="flex gap-2 justify-center">
                  <button
                    onClick={() => editNotice(notice)}
                    className="btn btn-xs bg-yellow-400 text-white"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteNotice(notice.id)}
                    className="btn btn-xs bg-red-500 text-white"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <dialog id="notice_modal" className="modal">
        <div className="modal-box">
          <h3 className="font-semibold text-lg mb-4">
            {editMode ? "Edit Notice" : "Add Notice"}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="text"
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              className="input input-sm input-bordered w-full"
              placeholder="Title"
            />

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="textarea textarea-bordered textarea-sm w-full"
              placeholder="Description"
            />

            {/* ✅ Existing File Preview */}
            {editMode && currentFile && (
              <div className="text-sm">
                Current File:{" "}
                <a
                  href={currentFile}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-600 underline"
                >
                  View
                </a>
              </div>
            )}

            <input
              type="file"
              accept="application/pdf,image/*"
              onChange={handleFileChange}
              className="file-input file-input-bordered file-input-sm w-full"
            />

            <div className="modal-action">
              <button className="btn btn-sm bg-sky-600 text-white">
                {editMode ? "Update" : "Save"}
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={resetForm}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
}
