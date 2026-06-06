import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  Trash2, 
  Shuffle, 
  LayoutGrid, 
  Layers, 
  Cpu, 
  Square,
  Globe, 
  Plus, 
  Info, 
  Check,
  ExternalLink,
  Laptop
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ProfileCard from "./components/ProfileCard";
import type { ProfileData } from "./types";

export default function App() {
  // Active editing inputs state
  const [name, setName] = useState("Alex Rivers");
  const [jobTitle, setJobTitle] = useState("Creative Technologist");
  const [bio, setBio] = useState("Digital nomad exploring the intersection of creative code and sustainable urban living. Currently residing in Lisbon.");
  const [imageUrl, setImageUrl] = useState("https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80");
  const [skillInput, setSkillInput] = useState("React, Tailwind CSS, TypeScript, UX Design");
  const [theme, setTheme] = useState<string>("vibrant-neo");
  const [layout, setLayout] = useState<string>("standard");
  const [github, setGithub] = useState("github.com/rivers");
  const [linkedin, setLinkedin] = useState("linkedin.com/in/rivers");
  const [twitter, setTwitter] = useState("twitter.com/rivers");
  const [website, setWebsite] = useState("rivers.io");
  const [enhanceWithAI, setEnhanceWithAI] = useState(true);

  // App core database state
  const [profiles, setProfiles] = useState<ProfileData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isMockLoading, setIsMockLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [successText, setSuccessText] = useState<string | null>(null);

  // Active preview state
  const [selectedPreview, setSelectedPreview] = useState<ProfileData | null>(null);

  // Fetch initial profile list from Express backend
  const loadProfiles = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/profiles");
      if (res.ok) {
        const data = await res.json();
        setProfiles(data);
        if (data.length > 0 && !selectedPreview) {
          setSelectedPreview(data[0]);
        }
      } else {
        setErrorText("Could not sync with the profiles server.");
      }
    } catch (e) {
      console.error(e);
      setErrorText("Backend is offline or not responding. Check connection.");
    } finally {
      setIsLoading(false);
    }
  };

  // Run on mount
  useEffect(() => {
    loadProfiles();
  }, []);

  // Quick helper to convert comma-separated string to list
  const parseSkills = (input: string) => {
    return input
      .split(",")
      .map(s => s.trim())
      .filter(Boolean);
  };

  // Real-time live input representation to display *while editing*
  const currentLiveState: ProfileData = {
    id: "live-preview-id",
    name: name || "Alex Rivers",
    jobTitle: jobTitle || "Creative Technologist",
    bio: bio || "Enter bio description...",
    imageUrl: imageUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500&auto=format&fit=crop&q=80",
    skills: parseSkills(skillInput),
    theme: theme as any,
    layout: layout as any,
    socials: {
      github,
      linkedin,
      twitter,
      website
    },
    // Mirror AI fields if previewing an already AI-enhanced loaded card
    aiEnhanced: selectedPreview?.id !== "live-preview-id" ? selectedPreview?.aiEnhanced : false,
    aiSlogan: selectedPreview?.id !== "live-preview-id" ? selectedPreview?.aiSlogan : undefined,
    aiBadge: selectedPreview?.id !== "live-preview-id" ? selectedPreview?.aiBadge : undefined,
    aiSkillsSuggested: selectedPreview?.id !== "live-preview-id" ? selectedPreview?.aiSkillsSuggested : [],
    aiVibeDescription: selectedPreview?.id !== "live-preview-id" ? selectedPreview?.aiVibeDescription : undefined,
    createdAt: new Date().toISOString()
  };

  // "Surprise Me" randomized generator click handler
  const handleRandomize = async () => {
    setIsMockLoading(true);
    setErrorText(null);
    setSuccessText(null);
    try {
      const res = await fetch("/api/mock-profile");
      if (res.ok) {
        const data = await res.json();
        setName(data.name);
        setJobTitle(data.jobTitle);
        setBio(data.bio);
        setImageUrl(data.imageUrl);
        setSkillInput(data.skills.join(", "));
        setTheme(data.theme);
        setLayout(data.layout);
        setGithub(data.socials?.github || "");
        setLinkedin(data.socials?.linkedin || "");
        setTwitter(data.socials?.twitter || "");
        setWebsite(data.socials?.website || "");
        setSuccessText("Pre-filled form with a creative mock blueprint!");
        
        // Temporarily clear selected preview to focus on the newly populated form values
        setSelectedPreview(null);
      } else {
        setErrorText("Server failed to generate custom mock values.");
      }
    } catch (e) {
      console.error(e);
      setErrorText("Failed to retrieve random seed profile.");
    } finally {
      setIsMockLoading(false);
    }
  };

  // Handle Form Submission - POST to Backend API
  const handleSubmitCard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorText("Please provide a Display Name to generate your card!");
      return;
    }
    if (!jobTitle.trim()) {
      setErrorText("Please state a Professional Role or Job Title!");
      return;
    }

    setIsGenerating(true);
    setErrorText(null);
    setSuccessText(null);

    const payload = {
      name,
      jobTitle,
      bio,
      imageUrl,
      skills: parseSkills(skillInput),
      theme,
      layout,
      socials: {
        github,
        linkedin,
        twitter,
        website
      },
      enhanceWithAI
    };

    try {
      const response = await fetch("/api/profiles", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      if (result.success) {
        setSuccessText(enhanceWithAI 
          ? "Successfully formulated & AI revolutionized professional card!" 
          : "Created beautifully styled professional card!"
        );
        
        // Prepends generated item
        setProfiles(prev => [result.profile, ...prev]);
        setSelectedPreview(result.profile);

        // Scroll back to preview nicely
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setErrorText(result.error || "A custom server error occurred during rendering.");
      }
    } catch (err: any) {
      console.error(err);
      setErrorText("Net/Socket connection error. Failed to reach card generator.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Handle deletion of professional card
  const handleDeleteCard = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering loading profile into edit fields
    if (!confirm("Are you sure you want to discard this card permanently?")) {
      return;
    }

    try {
      const res = await fetch(`/api/profiles/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setProfiles(prev => prev.filter(p => p.id !== id));
        if (selectedPreview?.id === id) {
          setSelectedPreview(null);
        }
        setSuccessText("Profile successfully extracted from gallery index.");
      } else {
        setErrorText("Failure during profile storage discard operation.");
      }
    } catch (err) {
      console.error(err);
      setErrorText("Failed to sync deletion to local storage database.");
    }
  };

  // Load an existing card configuration into edit form inputs
  const handleSelectToEdit = (prof: ProfileData) => {
    setSelectedPreview(prof);
    setName(prof.name);
    setJobTitle(prof.jobTitle);
    setBio(prof.bio);
    setImageUrl(prof.imageUrl);
    setSkillInput(prof.skills.join(", "));
    setTheme(prof.theme);
    setLayout(prof.layout);
    setGithub(prof.socials?.github || "");
    setLinkedin(prof.socials?.linkedin || "");
    setTwitter(prof.socials?.twitter || "");
    setWebsite(prof.socials?.website || "");
    setSuccessText(`Loaded profile config for '${prof.name}'`);
  };

  // Clear Form Fields to default
  const handleResetForm = () => {
    setName("");
    setJobTitle("");
    setBio("");
    setImageUrl("https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500&auto=format&fit=crop&q=80");
    setSkillInput("");
    setTheme("vibrant-neo");
    setLayout("standard");
    setGithub("");
    setLinkedin("");
    setTwitter("");
    setWebsite("");
    setSelectedPreview(null);
    setSuccessText("Cleared input canvas. Create from scratch!");
  };

  // Available interactive themes
  const themePresets = [
    { value: "vibrant-neo", label: "Vibrant Palette", bg: "bg-[#FFE66D]", text: "text-[#2D2D2D]", border: "border-[#FF6B6B]" },
    { value: "modern-slate", label: "Modern Slate", bg: "bg-slate-900", text: "text-white", border: "border-slate-700" },
    { value: "emerald-glow", label: "Emerald Glow", bg: "bg-emerald-950", text: "text-emerald-400", border: "border-emerald-500" },
    { value: "cyber-neon", label: "Cyber Neon", bg: "bg-[#0b031d]", text: "text-fuchsia-400", border: "border-fuchsia-500" },
    { value: "amber-retro", label: "Amber Retro", bg: "bg-stone-900", text: "text-amber-400", border: "border-amber-500" },
    { value: "royal-viol", label: "Royal Viola", bg: "bg-stone-950", text: "text-violet-400", border: "border-violet-500" },
    { value: "sunset-blaze", label: "Sunset Blaze", bg: "bg-zinc-900", text: "text-rose-400", border: "border-rose-500" }
  ];

  // Available interactive layouts
  const layouts = [
    { id: "standard", label: "Standard Badge", desc: "Classic focal avatar style" },
    { id: "bento", label: "Bento Grid", desc: "Multi-panel modular block layout" },
    { id: "compact", label: "Compact Tile", desc: "Horizontal inline resume item" },
    { id: "tech", label: "Cyber JSON File", desc: "Developer IDE styled manifest" }
  ];

  return (
    <div className="min-h-screen bg-[#FFF8E7] font-sans text-[#2D2D2D] selection:bg-[#FFE66D] flex flex-col">
      {/* Neo-Brutalist Header Block matching the design */}
      <header className="p-6 flex flex-col sm:flex-row justify-between items-center bg-white border-b-4 border-[#FF6B6B] gap-4">
        <div id="header-brand-box" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#4ECDC4] rounded-xl flex items-center justify-center text-white font-black text-2xl shadow-[3px_3px_0px_#2D2D2D] border-2 border-[#2D2D2D]">
            P
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight text-[#2D2D2D]">
              PROFILO<span className="text-[#FF6B6B]">GEN</span>
            </h1>
            <p className="text-[10px] font-mono tracking-wider text-stone-500 block -mt-1 uppercase font-bold">
              AI Professional Passport Generator
            </p>
          </div>
        </div>

        {/* Dynamic header indicators */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <button
            id="surprise-header-btn"
            onClick={handleRandomize}
            disabled={isMockLoading}
            className="px-4 py-2 bg-[#FFE66D] hover:bg-[#FFE66D]/90 disabled:opacity-50 active:translate-y-0.5 rounded-full border-2 border-[#2D2D2D] font-bold text-xs shadow-[2px_2px_0px_#2D2D2D] flex items-center gap-1.5 transition-all w-full sm:w-auto justify-center"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>{isMockLoading ? "Rolling..." : "Surprise Me 🎲"}</span>
          </button>
          <div className="px-4 py-2 bg-[#4ECDC4] text-white rounded-full border-2 border-[#2D2D2D] font-black text-xs shadow-[2px_2px_0px_#2D2D2D] whitespace-nowrap">
            Gallery Assets: {profiles.length}
          </div>
        </div>
      </header>

      {/* Main Container Sandbox */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Hand: INPUT ENGINE FORM (5 Cols) */}
        <section className="lg:col-span-5 space-y-6">
          <div className="bg-white border-4 border-[#2D2D2D] rounded-[2rem] p-6 shadow-[8px_8px_0px_#4ECDC4] relative">
            <div className="flex justify-between items-center mb-5 pb-3 border-b border-stone-200">
              <h2 className="text-xl font-black uppercase tracking-wider flex items-center gap-2">
                <span>Configure Profile</span>
              </h2>
              <button 
                onClick={handleResetForm}
                className="text-xs font-mono font-bold uppercase text-stone-500 hover:text-red-500 hover:underline border border-stone-200 hover:border-red-200 px-2.5 py-1 rounded-lg"
              >
                Clear form
              </button>
            </div>

            {/* Dynamic Status Banner Alerts */}
            <AnimatePresence mode="popLayout">
              {errorText && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  exit={{ opacity: 0 }}
                  className="mb-4 p-3.5 bg-red-100 border-2 border-red-500 text-red-800 rounded-xl text-xs font-semibold leading-relaxed"
                >
                  ⚠️ {errorText}
                </motion.div>
              )}
              {successText && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  exit={{ opacity: 0 }}
                  className="mb-4 p-3 bg-green-50 border-2 border-green-500 text-green-800 rounded-xl text-xs font-bold leading-relaxed flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4 text-green-600 shrink-0" />
                  <span>{successText}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmitCard} className="space-y-4">
              
              {/* Primary parameters input block */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="block font-bold text-xs uppercase tracking-wide">Display Fullname</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Nicola Tesla"
                    className="w-full p-3 bg-[#F7F7F7] border-2 border-[#2D2D2D] rounded-xl font-bold text-sm outline-none focus:ring-2 focus:ring-[#FFE66D] transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block font-bold text-xs uppercase tracking-wide">Professional Role / Title</label>
                  <input
                    type="text"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="e.g. Systems Architect"
                    className="w-full p-3 bg-[#F7F7F7] border-2 border-[#2D2D2D] rounded-xl font-semibold text-sm outline-none focus:ring-2 focus:ring-[#FFE66D] transition-all"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block font-bold text-xs uppercase tracking-wide">Avatar Image URL</label>
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full p-2.5 bg-[#F7F7F7] border-2 border-[#2D2D2D] rounded-xl font-mono text-xs outline-none focus:ring-2 focus:ring-[#FFE66D] transition-all"
                  />
                  <div className="flex gap-2 mt-1">
                    <button
                      type="button"
                      onClick={() => setImageUrl("https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80")}
                      className="text-[10px] text-stone-500 hover:text-stone-900 border border-stone-200 px-2 py-0.5 rounded cursor-pointer"
                    >
                      Photo A
                    </button>
                    <button
                      type="button"
                      onClick={() => setImageUrl("https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80")}
                      className="text-[10px] text-stone-500 hover:text-stone-900 border border-stone-200 px-2 py-0.5 rounded cursor-pointer"
                    >
                      Photo B
                    </button>
                    <button
                      type="button"
                      onClick={() => setImageUrl("https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80")}
                      className="text-[10px] text-stone-500 hover:text-stone-900 border border-stone-200 px-2 py-0.5 rounded cursor-pointer"
                    >
                      Photo C
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block font-bold text-xs uppercase tracking-wide">Short Biography</label>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    maxLength={180}
                    rows={3}
                    placeholder="Share what drives you, key values, or unique career experiences..."
                    className="w-full p-3 bg-[#F7F7F7] border-2 border-[#2D2D2D] rounded-xl font-medium text-xs resize-none outline-none focus:ring-2 focus:ring-[#FFE66D] transition-all"
                  />
                  <div className="flex justify-between text-[10px] text-stone-400 font-mono">
                    <span>Write in first or third person</span>
                    <span>{bio.length}/180 chars</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <label className="block font-bold text-xs uppercase tracking-wide text-zinc-900">Skills Assets Matrix</label>
                    <span className="text-[10px] font-mono text-stone-400">Comma separated lists</span>
                  </div>
                  <input
                    type="text"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    placeholder="e.g. React, UX Writing, Cryptography"
                    className="w-full p-2.5 bg-[#F7F7F7] border-2 border-[#2D2D2D] rounded-xl font-mono text-xs outline-none focus:ring-2 focus:ring-[#FFE66D] transition-all"
                  />
                </div>
              </div>

              {/* Theme Settings Preset choices */}
              <div className="space-y-2 pt-2 border-t border-stone-100">
                <label className="block font-bold text-xs uppercase tracking-wide">Select Theme Vibe</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {themePresets.map((t) => (
                    <button
                      key={t.value}
                      type="button"
                      onClick={() => setTheme(t.value)}
                      className={`p-1.5 rounded-lg border-2 text-[9px] font-bold text-center transition-all cursor-pointer flex flex-col items-center justify-between min-h-[46px] ${
                        theme === t.value 
                          ? "border-[#2D2D2D] ring-3 ring-[#FFE66D] scale-105" 
                          : "border-stone-200 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <div className={`w-3.5 h-3.5 rounded-full ${t.bg} ${t.border} border`} />
                      <span className="leading-tight shrink-0 text-stone-800">{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Layout Presentation modes */}
              <div className="space-y-2 pt-2 border-t border-stone-100">
                <label className="block font-bold text-xs uppercase tracking-wide">Design Presentation Layout</label>
                <div className="grid grid-cols-2 gap-2">
                  {layouts.map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => setLayout(l.id)}
                      className={`p-2 rounded-xl text-left border-2 leading-tight transition-all cursor-pointer flex flex-col justify-between ${
                        layout === l.id 
                          ? "bg-[#4ECDC4]/10 border-[#2D2D2D] shadow-[2px_2px_0px_#2D2D2D]" 
                          : "bg-white border-stone-200 hover:border-stone-400"
                      }`}
                    >
                      <span className="font-bold text-xs text-[#2D2D2D] block">{l.label}</span>
                      <span className="text-[9px] text-[#2D2D2D]/70 mt-0.5">{l.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Collapsible social networks fields */}
              <div className="pt-2 border-t border-stone-100 space-y-2">
                <span className="block font-bold text-xs uppercase tracking-wide">Professional Handles</span>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold font-mono text-zinc-500">github.com/...</span>
                    <input
                      type="text"
                      value={github}
                      onChange={(e) => setGithub(e.target.value)}
                      placeholder="username"
                      className="w-full p-2 bg-[#F7F7F7] border border-[#2D2D2D]/60 rounded-lg text-xs"
                    />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold font-mono text-zinc-500">linkedin.com/in/...</span>
                    <input
                      type="text"
                      value={linkedin}
                      onChange={(e) => setLinkedin(e.target.value)}
                      placeholder="username"
                      className="w-full p-2 bg-[#F7F7F7] border border-[#2D2D2D]/60 rounded-lg text-xs"
                    />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold font-mono text-zinc-500">twitter.com/...</span>
                    <input
                      type="text"
                      value={twitter}
                      onChange={(e) => setTwitter(e.target.value)}
                      placeholder="username"
                      className="w-full p-2 bg-[#F7F7F7] border border-[#2D2D2D]/60 rounded-lg text-xs"
                    />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold font-mono text-zinc-500">website link...</span>
                    <input
                      type="text"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="myportfolio.com"
                      className="w-full p-2 bg-[#F7F7F7] border border-[#2D2D2D]/60 rounded-lg text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* Premium toggle checkbox */}
              <div className="pt-3 border-t border-stone-100">
                <label className="flex items-center gap-3 p-3 bg-[#FFE66D]/20 border-2 border-dashed border-[#FFE66D]/60 hover:bg-[#FFE66D]/30 transition-all rounded-xl cursor-pointer">
                  <input
                    type="checkbox"
                    checked={enhanceWithAI}
                    onChange={(e) => setEnhanceWithAI(e.target.checked)}
                    className="w-4.5 h-4.5 rounded border-2 border-[#2D2D2D] checked:bg-[#FF6B6B] focus:ring-0"
                  />
                  <div className="text-left">
                    <div className="flex items-center gap-1.5 font-sans font-black text-xs uppercase text-[#2D2D2D] tracking-wide">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-bounce" />
                      <span>Boost with Gemini AI 🤖</span>
                    </div>
                    <p className="text-[10px] text-stone-600 leading-tight mt-0.5">
                      Engage Gemini-3.5 to rewrite bio elements, build target slogan, and discover perfect related skills matrices.
                    </p>
                  </div>
                </label>
              </div>

              {/* Master Action triggers */}
              <button
                type="submit"
                disabled={isGenerating}
                className="w-full mt-2 py-3.5 bg-[#FF6B6B] hover:bg-[#ff5555] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none text-white font-black text-md rounded-2xl border-4 border-[#2D2D2D] shadow-[4px_4px_0px_#2D2D2D] transition-all uppercase tracking-widest disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
              >
                {isGenerating ? (
                  <>
                    <span className="animate-spin inline-block w-4 h-4 border-2 border-white rounded-full border-t-transparent" />
                    <span>Processing details...</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5 stroke-[3]" />
                    <span>Generate Vibe Card</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Quick Notice bottom alert */}
          <div className="bg-[#FFE66D] border-4 border-[#2D2D2D] rounded-[1.5rem] p-4 flex items-start gap-3 shadow-[4px_4px_0px_#2D2D2D]">
            <div className="bg-white p-1.5 rounded-lg border-2 border-[#2D2D2D] shrink-0">
              <Info className="w-4 h-4 text-[#2D2D2D]" />
            </div>
            <div className="text-left text-xs font-bold leading-tight uppercase text-[#2D2D2D] space-y-1">
              <p>Storable sandbox active</p>
              <p className="font-medium text-[10px] text-stone-600 normal-case leading-relaxed">
                Cards are generated in the Node backend and stored in-memory. They can be compared in real-time or loaded for further manual refinements.
              </p>
            </div>
          </div>
        </section>

        {/* Right Hand: THE LIVE RENDERING PREVIEW PANEL (7 Cols) */}
        <section className="lg:col-span-7 space-y-6 flex flex-col">
          
          {/* Active Preset Preview Frame with dot background */}
          <div className="bg-white border-4 border-[#2D2D2D] rounded-[2rem] p-4 md:p-8 relative min-h-[480px] flex items-center justify-center overflow-hidden shadow-[8px_8px_0px_#2D2D2D]">
            {/* Grid background specified in instructions */}
            <div 
              className="absolute inset-0 opacity-10 pointer-events-none" 
              style={{
                backgroundImage: "radial-gradient(#2D2D2D 2px, transparent 2px)",
                backgroundSize: "24px 24px"
              }}
            />

            {/* Corner sticker badge */}
            <div className="absolute -top-3 -right-3 w-16 h-16 bg-[#FFE66D] rounded-full border-4 border-[#2D2D2D] flex items-center justify-center rotate-12 shadow-[3px_3px_0px_#2D2D2D] select-none z-20">
              <span className="font-extrabold text-[#2D2D2D] text-xs">READY</span>
            </div>

            {/* Absolute layout preview feedback header */}
            <div className="absolute top-4 left-4 bg-zinc-100 hover:bg-zinc-200 border-2 border-[#2D2D2D] px-2.5 py-1 rounded-lg text-[9px] font-mono font-bold tracking-widest text-[#2D2D2D] shadow-[1px_1px_0px_#2D2D2D] uppercase shrink-0">
              ⚡ LIVE PREVIEW
            </div>

            {/* Render Target */}
            <div className="z-10 w-full mt-6 py-2 px-1">
              <ProfileCard 
                profile={selectedPreview && selectedPreview.id !== "live-preview-id" ? selectedPreview : currentLiveState} 
                isGenerating={isGenerating} 
              />
            </div>
          </div>

          {/* Extra utility menu - details of loaded target */}
          <div className="bg-white border-4 border-[#2D2D2D] rounded-[1.5rem] p-4 shadow-[3px_3px_0px_#2D2D2D] flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold uppercase transition-all">
            <div className="flex items-center gap-3">
              <div className="bg-stone-100 p-2 border-2 border-[#2D2D2D] rounded-xl shrink-0">
                <Laptop className="w-5 h-5" />
              </div>
              <div className="text-left w-full">
                <p className="text-stone-400 font-mono text-[9px]">ACTIVE PREVIEW SELECTION</p>
                <div className="text-sm font-black text-[#2D2D2D] font-sans flex items-center gap-1.5 leading-snug">
                  {selectedPreview ? (
                    <>
                      <span>{selectedPreview.name}</span>
                      <span className="text-[10px] px-2 py-0.2 select-none font-mono bg-[#4ECDC4]/20 rounded border border-[#4ECDC4]/60 text-emerald-800 shrink-0 font-bold uppercase">
                        Stored Card
                      </span>
                    </>
                  ) : (
                    <>
                      <span>Editing: {name || "Rivers"}</span>
                      <span className="text-[10px] px-2 py-0.2 select-none font-mono bg-[#FFE66D]/20 rounded border border-[#FFE66D]/80 text-[#2D2D2D] shrink-0 font-bold uppercase">
                        Draft Profile
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Preview controls */}
            {selectedPreview && (
              <button
                onClick={() => setSelectedPreview(null)}
                className="px-3.5 py-1.5 bg-stone-100 hover:bg-zinc-200 text-stone-800 border-2 border-[#2D2D2D] rounded-xl shadow-[2px_2px_0px_#2D2D2D] hover:translate-y-[-1px] transition-all cursor-pointer font-bold text-[10px]"
              >
                Switch to Live Draft
              </button>
            )}
          </div>
        </section>
      </main>

      {/* Gallery Shelf section (Showcases everything) */}
      <section className="bg-white border-t-4 border-[#2D2D2D] mt-12 py-12 px-4 md:px-8 flex-1">
        <div className="max-w-7xl w-full mx-auto">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 border-b-4 border-stone-100 pb-5">
            <div className="text-left">
              <h2 className="text-2xl font-black uppercase tracking-tight text-[#2D2D2D]">
                Stored Card Gallery index
              </h2>
              <p className="text-xs text-stone-500 font-mono font-semibold uppercase tracking-wider block mt-0.5">
                Saved sandbox cards. Click any card to edit, compare layout styles, or delete from storage.
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={loadProfiles}
                className="px-4 py-2 bg-stone-100 hover:bg-stone-200 font-bold text-xs font-mono border-2 border-[#2D2D2D] rounded-xl shadow-[2px_2px_0px_#2D2D2D] flex items-center gap-1 cursor-pointer transition-all uppercase"
              >
                Reload State Database
              </button>
            </div>
          </div>

          {/* Sync status / Empty states */}
          {isLoading ? (
            <div className="text-center py-16 space-y-4">
              <span className="animate-spin inline-block w-8 h-8 border-4 border-[#FF6B6B] rounded-full border-t-transparent" />
              <p className="font-bold text-stone-500 font-mono text-sm uppercase">Reindexing stored profiles...</p>
            </div>
          ) : profiles.length === 0 ? (
            <div className="text-center py-12 bg-[#FFF8E7]/40 rounded-[2.5rem] border-4 border-dashed border-stone-200 p-8 max-w-xl mx-auto">
              <p className="font-extrabold text-stone-700 text-lg uppercase mb-2">The passport gallery is empty!</p>
              <p className="text-xs text-zinc-500 italic max-w-sm mx-auto leading-relaxed mb-6">
                Fill the configuration form, toggle standard or dynamic layouts, click generate, and see your customized smart professional identity appear here.
              </p>
              <button
                onClick={handleRandomize}
                className="px-5 py-2.5 bg-[#FFE66D] hover:bg-[#FFE66D]/90 rounded-xl border-2 border-[#2D2D2D] font-bold text-xs uppercase shadow-[2px_2px_0px_#2D2D2D] cursor-pointer"
              >
                💡 Insert Seed Mock Blueprint
              </button>
            </div>
          ) : (
            /* Profiles list */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {profiles.map((p) => {
                // Determine card outline based on active editing selection
                const isEditingThis = selectedPreview?.id === p.id;
                
                return (
                  <div
                    key={p.id}
                    onClick={() => handleSelectToEdit(p)}
                    className={`bg-white border-2 hover:border-black rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between cursor-pointer text-left transition-all relative ${
                      isEditingThis 
                        ? "border-[#FF6B6B] ring-3 ring-[#FFE66D] scale-[1.02] shadow-sm" 
                        : "border-[#2D2D2D]/60 hover:shadow-md"
                    }`}
                  >
                    {/* Tiny visual representation avatar */}
                    <img
                      src={p.imageUrl}
                      alt=""
                      className="w-12 h-12 rounded-xl object-cover shrink-0 border border-[#2D2D2D]/20"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(p.name)}`;
                      }}
                    />

                    <div className="flex-1 min-w-0">
                      <h4 className="font-black text-sm text-[#2D2D2D] truncate block font-sans leading-tight">
                        {p.name}
                      </h4>
                      <p className="text-[11px] font-mono text-[#FF6B6B] font-bold tracking-tight truncate block leading-snug">
                        {p.jobTitle}
                      </p>
                      <div className="flex gap-1.5 mt-1.5 flex-wrap">
                        <span className="text-[9px] font-mono font-bold bg-stone-100 text-[#2D2D2D]/90 border border-[#2D2D2D]/20 px-1.5 py-0.1 select-none rounded uppercase">
                          {p.layout}
                        </span>
                        {p.aiEnhanced && (
                          <span className="text-[9px] font-mono font-bold bg-indigo-100 text-indigo-700 border border-indigo-200 px-1.5 py-0.1 select-none rounded flex items-center gap-0.5 uppercase">
                            <Sparkles className="w-2 h-2 text-indigo-500" />
                            AI Refined
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Discard delete action */}
                    <div className="flex flex-row md:flex-col gap-2 items-center justify-end shrink-0 w-full md:w-auto mt-2 md:mt-0 pt-2 md:pt-0 border-t md:border-t-0 md:border-l border-stone-100 pl-0 md:pl-3">
                      <button
                        onClick={(e) => handleDeleteCard(p.id, e)}
                        title="Delete Card"
                        className="p-1.5 hover:bg-red-50 text-stone-400 hover:text-red-500 rounded-lg border border-stone-200 hover:border-red-200 transition-all cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4 shrink-0" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Humble Footer info details */}
      <footer className="mt-auto p-8 bg-[#2D2D2D] text-white/55 border-t-4 border-[#2D2D2D] text-center text-xs font-mono space-y-2">
        <p className="font-bold tracking-widest text-[#FFE66D]/90 uppercase">
          PROFILO-GEN • VIBRANT POWER WORKSPACE
        </p>
        <p className="max-w-md mx-auto text-stone-400 leading-snug">
          Designed with Neo-Brutalist flat shadows, robust grid borders, bold hand-crafted display layouts, and live full-stack state handling. 
        </p>
        <p className="text-stone-400 text-[10px]">
          Google AI Studio Build Environment • © {new Date().getFullYear()} Active Core sandbox Node runtime.
        </p>
      </footer>
    </div>
  );
}
