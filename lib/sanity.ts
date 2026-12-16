import { createClient } from "next-sanity"
import imageUrlBuilder from "@sanity/image-url"

export const config = {
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "",
  apiVersion: "2023-05-03",
  useCdn: process.env.NODE_ENV === "production",
}

// Set up the client for fetching data
export const sanityClient = config.projectId ? createClient(config) : null

// Helper function for generating image URLs
const builder = sanityClient && imageUrlBuilder(sanityClient)

export function urlFor(source: any) {
  if (!builder) throw new Error('Set NEXT_PUBLIC_SANITY_PROJECT_ID to load images')
  return builder.image(source)
}
