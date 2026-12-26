import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { X } from "lucide-react";

export default function AdmissionPopup() {
  const [showPopup, setShowPopup] = useState(false);
  const [animateIn, setAnimateIn] = useState(false);
  const location = useLocation();

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    course: "",
  });

  // Sirf initial page load/refresh pe popup dikhao (agar Home pe ho)
  useEffect(() => {
    if (location.pathname === "/") {
      const timer = setTimeout(() => {
        setShowPopup(true);
        requestAnimationFrame(() => setAnimateIn(true));
      }, 1500);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // 👈 Empty dependency array — sirf mount pe chalega

  const handleClose = () => {
    setAnimateIn(false);
    setTimeout(() => setShowPopup(false), 300);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you! Our team will contact you shortly.");
    handleClose();
  };

  if (!showPopup) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      {/* Backdrop with fade */}
      <div
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          animateIn ? "opacity-100" : "opacity-0"
        }`}
        onClick={handleClose}
      ></div>

      {/* Modal with smooth scale + fade */}
      <div
        className={`relative z-10 w-full max-w-[560px] bg-white rounded-xl shadow-2xl overflow-hidden transition-all duration-300 ease-out ${
          animateIn
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-90 translate-y-4"
        }`}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 cursor-pointer z-20 bg-white/90 hover:bg-gray-100 rounded-full p-1.5 shadow-md transition"
        >
          <X size={18} className="text-gray-700" />
        </button>

        {/* Top Banner Image */}
        <div className="relative w-full bg-[#0072bc]">
          <img
            src="/popupBanner.png"
            alt="Monad University Admission Open 2025-26"
            className="w-full h-auto object-cover"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src =
                "https://via.placeholder.com/560x300?text=Admission+Open+2025-26";
            }}
          />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 md:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-[14px] text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#4c2a85] focus:ring-1 focus:ring-[#4c2a85]"
            />
            <input
              type="tel"
              name="mobile"
              placeholder="Mobile"
              value={formData.mobile}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-[14px] text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#4c2a85] focus:ring-1 focus:ring-[#4c2a85]"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-[14px] text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#4c2a85] focus:ring-1 focus:ring-[#4c2a85]"
            />
            <input
              type="text"
              name="course"
              placeholder="Course"
              value={formData.course}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-[14px] text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#4c2a85] focus:ring-1 focus:ring-[#4c2a85]"
            />
          </div>

          <div className="mt-6 flex justify-center">
            <button
              type="submit"
              className="bg-[#4c2a85] hover:bg-[#3b1d5e] text-white font-semibold text-[15px] px-12 py-2.5 rounded-full shadow-md transition"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}