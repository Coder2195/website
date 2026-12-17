import { error } from "@sveltejs/kit";
import type { MetaTagsProps, OpenGraph, Twitter } from "svelte-meta-tags";
import type {
	GetProjectQuery,
	GetProjectQueryVariables,
} from "#lib/graphql/generated.ts";
import { GET_PROJECT, hygraph } from "#lib/graphql/index.ts";
import { addQueryParams } from "#lib/url.ts";
import type { PageServerLoad } from "./$types";

export const prerender = false;

export const load: PageServerLoad = async ({ params, setHeaders }) => {
	setHeaders({
		"Cache-Control": "public, max-age=0, must-revalidate",
		"Cloudflare-CDN-Cache-Control": "max-age=300, stale-while-revalidate=3600",
	});

	const { project } = await hygraph.request<
		GetProjectQuery,
		GetProjectQueryVariables
	>(GET_PROJECT, {
		slug: params.slug,
	});

	if (!project) {
		error(404, "Project not found");
	}

	const isVideo =
		project.embed?.includes("youtube.com/") ||
		project.embed?.includes("youtu.be/");

	const videoLink =
		isVideo &&
		// biome-ignore lint/style/noNonNullAssertion: embed is already checked
		addQueryParams(project.embed!, {
			autoplay: 1,
		});

	const video: OpenGraph = videoLink
		? {
				type: "video.other",
				videos: [
					{
						url: videoLink,
						secureUrl: videoLink,
						type: "text/html",
						width: 1280,
						height: 720,
					},
				],
			}
		: {};

	const twitterVideo: Twitter = videoLink
		? {
				cardType: "player",
				player: videoLink,
				playerStream: videoLink,
				playerHeight: 720,
				playerWidth: 1280,
			}
		: {};

	const pageMetaTags: MetaTagsProps = {
		title: `Project: ${project.name}`,
		description: project.excerpt || "Check out this cool project I made!",
		openGraph: {
			...video,
			images: [
				{
					url: project.coverImage?.url || "/icon.png",
				},
			],
		},
		twitter: {
			cardType: "summary_large_image",
			...twitterVideo,
		},
	};

	return {
		project,
		pageMetaTags,
	};
};
