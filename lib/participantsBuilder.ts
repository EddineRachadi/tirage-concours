import { Participant } from "@/types/giveaway";

interface FBComment {
  id: string;
  message: string;
  from?: { id: string; name: string };
  message_tags?: { id: string; name: string; type: string }[];
}

interface FBReaction {
  id: string;
  name: string;
}

interface IGComment {
  id: string;
  text: string;
  username: string;
}

/** Fusionne les commentaires + réactions Facebook en une liste de participants */
export function buildFacebookParticipants(
  comments: FBComment[],
  reactions: FBReaction[]
): Participant[] {
  const map = new Map<string, Participant>();

  comments.forEach((c) => {
    if (!c.from) return;
    const taggedUsers = (c.message_tags || []).filter(
      (t) => t.type === "user" && t.id !== c.from?.id
    );

    const existing = map.get(c.from.id);
    const participant: Participant = existing || {
      id: c.from.id,
      name: c.from.name,
      platform: "facebook",
      commented: false,
      commentText: "",
      tagCount: 0,
      taggedNames: [],
      liked: false,
      likeVerifiable: true,
      followsPage: false,
    };

    participant.commented = true;
    participant.commentText = participant.commentText
      ? `${participant.commentText} | ${c.message}`
      : c.message;
    participant.tagCount += taggedUsers.length;
    participant.taggedNames.push(...taggedUsers.map((t) => t.name));

    map.set(c.from.id, participant);
  });

  reactions.forEach((r) => {
    const existing = map.get(r.id);
    if (existing) {
      existing.liked = true;
    } else {
      map.set(r.id, {
        id: r.id,
        name: r.name,
        platform: "facebook",
        commented: false,
        commentText: "",
        tagCount: 0,
        taggedNames: [],
        liked: true,
        likeVerifiable: true,
        followsPage: false,
      });
    }
  });

  return Array.from(map.values());
}

/** Extrait les mentions @pseudo d'un texte de commentaire Instagram */
function extractMentions(text: string): string[] {
  const matches = text.match(/@[a-zA-Z0-9._]+/g) || [];
  return matches.map((m) => m.slice(1));
}

/** Transforme les commentaires Instagram en liste de participants */
export function buildInstagramParticipants(
  comments: IGComment[]
): Participant[] {
  const map = new Map<string, Participant>();

  comments.forEach((c) => {
    const mentions = extractMentions(c.text);

    const existing = map.get(c.username);
    const participant: Participant = existing || {
      id: c.username,
      name: `@${c.username}`,
      platform: "instagram",
      commented: false,
      commentText: "",
      tagCount: 0,
      taggedNames: [],
      liked: false,
      likeVerifiable: false, // l'API Instagram ne donne pas la liste des likes
      followsPage: false,
    };

    participant.commented = true;
    participant.commentText = participant.commentText
      ? `${participant.commentText} | ${c.text}`
      : c.text;
    participant.tagCount += mentions.length;
    participant.taggedNames.push(...mentions);

    map.set(c.username, participant);
  });

  return Array.from(map.values());
}
