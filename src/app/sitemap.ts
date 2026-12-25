import { projects, site } from "@/content";
export default function sitemap() {
  return [
    { url: site },
    ...projects.map((p) => ({ url: site + "/work/" + p.slug })),
  ];
}
