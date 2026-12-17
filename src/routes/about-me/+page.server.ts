import type { MetaTagsProps } from "svelte-meta-tags";
import type { GetSkillsQuery } from "#lib/graphql/generated.ts";
import { GET_SKILLS, hygraph } from "#lib/graphql/index.ts";
import type { PageServerLoad } from "./$types";

export const prerender = false;

export const load: PageServerLoad = async ({ setHeaders }) => {
	setHeaders({
		"Cache-Control": "public, max-age=0, must-revalidate",
		"Cloudflare-CDN-Cache-Control": "max-age=300, stale-while-revalidate=3600",
	});

	const pageMetaTags: MetaTagsProps = {
		title: "About Me",
	};

	const { skills } = await hygraph.request<GetSkillsQuery>(GET_SKILLS);

	return {
		pageMetaTags,
		skills,
	};
};
