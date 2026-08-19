import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Phone, Lock, Eye, EyeOff, Building2, CheckCircle2, ArrowRight } from "lucide-react";
import SEO from "../components/SEO";

export default function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "buyer",
    password: ""
  });
  const [error, setError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.password) {
      setError("Please fill out all mandatory fields.");
      return;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setError("");
    setIsSuccess(true);
    setTimeout(() => {
      navigate("/properties");
    }, 1200);
  };

  return (
    <>
      <SEO
        title="Create an Account | Kanyakumari Real Estate"
        description="Register an account with Kanyakumari Real Estate to buy, sell, or rent verified homes and land."
        noindex={true}
      />

      <div className="min-h-[75vh] flex items-center justify-center px-4 py-12 bg-slate-100">
        <div className="max-w-md w-full bg-white rounded-xl p-8 border border-slate-300 shadow-md space-y-6">
          
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-[#0A192F] text-[#C5A059] rounded-xl flex items-center justify-center mx-auto mb-3 border border-[#C5A059]/30">
              <Building2 className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold font-serif text-[#0A192F]">
              Create Account
            </h1>
            <p className="text-xs text-slate-500">
              Join Kanyakumari Real Estate to list properties or contact sellers
            </p>
          </div>

          {isSuccess ? (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-5 rounded-xl text-center space-y-2 animate-fadeIn">
              <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
              <p className="font-bold text-sm">Account Created Successfully!</p>
              <p className="text-xs text-emerald-700">Welcome to Kanyakumari Real Estate. Redirecting...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="reg-name" className="block text-xs font-bold text-[#0A192F] uppercase tracking-wider mb-1">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    id="reg-name"
                    placeholder="e.g. Suresh Kumar"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#C5A059] focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="reg-email" className="block text-xs font-bold text-[#0A192F] uppercase tracking-wider mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    id="reg-email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#C5A059] focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="reg-phone" className="block text-xs font-bold text-[#0A192F] uppercase tracking-wider mb-1">
                  Phone Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    id="reg-phone"
                    placeholder="+91 94431 00000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#C5A059] focus:outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="reg-role" className="block text-xs font-bold text-[#0A192F] uppercase tracking-wider mb-1">
                  I am a
                </label>
                <select
                  id="reg-role"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm font-semibold cursor-pointer focus:ring-2 focus:ring-[#C5A059] focus:outline-none"
                >
                  <option value="buyer">Buyer / Tenant</option>
                  <option value="owner">Individual Property Owner</option>
                  <option value="builder">Builder / Developer</option>
                  <option value="agent">Real Estate Broker</option>
                </select>
              </div>

              <div>
                <label htmlFor="reg-password" className="block text-xs font-bold text-[#0A192F] uppercase tracking-wider mb-1">
                  Password (min 6 chars) *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? "text" : "password"}
                    id="reg-password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full pl-9 pr-10 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-[#C5A059] focus:outline-none"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                id="register-submit-btn"
                className="w-full py-3 bg-[#C5A059] hover:bg-[#b59049] text-[#0A192F] font-bold text-xs rounded-lg shadow uppercase tracking-wider transition-all flex items-center justify-center gap-2"
              >
                <span>Register Account</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
            Already have an account?{" "}
            <Link to="/login" className="text-[#C5A059] hover:underline font-bold">
              Sign In
            </Link>
          </div>

        </div>
      </div>
    </>
  );
}
