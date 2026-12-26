import { useState } from "react";
import { User, Mail, Phone, Lock, ArrowRight, CheckCircle2, AlertCircle, FileText } from "lucide-react";
import { Link } from "react-router-dom";

export default function OnlineAdmissionForm() {
  const [activeTab, setActiveTab] = useState("new"); // "existing" or "new"
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);

  // New User Form States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [emailOtp, setEmailOtp] = useState("");

  // Existing User Form States
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const handleGenerateOTP = () => {
    if (!name || !email || !mobile || !password || !confirmPassword) {
      alert("Please fill all required fields.");
      return;
    }
    if (password !== confirmPassword) {
      alert("Password and Confirm Password do not match.");
      return;
    }
    setOtpSent(true);
    alert("OTP sent to your email: " + email);
  };

  const handleCreateAccount = (e) => {
    e.preventDefault();
    if (emailOtp.length !== 6) {
      alert("Please enter a valid 6-digit OTP.");
      return;
    }
    setOtpVerified(true);
    alert("Account created successfully! You can now log in.");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    alert("Login functionality will be connected to backend.");
  };

  return (
    <div className="w-full bg-[#f8f9fa] pb-20">
      
      {/* === 1. TOP HERO BANNER === */}
      <div className="w-full max-w-[1600px] mx-auto px-2 md:px-4 mt-[120px] md:mt-[135px] mb-12">
        <div className="relative w-full min-h-[40vh] md:h-[45vh] flex items-center rounded-[2rem] overflow-hidden shadow-xl">
          <div className="absolute inset-0 w-full h-full">
            <img 
              src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=1600&auto=format&fit=crop" 
              alt="Admission Form" 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/70"></div>
          </div>

          <div className="relative z-10 w-full px-8 md:px-20">
            <div className="max-w-[750px]">
              <span className="bg-white/20 backdrop-blur-md text-white text-[12px] font-semibold px-4 py-1.5 rounded-full inline-block mb-4">
                Admissions 2026-27
              </span>
              <h1 className="text-4xl md:text-[55px] font-bold text-white leading-[1.05] tracking-tight mb-6">
                Online Admission Portal
              </h1>
              <div className="border-l-[4px] border-[#e60000] pl-6 py-1">
                <p className="text-white/95 text-[16px] md:text-[18px] leading-relaxed max-w-[600px]">
                  Register as a new user or sign in to start your application for admission to Monad University.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* === 2. MAIN CONTENT CONTAINER === */}
      <div className="max-w-[1300px] mx-auto px-6">
        <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          
          {/* === TABS === */}
          <div className="flex border-b border-gray-200 mb-10">
            <button
              onClick={() => setActiveTab("existing")}
              className={`pb-4 px-6 font-bold text-lg transition-colors relative ${
                activeTab === "existing" ? "text-[#f58220]" : "text-gray-500 hover:text-gray-800"
              }`}
            >
              Existing User
              {activeTab === "existing" && (
                <span className="absolute bottom-0 left-0 w-full h-1 bg-[#f58220] rounded-t-full"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab("new")}
              className={`pb-4 px-6 font-bold text-lg transition-colors relative ${
                activeTab === "new" ? "text-[#f58220]" : "text-gray-500 hover:text-gray-800"
              }`}
            >
              New User
              {activeTab === "new" && (
                <span className="absolute bottom-0 left-0 w-full h-1 bg-[#f58220] rounded-t-full"></span>
              )}
            </button>
          </div>

          {/* === EXISTING USER FORM === */}
          {activeTab === "existing" && (
            <div className="max-w-md mx-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Sign in to start your session</h2>
              <p className="text-gray-500 text-sm mb-8">Enter your credentials to access your account.</p>
              
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Email <span className="text-[#e60000]">*</span></label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                      type="email" 
                      required
                      placeholder="Enter Email Address"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-[#f8f9fa] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0059a3] text-[15px]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Password <span className="text-[#e60000]">*</span></label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                      type="password" 
                      required
                      placeholder="Password"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 bg-[#f8f9fa] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0059a3] text-[15px]"
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-[#f58220] text-white py-3.5 rounded-xl font-bold text-[16px] hover:bg-orange-600 transition shadow-md"
                >
                  Sign In
                </button>

                <div className="text-center">
                  <a href="#" className="text-sm text-[#0059a3] font-semibold hover:underline">Forgot Password?</a>
                </div>
              </form>
            </div>
          )}

          {/* === NEW USER FORM === */}
          {activeTab === "new" && (
            <div>
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Register now to apply for admission</h2>
                <p className="text-gray-500 text-sm">Fill in the details below to create your account.</p>
              </div>

              <form onSubmit={handleCreateAccount} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Name <span className="text-[#e60000]">*</span></label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input 
                        type="text" 
                        required
                        placeholder="Student Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-[#f8f9fa] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0059a3] text-[15px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Email <span className="text-[#e60000]">*</span></label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input 
                        type="email" 
                        required
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-[#f8f9fa] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0059a3] text-[15px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Mobile no. <span className="text-[#e60000]">*</span></label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input 
                        type="tel" 
                        required
                        placeholder="Mobile"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-[#f8f9fa] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0059a3] text-[15px]"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Password <span className="text-[#e60000]">*</span></label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input 
                        type="password" 
                        required
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-[#f8f9fa] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0059a3] text-[15px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Confirm password <span className="text-[#e60000]">*</span></label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                      <input 
                        type="password" 
                        required
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-[#f8f9fa] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0059a3] text-[15px]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Email OTP <span className="text-[#e60000]">*</span></label>
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder="Email OTP"
                        value={emailOtp}
                        onChange={(e) => setEmailOtp(e.target.value)}
                        disabled={!otpSent}
                        className="w-full px-4 py-3 bg-[#f8f9fa] border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0059a3] text-[15px] disabled:opacity-60"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button 
                    type="button"
                    onClick={handleGenerateOTP}
                    className="bg-[#e60000] text-white px-8 py-3 rounded-xl font-bold text-[15px] hover:bg-red-700 transition shadow-md"
                  >
                    Generate OTP
                  </button>
                  
                  {otpSent && (
                    <button 
                      type="submit"
                      className="bg-[#0059a3] text-white px-8 py-3 rounded-xl font-bold text-[15px] hover:bg-blue-800 transition shadow-md flex items-center gap-2"
                    >
                      Create Account <ArrowRight size={18} />
                    </button>
                  )}
                </div>

                {otpVerified && (
                  <div className="flex items-center gap-2 text-green-600 font-semibold text-sm mt-4">
                    <CheckCircle2 size={18} /> Account created successfully! Please log in using the "Existing User" tab.
                  </div>
                )}
              </form>
            </div>
          )}

        </div>

        {/* === 3. GUIDELINES SECTION === */}
        <div className="mt-10 bg-white rounded-[2rem] p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-[#f58220]">Guidelines</h2>
            <span className="text-sm font-semibold text-gray-500">(* fields are mandatory)</span>
          </div>

          <div className="space-y-6 text-gray-700 text-[15.5px] leading-relaxed">
            <div>
              <h3 className="font-bold text-gray-900 text-[17px] mb-2">Step 1: New User Registration</h3>
              <p>Enter your Name, Email id, Mobile No., and Enter a Password & Confirm Password.</p>
              <p className="text-gray-500 italic mt-1">(The password must contain 1 number, 1 uppercase, 1 lowercase, and 1 special character)</p>
            </div>

            <div>
              <h3 className="font-bold text-gray-900 text-[17px] mb-2">Step 2: Click on Generate OTP Button</h3>
              <p>User will get an OTP on the Email id & then type in the <strong>Email OTP*</strong> textbox and Click on <strong>Create Account</strong>.</p>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-xl p-5 flex items-start gap-3">
              <AlertCircle size={22} className="text-[#f58220] shrink-0 mt-0.5" />
              <p className="text-[15px] text-gray-800">
                <strong>Note:</strong> Kindly note the name, email-id and mobile no. as filled by you will be used to login to the website to fill the online admission form.
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}