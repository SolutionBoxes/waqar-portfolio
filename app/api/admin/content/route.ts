import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getContent, saveContent } from "@/lib/content";
import type { SiteContent } from "@/lib/defaultContent";

export async function GET() {
  const content = await getContent();
  return NextResponse.json(content);
}

export async function POST(request: NextRequest) {
  const content = (await request.json()) as SiteContent;

  const required: (keyof SiteContent)[] = [
    "siteConfig",
    "socials",
    "navLinks",
    "trustBadges",
    "stats",
    "services",
    "experience",
    "projects",
    "skillGroups",
    "certifications",
    "caseStudies",
    "testimonials",
    "projectTypes",
  ];
  const missing = required.filter((key) => content[key] === undefined);
  if (missing.length > 0) {
    return NextResponse.json(
      { error: `Missing content sections: ${missing.join(", ")}` },
      { status: 400 }
    );
  }

  await saveContent(content);
  revalidatePath("/");
  revalidatePath("/admin");

  return NextResponse.json({ ok: true });
}
