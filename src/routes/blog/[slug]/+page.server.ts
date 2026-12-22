import { error } from "@sveltejs/kit";
import type { MetaTagsProps } from "svelte-meta-tags";
import type {
	GetBlogPostQuery,
	GetBlogPostQueryVariables,
} from "#lib/graphql/generated.ts";
import { GET_BLOG_POST, hygraph } from "#lib/graphql/index.ts";
import type { PageServerLoad } from "./$types";

export const prerender = false;

export const load: PageServerLoad = async ({ params, setHeaders }) => {
	setHeaders({
		"Cache-Control": "public, max-age=0, must-revalidate",
		"Cloudflare-CDN-Cache-Control": "max-age=300, stale-while-revalidate=3600",
	});

	const { blogPost } = await hygraph.request<
		GetBlogPostQuery,
		GetBlogPostQueryVariables
	>(GET_BLOG_POST, {
		slug: params.slug,
	});

	if (!blogPost) {
		error(404, "Blog not found");
	}

	const pageMetaTags: MetaTagsProps = {
		title: `Project: ${blogPost.title}`,
		description: blogPost.excerpt || "A blog post",
	};

	return {
		blogPost,
		pageMetaTags,
	};
};
