
import React from 'react';
import { 
  Code2, 
  Cpu, 
  Globe, 
  Layers, 
  ArrowRight, 
  CheckCircle2, 
  Zap,
  Github,
  Twitter,
  Linkedin
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/5 py-4">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="text-xl font-bold tracking-tighter flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xs">RD</span>
            </div>
            <span>REVDEV</span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <a href="#work" className="hover:text-white transition-colors">Work</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <button className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition-all">
            Start a project
          </button>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-indigo-600/10 blur-[120px] -z-10 rounded-full"></div>
          <div className="max-w-7xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold mb-6">
              <Zap size={14} />
              <span>OVER 50+ PROJECTS DELIVERED</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-black tracking-tight mb-8 leading-[1.1]">
              We build <span className="gradient-text">software</span> <br />
              for the future.
            </h1>
            <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-10 leading-relaxed">
              REVDEV is a world-class digital agency specializing in building 
              high-performance web applications, mobile apps, and scalable AI infrastructure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all">
                View our pulse <ArrowRight size={20} />
              </button>
              <button className="glass px-8 py-4 rounded-xl font-bold hover:bg-white/5 transition-all">
                The Process
              </button>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section id="services" className="py-24 px-6 bg-[#080808]">
          <div className="max-w-7xl mx-auto">
            <div className="mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Services</h2>
              <p className="text-gray-400 max-w-lg">From concept to deployment, we provide the technical expertise to bring your vision to life.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Full-stack Development', icon: <Code2 className="text-indigo-500" />, desc: 'Scalable web systems built with React, Next.js, and Node.js.' },
                { title: 'Mobile Experience', icon: <Layers className="text-purple-500" />, desc: 'Native-feel cross-platform apps that your users will love.' },
                { title: 'Cloud Infrastructure', icon: <Globe className="text-blue-500" />, desc: 'AWS/Azure deployment with zero-downtime architecture.' },
                { title: 'AI Integration', icon: <Cpu className="text-emerald-500" />, desc: 'LLM implementations and custom machine learning pipelines.' },
                { title: 'UI/UX Design', icon: <Zap className="text-orange-500" />, desc: 'Premium design systems focused on conversion and retention.' },
                { title: 'DevOps & Scaling', icon: <CheckCircle2 className="text-rose-500" />, desc: 'Automatic scaling and 24/7 reliability monitoring.' },
              ].map((s, i) => (
                <div key={i} className="glass p-8 rounded-3xl glow-card transition-all duration-300">
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-6">
                    {s.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{s.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact/CTA */}
        <section id="contact" className="py-24 px-6 relative overflow-hidden">
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-600/20 blur-[150px] -z-10 rounded-full translate-x-1/2 translate-y-1/2"></div>
          <div className="max-w-5xl mx-auto glass p-10 md:p-20 rounded-[40px] border-indigo-500/20 text-center">
            <h2 className="text-4xl md:text-6xl font-black mb-6">Ready to launch?</h2>
            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
              We're currently accepting new projects for Q3 2024. Let's discuss how we can build something amazing together.
            </p>
            <form className="max-w-md mx-auto flex flex-col gap-4">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-indigo-500 transition-colors"
              />
              <button className="bg-white text-black font-bold py-4 rounded-xl hover:bg-indigo-50 transition-all">
                Book a Strategy Call
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center">
               <span className="text-[10px] font-bold">RD</span>
            </div>
            <span className="font-bold tracking-tight">REVDEV</span>
          </div>
          <div className="text-gray-500 text-sm">
            © 2024 REVDEV Digital Solutions Group. All rights reserved.
          </div>
          <div className="flex gap-4">
            <Github className="text-gray-400 hover:text-white cursor-pointer transition-colors" size={20} />
            <Twitter className="text-gray-400 hover:text-white cursor-pointer transition-colors" size={20} />
            <Linkedin className="text-gray-400 hover:text-white cursor-pointer transition-colors" size={20} />
          </div>
        </div>
      </footer>
    </div>
  );
}
