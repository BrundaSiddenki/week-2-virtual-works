import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Pre-populate with two beautiful legacy profiles to show layout features out of the box
const profiles = [
  {
    id: "ada-lovelace-1",
    name: "Ada Lovelace",
    jobTitle: "First Computer Programmer",
    bio: "Analyst and mathematician, chief notes writer for the Analytical Engine. Passionate about exploring the relation between calculation and creative expression.",
    imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80",
    skills: ["Babbage Engine", "Algorithm Design", "Mathematical Modeling", "Poetical Science"],
    theme: "royal-viol",
    layout: "bento",
    socials: {
      github: "https://github.com",
      website: "https://wikipedia.org/wiki/Ada_Lovelace",
      linkedin: "https://linkedin.com"
    },
    aiEnhanced: true,
    aiSlogan: "Weaving algebraic patterns in the loom of logical thoughts.",
    aiBadge: "Poetical Scientist",
    aiSkillsSuggested: ["Analytical Engine Instruction", "Visionary Logic"],
    aiVibeDescription: "A historical visionary bridging rigorous science and elegant intuition.",
    createdAt: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: "alan-turing-2",
    name: "Alan Turing",
    jobTitle: "Cryptanalyst & Logician",
    bio: "Pioneered computational science & general machine concepts. Led the cryptanalytic effort at Bletchley Park, decoding complex ciphers under immense pressure.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80",
    skills: ["Cryptanalysis", "Formal Logic", "Turing Machines", "Probability Theory"],
    theme: "cyber-neon",
    layout: "tech",
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    },
    aiEnhanced: true,
    aiSlogan: "Unlocking machine potential to define the digital age.",
    aiBadge: "Logical Architect",
    aiSkillsSuggested: ["Enigma Decoding", "Machine Learning Foundation", "Cyber Defence"],
    aiVibeDescription: "A sharp logic powerhouse who formulated the mathematical foundation of computer intelligence.",
    createdAt: new Date(Date.now() - 1800000).toISOString()
  }
];

