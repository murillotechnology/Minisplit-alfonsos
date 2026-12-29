export function siteStatus() {
  const env = process.env;
  const status = env.NEXT_PUBLIC_SITE_STATUS;
  return status === "suspended" || status === "maintenance" ? status : "active";
}
