import { NextResponse } from "next/server";
import { z } from "zod";
import { fetchRepoFiles } from "@/lib/github";
import { streamSummary } from "@/lib/gemini";

const BodySchema = z.object({
  repoUrl: z.string().url().includes("github.com"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = BodySchema.safeParse(body);
    
    if (!parsed.success) {
      return NextResponse.json({ error: "Provide a valid GitHub URL" }, { status: 400 });
    }

    const { repoUrl } = parsed.data;

    // Parse owner/repo from URL
    const match = repoUrl.match(/github\.com\/([^/]+)\/([^/]+)/);
    if (!match) {
      return NextResponse.json({ error: "Could not parse owner/repo from URL" }, { status: 400 });
    }
    const [, owner, repo] = match;

    console.log(`Fetching files for ${owner}/${repo}...`);
    const files = await fetchRepoFiles(owner, repo);

    console.log(`Fetched ${files.length} files. Streaming summary...`);
    const summary = await streamSummary(owner, repo, files);

    return NextResponse.json({ owner, repo, summary });
  } catch (err: any) {
    console.error(err);
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
