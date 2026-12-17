import type { MetaTagsProps } from "svelte-meta-tags";
import type { GetProjectsQuery } from "#lib/graphql/generated.ts";
import { GET_PROJECTS, hygraph } from "#lib/graphql/index.ts";
import type { PageServerLoad } from "./$types";

export const prerender = false;

export const load: PageServerLoad = async ({ setHeaders }) => {
	setHeaders({
		"Cache-Control": "public, max-age=0, must-revalidate",
		"Cloudflare-CDN-Cache-Control": "max-age=300, stale-while-revalidate=3600",
	});

	const data = await hygraph.request<GetProjectsQuery>(GET_PROJECTS);

	const pageMetaTags: MetaTagsProps = {
		title: "Projects",
	};

	return {
		...data,
		pageMetaTags,
	};
};