// Helper to get Gemini client
function getGenAI(): GoogleGenAI | null {
  const key = process.env.GEMINI_API_KEY;
  if (!key || key === "MY_GEMINI_API_KEY" || key.trim() === "") {
    return null;
  }
  return new GoogleGenAI({
    apiKey: key,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// Get all profiles
app.get("/api/profiles", (req, res) => {
  res.json(profiles);
});

// Delete profile
app.delete("/api/profiles/:id", (req, res) => {
  const { id } = req.params;
  const index = profiles.findIndex(p => p.id === id);
  if (index !== -1) {
    profiles.splice(index, 1);
    return res.json({ success: true, message: `Profile ${id} successfully deleted.` });
  }
  res.status(404).json({ success: false, error: "Profile not found" });
});

// POST to create / process profile data
app.post("/api/profiles", async (req, res) => {
  try {
    const {
      name,
      jobTitle,
      bio,
      imageUrl,
      skills,
      theme,
      layout,
      socials,
      enhanceWithAI = false
    } = req.body;

    if (!name || !jobTitle) {
      return res.status(400).json({ success: false, error: "Name and Job Title are required parameters." });
    }

    const newId = `profile-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const finalSkills = Array.isArray(skills) ? skills.filter(Boolean) : [];

    const newProfile: any = {
      id: newId,
      name,
      jobTitle,
      bio: bio || "No biography provided.",
      imageUrl: imageUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=500&auto=format&fit=crop&q=80",
      skills: finalSkills,
      theme: theme || "modern-slate",
      layout: layout || "standard",
      socials: {
        github: socials?.github || "",
        twitter: socials?.twitter || "",
        linkedin: socials?.linkedin || "",
        website: socials?.website || ""
      },
      createdAt: new Date().toISOString()
    };

    if (enhanceWithAI) {
      const ai = getGenAI();

      if (!ai) {
        // Fallback option in case API key is missing
        console.warn("GEMINI_API_KEY is not configured. Falling back to local offline transformation.");
        newProfile.aiEnhanced = true;
        newProfile.aiSlogan = `Pioneering innovation as a stellar ${jobTitle}!`;
        newProfile.aiBadge = "Offline Innovator";
        newProfile.aiSkillsSuggested = ["AI Navigation", "Proactive Strategy", "Creative Adaptability"];
        newProfile.aiVibeDescription = "A highly capable professional ready to supercharge workflows (Gemini API key not configured for premium summaries).";
      } else {
        // Call Gemini
        const promptText = `
Analyze this professional user's input profile detail and return a formatted profile enhancement record:
Name: ${name}
Job Title: ${jobTitle}
Current Bio: ${newProfile.bio}
Inputs Skills: ${finalSkills.join(", ") || "None"}

Generate:
1. "slogan": A creative, high-impact one-liner professional tagline tailored for ${jobTitle}. Max 10 words.
2. "polishedBio": A concise, engaging, and elegant version of their bio. Make it sound professional but modern. Max 40 words.
3. "suggestedSkills": An array of 3 complementary high-value professional tags or technologies suitable for a ${jobTitle} that would elevate their career profile. Keep them short, 1-2 words each.
4. "aiBadge": A stellar professional mascot or nickname archetype (e.g. "Systems Wizard", "Creative Dynamo", "Pragmatic Craftsman", "Analytical Mind"). Max 3 words.
5. "vibeDescription": A short, friendly 1-sentence analytical summary of their professional vibe, personality, and career character.

Return strictly a JSON response conforming to the instructions.
        `;

        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: promptText,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                slogan: { type: Type.STRING, description: "elevator pitch / tagline" },
                polishedBio: { type: Type.STRING, description: "modernized bio summary" },
                suggestedSkills: { 
                  type: Type.ARRAY, 
                  items: { type: Type.STRING },
                  description: "3 key suggested skills"
                },
                aiBadge: { type: Type.STRING, description: "creative role badge archetype" },
                vibeDescription: { type: Type.STRING, description: "1-sentence profile analysis" }
              },
              required: ["slogan", "polishedBio", "suggestedSkills", "aiBadge", "vibeDescription"]
            }
          }
        });

        const outputText = response.text?.trim() || "{}";
        try {
          const aiResult = JSON.parse(outputText);
          newProfile.aiEnhanced = true;
          newProfile.aiSlogan = aiResult.slogan;
          newProfile.bio = aiResult.polishedBio || newProfile.bio;
          newProfile.aiBadge = aiResult.aiBadge;
          newProfile.aiSkillsSuggested = aiResult.suggestedSkills;
          newProfile.aiVibeDescription = aiResult.vibeDescription;
        } catch (jsonErr) {
          console.error("Failed to parse AI JSON response, text was:", outputText, jsonErr);
          // Fallback on parse failure
          newProfile.aiEnhanced = true;
          newProfile.aiSlogan = `Driven ${jobTitle} crafting impactful digital solutions.`;
          newProfile.aiBadge = "Analytical Architect";
          newProfile.aiSkillsSuggested = ["Vanguard Engineering", "Creative Solutioning"];
          newProfile.aiVibeDescription = "Highly analytical professional with deep expertise and precise methodology.";
        }
      }
    }

    profiles.unshift(newProfile);
    res.json({ success: true, profile: newProfile });
  } catch (error: any) {
    console.error("Error creating profile:", error);
    res.status(500).json({ success: false, error: error?.message || "An error occurred during backend profile processing." });
  }
});

// POST to generate mock random input details
app.get("/api/mock-profile", (req, res) => {
  const firstNames = ["Marie", "Linus", "Hedy", "Grace", "Nikola", "Albert", "Sheryl", "Steve", "Ada", "Satya", "Margaret"];
  const lastNames = ["Curie", "Torvalds", "Lamarr", "Hopper", "Tesla", "Einstein", "Sandberg", "Wozniak", "Lovelace", "Nadella", "Hamilton"];
  const jobs = [
    "Full-Stack Developer", 
    "Creative Director", 
    "Quantum Computing Researcher", 
    "Autonomous Robotics Engineer", 
    "Ethical Hacker", 
    "UI/UX Visual Architect",
    "Biosensor Data Scientist"
  ];
  const bios = [
    "Exploring the overlap of human intuition and deep digital system architecture. Building products that spark curiosity and simplify logic.",
    "Designing pixels with ultimate mathematical precision. Passionate about retro-futuristic styling and accessible accessibility.",
    "Debugging distributed hardware nodes by day, hacking on local low-power synthesizers and terminal games by night.",
    "Guiding cross-functional visionaries to launch high-performance apps. Lover of spacious typography, grid line structures, and smooth curves.",
    "Developing high-assurance smart software. Committed to reliable security protocols, open-source knowledge bases, and clear API signatures."
  ];
  const imageCollections = [
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=80"
  ];
  const techSkills = [
    ["React", "TypeScript", "Node.js", "Docker"],
    ["Typography", "Figma", "Branding", "CSS Grid"],
    ["Assembly", "C++", "Vanguard", "Signal Processing"],
    ["Python", "PyTorch", "SLAM Maps", "IoT Sensors"],
    ["Rust", "Distributed Systems", "WebAssembly", "Cryptography"]
  ];

  const randIndex = Math.floor(Math.random() * firstNames.length);
  const randJobIndex = Math.floor(Math.random() * jobs.length);
  const randBioIndex = Math.floor(Math.random() * bios.length);
  const randImgIndex = Math.floor(Math.random() * imageCollections.length);

  res.json({
    name: `${firstNames[randIndex]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`,
    jobTitle: jobs[randJobIndex],
    bio: bios[randBioIndex],
    imageUrl: imageCollections[randImgIndex],
    skills: techSkills[randBioIndex % techSkills.length],
    theme: ["modern-slate", "emerald-glow", "cyber-neon", "amber-retro", "royal-viol", "sunset-blaze"][Math.floor(Math.random() * 6)],
    layout: ["standard", "bento", "compact", "tech"][Math.floor(Math.random() * 4)],
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    }
  });
});

async function start() {
  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running at http://0.0.0.0:${PORT} ready for connections`);
  });
}

start();
