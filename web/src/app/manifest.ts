import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "LifeOS",
    short_name: "LifeOS",
    description: "A calm personal operating system for what matters now.",
    start_url: "/",
    display: "standalone",
    background_color: "#eef0ea",
    theme_color: "#1e4b3a",
  };
}