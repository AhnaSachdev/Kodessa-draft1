import React, { useState, useEffect, useRef } from 'react';
import { 
  Github, 
  Instagram, 
  ChevronRight, 
  ExternalLink, 
  ArrowUpRight,
  Menu,
  X,
  Calendar,
  Clock,
  User as UserIcon,
  Send,
  Search,
  Filter,
  Sparkles,
  Globe,
  MapPin,
  Users as UsersIcon,
  MessageCircle,
  Trophy as TrophyIcon,
  Mic,
  Brain,
  Check,
  Briefcase,
  Code as CodeIcon,
  Layers,
  Terminal,
  FolderOpen
} from 'lucide-react';
import { INITIATIVES, EVENTS, PREVIOUS_EVENTS, PROJECTS, TEAM, DOMAIN_GROUPS, TEACHER_COORDINATORS } from './constants';
import { Event } from './types';

// --- Helper Components ---

const RevealOnScroll: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => setIsVisible(entry.isIntersecting));
    });
    const current = domRef.current;
    if (current) observer.observe(current);
    return () => { if (current) observer.unobserve(current); };
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      {children}
    </div>
  );
};

const useCounter = (end: number, duration: number = 2000, start: boolean = false) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration, start]);
  return count;
};

// --- Navbar Component ---

