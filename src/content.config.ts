import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const events = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/events" }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    dateLabel: z.string(),
    time: z.string().optional(),
    location: z.string().default("Sart-Messire-Guillaume, Court-Saint-Étienne"),
    summary: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    status: z.enum(["a-venir", "inscriptions-ouvertes", "complet", "termine"]).default("a-venir"),
    registrationUrl: z.string().optional(),
    registrationLabel: z.string().default("S'inscrire"),
    registrationEmbed: z.string().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    contact: z.string().optional(),
    organizer: z.string().optional(),
    practical: z.array(z.string()).optional(),
  }),
});

export const collections = { events };
