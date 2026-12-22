import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Cada publicación, charla, vídeo o tesis es un archivo Markdown en src/content/research/.
// Para añadir una entrada basta con crear un archivo nuevo; la web la ordena y filtra sola.
const research = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
	schema: z.object({
		title: z.string(),
		type: z.enum(['paper', 'poster', 'talk', 'thesis', 'media']),
		// Formato 'YYYY' o 'YYYY-MM'. Opcional mientras se confirma la fecha.
		date: z
			.string()
			.regex(/^\d{4}(-\d{2})?$/, 'Usa el formato YYYY o YYYY-MM')
			.optional(),
		stage: z.enum(['eurecat', 'phd-virgo']),
		venue: z.string().optional(),
		authors: z.string().optional(),
		links: z
			.array(z.object({ label: z.string(), url: z.string() }))
			.default([]),
		youtubeId: z.string().optional(),
		youtubeStart: z.number().optional(),
		outreach: z.boolean().default(false),
	}),
});

export const collections = { research };
