const classRules: Array<[RegExp, string[]]> = [
  [/\b(ai|ml|machine learning|llm|agent|gpt|genai)\b/i, ["Agent Architect", "Neural Navigator", "Model Whisperer"]],
  [/\b(full.?stack|mern|mean|end.?to.?end)\b/i, ["Stack Commander", "Full Stack Shipmaster", "End-to-End Alchemist"]],
  [/\b(web3|blockchain|solidity|crypto|onchain|eth)\b/i, ["Protocol Pioneer", "Onchain Builder", "Blockspace Hacker"]],
  [/\b(design|ui|ux|figma|creative|graphic)\b/i, ["Pixel Alchemist", "Interface Inventor", "Visual Systems Hacker"]],
  [/\b(product|founder|entrepreneur|growth|business)\b/i, ["Zero-to-One Operator", "Venture Builder", "Ship-It Specialist"]],
  [/\b(mobile|ios|android|flutter|react native)\b/i, ["Pocket Product Hacker", "Mobile Shipwright", "App Forge Master"]],
  [/\b(data|analytics|scientist|sql)\b/i, ["Signal Seeker", "Data Cartographer", "Insight Engineer"]],
  [/\b(devops|cloud|infra|security|backend|systems|go|rust|python)\b/i, ["Systems Sorcerer", "Infrastructure Pilot", "Scale Engineer"]],
  [/\b(frontend|react|vue|angular|web|css|next)\b/i, ["Interface Architect", "Browser Builder", "Frontend Futurist"]],
];

const fallbacks = ["Stack Commander", "Prototype Pirate", "Shipping Machine", "Idea-to-Impact Hacker"];

export function getBuilderClass(role: string): string {
  const trimmed = role.trim();
  if (!trimmed) return "";
  const choices = classRules.find(([pattern]) => pattern.test(trimmed))?.[1] ?? fallbacks;
  const score = [...trimmed].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return choices[score % choices.length];
}

