const titleRules: Array<[RegExp, string[]]> = [
  [/\b(ai|ml|machine learning|llm|agent)\b/i, ["Agent Architect", "Neural Navigator", "Model Whisperer"]],
  [/\b(full.?stack|mern|mean)\b/i, ["Full Stack Shipmaster", "End-to-End Alchemist", "Stack Commander"]],
  [/\b(web3|blockchain|solidity|crypto|onchain)\b/i, ["Onchain Builder", "Protocol Pioneer", "Blockspace Hacker"]],
  [/\b(design|ui|ux|figma|creative)\b/i, ["Pixel Alchemist", "Interface Inventor", "Visual Systems Hacker"]],
  [/\b(product|founder|entrepreneur|growth)\b/i, ["Ship It Specialist", "Venture Builder", "Zero-to-One Operator"]],
  [/\b(mobile|ios|android|flutter|react native)\b/i, ["Pocket Product Hacker", "Mobile Shipwright", "App Forge Master"]],
  [/\b(data|analytics|scientist)\b/i, ["Signal Seeker", "Data Cartographer", "Insight Engineer"]],
  [/\b(devops|cloud|infra|security|backend)\b/i, ["Systems Sorcerer", "Infrastructure Pilot", "Scale Engineer"]],
  [/\b(frontend|react|vue|angular|web)\b/i, ["Interface Engineer", "Browser Builder", "Frontend Futurist"]],
];

const fallbacks = ["Builder in Motion", "Prototype Pirate", "Shipping Machine", "Idea-to-Impact Hacker"];

export function getBuilderTitle(role: string): string {
  const choices = titleRules.find(([pattern]) => pattern.test(role))?.[1] ?? fallbacks;
  const score = [...role].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return choices[score % choices.length];
}
