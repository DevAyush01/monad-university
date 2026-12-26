import { MapPin, Phone, Mail, Clock, Globe } from "lucide-react";
import { FaFacebookF, FaTwitter, FaYoutube, FaLinkedinIn, FaInstagram } from "react-icons/fa";

export default function Contact() {
  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP BANNER === */}
      <div className="relative w-full h-[300px] md:h-[380px] flex items-center pt-[130px]">
        <div className="absolute inset-0 w-full h-full">
          <img 
            src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?q=80&w=1600&auto=format&fit=crop" 
            alt="Contact Us" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        <div className="relative z-10 max-w-[1300px] mx-auto px-6 w-full text-white">
          <p className="text-lg font-semibold mb-1">Dial Toll Free:</p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-wide mb-4">
            0122-2327000
          </h1>
          <p className="text-xl md:text-2xl font-semibold mb-1">
            You Have a Question or a Comment
          </p>
          <p className="text-white/80 text-base max-w-2xl">
            – We know that sometimes it's tough to find the information you need. SO, ASK!
          </p>
        </div>
      </div>

      {/* === 2. SINGLE MAIN CAMPUS CARD === */}
      <div className="max-w-[1300px] mx-auto px-6 -mt-10 relative z-20">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-gray-100">
          
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-blue-50 text-[#0059a3] p-3.5 rounded-full">
              <MapPin size={28} />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Monad University</h2>
              <p className="text-gray-500 text-sm">Main Campus</p>
            </div>
          </div>

          {/* Address */}
          <p className="flex items-start gap-3 text-gray-700 text-[17px] mb-10 leading-relaxed font-medium">
            <MapPin size={22} className="text-[#f58220] shrink-0 mt-1" />
            N.H. 9, Delhi Hapur Road, Village & Post Kastla, Kasmabad, P.O Pilkhuwa - 245304, Dist. Hapur (U.P.), India
          </p>

          {/* Contact Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
            
            {/* University Office */}
            <div className="bg-[#f8f9fa] p-6 rounded-2xl border border-gray-100">
              <h3 className="text-[13px] font-bold text-gray-600 uppercase tracking-wider border-b border-gray-200 pb-3 mb-4">
                University Office
              </h3>
              <div className="flex items-start gap-3 text-gray-800 text-[16px]">
                <Phone size={20} className="text-[#f58220] mt-1 shrink-0" />
                <div className="space-y-1 font-semibold">
                  <p>0122-2327000</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-700 text-[15px] mt-4">
                <Mail size={18} className="text-[#f58220]" />
                <a href="mailto:info@monad.edu.in" className="hover:text-[#e60000]">info@monad.edu.in</a>
              </div>
            </div>

            {/* Admission Related Enquiry */}
            <div className="bg-[#f8f9fa] p-6 rounded-2xl border border-gray-100">
              <h3 className="text-[13px] font-bold text-gray-600 uppercase tracking-wider border-b border-gray-200 pb-3 mb-4">
                For Admission Related Enquiry
              </h3>
              <div className="flex items-start gap-3 text-gray-800 text-[16px]">
                <Phone size={20} className="text-[#f58220] mt-1 shrink-0" />
                <div className="space-y-1.5 font-semibold">
                  <p>(+91) 84-750-74-951</p>
                  <p>(+91) 84-750-74-952</p>
                  <p>(+91) 84-750-74-953</p>
                  <p>(+91) 84-750-74-954</p>
                  <p>(+91) 84-750-74-955</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-gray-700 text-[15px] mt-4">
                <Mail size={18} className="text-[#f58220]" />
                <a href="mailto:admissions@monad.edu.in" className="hover:text-[#e60000]">admissions@monad.edu.in</a>
              </div>
            </div>

          </div>

          {/* Office Hours */}
          <div className="bg-[#0059a3] text-white rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Clock size={24} className="text-[#f58220]" />
              <div>
                <h3 className="text-lg font-bold">Office Hours</h3>
                <p className="text-white/80 text-sm">Closed on Sunday, public holidays and festivals.</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-6 text-[15px]">
              <div>
                <p className="text-white/70 text-xs uppercase tracking-wider">Monday – Friday</p>
                <p className="font-bold text-lg">9 AM – 5 PM</p>
              </div>
              <div>
                <p className="text-white/70 text-xs uppercase tracking-wider">Saturday</p>
                <p className="font-bold text-lg">9 AM – 2 PM</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* === 3. INTERNATIONAL AFFAIRS + MAP === */}
      <div className="max-w-[1300px] mx-auto px-6 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left: International Affairs */}
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 flex flex-col justify-center">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-blue-50 text-[#0059a3] p-3 rounded-full">
                <Globe size={24} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">International Affairs</h2>
            </div>

            <div className="space-y-4 text-gray-700 text-[15px]">
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-[#f58220]" />
                <a href="tel:+918475074951" className="hover:text-[#e60000]">+91 8475074951</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-[#f58220]" />
                <a href="mailto:info@monad.edu.in" className="hover:text-[#e60000]">info@monad.edu.in</a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-[#f58220] shrink-0 mt-1" />
                <p>Ground Floor, Administrative Block, Monad University, N.H. 9, Delhi Hapur Road, Kasmabad, Pilkhuwa - 245304 (U.P.)</p>
              </div>
            </div>
          </div>

          {/* Right: Map */}
          <div className="lg:col-span-2 rounded-3xl overflow-hidden shadow-lg border border-gray-100 h-[350px]">
            <iframe 
              title="Monad University Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4948.229320012537!2d77.69253128405788!3d28.721742278690215!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390c8efc453085e7%3A0x64998a6bedfa4aa5!2sMonad%20University!5e0!3m2!1sen!2sin!4v1797410999626!5m2!1sen!2sin" 
              className="w-full h-full border-0" 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

        </div>
      </div>

      {/* === 4. FOLLOW US ON === */}
      <div className="max-w-[1300px] mx-auto px-6 mt-12">
        <div className="bg-white rounded-3xl p-10 shadow-lg border border-gray-100 text-center">
          <h3 className="text-lg font-bold text-gray-900 uppercase tracking-widest mb-8">
            Follow Us On
          </h3>
          <div className="flex justify-center gap-6">
            <a href="#" className="bg-[#1877F2] text-white p-4 rounded-full hover:scale-110 transition-transform shadow-md">
              <FaFacebookF size={22} />
            </a>
            <a href="#" className="bg-[#1DA1F2] text-white p-4 rounded-full hover:scale-110 transition-transform shadow-md">
              <FaTwitter size={22} />
            </a>
            <a href="#" className="bg-[#FF0000] text-white p-4 rounded-full hover:scale-110 transition-transform shadow-md">
              <FaYoutube size={22} />
            </a>
            <a href="#" className="bg-[#0A66C2] text-white p-4 rounded-full hover:scale-110 transition-transform shadow-md">
              <FaLinkedinIn size={22} />
            </a>
            <a href="#" className="bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white p-4 rounded-full hover:scale-110 transition-transform shadow-md">
              <FaInstagram size={22} />
            </a>
          </div>
        </div>
      </div>

    </div>
  );
}