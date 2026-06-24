import { NextResponse } from "next/server";
import axios from "axios";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Using axios instead of native fetch to avoid Next.js attaching identifiable headers
    // that LeetCode's Cloudflare setup might block with a 499 status.
    const response = await axios.post("https://leetcode.com/graphql", body, {
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Referer": "https://leetcode.com/",
        "Accept": "*/*",
      },
      validateStatus: () => true, // Don't throw on error status
    });

    if (response.status !== 200) {
      throw new Error(`LeetCode API responded with status: ${response.status}`);
    }

    return NextResponse.json(response.data);
  } catch (error: any) {
    console.error("Error in LeetCode API route:", error);
    return NextResponse.json(
      { error: "Failed to fetch data from LeetCode" },
      { status: 500 }
    );
  }
}

