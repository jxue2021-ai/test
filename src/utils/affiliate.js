// Set PARTNERIZE_CAMREF in Cloudflare Pages environment variables once approved.
// Before approval, links cleanly point to direct iHerb product URLs so reviewers can inspect them.
const CAMREF = import.meta.env.PARTNERIZE_CAMREF || '';

export function buildAffiliateUrl(rawUrl) {
  if (!CAMREF) return rawUrl;
  return `https://prf.hn/click/camref:${CAMREF}/destination:${encodeURIComponent(rawUrl)}`;
}
