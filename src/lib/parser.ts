export interface Summary {
  readme: string;
  architecture: string;
  onboarding: string;
  stack: string[];
}

function extractTag(xml: string, tag: string): string {
  const match = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return match?.[1]?.trim() ?? "";
}

export function parseSummary(raw: string): Summary {
  return {
    readme: extractTag(raw, "readme"),
    architecture: extractTag(raw, "architecture"),
    onboarding: extractTag(raw, "onboarding"),
    stack: extractTag(raw, "stack")
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean),
  };
}
