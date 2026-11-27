/** Listing id from an npm name: "@omercnet/remio-dracula" -> "dracula", "remio-defer" -> "defer". */
export function deriveId(packageName: string): string {
  const [scope, bare] = packageName.startsWith("@")
    ? packageName.slice(1).split("/")
    : [undefined, packageName];
  const stripped = bare
    .replace(/^remio-plugin-/, "")
    .replace(/^remio-/, "")
    .replace(/-remio-plugin$/, "")
    .replace(/-remio$/, "")
    .replace(/-plugin$/, "")
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/^-+|-+$/g, "");
  if (stripped && stripped !== "plugin" && stripped !== "remio") return stripped;
  return (scope ?? bare).replace(/[^a-z0-9-]/g, "-");
}
