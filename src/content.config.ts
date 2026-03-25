import { defineCollection } from "astro:content";
import { z } from "zod";
import { glob } from "astro/loaders";

// ── Personal Info ────────────────────────────────────────────────────────────
const personalCollection = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/personal" }),
  schema: ({ image }) => z.object({
    name: z.string(),
    title: z.string(),
    shortBio: z.string(),
    quote: z.string(),
    location: z.string(),
    email: z.email(),
    github: z.url(),
    linkedin: z.url().optional(),
    cv_en: z.string(),
    cv_es: z.string(),
    profileImage: image(),
    aboutMe: z.array(z.string()),
    skills: z.array(z.string()),
  }),
});

// ── Projects ─────────────────────────────────────────────────────────────────
const projectsCollection = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/projects" }),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    technologies: z.array(z.string()).min(1),
    githubUrl: z.url().optional(),
    liveUrl: z.url().optional(),
    image: image().optional(),
    comingSoon: z.boolean().optional().default(false),
    /** Lower number = shown first */
    order: z.number().int().optional().default(99),
  }),
});

export const collections = {
  personal: personalCollection,
  projects: projectsCollection,
};
