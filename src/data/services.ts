import type { WorkFilterKey } from "@/types/project";
import serum from "@/assets/work-serum.jpg";
import nosea from "@/assets/work-nosea-ai.jpg";
import motion from "@/assets/work-motion.jpg";
import ryze from "@/assets/work-ryze-coffee.jpg";

export interface Service {
  id: string;
  index: string;
  title: string;
  line: string;
  description: string;
  points: string[];
  deliverables: string[];
  tools: string[];
  media: string;
  mediaLabel: string;
  displayOrder: number;
  relatedFilter: WorkFilterKey;
}

export interface ToolkitItem {
  id: string;
  name: string;
  group:
    | "AI Video Generation"
    | "AI Workflows"
    | "Voice & Music"
    | "Post-Production";
  accent: string;
}

export const services: Service[] = [
  {
    id: "dtc-dr",
    index: "01",
    title: "DTC & Direct Response Ads",
    line: "Performance-focused direct response editing built to hold attention and clarify the offer.",
    description:
      "I edit product footage and creator clips into direct response ads with alternate hooks and product demonstrations.",
    points: [
      "Direct response advertisements",
      "Product demonstrations",
      "Hook variations",
      "Creative testing variations",
      "Kinetic typography & callouts as support",
      "Platform-native paid social cuts",
    ],
    deliverables: [
      "Direct Response Ads",
      "Product Demo Cuts",
      "Hook Variation Packs",
      "Creative Testing Batches",
      "Meta / TikTok / Reels Ratios",
    ],
    tools: ["Adobe Premiere Pro", "Adobe After Effects", "CapCut"],
    media: serum,
    mediaLabel: "DTC Ad / 9:16",
    displayOrder: 1,
    relatedFilter: "DTC_ADS",
  },
  {
    id: "ai-ugc",
    index: "02",
    title: "AI UGC & Avatar Ads",
    line: "AI-generated UGC, avatar presenters and podcast-style ad formats finished with real editing.",
    description:
      "I pair AI presenters with voiceovers and creator-style edits so you can compare scripts and spokespeople.",
    points: [
      "AI-generated UGC",
      "AI podcast ads",
      "AI avatar spokesperson scripts",
      "Hook & angle iterations",
      "Natural captions & pattern interrupts",
      "Hybrid AI + real product inserts",
    ],
    deliverables: [
      "AI UGC Ads",
      "AI Podcast Ads",
      "Avatar Hook Variations",
      "Captioned Social Cuts",
    ],
    tools: ["HeyGen", "ElevenLabs", "Higgsfield", "CapCut"],
    media: ryze,
    mediaLabel: "AI UGC / 9:16",
    displayOrder: 2,
    relatedFilter: "AI_UGC",
  },
  {
    id: "ai-storytelling",
    index: "03",
    title: "AI Storytelling & Commercials",
    line: "Cinematic AI commercials, mini-dramas, animated ads and AI song advertisements.",
    description:
      "I turn scripts into cinematic commercials, mini-dramas and animated song ads.",
    points: [
      "AI mini-dramas",
      "Cinematic AI commercials",
      "AI animated advertisements",
      "AI song advertisements",
      "Supporting motion & compositing",
      "Original sound & music direction",
    ],
    deliverables: [
      "Cinematic AI Commercials",
      "AI Mini-Dramas",
      "AI Animated Ads",
      "AI Song Ads",
    ],
    tools: ["Kling AI", "Veo", "Seedance", "Flow AI", "Suno AI"],
    media: nosea,
    mediaLabel: "AI Commercial / Scene",
    displayOrder: 3,
    relatedFilter: "AI_COMMERCIALS",
  },
  {
    id: "ai-vsls",
    index: "04",
    title: "AI VSLs & Faceless Ads",
    line: "Long-form video sales letters and faceless ad concepts structured to educate and convert.",
    description:
      "I combine narration, generated scenes and product footage into video sales letters and faceless explainers.",
    points: [
      "Video sales letters",
      "Faceless advertisements",
      "Problem-agitation-solution pacing",
      "Generated visual metaphors & B-roll",
      "Supporting graphic emphasis",
      "Multi-length cutdowns for testing",
    ],
    deliverables: [
      "AI Video Sales Letters",
      "Faceless Ad Systems",
      "Long-to-Short Cutdowns",
      "Voice-Led Product Explainers",
    ],
    tools: ["Claude Code", "ElevenLabs", "KIE.ai", "Adobe Premiere Pro"],
    media: motion,
    mediaLabel: "AI VSL / Visual",
    displayOrder: 4,
    relatedFilter: "AI_VSLS",
  },
];

/**
 * Authoritative creative toolkit (used in ToolkitCarousel across Services & About).
 * Photoshop is intentionally excluded.
 */
export const toolkitItems: ToolkitItem[] = [
  // AI Video Generation
  {
    id: "higgsfield",
    name: "Higgsfield",
    group: "AI Video Generation",
    accent: "#c8ff3d",
  },
  {
    id: "kie-ai",
    name: "KIE.ai",
    group: "AI Video Generation",
    accent: "#7dd3fc",
  },
  {
    id: "flow-ai",
    name: "Flow AI",
    group: "AI Video Generation",
    accent: "#a5b4fc",
  },
  {
    id: "seedance",
    name: "Seedance",
    group: "AI Video Generation",
    accent: "#6ee7b7",
  },
  {
    id: "kling-ai",
    name: "Kling AI",
    group: "AI Video Generation",
    accent: "#60a5fa",
  },
  { id: "veo", name: "Veo", group: "AI Video Generation", accent: "#34d399" },
  {
    id: "heygen",
    name: "HeyGen",
    group: "AI Video Generation",
    accent: "#a78bfa",
  },
  // AI Workflows
  {
    id: "claude-code",
    name: "Claude Code",
    group: "AI Workflows",
    accent: "#f59e0b",
  },
  // Voice & Music
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    group: "Voice & Music",
    accent: "#e5e7eb",
  },
  { id: "suno-ai", name: "Suno AI", group: "Voice & Music", accent: "#fb923c" },
  // Post-Production
  {
    id: "premiere-pro",
    name: "Adobe Premiere Pro",
    group: "Post-Production",
    accent: "#9999ff",
  },
  {
    id: "after-effects",
    name: "Adobe After Effects",
    group: "Post-Production",
    accent: "#a78bfa",
  },
  { id: "capcut", name: "CapCut", group: "Post-Production", accent: "#f3f4f6" },
];

export const toolkit = toolkitItems.map((item) => item.name);
