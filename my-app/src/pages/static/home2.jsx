import { Link } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import img3 from "../../assets/img3.png";

import {
  FiActivity,
  FiZap,
  FiCpu,
  FiArrowRight,
  FiMonitor,
  FiLayout,
  FiGlobe,
  FiAward,
  FiSearch,
  FiMenu,
  FiX,
  FiCheckCircle,
  FiLayers,
  FiUsers
} from "react-icons/fi";

// --- Mock Data simulating the "Atlassian Product Suite" ---
const products = [
  {
    title: "SimPhysics",
    desc: " Newtonian mechanics & quantum sandbox.",
    icon: <FiZap className="text-3xl" />,
    color: "bg-purple-100 text-purple-700"
  },
  {
    title: "ChemLab",
    desc: "Molecular synthesis and reaction tracking.",
    icon: <FiActivity className="text-3xl" />,
    color: "bg-fuchsia-100 text-fuchsia-700"
  },
  {
    title: "BioScope",
    desc: "Cellular biology and ecosystem modeling.",
    icon: <FiCpu className="text-3xl" />,
    color: "bg-indigo-100 text-indigo-700"
  },
  {
    title: "DataView",
    desc: "Visual analytics for experimental results.",
    icon: <FiMonitor className="text-3xl" />,
    color: "bg-violet-100 text-violet-700"
  }
];

const solutions = [
    { title: "For Educators", desc: "Manage classes and curriculum." },
    { title: "For Students", desc: "Self-paced learning modules." },
    { title: "For Researchers", desc: "High-fidelity prototyping." },
];

