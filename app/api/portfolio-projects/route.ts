import {
  getPortfolioProjects,
  PORTFOLIO_REVALIDATE_SECONDS,
} from "@/lib/portfolioProjects";

// Fetch at request time; the project list already has its own shared cache.
// This avoids making production builds depend on the external portfolio API.
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const portfolioProjects = await getPortfolioProjects();

    return new Response(JSON.stringify(portfolioProjects), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": `public, s-maxage=${PORTFOLIO_REVALIDATE_SECONDS}, stale-while-revalidate=600`,
      },
    });
  } catch (error) {
    console.error("Portfolio API Route Error:", error);
    return new Response("Internal Server Error", { status: 500 });
  }
}
