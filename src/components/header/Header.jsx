import { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { leftNav, rightNav, topNav } from "./headerData";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaYoutube, FaWhatsapp } from "react-icons/fa";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState(null);
  const [openDropdown, setOpenDropdown] = useState(null);
  const closeTimerRef = useRef(null);

  // Mobile menu open hone par body scroll lock karein
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => { document.body.style.overflow = "auto"; };
  }, [mobileOpen]);

  const handleMouseEnter = (label) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpenDropdown(label);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  const handleLinkClick = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  // Mobile menu item click (accordion toggle)
  const handleMobileDropdownToggle = (label) => {
    setOpenMobileDropdown(openMobileDropdown === label ? null : label);
  };

  // Reusable White Mega Menu Content
  const WhiteMegaMenuContent = ({ item }) => (
    <div className="grid grid-cols-12 gap-8">
      {item.type === "about" ? (
        <div className="col-span-3 pr-6 border-r border-gray-100">
          <span className="inline-block bg-gray-100 text-gray-500 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
            Discover Monad
          </span>
          <h2 className="text-[28px] font-bold text-gray-900 leading-tight mb-3">
            About Monad <br /> University
          </h2>
          <p className="text-[13px] text-gray-500 leading-relaxed mb-6">
            Learn about the university, its leadership, values, recognition, and campus community.
          </p>
          <Link to="/about" onClick={handleLinkClick} className="text-[12px] font-bold text-gray-900 flex items-center gap-2 hover:text-[#e60000] transition">
            WHO WE ARE <span className="text-[#e60000] text-lg">→</span>
          </Link>
        </div>
      ) : (
        <div className="col-span-3 pr-6 border-r border-gray-100">
          <span className="inline-block bg-gray-100 text-gray-500 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
            {item.label}
          </span>
          <h2 className="text-[28px] font-bold text-gray-900 leading-tight mb-3">
            {item.label}
          </h2>
          <p className="text-[13px] text-gray-500 leading-relaxed mb-6">
            {item.megaMenu?.desc || "Explore more about this section."}
          </p>
        </div>
      )}

      {item.megaMenu?.linksCol1 && (
        <>
          <div className="col-span-3">
            <h3 className="text-[#e60000] text-[11px] font-bold tracking-wider mb-4 uppercase">{item.label}</h3>
            <ul className="space-y-3">
              {item.megaMenu.linksCol1.map((link, idx) => (
                <li key={idx}>
                  <Link to={link.path} onClick={handleLinkClick} className="text-[14px] text-gray-600 hover:text-[#e60000] transition-colors leading-snug block border-b border-gray-100 pb-2">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-3">
            <h3 className="text-[#e60000] text-[11px] font-bold tracking-wider mb-4 uppercase opacity-0 hidden lg:block">Governance</h3>
            <ul className="space-y-3">
              {item.megaMenu.linksCol2.map((link, idx) => (
                <li key={idx}>
                  <Link to={link.path} onClick={handleLinkClick} className="text-[14px] text-gray-600 hover:text-[#e60000] transition-colors leading-snug block border-b border-gray-100 pb-2">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}

      <div className={`${item.megaMenu?.linksCol1 ? "col-span-3" : "col-span-9"} pl-4`}>
        {item.megaMenu?.image && (
          <img src={item.megaMenu.image} alt={item.label} className="w-full h-[180px] object-cover border border-gray-200 shadow-sm mb-4" />
        )}
        {item.megaMenu?.desc && (
          <p className="text-[13px] text-gray-600 leading-relaxed">{item.megaMenu.desc}</p>
        )}
      </div>
    </div>
  );

  // Nav Item render with dropdown
  const renderNavItem = (item) => {
    const isOpen = openDropdown === item.label;

    return (
      <div 
        key={item.label} 
        className="h-full flex items-center cursor-pointer relative"
        onMouseEnter={() => item.megaMenu && handleMouseEnter(item.label)}
        onMouseLeave={() => item.megaMenu && handleMouseLeave()}
      >
        <div className="h-full flex items-center">
          <NavLink 
            to={item.path} 
            onClick={handleLinkClick}
            className={`hover:text-[#e60000] transition-colors uppercase whitespace-nowrap flex items-center gap-1 py-2 px-2.5 text-[13px] font-bold ${
              isOpen ? "text-[#e60000]" : "text-gray-800"
            }`}
          >
            {item.label}
            {item.megaMenu && (
              <ChevronDown 
                size={14} 
                className={`transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`} 
              />
            )}
          </NavLink>

          {item.megaMenu && (
            <div 
              className={`fixed left-0 w-screen bg-white text-gray-800 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] z-[90] border-t border-gray-100 transition-all duration-300 ease-out top-[110px] ${
                isOpen 
                  ? "opacity-100 visible translate-y-0" 
                  : "opacity-0 invisible -translate-y-2 pointer-events-none"
              }`}
              onMouseEnter={() => handleMouseEnter(item.label)}
              onMouseLeave={handleMouseLeave}
            >
              <div className="max-w-[1500px] mx-auto px-6 py-10">
                {item.type === "programs" ? (
                  <div className="grid grid-cols-12 gap-8">
                    <div className="col-span-4 pr-10 border-r border-gray-100">
                      <span className="inline-block bg-gray-100 text-gray-600 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
                        Find Your Path
                      </span>
                      <h2 className="text-[32px] font-bold text-gray-900 leading-tight mb-4">
                        Explore Programs
                      </h2>
                      <p className="text-[14px] text-gray-500 leading-relaxed mb-6">
                        Browse study areas and find a program that fits your interests and career goals.
                      </p>
                      <Link to="/programs" onClick={handleLinkClick} className="text-[13px] font-bold text-gray-900 flex items-center gap-2 hover:text-[#e60000] transition">
                        EXPLORE MONAD PROGRAMS <span className="text-[#e60000] text-lg">→</span>
                      </Link>
                    </div>
                    <div className="col-span-8 grid grid-cols-2 gap-10 pl-6 max-h-[450px] overflow-y-auto pr-4 custom-scrollbar">
                      <div>
                        <h3 className="text-[#e60000] text-[12px] font-bold tracking-wider mb-6 uppercase">Popular Study Areas</h3>
                        <ul className="space-y-6">
                          {item.megaMenu.schools.slice(0, 4).map((schoolObj, idx) => (
                            <li key={idx}>
                              <Link to={`/programs/${schoolObj.name.toLowerCase().replace(/ /g, '-')}`} onClick={handleLinkClick} className="text-[16px] font-bold text-gray-800 hover:text-[#e60000] transition-colors block mb-2">
                                {schoolObj.name}
                              </Link>
                              <ul className="space-y-1 pl-3 border-l-2 border-gray-100">
                                {schoolObj.courses.map((course, cIdx) => (
                                  <li key={cIdx}>
                                    <Link to="/programs" onClick={handleLinkClick} className="text-[12.5px] text-gray-500 hover:text-[#e60000] transition-colors block">
                                      {course}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-[#e60000] text-[12px] font-bold tracking-wider mb-6 uppercase">More Programs</h3>
                        <ul className="space-y-6">
                          {item.megaMenu.schools.slice(4, 9).map((schoolObj, idx) => (
                            <li key={idx}>
                              <Link to={`/programs/${schoolObj.name.toLowerCase().replace(/ /g, '-')}`} onClick={handleLinkClick} className="text-[16px] font-bold text-gray-800 hover:text-[#e60000] transition-colors block mb-2">
                                {schoolObj.name}
                              </Link>
                              <ul className="space-y-1 pl-3 border-l-2 border-gray-100">
                                {schoolObj.courses.map((course, cIdx) => (
                                  <li key={cIdx}>
                                    <Link to="/programs" onClick={handleLinkClick} className="text-[12.5px] text-gray-500 hover:text-[#e60000] transition-colors block">
                                      {course}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ) : (
                  <WhiteMegaMenuContent item={item} />
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Combine all nav items for mobile
  const allNav = [...leftNav, ...rightNav];

  return (
    <>
      {/* === LEFT FIXED VERTICAL TAB: PAY FEE === */}
   <a
  href="https://payu.in/web/5A5BA7991F56A366E9198D500E01F1BA"
  target="_blank"
  rel="noopener noreferrer"
  className="fixed -left-3 top-1/2 -translate-y-1/2 z-[95] bg-red-600 text-white text-[11px] font-bold py-5 px-4 rounded-r-lg shadow-lg hover:bg-red-700 transition-colors tracking-[0.15em]"
  style={{
    writingMode: "vertical-rl",
    textOrientation: "mixed",
  }}
>
  PAY FEE
</a>

      <header className="fixed top-0 left-0 w-full z-[100] flex flex-col font-[Manrope] bg-white shadow-sm transition-all duration-300">
        
        <div className="w-full bg-white">
          <div className="max-w-[1600px] mx-auto px-4 md:px-6 flex items-center md:items-stretch justify-between">
            
            {/* === LEFT: LOGO (Spans both rows on desktop, single row on mobile) === */}
            <Link to="/" className="flex items-center shrink-0 py-2 md:pr-6  border-gray-100">
              <img src="/monad_logo.png" alt="Monad University Logo" className="h-[45px] md:h-[60px] object-contain" />
            </Link>

            {/* === RIGHT: Two Rows (Desktop) === */}
            <div className="hidden md:flex flex-1 flex-col justify-between pl-6">
              
              {/* Top Row: Small Links & Socials */}
              <div className="flex items-center justify-between py-2.5 border-b border-gray-100">
                
                {/* Small Nav Links */}
                <div className="flex items-center space-x-8 text-[12px] font-medium text-gray-600 uppercase tracking-wider">
                  <NavLink to="/campus" className="hover:text-[#e60000] transition-colors">CAMPUSES</NavLink>
                  <NavLink to="/international-admissions" className="hover:text-[#e60000] transition-colors">INTERNATIONAL ADMISSION</NavLink>
                  <NavLink to="/library" className="hover:text-[#e60000] transition-colors">LIBRARY</NavLink>
                  <NavLink to="/contact" className="hover:text-[#e60000] transition-colors">CONTACT US</NavLink>
                </div>

                {/* Right: Contact & Socials */}
                <div className="flex items-center space-x-4 text-gray-600 text-[13px]">
                  <a href="https://wa.me/918475074951" target="_blank" className="flex items-center gap-1.5 hover:text-green-600 transition">
                    <FaWhatsapp size={16} /> <span className="hidden xl:inline">WhatsApp</span>
                  </a>
                  <a href="tel:01222327000" className="flex items-center gap-1.5 hover:text-[#0059a3] transition">
                    <Phone size={14} /> <span className="hidden xl:inline">Call Us</span>
                  </a>
                  <div className="flex items-center gap-3 ml-2 border-l border-gray-200 pl-4">
                    <a
                      href="https://www.facebook.com/universitymonad"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#1877F2]"
                    >
                      <FaFacebookF size={15} />
                    </a>
                    <a
                      href="https://twitter.com/UniversityMonad"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#1DA1F2]"
                    >
                      <FaTwitter size={15} />
                    </a>
                    <a
                      href="https://www.linkedin.com/company/monaduniversity/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#0A66C2]"
                    >
                      <FaLinkedinIn size={15} />
                    </a>
                    <a
                      href="https://www.instagram.com/monaduniversity/?hl=en"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#e1306c]"
                    >
                      <FaInstagram size={15} />
                    </a>
                    <a
                      href="https://www.youtube.com/channel/UC6jL8AuVj21DRQz6awvVO1g"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#FF0000]"
                    >
                      <FaYoutube size={15} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Bottom Row: Main Nav Pill + Helpline + Apply Now */}
              <div className="flex items-center justify-between gap-4 py-2.5">
                
                {/* Grey Pill Navigation */}
                <nav className="flex items-center bg-[#f4f4f4] rounded-2xl px-4 py-2 gap-2">
                  {leftNav.map(renderNavItem)}
                  {rightNav.slice(0, 3).map(renderNavItem)}
                </nav>

                {/* Right: Helpline + Apply Now */}
                <div className="flex items-center gap-5 shrink-0">
                  <div className="text-right hidden xl:block">
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider">Admission Helpline (Free)</p>
                    <p className="text-[19px] font-extrabold text-gray-900 leading-none">0122-2327000</p>
                  </div>
                  <Link to="/admission/online-form" className="bg-[#e60000] text-white px-7 py-3 rounded-full font-bold text-[13.5px] uppercase tracking-wider hover:bg-red-700 transition shadow-lg">
                    APPLY NOW
                  </Link>
                </div>
              </div>

            </div>

            {/* === RIGHT: Mobile Menu Button === */}
            <button 
              className="md:hidden p-2 text-gray-800 hover:text-[#e60000] transition" 
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* === MOBILE MENU DRAWER === */}
        <div 
          className={`md:hidden fixed inset-0 top-[65px] z-[80] transition-all duration-300 ease-in-out ${
            mobileOpen ? "opacity-100 visible pointer-events-auto" : "opacity-0 invisible pointer-events-none"
          }`}
        >
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          ></div>

          {/* Drawer Content */}
          <div 
            className={`absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white shadow-2xl transition-transform duration-300 ease-in-out overflow-y-auto ${
              mobileOpen ? "translate-x-0" : "translate-x-full"
            }`}
          >
            <div className="p-6 space-y-2">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Menu</h3>
              
              {allNav.map((item) => (
                <div key={item.label} className="border-b border-gray-100">
                  {item.megaMenu ? (
                    <>
                      <button
                        onClick={() => handleMobileDropdownToggle(item.label)}
                        className="w-full flex items-center justify-between py-3.5 text-gray-800 font-semibold uppercase text-[14px]"
                      >
                        {item.label}
                        <ChevronDown 
                          size={16} 
                          className={`transition-transform duration-300 ${
                            openMobileDropdown === item.label ? "rotate-180" : "rotate-0"
                          }`} 
                        />
                      </button>
                      <div 
                        className={`overflow-hidden transition-all duration-300 ${
                          openMobileDropdown === item.label ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="pb-4 space-y-1">
                          {/* Links from megaMenu */}
                          {item.megaMenu.linksCol1?.map((link, idx) => (
                            <Link
                              key={idx}
                              to={link.path}
                              onClick={handleLinkClick}
                              className="block py-2 pl-4 text-[14px] text-gray-600 hover:text-[#e60000]"
                            >
                              {link.label}
                            </Link>
                          ))}
                          {item.megaMenu.linksCol2?.map((link, idx) => (
                            <Link
                              key={idx}
                              to={link.path}
                              onClick={handleLinkClick}
                              className="block py-2 pl-4 text-[14px] text-gray-600 hover:text-[#e60000]"
                            >
                              {link.label}
                            </Link>
                          ))}
                          {item.megaMenu.schools?.map((school, idx) => (
                            <Link
                              key={idx}
                              to="/programs"
                              onClick={handleLinkClick}
                              className="block py-2 pl-4 text-[14px] text-gray-600 hover:text-[#e60000]"
                            >
                              {school.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <NavLink
                      to={item.path}
                      onClick={handleLinkClick}
                      className="block py-3.5 text-gray-800 font-semibold uppercase text-[14px]"
                    >
                      {item.label}
                    </NavLink>
                  )}
                </div>
              ))}

              <div className="pt-6 mt-6 border-t border-gray-200 space-y-4">
                <div className="text-center">
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Admission Helpline (Free)</p>
                  <p className="text-lg font-extrabold text-gray-900">0122-2327000</p>
                </div>
                <Link 
                  to="/admission/online-form" 
                  onClick={handleLinkClick}
                  className="block w-full bg-[#e60000] text-white text-center py-3 rounded-xl font-bold text-[14px] uppercase"
                >
                  Apply Now
                </Link>
              </div>
            </div>
          </div>
        </div>

      </header>
    </>
  );
}