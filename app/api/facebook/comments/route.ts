import { NextRequest, NextResponse } from "next/server";

// Documentation Graph API : https://developers.facebook.com/docs/graph-api/reference/object/comments/
export async function POST(req: NextRequest) {
  try {
    const { postId, accessToken } = await req.json();

    if (!postId || !accessToken) {
      return NextResponse.json(
        { error: "postId et accessToken sont requis" },
        { status: 400 }
      );
    }

    const fields = "id,message,from,message_tags,created_time";
    const url = `https://graph.facebook.com/v19.0/${postId}/comments?fields=${fields}&limit=100&access_token=${accessToken}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      return NextResponse.json(
        { error: data.error.message || "Erreur Graph API" },
        { status: 400 }
      );
    }

    return NextResponse.json({ comments: data.data || [] });
  } catch (err) {
    return NextResponse.json(
      { error: "Impossible de contacter l'API Facebook" },
      { status: 500 }
    );
  }
}
