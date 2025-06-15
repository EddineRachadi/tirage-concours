export type Platform = "facebook" | "instagram";

export interface Criteria {
  requireComment: boolean;
  requireLike: boolean;
  requireFollow: boolean;
  minTags: number; // 0 = pas de tag requis
}

export interface Participant {
  id: string; // fb user id OU username instagram
  name: string; // nom affiché / @username
  platform: Platform;
  commented: boolean;
  commentText: string;
  tagCount: number;
  taggedNames: string[];
  liked: boolean; // vérifiable automatiquement pour Facebook uniquement
  likeVerifiable: boolean;
  followsPage: boolean; // toujours vérifié manuellement
  isWinner?: boolean;
}

export interface ConnectionSettings {
  platform: Platform;
  accessToken: string;
  postId: string; // post Facebook ou media ID Instagram
}

export const emptyCriteria: Criteria = {
  requireComment: true,
  requireLike: false,
  requireFollow: false,
  minTags: 0,
};

export function isParticipantValid(
  participant: Participant,
  criteria: Criteria
): { valid: boolean; reasons: string[] } {
  const reasons: string[] = [];

  if (criteria.requireComment && !participant.commented) {
    reasons.push("N'a pas commenté");
  }
  if (criteria.minTags > 0 && participant.tagCount < criteria.minTags) {
    reasons.push(
      `A tagué ${participant.tagCount}/${criteria.minTags} ami(s) requis`
    );
  }
  if (criteria.requireLike) {
    if (participant.likeVerifiable && !participant.liked) {
      reasons.push("N'a pas liké le post");
    }
    if (!participant.likeVerifiable && !participant.liked) {
      reasons.push("Like non vérifié (à cocher manuellement)");
    }
  }
  if (criteria.requireFollow && !participant.followsPage) {
    reasons.push("Abonnement/like de page non confirmé (à cocher manuellement)");
  }

  return { valid: reasons.length === 0, reasons };
}
