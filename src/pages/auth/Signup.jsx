import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { db } from "../../firebase";
import { doc, setDoc } from "firebase/firestore";

export default function Signup() {
  const [sapId, setSapId] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ name: "", sapId: "", email: "", password: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [submitError, setSubmitError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");
    setSubmitError("");
    const nextErrors = { name: "", sapId: "", email: "", password: "" };
    if (!name.trim()) nextErrors.name = "Name is required";
    if (!sapId.trim()) nextErrors.sapId = "SAP ID is required";
    if (!email.trim()) nextErrors.email = "Email is required";
    if (!password.trim()) nextErrors.password = "Password is required";
    setErrors(nextErrors);
    const hasError = Object.values(nextErrors).some(Boolean);
    if (hasError) return;

    try {
      setIsSubmitting(true);
      await setDoc(doc(db, "users", sapId), {
        name,
        sapId,
        email,
        password,
        createdAt: new Date().toISOString(),
      });
      setSuccess("Account created successfully!");
      setTimeout(() => navigate("/auth/login"), 600);
    } catch (err) {
      setSubmitError("Failed to create account. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-blue-100 px-4 py-8"
      style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}
    >
      <div className="w-full max-w-md">
        <div className="fade-in bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl ring-1 ring-blue-100 p-6 sm:p-8 md:p-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center">Sign Up</h2>
          <p className="mt-2 text-center text-sm text-gray-500">Create your account to manage leaves</p>
          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-8">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-blue-500">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </span>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="block w-full rounded-lg border border-blue-200 pl-11 pr-4 py-3 text-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/70 focus:border-blue-500/70"
                  placeholder="Enter your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  required
                />
              </div>
              {errors.name ? (
                <p id="name-error" className="mt-1 text-sm text-red-600">{errors.name}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="sapId" className="block text-sm font-medium text-gray-700 mb-1">
                SAP ID
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-blue-500">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/></svg>
                </span>
                <input
                  id="sapId"
                  name="sapId"
                  type="text"
                  value={sapId}
                  onChange={(e) => setSapId(e.target.value)}
                  className="block w-full rounded-lg border border-blue-200 pl-11 pr-4 py-3 text-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/70 focus:border-blue-500/70"
                  placeholder="Enter your SAP ID"
                  aria-invalid={Boolean(errors.sapId)}
                  aria-describedby={errors.sapId ? "sapId-error" : undefined}
                  required
                />
              </div>
              {errors.sapId ? (
                <p id="sapId-error" className="mt-1 text-sm text-red-600">{errors.sapId}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-blue-500">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 8l8 5 8-5"/></svg>
                </span>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full rounded-lg border border-blue-200 pl-11 pr-4 py-3 text-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/70 focus:border-blue-500/70"
                  placeholder="Enter your email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  required
                />
              </div>
              {errors.email ? (
                <p id="email-error" className="mt-1 text-sm text-red-600">{errors.email}</p>
              ) : null}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-blue-500">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>
                </span>
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full rounded-lg border border-blue-200 pl-11 pr-4 py-3 text-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/70 focus:border-blue-500/70"
                  placeholder="Create a password"
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? "password-error" : undefined}
                  required
                />
              </div>
              {errors.password ? (
                <p id="password-error" className="mt-1 text-sm text-red-600">{errors.password}</p>
              ) : null}
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !name.trim() || !sapId.trim() || !email.trim() || !password.trim()}
              className="w-full rounded-full px-4 py-3 text-lg font-semibold text-white transition-transform duration-150 disabled:opacity-60"
              style={{
                background: "linear-gradient(90deg,#2563eb,#7c3aed)",
                boxShadow: "0 8px 16px rgba(124,58,237,0.25)",
              }}
            >
              {isSubmitting ? <span className="spinner inline-block align-middle" /> : "Create Account"}
            </button>

            {success ? (
              <p className="text-center text-sm text-green-600">{success}</p>
            ) : null}
            {submitError ? (
              <p className="text-center text-sm text-red-600">{submitError}</p>
            ) : null}

            <p className="text-center text-sm text-gray-600">
              Already have an account? <Link to="/auth/login" className="font-medium text-blue-600 hover:text-blue-700 hover:underline">Login</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}


