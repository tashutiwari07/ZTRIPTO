import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { useState, useEffect } from "react";
import axios from "axios";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import "./App.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// ==================== HOME COMPONENT ====================
function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-blue-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="text-3xl">✈️</span>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              ZTripto
            </span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a
              href="#features"
              className="text-gray-300 hover:text-blue-400 transition-colors duration-300"
            >
              Features
            </a>
            <a
              href="#about"
              className="text-gray-300 hover:text-blue-400 transition-colors duration-300"
            >
              About
            </a>
            <a
              href="#contact"
              className="text-gray-300 hover:text-blue-400 transition-colors duration-300"
            >
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Animated Background */}
      <div
        className="fixed inset-0 overflow-hidden pointer-events-none"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      >
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute top-1/3 -right-32 w-96 h-96 bg-purple-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-1/2 w-80 h-80 bg-cyan-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
      </div>

      {/* Hero Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  Explore the World
                </span>
                <br />
                <span className="text-gray-200">Plan with AI Intelligence</span>
              </h1>
              <p className="text-lg text-gray-400 leading-relaxed">
                Experience seamless travel planning with AI-powered recommendations,
                real-time location tracking, and intelligent budget management.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/login">
                <button className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105">
                  🔓 Login
                </button>
              </Link>

              <Link to="/signup">
                <button className="w-full sm:w-auto px-8 py-3 border-2 border-blue-500 text-blue-400 font-semibold rounded-lg hover:bg-blue-500/10 transition-all duration-300 transform hover:scale-105">
                  ✨ Start Your Journey
                </button>
              </Link>
            </div>
          </div>

          {/* Floating Cards */}
          <div className="relative h-96 hidden lg:block">
            <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl backdrop-blur-xl border border-blue-500/30 p-6 space-y-2 animate-bounce hover:shadow-lg hover:shadow-blue-500/30 transition-shadow">
              <span className="text-4xl block">🗺️</span>
              <p className="text-white font-semibold">Smart Routing</p>
              <p className="text-gray-400 text-sm">Optimized paths</p>
            </div>
            <div className="absolute top-32 right-0 w-40 h-40 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl backdrop-blur-xl border border-purple-500/30 p-6 space-y-2 animate-bounce hover:shadow-lg hover:shadow-purple-500/30 transition-shadow" style={{ animationDelay: "0.2s" }}>
              <span className="text-4xl block">💰</span>
              <p className="text-white font-semibold">Budget Control</p>
              <p className="text-gray-400 text-sm">Track spending</p>
            </div>
            <div className="absolute bottom-0 left-1/2 w-40 h-40 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl backdrop-blur-xl border border-cyan-500/30 p-6 space-y-2 animate-bounce hover:shadow-lg hover:shadow-cyan-500/30 transition-shadow" style={{ animationDelay: "0.4s" }}>
              <span className="text-4xl block">🤖</span>
              <p className="text-white font-semibold">AI Powered</p>
              <p className="text-gray-400 text-sm">Smart planning</p>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-24 bg-slate-800/50 backdrop-blur-sm border-t border-blue-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-4">
              Why Choose ZTripto?
            </h2>
            <p className="text-gray-400 text-lg">Everything you need for perfect travel planning</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: "🎯", title: "Intelligent Planning", desc: "AI-powered itineraries tailored to your preferences" },
              { icon: "📍", title: "Live Tracking", desc: "Real-time location sharing with interactive maps" },
              { icon: "💳", title: "Budget Management", desc: "Keep track of expenses and optimize spending" },
              { icon: "🌐", title: "Global Coverage", desc: "Explore destinations across the globe" },
              { icon: "🔒", title: "Secure & Private", desc: "Your data is encrypted and protected" },
              { icon: "👥", title: "Group Planning", desc: "Collaborate with friends and family" },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="group relative p-8 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-blue-500/20 hover:border-blue-500/50 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10 space-y-4">
                  <div className="text-5xl">{feature.icon}</div>
                  <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                  <p className="text-gray-400">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-16 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border-y border-blue-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "50K+", label: "Happy Travelers" },
              { number: "180+", label: "Countries Covered" },
              { number: "1M+", label: "Trips Planned" },
              { number: "24/7", label: "Support Available" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </h3>
                <p className="text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-12 text-center space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-white">Ready to Start Your Journey?</h2>
            <p className="text-lg text-blue-100">Join thousands of travelers planning their perfect trips with ZTripto</p>
            <Link to="/signup">
              <button className="px-10 py-4 bg-white text-blue-600 font-bold rounded-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                Get Started Now →
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 bg-slate-900 border-t border-blue-500/20 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-2xl">✈️</span>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  ZTripto
                </span>
              </div>
              <p className="text-gray-400">Your ultimate travel companion powered by AI</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#features" className="hover:text-blue-400 transition-colors">Features</a></li>
                <li><Link to="/login" className="hover:text-blue-400 transition-colors">Login</Link></li>
                <li><Link to="/signup" className="hover:text-blue-400 transition-colors">Sign Up</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Twitter</a>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Facebook</a>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Instagram</a>
              </div>
            </div>
          </div>
          <div className="border-t border-blue-500/20 pt-8 text-center text-gray-400">
            <p>&copy; 2024 ZTripto. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ==================== LOGIN COMPONENT ====================
function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginStatus, setLoginStatus] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setLoginStatus(null);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/login",
        { email, password }
      );

      localStorage.setItem("token", res.data.token);
      setLoginStatus({
        type: "success",
        title: "Login Successful",
        message: "Welcome back! Dashboard open ho raha hai.",
      });
      setTimeout(() => navigate("/dashboard"), 900);
    } catch (err) {
      console.log(err);
      setLoginStatus({
        type: "error",
        title: "Login Not Successful",
        message: err.response?.data?.message || "Please check your email and password.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center px-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-purple-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
      </div>

      <div className={`relative z-10 w-full ${loginStatus ? "max-w-4xl" : "max-w-md"}`}>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-6 items-center">
        <div className="bg-slate-800/50 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-8 space-y-8">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full mb-4">
              <span className="text-3xl">🔓</span>
            </div>
            <h2 className="text-3xl font-bold text-white">Welcome Back</h2>
            <p className="text-gray-400">Login to your ZTripto account</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">Email Address</label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-xl">📧</span>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-3 bg-slate-700/50 border border-blue-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">Password</label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-xl">🔒</span>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-12 pr-12 py-3 bg-slate-700/50 border border-blue-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-xl hover:text-blue-400 transition-colors"
                >
                  {showPassword ? "👁️" : "👁️‍🗨️"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-blue-500/20"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-slate-800/50 text-gray-400">OR</span>
            </div>
          </div>

          <div className="space-y-4 text-center">
            <p className="text-gray-400">
              Don't have an account?{" "}
              <Link to="/signup" className="text-blue-400 hover:text-blue-300 font-semibold transition-colors">
                Create one
              </Link>
            </p>
            <a href="#" className="block text-blue-400 hover:text-blue-300 font-semibold transition-colors">
              Forgot password?
            </a>
          </div>
        </div>
        {loginStatus && (
          <div
            className={`border rounded-2xl p-6 shadow-xl ${
              loginStatus.type === "success"
                ? "bg-emerald-500/10 border-emerald-400/40 shadow-emerald-900/20"
                : "bg-red-500/10 border-red-400/40 shadow-red-900/20"
            }`}
          >
            <div className="flex items-start gap-4">
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-2xl ${
                  loginStatus.type === "success"
                    ? "bg-emerald-400/20 text-emerald-300"
                    : "bg-red-400/20 text-red-300"
                }`}
              >
                {loginStatus.type === "success" ? "✓" : "!"}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{loginStatus.title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-300">{loginStatus.message}</p>
              </div>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}

// ==================== SIGNUP COMPONENT ====================
function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/register",
        { name, email, password }
      );

      alert("Signup Successful ✅");
      navigate("/login");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Signup Failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center px-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-purple-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="bg-slate-800/50 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-8 space-y-8">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mb-4">
              <span className="text-3xl">✨</span>
            </div>
            <h2 className="text-3xl font-bold text-white">Start Your Journey</h2>
            <p className="text-gray-400">Create your ZTripto account</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">Full Name</label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-xl">👤</span>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-3 bg-slate-700/50 border border-blue-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">Email Address</label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-xl">📧</span>
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-3 bg-slate-700/50 border border-blue-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">Password</label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-xl">🔒</span>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-12 pr-12 py-3 bg-slate-700/50 border border-blue-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3.5 text-xl hover:text-blue-400 transition-colors"
                >
                  {showPassword ? "👁️" : "👁️‍🗨️"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-blue-500/20"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-slate-800/50 text-gray-400">OR</span>
            </div>
          </div>

          <p className="text-center text-gray-400">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-400 hover:text-blue-300 font-semibold transition-colors">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

// ==================== DASHBOARD COMPONENT ====================
function Dashboard() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:5000/api/trips", {
        headers: { authorization: token },
      });
      setTrips(res.data);
    } catch (err) {
      console.log(err);
      alert("Failed to fetch trips");
    } finally {
      setLoading(false);
    }
  };

  const deleteTrip = async (id) => {
    if (window.confirm("Are you sure you want to delete this trip?")) {
      try {
        const token = localStorage.getItem("token");
        await axios.delete(`http://localhost:5000/api/trips/delete/${id}`, {
          headers: { authorization: token },
        });
        alert("Trip Deleted ✅");
        fetchTrips();
      } catch (err) {
        console.log(err);
        alert("Delete Failed ❌");
      }
    }
  };

  const editTrip = async (trip) => {
    const newDestination = prompt("Enter New Destination", trip.destination);
    const newBudget = prompt("Enter New Budget", trip.budget);

    if (!newDestination || !newBudget) return;

    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5000/api/trips/update/${trip._id}`,
        { destination: newDestination, budget: newBudget },
        { headers: { authorization: token } }
      );
      alert("Trip Updated ✅");
      fetchTrips();
    } catch (err) {
      console.log(err);
      alert("Update Failed ❌");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const totalBudget = trips.reduce((sum, trip) => sum + (Number(trip.budget) || 0), 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-blue-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="text-3xl">✈️</span>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              ZTripto
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="px-6 py-2 bg-red-500/20 text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500/30 transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">Welcome to Your Travel Hub</h1>
          <p className="text-gray-400 text-lg">Plan your next adventure with AI intelligence and real-time tracking</p>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Link to="/planner">
            <button className="w-full p-8 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 transform hover:scale-105 text-white font-bold text-lg">
              <span className="text-4xl block mb-4">✈️</span>
              Plan New Trip
            </button>
          </Link>
          <Link to="/live-location">
            <button className="w-full p-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300 transform hover:scale-105 text-white font-bold text-lg">
              <span className="text-4xl block mb-4">📍</span>
              Live Location
            </button>
          </Link>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {[
            { icon: "🧳", label: "Total Trips", value: trips.length },
            { icon: "💰", label: "Total Budget", value: `₹${totalBudget.toLocaleString()}` },
            { icon: "📅", label: "Days to Explore", value: trips.length > 0 ? trips.length * 2 : 0 },
            { icon: "🌍", label: "Coverage", value: "Global" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-slate-800/50 border border-blue-500/30 rounded-xl p-6 space-y-4 hover:border-blue-500/60 transition-all duration-300"
            >
              <div className="flex items-center justify-between">
                <span className="text-4xl">{stat.icon}</span>
              </div>
              <div>
                <p className="text-gray-400 text-sm">{stat.label}</p>
                <h3 className="text-2xl font-bold text-white mt-2">{stat.value}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* Trips Section */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-white">My Trips</h2>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
              <p className="text-gray-400 mt-4">Loading your trips...</p>
            </div>
          ) : trips.length === 0 ? (
            <div className="text-center py-16 bg-slate-800/50 border border-blue-500/30 rounded-xl">
              <div className="text-6xl mb-4">🗺️</div>
              <h3 className="text-2xl font-bold text-white mb-2">No trips yet</h3>
              <p className="text-gray-400 mb-6">Start planning your first adventure</p>
              <Link to="/planner">
                <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all">
                  Plan Now
                </button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trips.map((trip) => (
                <div
                  key={trip._id}
                  className="group bg-gradient-to-br from-slate-800 to-slate-900 border border-blue-500/30 rounded-xl overflow-hidden hover:border-blue-500/60 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20"
                >
                  <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-6 space-y-2">
                    <div className="flex justify-between items-start">
                      <h3 className="text-2xl font-bold text-white flex-1">{trip.destination}</h3>
                      <span className="text-3xl">📍</span>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">💰</span>
                        <div>
                          <p className="text-gray-400 text-sm">Budget</p>
                          <p className="text-white font-semibold">₹{Number(trip.budget).toLocaleString()}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">📅</span>
                        <div>
                          <p className="text-gray-400 text-sm">Dates</p>
                          <p className="text-white font-semibold">
                            {trip.startDate} → {trip.endDate}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-4 border-t border-blue-500/20">
                      <button
                        onClick={() => editTrip(trip)}
                        className="flex-1 py-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-colors font-medium"
                      >
                        ✏️ Edit
                      </button>
                      <button
                        onClick={() => deleteTrip(trip._id)}
                        className="flex-1 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors font-medium"
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ==================== PLANNER COMPONENT ====================
function Planner() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");
  const [budget, setBudget] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTrip = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "http://localhost:5000/api/trips/create",
        { destination, budget, startDate, endDate },
        { headers: { authorization: token } }
      );

      alert("Trip Saved Successfully ✅");
      navigate("/dashboard");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Trip Save Failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-12 px-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-purple-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-2xl mx-auto">
        <Link to="/dashboard" className="inline-flex items-center text-blue-400 hover:text-blue-300 mb-8 transition-colors">
          ← Back to Dashboard
        </Link>

        <div className="bg-slate-800/50 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-8 space-y-8">
          <div className="text-center space-y-2">
            <h1 className="text-4xl font-bold text-white">✈️ Plan Your Trip</h1>
            <p className="text-gray-400">Fill in the details to create your perfect itinerary</p>
          </div>

          <form onSubmit={handleTrip} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">Destination</label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-xl">🌍</span>
                <input
                  type="text"
                  placeholder="e.g., Paris, Tokyo, Bali..."
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  required
                  className="w-full pl-12 pr-4 py-3 bg-slate-700/50 border border-blue-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-300">Budget (₹)</label>
              <div className="relative">
                <span className="absolute left-4 top-3.5 text-xl">💰</span>
                <input
                  type="number"
                  placeholder="e.g., 50000"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  required
                  min="0"
                  className="w-full pl-12 pr-4 py-3 bg-slate-700/50 border border-blue-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">Start Date</label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-xl">📅</span>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    required
                    className="w-full pl-12 pr-4 py-3 bg-slate-700/50 border border-blue-500/30 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">End Date</label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-xl">📅</span>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    required
                    className="w-full pl-12 pr-4 py-3 bg-slate-700/50 border border-blue-500/30 rounded-lg text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Creating Trip..." : "Save Trip"}
            </button>
          </form>

          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-6 space-y-4">
            <h3 className="text-lg font-bold text-white">💡 Planning Tips</h3>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start space-x-3">
                <span>✓</span>
                <span>Research your destination's best time to visit</span>
              </li>
              <li className="flex items-start space-x-3">
                <span>✓</span>
                <span>Factor in accommodation, food, and activities</span>
              </li>
              <li className="flex items-start space-x-3">
                <span>✓</span>
                <span>Keep 10-15% budget for emergencies</span>
              </li>
              <li className="flex items-start space-x-3">
                <span>✓</span>
                <span>Book flights in advance for better rates</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== LIVE LOCATION COMPONENT ====================
function RecenterMap({ position }) {
  const map = useMap();

  useEffect(() => {
    map.setView(position, map.getZoom());
  }, [map, position]);

  return null;
}

function LiveLocation() {
  const [position, setPosition] = useState([28.6139, 77.2090]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [address, setAddress] = useState("Fetching location...");

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation browser mein supported nahi hai.");
      setAddress("Default Location: New Delhi");
      setLoading(false);
      return;
    }

    const watcher = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setPosition([latitude, longitude]);
        setError(null);
        setLoading(false);
        fetchAddress(latitude, longitude);
      },
      (err) => {
        console.log(err);
        setError("Geolocation access denied or unavailable. Showing default Delhi location.");
        setAddress("Default Location: New Delhi");
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );

    return () => {
      navigator.geolocation.clearWatch(watcher);
    };
  }, []);

  const fetchAddress = async (lat, lon) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
      );
      const data = await response.json();
      setAddress(data.address?.city || data.address?.town || "Current Location");
    } catch (err) {
      console.log(err);
      setAddress("Current Location");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex flex-col">
      {/* Header */}
      <header className="bg-slate-900/80 backdrop-blur-md border-b border-blue-500/20 p-6">
        <div className="max-w-7xl mx-auto">
          <Link to="/dashboard" className="inline-flex items-center text-blue-400 hover:text-blue-300 mb-4 transition-colors">
            ← Back to Dashboard
          </Link>
          <h1 className="text-4xl font-bold text-white mb-4">📍 Live Location</h1>
          <div className="space-y-2">
            <p className="text-xl text-gray-300">{address}</p>
            <p className="text-gray-400">
              {position[0].toFixed(4)}°, {position[1].toFixed(4)}°
            </p>
          </div>
        </div>
      </header>

      {/* Map Container */}
      <div className="relative h-[520px] min-h-[520px]">
        {loading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-800/50 backdrop-blur-sm z-50">
            <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
            <p className="text-gray-300 mt-4">Loading your location...</p>
          </div>
        )}

        {error && (
          <div className="absolute left-4 right-4 top-4 z-50 flex flex-col gap-3 rounded-xl border border-red-400/40 bg-slate-900/90 p-4 shadow-xl backdrop-blur-sm sm:left-auto sm:right-6 sm:w-96">
            <p className="text-red-300">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="self-start px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Retry
            </button>
          </div>
        )}

        <MapContainer
          center={position}
          zoom={15}
          style={{ height: 520, width: "100%" }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          />
          <RecenterMap position={position} />

          <Marker position={position}>
            <Popup className="custom-popup">
              <strong>📍 You are here</strong>
              <br />
              {address}
              <br />
              Lat: {position[0].toFixed(4)}°
              <br />
              Lon: {position[1].toFixed(4)}°
            </Popup>
          </Marker>
        </MapContainer>
      </div>

      {/* Footer */}
      <div className="bg-slate-900/80 backdrop-blur-md border-t border-blue-500/20 p-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: "🌡️", label: "Real-time GPS Tracking" },
            { icon: "🗺️", label: "OpenStreetMap" },
            { icon: "📡", label: "High Precision" },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center space-x-3 text-gray-300">
              <span className="text-2xl">{item.icon}</span>
              <p>{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==================== MAIN APP ====================
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/planner" element={<Planner />} />
      <Route path="/live-location" element={<LiveLocation />} />
    </Routes>
  );
}

export default App;
