import { NextRequest, NextResponse } from "next/server";

// Documentation Graph API : https://developers.facebook.com/docs/instagram-api/reference/ig-media/comments
// Nécessite un compte Instagram Business/Creator lié à une Page Facebook.
// Note : contrairement à Facebook, l'API Instagram ne renvoie pas de champ
// structuré pour les tags dans un commentaire -> on les extrait du texte (@pseudo).
export async function POST(req: NextRequest) {
  try {
    const { mediaId, accessToken } = await req.json();

    if (!mediaId || !accessToken) {
      return NextResponse.json(
        { error: "mediaId et accessToken sont requis" },
        { status: 400 }
      );
    }

    const fields = "id,text,username,timestamp,like_count";
    const url = `https://graph.facebook.com/v19.0/${mediaId}/comments?fields=${fields}&limit=100&access_token=${accessToken}`;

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
      { error: "Impossible de contacter l'API Instagram" },
      { status: 500 }
    );
  }
}
