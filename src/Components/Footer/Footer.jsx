import React, { useEffect, useState } from "react";
import AxiosInstance from "../../Components/AxiosInstance/axiosInstance";

export default function Footer() {
  const [institutionInfo, setInstitutionInfo] = useState(null);

  useEffect(() => {
    const fetchInstitutionInfo = async () => {
      try {
        const res = await AxiosInstance.get("/institutions/");
        if (res.data && res.data.length > 0) {
          setInstitutionInfo(res.data[0]);
        } else {
          setInstitutionInfo(null);
        }
      } catch (err) {
        console.error("Footer fetch error:", err);
        setInstitutionInfo(null);
      }
    };

    fetchInstitutionInfo();
  }, []);

  return (
    <footer className="w-full bg-[#C7A36F] text-gray-100 text-sm mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col md:flex-row justify-between gap-6">
        {/* School Info */}
        <div className="md:w-1/2 space-y-1">
          <h1 className="text-2xl font-semibold">
            {institutionInfo?.name || "নব কিশলয় স্কুল যশোর"}
          </h1>
          <p>ঠিকানা: {institutionInfo?.address || "নব কিশলয় স্কুল যশোর, সদর, যশোর"}</p>
          <p>
            লোকেশন কোড:{" "}
            {institutionInfo?.location_code || "৫৬৬৫ + ৬৩, সদর, যশোর ৭৪২০"}
          </p>
          {institutionInfo?.contact_phone && (
            <p>
              📞 ফোন:{" "}
              <a href={`tel:${institutionInfo.contact_phone}`} className="hover:underline">
                {institutionInfo.contact_phone}
              </a>
            </p>
          )}
          {institutionInfo?.contact_email && (
            <p>
              📧 ইমেইল:{" "}
              <a
                href={`mailto:${institutionInfo.contact_email}`}
                className="hover:underline"
              >
                {institutionInfo.contact_email}
              </a>
            </p>
          )}
        </div>

        {/* Google Map */}
        <div className="md:w-1/2 md:mt-4">
          <iframe
            title="Institution Map"
            className="w-full h-24 rounded-md"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3668.262968339621!2d89.2076366!3d23.160600499999997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ff10f5e7b9344f%3A0xdb7008ab51cf3b0f!2sNaba%20Kishalay%20School!5e0!3m2!1sen!2sbd!4v1753785884617!5m2!1sen!2sbd"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-400 mt-2">
        <div className="max-w-6xl mx-auto px-4 py-2 text-center text-xs text-gray-300">
          <p>
            © ২০২৫ {institutionInfo?.name || "নব কিশলয় স্কুল যশোর"}, সদর, যশোর. All rights
            reserved.
            <span className="mx-2">|</span>
            Powered by{" "}
            <a
              href="https://utshabtech.com.bd/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-100 hover:underline"
            >
              Utshab Technology Ltd.
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
