// Contact details come from environment variables (set in Vercel), so they are never in the repo or the
// static HTML. LinkedIn is a redirect; the email address is only returned to a POST from the page.
import { connection, NextResponse, type NextRequest } from "next/server";

const noStore = { "cache-control": "no-store", "x-robots-tag": "noindex" };

export async function GET(_req: NextRequest, ctx: RouteContext<"/api/contact/[kind]">) {
  await connection();
  const { kind } = await ctx.params;
  const url = process.env.LINKEDIN_URL;
  if (kind !== "linkedin" || !url) return new NextResponse("Not found", { status: 404, headers: noStore });
  const target = url.startsWith("http") ? url : `https://${url}`;
  return NextResponse.redirect(target, { status: 302, headers: noStore });
}

export async function POST(req: NextRequest, ctx: RouteContext<"/api/contact/[kind]">) {
  const { kind } = await ctx.params;
  const email = process.env.CONTACT_EMAIL;
  // only the page's own button sends this header; a crawler following links never POSTs it
  if (kind !== "email" || !email || req.headers.get("x-portfolio") !== "1")
    return NextResponse.json({ error: "Not found" }, { status: 404, headers: noStore });
  return NextResponse.json({ email }, { headers: noStore });
}