const Navbar = ({ 
  currentPage, 
  setPage, 
  hasProfile 
}: { 
  currentPage: string, 
  setPage: (p: string) => void,
  hasProfile: boolean
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['About', 'Events', 'Initiatives', 'Team', 'Join Us'];

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-300 ${
      isScrolled ? 'bg-[#1a0b2e]/80 backdrop-blur-md py-4' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => { setPage('home'); window.scrollTo(0, 0); }}
        >
          <img src="https://api.dicebear.com/7.x/shapes/svg?seed=Kodessa&backgroundColor=E48BB8" alt="Kodessa Logo" className="w-10 h-10 object-contain rounded-xl" />
          <span className="text-2xl font-black tracking-tight text-[#E48BB8]">KODESSA</span>
        </div>

        <div className="hidden md:flex items-center gap-8 font-medium">
          {navItems.map(item => (
            <button 
              key={item} 
              onClick={() => {
                const pageId = item.toLowerCase();
                if (pageId === 'team' || pageId === 'events') {
                  setPage(pageId);
                  window.scrollTo(0, 0);
                } else {
                  setPage('home');
                  setTimeout(() => {
                    const el = document.getElementById(item.toLowerCase().replace(' ', '-'));
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }
              }}
              className="transition-colors font-bold text-[#E48BB8]"
            >
              {item}
            </button>
          ))}
        </div>

        <button className="md:hidden text-[#E48BB8]" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      <div className={`md:hidden absolute top-full left-0 w-full bg-[#1a0b2e] transition-all duration-300 overflow-hidden ${mobileMenuOpen ? 'max-h-screen opacity-100 border-b border-white/10' : 'max-h-0 opacity-0'}`}>
        <div className="p-6 flex flex-col gap-4 text-lg">
          {navItems.map(item => (
            <button 
              key={item} 
              className="text-left py-2 font-bold"
              onClick={() => {
                setMobileMenuOpen(false);
                const pageId = item.toLowerCase();
                if (pageId === 'team' || pageId === 'events') {
                  setPage(pageId);
                  window.scrollTo(0, 0);
                } else {
                  setPage('home');
                  setTimeout(() => {
                    const el = document.getElementById(item.toLowerCase().replace(' ', '-'));
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

// --- Profile Builder Components ---

const ProfileBuilder = ({ onComplete }: { onComplete: (data: any) => void }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    gender: '',
    name: '',
    roll: '',
    year: '1',
    email: '',
    course: 'CSE Core',
    languages: '',
    domains: '',
    tools: '',
    projects: '',
    experience: ''
  });

  const handleNext = () => setStep(step + 1);
  const handleGenderSelect = (gender: string) => {
    setFormData({ ...formData, gender });
    handleNext();
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.gender === 'Female') {
      handleNext();
    } else {
      onComplete(formData);
    }
  };

  const handleFinish = () => onComplete(formData);

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen max-w-2xl mx-auto">
      <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 md:p-12 rounded-[3.5rem] shadow-2xl">
        {step === 1 && (
          <div className="text-center animate-in fade-in zoom-in-95 duration-500">
            <h2 className="text-3xl md:text-5xl font-black mb-12">Select your <span className="text-[#E48BB8]">gender</span></h2>
            <div className="grid grid-cols-2 gap-6">
              <button 
                onClick={() => handleGenderSelect('Female')}
                className="group flex flex-col items-center gap-6 p-8 rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-[#E48BB8] hover:bg-[#E48BB8]/10 transition-all"
              >
                <div className="w-20 h-20 rounded-full bg-[#E48BB8]/10 flex items-center justify-center text-[#E48BB8] group-hover:scale-110 transition-transform">
                  <UserIcon size={40} />
                </div>
                <span className="text-2xl font-black">Female</span>
              </button>
              <button 
                onClick={() => handleGenderSelect('Male')}
                className="group flex flex-col items-center gap-6 p-8 rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-white/40 hover:bg-white/10 transition-all"
              >
                <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center text-white/40 group-hover:scale-110 transition-transform">
                  <UserIcon size={40} />
                </div>
                <span className="text-2xl font-black">Male</span>
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <form onSubmit={handleProfileSubmit} className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <h2 className="text-3xl font-black mb-8">Personal <span className="text-[#E48BB8]">Information</span></h2>
            <div className="grid gap-6">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-white/40 mb-2 px-2">Full Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-[#E48BB8] transition-colors outline-none" 
                  placeholder="e.g. Maya Sharma"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-white/40 mb-2 px-2">Roll Number</label>
                  <input 
                    required
                    type="text" 
                    value={formData.roll}
                    onChange={(e) => setFormData({...formData, roll: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-[#E48BB8] transition-colors outline-none" 
                    placeholder="2305001"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-white/40 mb-2 px-2">Year</label>
                  <select 
                    value={formData.year}
                    onChange={(e) => setFormData({...formData, year: e.target.value})}
                    className="w-full bg-[#1a0b2e] border border-white/10 rounded-2xl px-6 py-4 focus:border-[#E48BB8] transition-colors outline-none appearance-none"
                  >
                    {[1,2,3,4].map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-white/40 mb-2 px-2">Email</label>
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:border-[#E48BB8] transition-colors outline-none" 
                  placeholder="maya@kiit.ac.in"
                />
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-white/40 mb-2 px-2">Course</label>
                <select 
                  value={formData.course}
                  onChange={(e) => setFormData({...formData, course: e.target.value})}
                  className="w-full bg-[#1a0b2e] border border-white/10 rounded-2xl px-6 py-4 focus:border-[#E48BB8] transition-colors outline-none appearance-none"
                >
                  {['CSE Core', 'CSSE', 'CSCE', 'CSE-AI/ML', 'ECE', 'ECS'].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <button 
              type="submit"
              className="w-full bg-[#E48BB8] text-[#1a0b2e] font-black py-5 rounded-2xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
            >
              {formData.gender === 'Female' ? 'Continue' : 'Finish Profile'} <ChevronRight size={20} />
            </button>
          </form>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-black">Skills & <span className="text-[#E48BB8]">Experience</span></h2>
              <button onClick={handleFinish} className="text-white/40 font-bold hover:text-white transition-colors underline">Skip</button>
            </div>
            <div className="grid gap-6">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-white/40 mb-2 px-2">Languages</label>
                <input 
                  type="text" 
                  value={formData.languages}
                  onChange={(e) => setFormData({...formData, languages: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-3 focus:border-[#E48BB8] transition-colors outline-none" 
                  placeholder="Java, Python, C++"
                />
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-white/40 mb-2 px-2">Domains</label>
                <input 
                  type="text" 
                  value={formData.domains}
                  onChange={(e) => setFormData({...formData, domains: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-3 focus:border-[#E48BB8] transition-colors outline-none" 
                  placeholder="Web, AI/ML, Blockchain"
                />
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-white/40 mb-2 px-2">Tools</label>
                <input 
                  type="text" 
                  value={formData.tools}
                  onChange={(e) => setFormData({...formData, tools: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-3 focus:border-[#E48BB8] transition-colors outline-none" 
                  placeholder="VS Code, Docker, Figma"
                />
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-white/40 mb-2 px-2">Projects</label>
                <input 
                  type="text" 
                  value={formData.projects}
                  onChange={(e) => setFormData({...formData, projects: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-3 focus:border-[#E48BB8] transition-colors outline-none" 
                  placeholder="URL or Short Description"
                />
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-white/40 mb-2 px-2">Past Experiences</label>
                <textarea 
                  value={formData.experience}
                  onChange={(e) => setFormData({...formData, experience: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-3 focus:border-[#E48BB8] transition-colors outline-none h-24 resize-none" 
                  placeholder="Internships, Society work..."
                />
              </div>
            </div>
            <button 
              onClick={handleFinish}
              className="w-full bg-[#E48BB8] text-[#1a0b2e] font-black py-5 rounded-2xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
            >
              Complete Profile <Check size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const ViewProfile = ({ data }: { data: any }) => (
  <div className="pt-32 pb-24 px-6 min-h-screen">
    <div className="max-w-4xl mx-auto">
      <div className="bg-white/5 backdrop-blur-md border border-white/10 p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <UserIcon size={200} />
        </div>
        
        <div className="flex flex-col md:flex-row items-center gap-12 mb-16 relative z-10">
          <div className="text-center md:text-left">
            <h1 className="text-5xl font-black mb-4">{data.name}</h1>
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              <span className="bg-[#E48BB8]/10 text-[#E48BB8] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">{data.course}</span>
              <span className="bg-white/5 text-white/40 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">Year {data.year}</span>
              <span className="bg-white/5 text-white/40 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">{data.roll}</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 relative z-10">
          <div className="space-y-8">
            <h3 className="text-sm font-black uppercase tracking-[0.4em] text-[#E48BB8]">Contact Information</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-white/60">
                <Globe size={18} className="text-[#E48BB8]" /> <span>{data.email}</span>
              </div>
              <div className="flex items-center gap-4 text-white/60">
                <UsersIcon size={18} className="text-[#E48BB8]" /> <span>Member Category: {data.gender}</span>
              </div>
            </div>

            {data.gender === 'Female' && (
              <>
                <h3 className="text-sm font-black uppercase tracking-[0.4em] text-[#E48BB8] pt-4">Technical Skills</h3>
                <div className="space-y-6">
                  {data.languages && (
                    <div className="flex gap-4">
                      <CodeIcon className="text-[#E48BB8] shrink-0" size={18} />
                      <div>
                        <div className="text-xs font-black uppercase text-white/40 mb-1">Languages</div>
                        <div className="text-white/80">{data.languages}</div>
                      </div>
                    </div>
                  )}
                  {data.domains && (
                    <div className="flex gap-4">
                      <Layers className="text-[#E48BB8] shrink-0" size={18} />
                      <div>
                        <div className="text-xs font-black uppercase text-white/40 mb-1">Domains</div>
                        <div className="text-white/80">{data.domains}</div>
                      </div>
                    </div>
                  )}
                  {data.tools && (
                    <div className="flex gap-4">
                      <Terminal className="text-[#E48BB8] shrink-0" size={18} />
                      <div>
                        <div className="text-xs font-black uppercase text-white/40 mb-1">Tools</div>
                        <div className="text-white/80">{data.tools}</div>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {data.gender === 'Female' && (
            <div className="space-y-8">
              <h3 className="text-sm font-black uppercase tracking-[0.4em] text-[#E48BB8]">Projects & Experience</h3>
              <div className="space-y-6">
                <div className="p-6 bg-white/5 border border-white/10 rounded-3xl">
                  <div className="flex items-center gap-3 mb-3">
                    <FolderOpen className="text-[#E48BB8]" size={18} />
                    <span className="text-sm font-black uppercase tracking-widest text-[#E48BB8]">Recent Projects</span>
                  </div>
                  <p className="text-white/60 leading-relaxed text-sm">{data.projects || 'No projects listed yet.'}</p>
                </div>
                <div className="p-6 bg-white/5 border border-white/10 rounded-3xl">
                  <div className="flex items-center gap-3 mb-3">
                    <Briefcase className="text-[#E48BB8]" size={18} />
                    <span className="text-sm font-black uppercase tracking-widest text-[#E48BB8]">Past Experience</span>
                  </div>
                  <p className="text-white/60 leading-relaxed text-sm">{data.experience || 'No experience listed yet.'}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
);

// --- Sections ---

const JoinUsSection = () => {
  const [submitted, setSubmitted] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Simulate API call to newsletter database
    console.log("Subscribed to newsletter collection");
  };

  return (
    <section id="join-us" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="bg-gradient-to-br from-[#563260] to-[#1a0b2e] border border-white/10 rounded-[4rem] p-12 md:p-20 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#E48BB8] to-transparent"></div>
          <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Stay Updated with <span className="text-[#E48BB8]">Kodessa</span></h2>
              <p className="text-xl text-white/70 mb-10 leading-relaxed">
                Join our mailing list to receive curated newsletters celebrating women in technology — from achievements and research breakthroughs to opportunities, events, and inspiring stories. Be the first to know what’s happening in the community.
              </p>
              <div className="space-y-4">
                {['Industry Opportunities', 'Hackathon Alerts', 'Female Tech Spotlights'].map(benefit => (
                  <div key={benefit} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#E48BB8]/20 flex items-center justify-center text-[#E48BB8]">
                      <ChevronRight size={14} />
                    </div>
                    <span className="font-semibold">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white/5 backdrop-blur-md p-8 rounded-[3rem] border border-white/10">
              {submitted ? (
                <div className="text-center py-12 animate-in zoom-in duration-500">
                  <div className="w-20 h-20 bg-[#E48BB8]/20 rounded-full flex items-center justify-center text-[#E48BB8] mx-auto mb-6">
                    <Check size={40} />
                  </div>
                  <h3 className="text-2xl font-black mb-2">You're Subscribed!</h3>
                  <p className="text-white/40">Watch out for Kodessa in your inbox.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-white/50 mb-2 px-2 uppercase tracking-widest">Full Name</label>
                    <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#E48BB8] transition-colors" placeholder="Jane Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-white/50 mb-2 px-2 uppercase tracking-widest">Email Address</label>
                    <input required type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#E48BB8] transition-colors" placeholder="jane@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-white/50 mb-2 px-2 uppercase tracking-widest">Roll Number</label>
                    <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-[#E48BB8] transition-colors" placeholder="2305045" />
                  </div>
                  <button type="submit" className="w-full bg-[#E48BB8] text-[#1a0b2e] font-black py-5 rounded-2xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-2">
                    Subscribe <Send size={20} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ... (Rest of sections remain identical to preserve UI)

const NewsletterForm = () => {
  const [submitted, setSubmitted] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    console.log("Subscribed to newsletter collection");
  };

  return (
    <div className="w-full space-y-8">
      <div className="space-y-4">
        <h2 className="text-3xl md:text-4xl font-black leading-tight">Stay Updated with <span className="text-[#E48BB8]">Kodessa</span></h2>
        <p className="text-white/70 leading-relaxed">
          Get curated updates celebrating women in tech — from achievements and breakthroughs to events and opportunities.
          <br /><br />
          Stay informed. Stay empowered.
        </p>
        <ul className="space-y-2 text-sm font-bold text-white/60">
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E48BB8]"></span>
            Industry Opportunities
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E48BB8]"></span>
            Hackathon Alerts
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E48BB8]"></span>
            Women in Tech Spotlights
          </li>
        </ul>
      </div>

      <div className="bg-white/5 backdrop-blur-md p-8 rounded-[3rem] border border-white/10 shadow-2xl">
        {submitted ? (
          <div className="text-center py-12 animate-in zoom-in duration-500">
            <div className="w-20 h-20 bg-[#E48BB8]/20 rounded-full flex items-center justify-center text-[#E48BB8] mx-auto mb-6">
              <Check size={40} />
            </div>
            <h3 className="text-2xl font-black mb-2">You're Subscribed!</h3>
            <p className="text-white/40">Watch out for Kodessa in your inbox.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-white/40 mb-1.5 px-2">Full Name</label>
              <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-3.5 focus:outline-none focus:border-[#E48BB8] transition-colors text-sm" placeholder="Jane Doe" />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-white/40 mb-1.5 px-2">Email Address</label>
              <input required type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-3.5 focus:outline-none focus:border-[#E48BB8] transition-colors text-sm" placeholder="jane@example.com" />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-white/40 mb-1.5 px-2">Roll Number</label>
              <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-3.5 focus:outline-none focus:border-[#E48BB8] transition-colors text-sm" placeholder="2305045" />
            </div>
            <button type="submit" className="w-full bg-[#E48BB8] text-[#1a0b2e] font-black py-4 rounded-2xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 mt-4">
              Subscribe <Send size={18} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

const HomeHero = ({ setPage }: { setPage: (p: string) => void }) => {
  const [text, setText] = useState('');
  const fullText = "Building the Future with Women in Tech.";
  
  useEffect(() => {
    let idx = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, idx));
      idx++;
      if (idx > fullText.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="pt-32 pb-20 px-6 min-h-screen flex items-center relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#A855F7]/20 rounded-full blur-[120px] animate-blob"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#E48BB8]/20 rounded-full blur-[120px] animate-blob animation-delay-2000"></div>
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 z-10 flex flex-col justify-center">
          <h1 className="text-5xl md:text-7xl font-black leading-tight">
            {text}
            <span className="animate-pulse border-r-4 border-[#E48BB8] ml-1"></span>
          </h1>
          <p className="text-xl text-white/70 max-w-lg leading-relaxed">
            A campus community empowering women through technology, leadership, mentorship, and innovation. We bridge the gap, one line of code at a time.
          </p>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => { setPage('events'); window.scrollTo(0, 0); }}
              className="bg-white/5 border border-white/10 px-8 py-4 rounded-2xl font-bold hover:bg-white/10 transition-all"
            >
              Explore Events
            </button>
          </div>
        </div>
        <div className="relative group flex justify-end">
          <div className="absolute -inset-4 bg-gradient-to-r from-[#E48BB8] to-[#A855F7] rounded-[4rem] opacity-20 blur-2xl group-hover:opacity-40 transition-opacity duration-500"></div>
          <div className="bg-[#1a0b2e] border-4 border-[#E48BB8]/30 rounded-[3rem] overflow-hidden relative shadow-2xl p-10 md:p-12 w-full md:w-[90%]">
            <NewsletterForm />
          </div>
        </div>
      </div>
    </section>
  );
};

// ... (Other sections like StatsStrip, InitiativesSection, EventsSection, ProjectsSection, HomeTeamSection, Footer)

// --- Page Components ---

const TeamPage = () => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredGroups = DOMAIN_GROUPS.map(group => {
    const filteredDomains = group.domains.map(domain => {
      const filteredMembers = domain.members.filter(member => 
        member.name.toLowerCase().includes(search.toLowerCase()) || 
        member.roll.includes(search)
      );
      const headMatches = domain.head.name.toLowerCase().includes(search.toLowerCase()) || 
                          domain.head.roll.includes(search);
      return { ...domain, members: filteredMembers, headMatches };
    }).filter(domain => domain.members.length > 0 || domain.headMatches);
    return { ...group, domains: filteredDomains };
  }).filter(group => 
    (activeCategory === 'All' || group.category === activeCategory) && group.domains.length > 0
  );

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <RevealOnScroll>
            <h1 className="text-5xl md:text-7xl font-black mb-6">
              MEET THE <span className="text-[#E48BB8]">TEAM</span>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
              The women building KODESSA across technical and creative domains. Dedicated to empowering through innovation.
            </p>
          </RevealOnScroll>
        </div>
        <div className="flex flex-col md:flex-row gap-4 mb-12 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
            <input 
              type="text" 
              placeholder="Search member name or roll no..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 focus:outline-none focus:border-[#E48BB8] transition-colors"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2 p-1 bg-white/5 rounded-2xl border border-white/10 w-full md:w-auto overflow-x-auto">
            {['All', 'TECHNICAL DOMAINS', 'NON-TECHNICAL DOMAINS', 'TEACHER COORDINATORS'].map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-none whitespace-nowrap px-6 py-2 rounded-xl text-sm font-bold transition-all ${
                  activeCategory === cat ? 'bg-[#E48BB8] text-[#1a0b2e]' : 'hover:bg-white/5 text-white/60'
                }`}
              >
                {cat === 'All' ? 'All' : cat === 'TEACHER COORDINATORS' ? 'Teacher Coordinators' : cat.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-20">
          {filteredGroups.map((group, gIdx) => (
            <div key={gIdx}>
              <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-[#E48BB8] mb-10 flex items-center gap-4">
                {group.category}
                <div className="h-px flex-1 bg-gradient-to-r from-[#E48BB8]/30 to-transparent"></div>
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                {group.domains.map((domain, dIdx) => (
                  <RevealOnScroll key={dIdx}>
                    <div className="group bg-white/5 border border-white/10 p-8 rounded-[2.5rem] hover:bg-gradient-to-br hover:from-[#563260]/40 hover:to-transparent transition-all duration-500 hover:shadow-[0_0_40px_rgba(228,139,184,0.1)] relative overflow-hidden">
                      <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 bg-[#E48BB8]/20 rounded-xl flex items-center justify-center text-[#E48BB8] group-hover:bg-[#E48BB8] group-hover:text-[#1a0b2e] transition-all duration-500">
                          {domain.icon}
                        </div>
                        <h3 className="text-2xl font-black">{domain.name}</h3>
                      </div>
                      <div className="space-y-3">
                        {[domain.head, ...domain.members].map((member, mIdx) => (
                          <div key={mIdx} className="flex items-center justify-between py-3 px-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5 group/member">
                            <div className="flex flex-col">
                               <span className="font-bold text-white/80 group-hover/member:text-white">{member.name}</span>
                               <span className="text-[10px] font-bold text-white/20 uppercase tracking-tighter">{member.year}</span>
                            </div>
                            <div className="flex items-center gap-4">
                               <span className="text-xs font-mono font-bold text-[#E48BB8]/60 bg-[#E48BB8]/5 px-2 py-1 rounded-lg">
                                 {member.roll}
                               </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </RevealOnScroll>
                ))}
              </div>
            </div>
          ))}
        </div>
        {(activeCategory === 'All' || activeCategory === 'TEACHER COORDINATORS') && (
          <section className="mt-32">
            <RevealOnScroll>
              <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-[#E48BB8] mb-12 flex items-center gap-4">
                Teacher Coordinators
                <div className="h-px flex-1 bg-gradient-to-r from-[#E48BB8]/30 to-transparent"></div>
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                 {TEACHER_COORDINATORS.map((coord, i) => (
                    <div key={i} className="group bg-white/5 border border-white/10 p-8 rounded-[2.5rem] flex items-center gap-8 hover:bg-[#E48BB8]/5 transition-all duration-500">
                       <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                             <h4 className="text-2xl font-black">{coord.name}</h4>
                          </div>
                          <div className="text-[#E48BB8] font-black text-[10px] uppercase tracking-[0.2em] mb-3">Teacher Coordinator</div>
                          <p className="text-sm text-white/40 font-medium leading-relaxed">{coord.department}</p>
                       </div>
                    </div>
                 ))}
              </div>
            </RevealOnScroll>
          </section>
        )}
      </div>
    </div>
  );
};

// Fix: Added missing EventsPage component to handle the '/events' route.
const EventsPage = () => {
  const [search, setSearch] = useState('');
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  const filteredPrevious = PREVIOUS_EVENTS.filter(e => 
    e.title.toLowerCase().includes(search.toLowerCase()) || 
    e.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <RevealOnScroll>
            <h1 className="text-5xl md:text-7xl font-black mb-6">
              KODESSA <span className="text-[#E48BB8]">CHRONICLES</span>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto leading-relaxed">
              From high-octane hackathons to insightful tech talks, explore how we're shaping the future of women in technology.
            </p>
          </RevealOnScroll>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-12 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
            <input 
              type="text" 
              placeholder="Search events, topics, tags..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 focus:outline-none focus:border-[#E48BB8] transition-colors"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2 p-1 bg-white/5 rounded-2xl border border-white/10">
            <div className="px-8 py-2.5 rounded-xl text-sm font-black bg-[#E48BB8] text-[#1a0b2e]">
              Past Events
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPrevious.map((event) => (
            <RevealOnScroll key={event.id}>
              <div 
                onClick={() => setSelectedEvent(event)}
                className="group cursor-pointer bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden hover:shadow-[0_0_50px_rgba(228,139,184,0.1)] transition-all h-full flex flex-col"
              >
                <div className="aspect-video overflow-hidden relative">
                  <img src={event.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={event.title} />
                  <div className="absolute top-6 right-6">
                    <div className="bg-[#1a0b2e]/80 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-[#E48BB8]">
                      {event.tags[0]}
                    </div>
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 text-xs font-bold text-white/40 mb-4">
                    <span className="flex items-center gap-1.5"><Calendar size={14} className="text-[#E48BB8]" /> {event.date}</span>
                    {event.time && <span className="flex items-center gap-1.5"><Clock size={14} className="text-[#E48BB8]" /> {event.time}</span>}
                  </div>
                  <h4 className="text-2xl font-black mb-4 group-hover:text-[#E48BB8] transition-colors line-clamp-2">{event.title}</h4>
                  <p className="text-white/60 text-sm leading-relaxed mb-6 line-clamp-3">{event.description || event.about || 'Join us for this exciting event hosted by KODESSA.'}</p>
                  <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-[#E48BB8]/20 flex items-center justify-center text-[#E48BB8]">
                        <UserIcon size={12} />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-white/40">{event.speaker}</span>
                    </div>
                    <ArrowUpRight size={18} className="text-[#E48BB8] opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 transition-all" />
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {selectedEvent && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 md:p-12">
            <div className="absolute inset-0 bg-[#1a0b2e]/90 backdrop-blur-xl" onClick={() => setSelectedEvent(null)}></div>
            <div className="bg-[#1a0b2e] border border-white/10 rounded-[3rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto relative z-10 shadow-2xl animate-in zoom-in-95 duration-300">
              <button 
                onClick={() => setSelectedEvent(null)}
                className="absolute top-8 right-8 w-12 h-12 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-colors text-white/60"
              >
                <X size={24} />
              </button>
              
              <div className="aspect-[21/9] w-full relative">
                <img src={selectedEvent.image} className="w-full h-full object-cover" alt={selectedEvent.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a0b2e] to-transparent"></div>
              </div>

              <div className="p-8 md:p-16 -mt-20 relative">
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedEvent.tags.map(tag => (
                    <span key={tag} className="bg-[#E48BB8]/10 text-[#E48BB8] px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-[#E48BB8]/20">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">{selectedEvent.title}</h2>
                
                <div className="grid md:grid-cols-3 gap-8 mb-12">
                  <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
                    <Calendar className="text-[#E48BB8] mb-4" size={24} />
                    <div className="text-[10px] font-black text-white/40 uppercase mb-1">Date & Time</div>
                    <div className="font-bold">{selectedEvent.date}</div>
                    {selectedEvent.time && <div className="text-sm text-white/60">{selectedEvent.time}</div>}
                  </div>
                  <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
                    <MapPin className="text-[#E48BB8] mb-4" size={24} />
                    <div className="text-[10px] font-black text-white/40 uppercase mb-1">Location</div>
                    <div className="font-bold">{selectedEvent.location || selectedEvent.platform || 'KIIT Campus'}</div>
                  </div>
                  <div className="bg-white/5 p-6 rounded-3xl border border-white/10">
                    <UserIcon className="text-[#E48BB8] mb-4" size={24} />
                    <div className="text-[10px] font-black text-white/40 uppercase mb-1">Speaker / Lead</div>
                    <div className="font-bold">{selectedEvent.speaker}</div>
                  </div>
                </div>

                <div className="space-y-8 text-white/70 leading-relaxed text-lg">
                  <p>{selectedEvent.description || selectedEvent.about}</p>
                  
                  {selectedEvent.speakerBio && (
                    <div className="p-8 bg-[#E48BB8]/5 border border-[#E48BB8]/10 rounded-3xl">
                      <h4 className="text-[#E48BB8] font-black text-sm uppercase tracking-widest mb-4">About the Speaker</h4>
                      <p className="text-sm italic">{selectedEvent.speakerBio}</p>
                    </div>
                  )}

                  {selectedEvent.tracks && (
                    <div>
                      <h4 className="text-white font-black text-xl mb-6 flex items-center gap-3">
                        <Sparkles className="text-[#E48BB8]" /> Event Tracks
                      </h4>
                      <div className="grid md:grid-cols-2 gap-4">
                        {selectedEvent.tracks.map((track, idx) => (
                          <div key={idx} className="bg-white/5 p-6 rounded-3xl border border-white/10">
                            <h5 className="font-black text-[#E48BB8] mb-2">{track.title}</h5>
                            <p className="text-sm text-white/50">{track.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedEvent.results && (
                    <div className="p-8 bg-[#A855F7]/10 border border-[#A855F7]/20 rounded-3xl flex items-center gap-6">
                      <TrophyIcon className="text-[#A855F7] shrink-0" size={40} />
                      <div>
                        <h4 className="text-[#A855F7] font-black text-sm uppercase tracking-widest mb-1">Results</h4>
                        <p className="text-white font-bold">{selectedEvent.results}</p>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="mt-12 flex justify-center">
                  <button 
                    onClick={() => setSelectedEvent(null)}
                    className="bg-white/5 hover:bg-white/10 border border-white/10 px-12 py-4 rounded-2xl font-black transition-all"
                  >
                    Close Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const InitiativesSection = () => (
  <section id="initiatives" className="py-24 px-6 relative">
    <div className="max-w-7xl mx-auto">
      <div className="mb-16 text-center md:text-left">
        <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#A855F7] mb-4">Our Core Pillars</h2>
        <h3 className="text-4xl md:text-5xl font-black">Empowering Initiatives</h3>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {INITIATIVES.map((item, i) => (
          <div key={i} className="group relative bg-[#1a0b2e] border border-white/10 p-8 rounded-[2.5rem] hover:bg-gradient-to-br hover:from-[#563260] hover:to-[#1a0b2e] transition-all duration-500 hover:-translate-y-2 overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">{item.icon}</div>
            <div className="w-14 h-14 bg-[#E48BB8]/10 rounded-2xl flex items-center justify-center text-[#E48BB8] mb-6 group-hover:bg-[#E48BB8] group-hover:text-[#1a0b2e] transition-colors">{item.icon}</div>
            <h4 className="text-2xl font-bold mb-4">{item.title}</h4>
            <p className="text-white/60 leading-relaxed mb-6">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const EventsSection = () => (
  <section id="events" className="py-24 px-6 bg-[#563260]/10 border-y border-white/5">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#E48BB8] mb-4">What's Next</h2>
          <h3 className="text-4xl md:text-5xl font-black">Upcoming Events</h3>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {EVENTS.map((event, i) => (
          <div key={i} className="group bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden hover:shadow-[0_0_40px_rgba(168,85,247,0.15)] transition-all">
            <div className="aspect-video overflow-hidden relative">
              <img src={event.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={event.title} />
            </div>
            <div className="p-8">
              <div className="flex items-center gap-4 text-sm text-white/50 mb-4">
                <span className="flex items-center gap-1.5"><Calendar size={14} /> {event.date}</span>
              </div>
              <h4 className="text-2xl font-bold mb-6">{event.title}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const ProjectsSection = () => (
  <section id="projects" className="py-24 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#A855F7] mb-4">Community Creations</h2>
        <h3 className="text-4xl md:text-5xl font-black">Our Featured Projects</h3>
      </div>
      <div className="grid md:grid-cols-2 gap-10">
        {PROJECTS.map((project, i) => (
          <div key={i} className="group relative rounded-[3.5rem] overflow-hidden border border-white/10 bg-[#1a0b2e]">
            <div className="aspect-[16/10]">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-60 transition-all duration-700" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a0b2e] via-[#1a0b2e]/40 to-transparent p-12 flex flex-col justify-end">
              <h4 className="text-3xl font-black mb-4 group-hover:text-[#E48BB8] transition-colors">{project.title}</h4>
              <p className="text-white/60 mb-8 max-w-md">{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const HomeTeamSection = ({ setPage }: { setPage: (p: string) => void }) => {
  const visionaries = [
    { name: TEAM[0].name, role: TEAM[0].role, image: TEAM[0].image },
    ...TEACHER_COORDINATORS.map(tc => ({ name: tc.name, role: 'Teacher Coordinator', image: tc.image }))
  ];

  return (
    <section id="team" className="py-24 px-6 bg-[#1a0b2e] relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-6">
          <div className="text-left">
            <h2 className="text-4xl md:text-5xl font-black mb-6">Meet the Visionaries</h2>
            <p className="text-white/60 max-w-2xl">The brilliant minds driving the KODESSA mission forward, fostering a community of growth and technical excellence.</p>
          </div>
          <button onClick={() => { setPage('team'); window.scrollTo(0, 0); }} className="bg-white/5 border border-white/10 px-8 py-4 rounded-2xl font-black text-[#E48BB8] hover:bg-[#E48BB8] hover:text-[#1a0b2e] transition-all">View All Members</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          {visionaries.map((member, i) => (
            <div key={i} className="text-center group">
              <div className="relative mb-6 mx-auto w-32 h-32 md:w-40 md:h-40">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#E48BB8] to-[#A855F7] rounded-full p-1">
                  <div className="bg-[#1a0b2e] w-full h-full rounded-full overflow-hidden p-1">
                    <img src={member.image} className="w-full h-full rounded-full object-cover" alt={member.name} />
                  </div>
                </div>
              </div>
              <h5 className="text-xl font-bold">{member.name}</h5>
              <p className="text-sm text-[#E48BB8] font-bold uppercase tracking-widest">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = ({ setPage }: { setPage: (p: string) => void }) => (
  <footer className="bg-[#1a0b2e] border-t border-white/5 pt-24 pb-12 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-4 gap-12 mb-20">
        <div className="col-span-1 md:col-span-2 space-y-8">
          <div className="flex items-center gap-2">
            <img src="https://api.dicebear.com/7.x/shapes/svg?seed=Kodessa&backgroundColor=E48BB8" alt="Kodessa Logo" className="w-10 h-10 object-contain rounded-xl" />
            <span className="text-2xl font-black text-[#E48BB8]">KODESSA</span>
          </div>
          <p className="text-white/50 max-w-sm text-lg">Empowering the next generation of female tech leaders through community, coding, and collaboration.</p>
        </div>
        <div>
          <h4 className="text-white font-black uppercase tracking-widest text-xs mb-6">Quick Links</h4>
          <ul className="space-y-4 text-white/40 font-bold text-sm">
            <li><button onClick={() => { setPage('home'); setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }), 100); }} className="hover:text-[#E48BB8] transition-colors">About</button></li>
            <li><button onClick={() => { setPage('events'); window.scrollTo(0, 0); }} className="hover:text-[#E48BB8] transition-colors">Events</button></li>
            <li><button onClick={() => { setPage('home'); setTimeout(() => document.getElementById('initiatives')?.scrollIntoView({ behavior: 'smooth' }), 100); }} className="hover:text-[#E48BB8] transition-colors">Initiatives</button></li>
            <li><button onClick={() => { setPage('team'); window.scrollTo(0, 0); }} className="hover:text-[#E48BB8] transition-colors">Team</button></li>
            <li><button onClick={() => { setPage('home'); setTimeout(() => document.getElementById('join-us')?.scrollIntoView({ behavior: 'smooth' }), 100); }} className="hover:text-[#E48BB8] transition-colors">Join Us</button></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-black uppercase tracking-widest text-xs mb-6">Contact</h4>
          <ul className="space-y-4 text-white/40 font-bold text-sm">
            <li><a href="mailto:kodessa.society@gmail.com" className="hover:text-[#E48BB8] transition-colors">kodessa.society@gmail.com</a></li>
          </ul>
        </div>
      </div>
      <div className="pt-12 border-t border-white/5 text-center text-white/30 text-sm">
        <p>© Kodessa — Women in Tech Society</p>
      </div>
    </div>
  </footer>
);

// --- Main App Component ---

export default function App() {
  const [currentPage, setPage] = useState('home');
  const [userProfile, setUserProfile] = useState<any>(null);

  useEffect(() => {
    const handlePopState = () => setPage('home');
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleProfileComplete = (data: any) => {
    setUserProfile(data);
    setPage('view-profile');
    window.scrollTo(0, 0);
    // Simulate database storage
    console.log("Profile created in database:", data);
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'team': return <TeamPage />;
      case 'events': return <EventsPage />;
      case 'profile-builder': return <ProfileBuilder onComplete={handleProfileComplete} />;
      case 'view-profile': return <ViewProfile data={userProfile} />;
      default:
        return (
          <>
            <HomeHero setPage={setPage} />
            <RevealOnScroll>
              <section id="about" className="py-24 px-6">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                  <div>
                    <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#E48BB8] mb-4">Why KODESSA?</h2>
                    <h3 className="text-4xl md:text-5xl font-black mb-8">Bridging the Gap in Tech</h3>
                    <div className="text-xl text-white/60 leading-relaxed mb-8 space-y-6">
                      <p>Kodessa was created to build a safe and empowering space for women in technology. We aim to bridge the confidence gap, not just the skill gap — through mentorship, collaboration, and real-world exposure.</p>
                      <p>Members learn together, build together, and grow into leaders. From beginners writing their first line of code to advanced developers preparing for industry roles, Kodessa supports every step.</p>
                      <p>We focus on practical learning, peer support, and opportunities that help students become confident contributors in tech.</p>
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-[#563260] to-[#E48BB8]/20 rounded-[3.5rem] p-1 border border-white/10 overflow-hidden relative aspect-video">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center mix-blend-overlay"></div>
                  </div>
                </div>
              </section>
            </RevealOnScroll>
            <RevealOnScroll><InitiativesSection /></RevealOnScroll>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen grid-bg">
      <Navbar 
        currentPage={currentPage} 
        setPage={setPage} 
        hasProfile={!!userProfile} 
      />
      <div key={currentPage} className="animate-in fade-in duration-700">
        {renderContent()}
      </div>
      <Footer setPage={setPage} />
    </div>
  );
}

const StatsStrip = () => {
  const [start, setStart] = useState(false);
  const containerRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setStart(true); });
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);
  const members = useCounter(500, 2000, start);
  const events = useCounter(40, 2000, start);
  const mentors = useCounter(20, 2000, start);
  const wins = useCounter(5, 2000, start);
  return (
    <div ref={containerRef} className="max-w-7xl mx-auto px-6 -mt-10 relative z-20">
      <div className="bg-[#563260]/40 backdrop-blur-xl border border-white/10 rounded-[3rem] p-8 md:p-12 shadow-2xl grid grid-cols-2 md:grid-cols-4 gap-8">
        {[{ label: 'Members', value: members, suffix: '+' }, { label: 'Events Hosted', value: events, suffix: '+' }, { label: 'Industry Mentors', value: mentors, suffix: '+' }, { label: 'Hackathon Wins', value: wins, suffix: '+' }].map((stat, i) => (
          <div key={i} className="text-center group">
            <div className="text-4xl md:text-5xl font-black text-[#E48BB8] mb-2">{stat.value}{stat.suffix}</div>
            <div className="text-white/60 font-medium uppercase tracking-widest text-xs">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};