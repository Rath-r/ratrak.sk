const site = new URL("https://www.ratrak.sk");

export function linkAttributes(href: string) {
  const { protocol, hostname } = new URL(href, site);
  const external = (protocol === "http:" || protocol === "https:") &&
    hostname !== site.hostname && hostname !== "ratrak.sk";

  return external ? { href, target: "_blank", rel: "noopener noreferrer" } : { href };
}
