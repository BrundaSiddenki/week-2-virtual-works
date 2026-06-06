import { Github, Twitter, Linkedin, Globe, Sparkles, Code2, Award, Eye } from "lucide-react";
import { motion } from "motion/react";
import type { ProfileData } from "../types";

interface ProfileCardProps {
  profile: ProfileData;
  isGenerating?: boolean;
}

export default function ProfileCard({ profile, isGenerating = false }: ProfileCardProps) {
  const {
    name,
    jobTitle,
    bio,
    imageUrl,
    skills = [],
    theme = "modern-slate",
    layout = "standard",
    socials = {},
    aiEnhanced = false,
    aiSlogan,
    aiBadge,
    aiSkillsSuggested = [],
    aiVibeDescription
  } = profile;

  // Theme presets classes
  const themeStyles = {
    "modern-slate": {
      cardBg: "bg-slate-900 border border-slate-700/60 text-slate-100",
      accentText: "text-slate-300",
      highlightText: "text-sky-400",
      pillBg: "bg-slate-800/80 border border-slate-700 text-slate-300 hover:border-slate-600",
      gradientBar: "from-sky-500 via-indigo-500 to-pink-500",
      buttonBg: "bg-indigo-600 hover:bg-indigo-700 text-white",
      iconBg: "bg-slate-800 border border-slate-700 text-slate-300 hover:text-sky-400",
    },
    "emerald-glow": {
      cardBg: "bg-zinc-950 border border-emerald-500/30 text-zinc-100",
      accentText: "text-zinc-300",
      highlightText: "text-emerald-400",
      pillBg: "bg-emerald-950/40 border border-emerald-900/60 text-emerald-300 hover:border-emerald-800",
      gradientBar: "from-emerald-400 via-teal-500 to-cyan-500",
      buttonBg: "bg-emerald-600 hover:bg-emerald-700 text-black font-semibold",
      iconBg: "bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-emerald-400",
    },
    "cyber-neon": {
      cardBg: "bg-[#0b031d] border border-fuchsia-500/40 text-fuchsia-100 shadow-[0_0_20px_rgba(217,70,239,0.15)]",
      accentText: "text-purple-200",
      highlightText: "text-fuchsia-400 shadow-[0_0_8px_rgba(217,70,239,0.5)]",
      pillBg: "bg-fuchsia-950/50 border border-fuchsia-500/30 text-fuchsia-300 hover:bg-fuchsia-900/60",
      gradientBar: "from-pink-500 via-fuchsia-500 to-purple-600 animate-pulse",
      buttonBg: "bg-fuchsia-600 hover:bg-fuchsia-700 text-white",
      iconBg: "bg-[#140b28] border border-purple-900 text-purple-200 hover:text-fuchsia-400 hover:border-fuchsia-400",
    },
    "amber-retro": {
      cardBg: "bg-stone-900 border border-amber-500/40 text-stone-100",
      accentText: "text-stone-300",
      highlightText: "text-amber-400",
      pillBg: "bg-stone-800/80 border border-stone-700 text-amber-300/90 font-mono",
      gradientBar: "from-amber-500 via-orange-600 to-red-700",
      buttonBg: "bg-amber-600 hover:bg-amber-700 text-black font-semibold",
      iconBg: "bg-stone-800 border border-stone-700 text-stone-200 hover:text-amber-400",
    },
    "royal-viol": {
      cardBg: "bg-stone-950 border border-violet-500/30 text-violet-50 shadow-md",
      accentText: "text-stone-300",
      highlightText: "text-violet-400",
      pillBg: "bg-violet-950/40 border border-violet-800/40 text-violet-300",
      gradientBar: "from-violet-500 via-fuchsia-500 to-indigo-600",
      buttonBg: "bg-violet-600 hover:bg-violet-700 text-white",
      iconBg: "bg-stone-900 border border-stone-800 text-stone-300 hover:text-violet-300",
    },
    "sunset-blaze": {
      cardBg: "bg-zinc-900 border border-rose-500/30 text-rose-50",
      accentText: "text-zinc-300",
      highlightText: "text-rose-400",
      pillBg: "bg-rose-950/30 border border-rose-900/50 text-rose-300",
      gradientBar: "from-amber-400 via-red-500 to-rose-600",
      buttonBg: "bg-rose-600 hover:bg-rose-700 text-white",
      iconBg: "bg-zinc-800 border border-zinc-700 text-zinc-300 hover:text-rose-300",
    },
    "vibrant-neo": {
      cardBg: "bg-white border-4 border-[#2D2D2D] text-[#2D2D2D] shadow-[8px_8px_0px_#FF6B6B]",
      accentText: "text-[#2D2D2D]/80 font-medium",
      highlightText: "text-[#FF6B6B] font-extrabold",
      pillBg: "bg-[#4ECDC4]/20 border-2 border-[#2D2D2D] text-[#2D2D2D] font-black font-sans shadow-[2px_2px_0px_#2D2D2D]",
      gradientBar: "from-[#FF6B6B] via-[#4ECDC4] to-[#FFE66D]",
      buttonBg: "bg-[#FFE66D] hover:bg-[#FFE66D]/90 text-[#2D2D2D] font-extrabold border-2 border-[#2D2D2D] shadow-[2px_2px_0px_#2D2D2D]",
      iconBg: "bg-[#FFE66D] border-2 border-[#2D2D2D] text-[#2D2D2D] hover:bg-[#FF6B6B] hover:text-white transition-all shadow-[2px_2px_0px_#2D2D2D] hover:-translate-y-[1px]",
    },
  };

  const activeTheme = themeStyles[theme] || themeStyles["modern-slate"];

  // Loading Overlay
  if (isGenerating) {
    return (
      <div className="flex flex-col items-center justify-center p-12 min-h-[460px] bg-slate-900/60 rounded-3xl border border-slate-800 backdrop-blur-md">
        <div className="relative flex items-center justify-center w-20 h-20 mb-6">
          <motion.div
            className="absolute rounded-full w-full h-full border-4 border-dashed border-indigo-400"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
          ></motion.div>
          <motion.div
            className="absolute w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center"
            animate={{ scale: [0.9, 1.1, 0.9] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <Sparkles className="w-6 h-6 text-indigo-400" />
          </motion.div>
        </div>
        <p className="text-white text-lg font-medium">Summoning Gemini AI...</p>
        <p className="text-slate-400 text-sm mt-2 text-center max-w-xs">
          Refining professional wording, compiling skills matrix, and applying themes in the backend.
        </p>
      </div>
    );
  }

  // Social Links Renderer
  const renderSocials = () => {
    const hasSocials = Object.values(socials).some(Boolean);
    if (!hasSocials) return null;

    return (
      <div className="flex items-center gap-2.5 mt-4">
        {socials.github && (
          <a
            id="social-github-btn"
            href={socials.github.startsWith("http") ? socials.github : `https://${socials.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-9 h-9 flex items-center justify-center rounded-xl transition-all ${activeTheme.iconBg}`}
          >
            <Github className="w-4 h-4" />
          </a>
        )}
        {socials.linkedin && (
          <a
            id="social-linkedin-btn"
            href={socials.linkedin.startsWith("http") ? socials.linkedin : `https://${socials.linkedin}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-9 h-9 flex items-center justify-center rounded-xl transition-all ${activeTheme.iconBg}`}
          >
            <Linkedin className="w-4 h-4" />
          </a>
        )}
        {socials.twitter && (
          <a
            id="social-twitter-btn"
            href={socials.twitter.startsWith("http") ? socials.twitter : `https://${socials.twitter}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-9 h-9 flex items-center justify-center rounded-xl transition-all ${activeTheme.iconBg}`}
          >
            <Twitter className="w-4 h-4" />
          </a>
        )}
        {socials.website && (
          <a
            id="social-website-btn"
            href={socials.website.startsWith("http") ? socials.website : `https://${socials.website}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-9 h-9 flex items-center justify-center rounded-xl transition-all ${activeTheme.iconBg}`}
          >
            <Globe className="w-4 h-4" />
          </a>
        )}
      </div>
    );
  };

  // Rendering based on selected Layout
  switch (layout) {
    case "bento":
      return (
        <motion.div
          layout
          id="profile-card-bento"
          className={`rounded-3xl p-6 relative overflow-hidden flex flex-col gap-4 max-w-2xl mx-auto shadow-xl ${activeTheme.cardBg}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Top Decorative bar */}
          <div className={`h-1.5 w-full bg-gradient-to-r absolute top-0 left-0 ${activeTheme.gradientBar}`} />

          {/* AI Banner Badge */}
          {aiEnhanced && (
            <div className="absolute top-4 right-4 flex items-center gap-1 bg-indigo-500/20 border border-indigo-400/40 px-2.5 py-1 rounded-full text-xs text-indigo-300 font-medium font-mono">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
              <span>AI ENHANCED</span>
            </div>
          )}

          {/* Bento Sub-grids */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mt-2">
            {/* Left Block: Bio & Avatar */}
            <div className={`md:col-span-7 p-5 rounded-2xl flex flex-col justify-between ${theme === 'vibrant-neo' ? 'bg-[#F7F7F7] border border-[#2D2D2D]/20' : 'bg-black/20 border border-white/5'}`}>
              <div className="flex gap-4 items-start">
                <img
                  src={imageUrl}
                  alt={name}
                  className={`w-16 h-16 rounded-2xl object-cover shadow-md border ${theme === 'vibrant-neo' ? 'border-[#2D2D2D]/20' : 'border-white/10'}`}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`;
                  }}
                />
                <div>
                  <h3 className={`font-sans font-bold text-lg md:text-xl tracking-tight leading-tight ${theme === 'vibrant-neo' ? 'text-[#2D2D2D]' : 'text-white'}`}>{name}</h3>
                  <p className={`text-xs font-medium md:text-sm ${activeTheme.highlightText}`}>{jobTitle}</p>
                </div>
              </div>
              <p className={`text-xs md:text-sm mt-4 leading-relaxed font-sans ${theme === 'vibrant-neo' ? 'text-[#2D2D2D]/85' : 'text-slate-300'}`}>{bio}</p>
            </div>

            {/* Right Block: Slogan Elevator pitch & Archetype */}
            <div className={`md:col-span-5 p-5 rounded-2xl flex flex-col justify-between min-h-[140px] ${theme === 'vibrant-neo' ? 'bg-[#F7F7F7] border border-[#2D2D2D]/20' : 'bg-black/20 border border-white/5'}`}>
              <div>
                <span className={`text-[10px] font-mono tracking-widest block uppercase mb-1 ${theme === 'vibrant-neo' ? 'text-stone-500 font-bold' : 'text-[#94a3b8]'}`}>
                  CORE OUTLOOK
                </span>
                <p className={`text-sm md:text-md italic font-medium leading-snug ${theme === 'vibrant-neo' ? 'text-[#2D2D2D]/90' : 'text-white/90'}`}>
                  "{aiSlogan || `Empowering digital products through craft, dedication, and robust values.`}"
                </p>
              </div>

              {aiBadge && (
                <div className={`mt-3 flex items-center gap-1.5 px-2.5 py-1 rounded-lg self-start ${theme === 'vibrant-neo' ? 'bg-[#FFE66D]/10 border border-[#2D2D2D]/20' : 'bg-white/5 border border-white/10'}`}>
                  <Award className="w-4 h-4 text-amber-500 animate-pulse" />
                  <span className={`text-[11px] font-mono font-semibold ${theme === 'vibrant-neo' ? 'text-[#2D2D2D]' : 'text-stone-200'}`}>{aiBadge}</span>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Lower-Left Block: Social Contacts */}
            <div className={`md:col-span-4 p-4 rounded-2xl flex flex-col justify-between ${theme === 'vibrant-neo' ? 'bg-[#F7F7F7] border border-[#2D2D2D]/20' : 'bg-black/20 border border-white/5'}`}>
              <span className={`text-[10px] font-mono tracking-widest uppercase ${theme === 'vibrant-neo' ? 'text-stone-500 font-bold' : 'text-slate-400'}`}>CHANNELS</span>
              {renderSocials() ? renderSocials() : <div className="text-xs text-slate-400 italic mt-3">No networks active</div>}
            </div>

            {/* Lower-Right Block: Combined Skills Chips */}
            <div className={`md:col-span-8 p-4 rounded-2xl flex flex-col justify-between ${theme === 'vibrant-neo' ? 'bg-[#F7F7F7] border border-[#2D2D2D]/20' : 'bg-black/20 border border-white/5'}`}>
              <span className={`text-[10px] font-mono tracking-widest uppercase mb-2 block ${theme === 'vibrant-neo' ? 'text-stone-500 font-bold' : 'text-slate-400'}`}>
                SKILLS MATRIX & RECOMMENDATIONS
              </span>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {skills.map((skill, index) => (
                  <span key={index} className={`text-[11px] px-2.5 py-0.5 rounded-lg font-medium uppercase font-mono ${activeTheme.pillBg}`}>
                    {skill}
                  </span>
                ))}
                {aiSkillsSuggested && aiSkillsSuggested.map((aiSkill, index) => (
                  <span
                    key={`ai-${index}`}
                    className={`text-[11px] px-2.5 py-0.5 rounded-lg font-medium uppercase font-mono flex items-center gap-0.5 ${theme === 'vibrant-neo' ? 'bg-[#FFE66D]/40 border-2 border-[#2D2D2D] text-[#2D2D2D] shadow-[1px_1px_0px_#2D2D2D]' : 'bg-indigo-950/40 border border-indigo-500/20 text-indigo-300'}`}
                    title="AI Suggested"
                  >
                    <Sparkles className="w-2.5 h-2.5 text-indigo-400" />
                    {aiSkill}
                  </span>
                ))}
                {skills.length === 0 && aiSkillsSuggested.length === 0 && (
                  <span className="text-xs text-slate-400 italic">No skills listed yet</span>
                )}
              </div>
            </div>
          </div>

          {aiVibeDescription && (
            <div className={`p-3 rounded-xl mt-1 text-[11px] font-mono text-center flex items-center justify-center gap-1.5 ${theme === 'vibrant-neo' ? 'bg-[#4ECDC4]/10 border border-[#2D2D2D]/20 text-[#2D2D2D]/90' : 'bg-indigo-950/20 border border-indigo-900/40 text-slate-300'}`}>
              <Code2 className="w-3.5 h-3.5 text-[#FF6B6B] shrink-0" />
              <span>{aiVibeDescription}</span>
            </div>
          )}
        </motion.div>
      );

    case "compact":
      return (
        <motion.div
          layout
          id="profile-card-compact"
          className={`rounded-2xl p-5 relative overflow-hidden flex flex-col md:flex-row gap-5 items-center max-w-xl mx-auto shadow-lg ${activeTheme.cardBg}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Neon vertical/horizontal gradient bar */}
          <div className={`h-full w-1.5 bg-gradient-to-b absolute left-0 top-0 hidden md:block ${activeTheme.gradientBar}`} />
          <div className={`h-1.5 w-full bg-gradient-to-r absolute top-0 left-0 md:hidden ${activeTheme.gradientBar}`} />

          <img
            src={imageUrl}
            alt={name}
            className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-2 border-white/10 shadow-md shrink-0"
            referrerPolicy="no-referrer"
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`;
            }}
          />

          <div className="flex-1 space-y-2 text-center md:text-left min-w-0">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-1">
              <div>
                <p className="text-[11px] font-mono text-indigo-400 font-bold tracking-wider uppercase flex items-center justify-center md:justify-start gap-1">
                  {aiBadge && <Award className="w-3 h-3 text-amber-400" />}
                  {aiBadge || "Profile Member"}
                </p>
                <h3 className="font-sans font-extrabold text-xl leading-tight text-white">{name}</h3>
                <p className={`text-xs md:text-sm leading-none font-medium mt-0.5 ${activeTheme.highlightText}`}>{jobTitle}</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 md:pr-4 leading-relaxed line-clamp-3">{bio}</p>

            {aiSlogan && (
              <p className="text-xs opacity-85 underline decoration-indigo-500/40 underline-offset-4 italic text-slate-200">
                "{aiSlogan}"
              </p>
            )}

            {/* Social Icons inside line-level */}
            <div className="flex items-center justify-center md:justify-start gap-2.5 mt-1 pt-1">
              {renderSocials()}
            </div>
          </div>

          <div className="w-full md:w-28 shrink-0 flex flex-wrap md:flex-col gap-1 md:border-l border-white/5 md:pl-4 pt-3 md:pt-0">
            <p className="text-[9px] font-mono text-[#94a3b8] uppercase tracking-wider block w-full mb-1">Tags</p>
            {skills.slice(0, 4).map((skill, index) => (
              <span key={index} className={`text-[10px] px-2 py-0.5 rounded font-mono block text-center ${activeTheme.pillBg}`}>
                {skill.slice(0, 12)}
              </span>
            ))}
            {skills.length === 0 && (
              <span className="text-[10px] text-slate-500 italic">None</span>
            )}
          </div>
        </motion.div>
      );

    case "tech":
      // Coding layout
      return (
        <motion.div
          layout
          id="profile-card-tech"
          className={`rounded-xl p-0.5 font-mono text-xs overflow-hidden max-w-2xl mx-auto shadow-2xl relative ${activeTheme.cardBg}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Window Frame header */}
          <div className="bg-[#18181b] p-2 flex items-center justify-between border-b border-white/5 select-none rounded-t-lg">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
              <span className="text-[10px] text-zinc-500 font-mono ml-2">profile_card.json</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[10px] bg-zinc-800 text-zinc-300 px-2 py-0.5 rounded">JSON</span>
            </div>
          </div>

          {/* Code panel workspace with line numbers */}
          <div className="p-4 grid grid-cols-12 gap-3 min-h-[300px]">
            {/* Left line list */}
            <div className="col-span-1 border-r border-zinc-800 text-zinc-600 text-right pr-2 text-[10px] select-none leading-relaxed space-y-1 font-mono">
              <div>01</div>
              <div>02</div>
              <div>03</div>
              <div>04</div>
              <div>05</div>
              <div>06</div>
              <div>07</div>
              <div>08</div>
              <div>09</div>
              <div>10</div>
              <div>11</div>
              <div>12</div>
              <div>13</div>
              <div>14</div>
              <div>15</div>
            </div>

            {/* Right JSON presentation */}
            <div className="col-span-11 space-y-1 overflow-x-auto select-all leading-relaxed">
              <div className="text-zinc-400">{"{"}</div>
              <div className="pl-4">
                <span className="text-pink-400">id</span>: <span className={`${activeTheme.highlightText}`}>"{profile.id || 'new-profile'}"</span>,
              </div>
              <div className="pl-4">
                <span className="text-pink-400">fullname</span>: <span className="text-emerald-300">"{name}"</span>,
              </div>
              <div className="pl-4 font-bold">
                <span className="text-pink-400">role</span>: <span className="text-sky-300">"{jobTitle}"</span>,
              </div>
              <div className="pl-4">
                <span className="text-pink-400">biography</span>: <span className="text-yellow-100/90 leading-tight">"{bio}"</span>,
              </div>
              <div className="pl-4">
                <span className="text-pink-400">avatar_source</span>: <span className="text-amber-500 shrink-0">"{imageUrl.substring(0, 48)}..."</span>,
              </div>

              {/* Skills block */}
              <div className="pl-4">
                <span className="text-pink-400">proven_skills</span>: [
                <div className="pl-4 flex flex-wrap gap-1 my-0.5">
                  {skills.map((s, i) => (
                    <span key={i} className="text-cyan-300">"{s}"{i < skills.length - 1 ? "," : ""}</span>
                  ))}
                </div>
                ],
              </div>

              {/* AI parameters if active */}
              {aiEnhanced && (
                <>
                  <div className="pl-4 text-violet-400">
                    <span className="text-pink-400">ai_slogan</span>: <span className="text-violet-300 italic">"{aiSlogan}"</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-pink-400">ai_badge</span>: <span className="text-amber-400">"{aiBadge}"</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-pink-400">ai_metadata_suggests</span>: [
                    <div className="pl-4 flex gap-1 text-slate-400">
                      {aiSkillsSuggested && aiSkillsSuggested.map((as, i) => (
                        <span key={i}>"{as}"{i < aiSkillsSuggested.length - 1 ? "," : ""}</span>
                      ))}
                    </div>
                    ],
                  </div>
                </>
              )}

              {/* Contacts rendered compact */}
              <div className="pl-4">
                <span className="text-pink-400">active_socials</span>: {"{"}
                <div className="pl-4 text-[10px] space-y-0.5 text-zinc-400">
                  {socials.github && <div>github: <span className="text-rose-400">"{socials.github}"</span>,</div>}
                  {socials.linkedin && <div>linkedin: <span className="text-rose-400">"{socials.linkedin}"</span>,</div>}
                  {socials.twitter && <div>twitter: <span className="text-rose-400">"{socials.twitter}"</span>,</div>}
                </div>
                {"}"}
              </div>

              <div className="text-zinc-400">{"}"}</div>

              {/* Quick interactive drawer button in tech layout */}
              <div className="mt-4 pt-3 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-black/15 p-2 rounded-lg">
                <div className="flex items-center gap-3">
                  <img src={imageUrl} alt="" className="w-8 h-8 rounded-lg object-cover" />
                  <div>
                    <p className="text-[10px] text-zinc-400">VISUAL RENDER LINK</p>
                    <p className="text-[9px] text-[#22c55e] flex items-center gap-1">● READY TO DEPLOY</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {renderSocials()}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      );

    case "standard":
    default:
      return (
        <motion.div
          layout
          id="profile-card-standard"
          className={`rounded-3xl p-6 relative overflow-hidden flex flex-col items-center text-center max-w-md mx-auto shadow-xl ${activeTheme.cardBg}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Top Decorative bar */}
          <div className={`h-1.5 w-full bg-gradient-to-r absolute top-0 left-0 ${activeTheme.gradientBar}`} />

          {/* AI Banner Badge */}
          {aiEnhanced && (
            <div className="absolute top-4 right-4 flex items-center gap-1 bg-indigo-500/20 border border-indigo-400/30 px-2.5 py-1 rounded-full text-xs text-indigo-300 font-medium font-mono">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
              <span>AI ENHANCED</span>
            </div>
          )}

          <div className="relative mt-4 animate-bounce-subtle">
            <div className={`absolute -inset-1 rounded-full bg-gradient-to-tr opacity-50 blur-sm ${activeTheme.gradientBar}`} />
            <img
              src={imageUrl}
              alt={name}
              className={`relative w-28 h-28 rounded-full object-cover shadow-2xl border-4 ${theme === 'vibrant-neo' ? 'border-[#2D2D2D]' : 'border-slate-900'}`}
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`;
              }}
            />
            {aiBadge && (
              <span className={`absolute -bottom-2 left-1/2 -translate-x-1/2 text-[9px] px-2.5 py-0.5 rounded-full font-mono font-bold whitespace-nowrap uppercase shadow-md border-2 ${theme === 'vibrant-neo' ? 'bg-[#FFE66D] text-[#2D2D2D] border-[#2D2D2D]' : 'bg-zinc-950 text-amber-400 border-amber-400/40'}`}>
                {aiBadge}
              </span>
            )}
          </div>

          <div className="mt-5 space-y-1 max-w-xs">
            <h3 className="font-sans font-extrabold text-2xl tracking-tight text-white leading-tight">{name}</h3>
            <p className={`text-xs md:text-sm font-semibold tracking-wider uppercase font-mono ${activeTheme.highlightText}`}>
              {jobTitle}
            </p>
          </div>

          {aiSlogan && (
            <p className="text-xs text-[#94a3b8] italic mt-3 px-4 max-w-sm border-t border-b border-white/5 py-2">
              "{aiSlogan}"
            </p>
          )}

          <p className="mt-3.5 text-xs md:text-sm text-slate-300 leading-relaxed font-sans px-2">
            {bio}
          </p>

          {/* Skills Area */}
          <div className="w-full mt-4">
            <p className="text-[9px] uppercase font-mono tracking-widest text-[#64748b] mb-2 font-bold">Skills Inventory</p>
            <div className="flex flex-wrap justify-center gap-1.5 max-w-xs mx-auto">
              {skills.map((skill, index) => (
                <span key={index} className={`text-[10px] px-2.5 py-0.5 rounded-md font-mono ${activeTheme.pillBg}`}>
                  {skill}
                </span>
              ))}
              {aiSkillsSuggested && aiSkillsSuggested.map((aiSkill, index) => (
                <span
                  key={`ai-${index}`}
                  className="text-[10px] px-2.5 py-0.5 rounded-md font-mono bg-indigo-950/40 border border-indigo-500/20 text-indigo-300 flex items-center gap-0.5"
                  title="AI Suggested"
                >
                  <Sparkles className="w-2.5 h-2.5 text-indigo-400" />
                  {aiSkill}
                </span>
              ))}
              {skills.length === 0 && aiSkillsSuggested.length === 0 && (
                <span className="text-xs text-slate-500 italic">No skills listed yet</span>
              )}
            </div>
          </div>

          {/* Social icons */}
          <div className="mt-5 pt-3 border-t border-white/5 w-full flex justify-center">
            {renderSocials()}
          </div>

          {aiVibeDescription && (
            <p className="mt-4 text-[10px] text-indigo-300 bg-indigo-950/30 px-3 py-1.5 rounded-xl border border-indigo-500/10 w-full font-mono">
              ✨ {aiVibeDescription}
            </p>
          )}
        </motion.div>
      );
  }
}
