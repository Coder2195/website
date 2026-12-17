import type { MetaTagsProps } from "svelte-meta-tags";
import type { GetExperienceQuery } from "#lib/graphql/generated.ts";
import {
	GET_EXPERIENCE,
	type GetExperienceCourse,
	hygraph,
} from "#lib/graphql/index.ts";
import type { PageServerLoad } from "./$types";

export const prerender = false;

export const load: PageServerLoad = async ({ setHeaders }) => {
	setHeaders({
		"Cache-Control": "public, max-age=0, must-revalidate",
		"Cloudflare-CDN-Cache-Control": "max-age=300, stale-while-revalidate=3600",
	});

	let {
		workExperiences,
		courses: rawCourses,
		courseTerms,
	} = await hygraph.request<GetExperienceQuery>(GET_EXPERIENCE);

	workExperiences = workExperiences.sort((a, b) => {
		const currentlyA = a.endDate == null || new Date(a.endDate) > new Date();
		const currentlyB = b.endDate == null || new Date(b.endDate) > new Date();
		if (currentlyA && !currentlyB) return -1;
		if (!currentlyA && currentlyB) return 1;
		return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
	});

	const courseMap: { [key: string]: GetExperienceCourse } = {};
	for (const course of rawCourses) courseMap[course.id] = course;

	const pageMetaTags: MetaTagsProps = {
		title: "Experience",
	};

	return {
		workExperiences,
		courseTerms: courseTerms.map((term) => ({
			...term,
			courses: term.courses.map((c) => courseMap[c.id]),
		})),
		pageMetaTags,
	};
};
