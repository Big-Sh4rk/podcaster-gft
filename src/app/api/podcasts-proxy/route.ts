import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const targetUrl = searchParams.get("url");

  if (!targetUrl) {
    return NextResponse.json(
      { message: "URL parameter missing" },
      { status: 400 }
    );
  }

  try {
    const externalResponse = await fetch(targetUrl, {
      next: { revalidate: 3600 },
    });

    if (!externalResponse.ok) {
      const errorBody = await externalResponse.text();
      console.error(
        `External API error for ${targetUrl}: ${externalResponse.status} ${errorBody}`
      );
      return NextResponse.json(
        {
          message: "Error fetching from external API",
          status: externalResponse.status,
          body: errorBody,
        },
        { status: 502 }
      );
    }

    const body = await externalResponse.json();

    return NextResponse.json(body);
  } catch (error: any) {
    console.error("Server-side proxy error:", error);
    return NextResponse.json(
      { message: "Internal Server Error", error: error.message },
      { status: 500 }
    );
  }
}
