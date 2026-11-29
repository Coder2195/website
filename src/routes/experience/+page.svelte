<script lang="ts">
  import WorkExperience from "#/components/experience/work-experience.svelte";
  import { progress } from "#lib/math.ts";
  import CourseTerm from "../../components/experience/course-term.svelte";
  import type { PageProps } from "./$types";

  let scrollY: number = $state(0);

  let experienceDiv: HTMLDivElement | undefined = $state();
  let experienceOffsetTop = $derived(experienceDiv?.offsetTop ?? 0);

  let { data }: PageProps = $props();
  const { workExperiences, courseTerms } = $derived(data);
</script>

<svelte:window bind:scrollY />

<h1
  id="title"
  style="margin-bottom: calc(-3.5rem + 50dvh); font-size:{5 -
    1.5 * progress(scrollY, 0, experienceOffsetTop * 0.75)}rem"
>
  Experience
</h1>

<h2>Employment</h2>
<div class="relative mb-24 gap-4 flex flex-col mt-4" bind:this={experienceDiv}>
  {#each workExperiences as { description, ...attributes }}
    <WorkExperience description={description?.html} {...attributes} />
  {/each}
</div>

<h2>Education</h2>
<p>Only relevant courses to my field of study are included.</p>
{#each courseTerms as courseTerm}
  <CourseTerm {...courseTerm} />
{/each}