export default function Home2() {
  const { user } = useContext(AuthContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-purple-200 selection:text-purple-900">
      
      {/* --- NAVIGATION (Atlassian Style: Sticky, White, Clean) --- */}


      <main className="">

        {/* --- HERO SECTION (Atlassian Style: Left Text, Right Graphic) --- */}
        <section className="relative overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-32 grid lg:grid-cols-2 gap-16 items-center">
                
                {/* Hero Text */}
                <div className="relative z-10">
                    <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] tracking-tight text-slate-900 mb-6">
                        Learn Safely<br />
                        <span className="text-purple-700">Experiment Freely </span>
                    </h1>
                    <p className="text-xl text-slate-600 mb-8 max-w-lg leading-relaxed">
                        The #1 website for science simulations, experiments, and lab management. Trusted by over 100,000 schools worldwide.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link to="/register" style={{color:"white"}} className="inline-flex justify-center items-center px-6 py-3.5 bg-purple-700 text-white font-bold rounded hover:bg-purple-800 transition-colors">
                            Get started
                        </Link>
                        <Link to="/" className="inline-flex justify-center items-center px-6 py-3.5 text-purple-700 font-bold hover:underline decoration-2 underline-offset-4">
                            View all resources
                        </Link>
                    </div>
                </div>

                {/* Hero Graphic (Abstract UI Representation) */}
                <div className="relative">
                    <img 
                        src={img3} 
                        alt="Dashboard Interface" 
                        className="rounded-lg shadow-2xl border border-slate-200 transform md:rotate-1 hover:rotate-0 transition-transform duration-500"
                    />
                    {/* Floating Cards simulating UI elements */}
                    <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-lg shadow-xl border border-slate-100 hidden md:block">
                        <div className="flex items-center gap-4 mb-3">
                            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                <FiCheckCircle />
                            </div>
                            <div>
                                <p className="font-bold text-slate-800">Experiment Passed</p>
                                <p className="text-xs text-slate-500">Quantum Mechanics 101</p>
                            </div>
                        </div>
                        <div className="w-48 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full w-full bg-green-500"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* --- SOCIAL PROOF STRIP --- */}
        <div className="bg-slate-50 py-12 border-y border-slate-200">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-8">Trusted by 100,000+ Innovative Schools</p>
                <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                    {/* Mock Logos (using text for simplicity but styled like logos) */}
                    <span className="text-2xl font-black text-slate-800">M.I.T.</span>
                    <span className="text-2xl font-black text-slate-800 font-serif">Stanford</span>
                    <span className="text-2xl font-black text-slate-800 italic">Oxford</span>
                    <span className="text-2xl font-black text-slate-800">Cambrigde</span>
                    <span className="text-2xl font-black text-slate-800 font-mono">ETH Zürich</span>
                </div>
            </div>
        </div>

        {/* --- PRODUCT GRID (The "Atlassian Products" Look) --- */}
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl font-bold text-center text-slate-900 mb-16">
                    SciSuite Essentials
                </h2>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((item, idx) => (
                        <div key={idx} className="group relative p-8 rounded bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                            <div className={`w-14 h-14 rounded-lg flex items-center justify-center mb-6 ${item.color}`}>
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-purple-700 transition-colors">
                                {item.title}
                            </h3>
                            <p className="text-slate-600 leading-relaxed mb-8">
                                {item.desc}
                            </p>
                            <Link to="#" className="text-purple-700 font-bold hover:underline flex items-center gap-1">
                                Discover <FiArrowRight />
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* --- FEATURE DEEP DIVE (Alternating Sections) --- */}
        
        {/* Section 1: Illustration Right */}
        <section className="py-24 bg-purple-50">
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
                <div>
                    <h6 className="text-purple-700 font-bold uppercase tracking-wide mb-4">Plan & Track</h6>
                    <h2 className="text-4xl font-bold text-slate-900 mb-6">Simplify the complexity of modern science.</h2>
                    <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                        Stay on track with our lab management tools. Whether you're a single student or a research department, our workflow engine keeps your data organized.
                    </p>
                    <ul className="space-y-4 mb-8">
                        {["Real-time collaboration", "Cloud-based storage", "Citation generator"].map(i => (
                            <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                                <FiCheckCircle className="text-purple-600" /> {i}
                            </li>
                        ))}
                    </ul>
                    <Link to="#" className="text-purple-700 font-bold hover:underline text-lg">
                        Learn about lab management
                    </Link>
                </div>
                <div className="relative">
                     <div className="absolute inset-0 bg-white rounded-lg transform rotate-3 shadow-lg border border-purple-100"></div>
                     <img 
                        src="https://www.advantexe.com/hubfs/digital-business-simulation.jpg"
                        alt="Lab Work" 
                        className="relative rounded-lg shadow-2xl border border-slate-200"
                    />
                </div>
            </div>
        </section>

        {/* Section 2: Illustration Left */}
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
                <div className="order-2 lg:order-1">
                     <img 
                        src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                        alt="Analysis" 
                        className="rounded-lg shadow-2xl border border-slate-200"
                    />
                </div>
                <div className="order-1 lg:order-2">
                    <h6 className="text-purple-700 font-bold uppercase tracking-wide mb-4">Simulate & Analyze</h6>
                    <h2 className="text-4xl font-bold text-slate-900 mb-6">From hypothesis to conclusion in minutes.</h2>
                    <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                        Run thousands of iterations without wasting materials. Our physics engine is accurate to 99.98%, allowing for serious academic work.
                    </p>
                    <Link to="#" className="text-purple-700 font-bold hover:underline text-lg">
                        Explore the physics engine
                    </Link>
                </div>
            </div>
        </section>

        {/* --- SOLUTIONS GRID --- */}
        <section className="py-24 bg-slate-900 text-white">
            <div className="max-w-7xl mx-auto px-6 text-center">
                <h2 className="text-3xl font-bold mb-12"style={{color:"white"}}>Designed for every team</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {solutions.map((sol, idx) => (
                        <div key={idx} className="bg-slate-800 p-8 rounded hover:bg-slate-700 transition-colors text-left cursor-pointer border border-slate-700 hover:border-purple-500">
                            <h3 className="text-xl font-bold mb-2" style={{color:"white"}}>{sol.title}</h3>
                            <p className="text-slate-400 mb-6">{sol.desc}</p>
                            <span className="text-purple-400 font-bold text-sm flex items-center gap-2">View Solutions <FiArrowRight/></span>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* --- CAREERS / CTA (Atlassian Bottom Strip) --- */}
        <section className="relative overflow-hidden py-24 bg-[linear-gradient(135deg,#7e22ce_0%,#4c1d95_100%)]">
             <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-8" style={{color:"white"}}>
                    Join the team changing the future of science.
                </h2>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="px-8 py-4 bg-white text-purple-900 font-bold rounded hover:bg-slate-100 transition-colors">
                        Browse Careers
                    </button>
                    <button className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded hover:bg-white/10 transition-colors">
                        Partner with Us
                    </button>
                </div>
             </div>
        </section>

      </main>

      {/* --- FOOTER (Enterprise Columns) --- */}
      <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8 text-sm">
        <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
                <div className="col-span-2 lg:col-span-1">
                    <div className="flex items-center gap-2 font-bold text-xl text-purple-900 mb-6">
                        <div className="w-6 h-6 bg-purple-700 rounded-sm"></div>
                        SciSuite
                    </div>
                </div>
                
                {/* Footer Columns */}
                <div>
                    <h4 className="font-bold text-slate-900 mb-4">Products</h4>
                    <ul className="space-y-3 text-slate-600">
                        <li><a href="#" className="hover:text-purple-700 hover:underline">SimPhysics</a></li>
                        <li><a href="#" className="hover:text-purple-700 hover:underline">ChemLab</a></li>
                        <li><a href="#" className="hover:text-purple-700 hover:underline">BioScope</a></li>
                        <li><a href="#" className="hover:text-purple-700 hover:underline">DataView</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-slate-900 mb-4">Resources</h4>
                    <ul className="space-y-3 text-slate-600">
                        <li><a href="#" className="hover:text-purple-700 hover:underline">Documentation</a></li>
                        <li><a href="#" className="hover:text-purple-700 hover:underline">API Reference</a></li>
                        <li><a href="#" className="hover:text-purple-700 hover:underline">Community</a></li>
                        <li><a href="#" className="hover:text-purple-700 hover:underline">Partners</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-slate-900 mb-4">Company</h4>
                    <ul className="space-y-3 text-slate-600">
                        <li><a href="#" className="hover:text-purple-700 hover:underline">About</a></li>
                        <li><a href="#" className="hover:text-purple-700 hover:underline">Careers</a></li>
                        <li><a href="#" className="hover:text-purple-700 hover:underline">Trust & Security</a></li>
                        <li><a href="#" className="hover:text-purple-700 hover:underline">Contact</a></li>
                    </ul>
                </div>
                 <div>
                    <h4 className="font-bold text-slate-900 mb-4">Connect</h4>
                    <div className="flex gap-4 text-xl text-slate-400">
                        <FiGlobe className="hover:text-purple-700 cursor-pointer"/>
                        <FiMonitor className="hover:text-purple-700 cursor-pointer"/>
                    </div>
                </div>
            </div>
            
            <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500">
                <div className="flex items-center gap-6">
                    <span>English</span>
                    <span>Privacy Policy</span>
                    <span>Terms</span>
                    <span>Copyright © 2025</span>
                </div>
                <div className="flex items-center gap-2">
                    <FiGlobe /> <span>Global / English</span>
                </div>
            </div>
        </div>
      </footer>

    </div>
  );
}