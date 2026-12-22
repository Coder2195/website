import type { MetaTagsProps } from "svelte-meta-tags";
import type { GetBlogPostsQuery } from "#lib/graphql/generated.ts";
import { GET_BLOG_POSTS, hygraph } from "#lib/graphql/index.ts";
import type { PageServerLoad } from "./$types";

export const prerender = false;

export const load: PageServerLoad = async ({ setHeaders }) => {
	setHeaders({
		"Cache-Control": "public, max-age=0, must-revalidate",
		"Cloudflare-CDN-Cache-Control": "max-age=300, stale-while-revalidate=3600",
	});

	const { blogPosts } =
		await hygraph.request<GetBlogPostsQuery>(GET_BLOG_POSTS);

	const pageMetaTags: MetaTagsProps = {
		title: "Blog Posts",
	};

	return {
		blogPosts,
		pageMetaTags,
	};
};
