import type {MetadataRoute} from "next";

const base = "https://babalola-emmanuel-sheddykid.vercel.app";

export default function sitemap():MetadataRoute.Sitemap {
  return ["", "/about", "/journey", "/projects", "/interests", "/contact"].map(path => ({
    url: `${base}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7
  }));
}
