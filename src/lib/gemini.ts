import { GoogleGenAI } from "@google/genai";
import type { RepoFile } from "./github";
import { parseSummary, type Summary } from "./parser";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

function buildPrompt(owner: string, repo: string, files: RepoFile[]): string {
  const fileBlock = files
    .map((f) => `<file path="${f.path}">\n${f.content.slice(0, 3000)}\n</file>`)
    .join("\n\n");

  return `You are analyzing the GitHub repository "${owner}/${repo}".

Here are the repository files:

${fileBlock}

Produce a structured summary in this exact XML format:

<summary>
  <readme>
    Write a complete, polished README.md for this project. Include: project name, one-line description, features list, tech stack, installation steps, usage examples, and environment variables.
  </readme>
  <architecture>
    In 3-5 paragraphs, explain the high-level architecture. Cover: what the project does, how the main components fit together, key design decisions, and data flow.
  </architecture>
  <onboarding>
    Write a step-by-step onboarding guide for a new developer joining this project. Cover: prerequisites, local setup, how to run tests, how to make a first contribution, and common gotchas.
  </onboarding>
  <stack>
    List the key technologies used, one per line, in format: "name: description of how it's used"
  </stack>
</summary>

Return only the XML block. No preamble or explanation outside it.`;
}

export async function streamSummary(
  owner: string,
  repo: string,
  files: RepoFile[]
): Promise<Summary> {
  const prompt = buildPrompt(owner, repo, files);

  let fullText = "";

  const responseStream = await ai.models.generateContentStream({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  for await (const chunk of responseStream) {
    const chunkText = chunk.text || "";
    fullText += chunkText;
    process.stdout.write(chunkText); // live progress in terminal
  }

  console.log("\nGemini stream complete.");
  return parseSummary(fullText);
}
