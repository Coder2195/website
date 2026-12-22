<script lang="ts">
  import { progress } from "#lib/math.ts";
  import type { PageProps } from "./$types";

  let scrollY: number = $state(0);

  let title: HTMLHeadingElement | undefined = $state();

  let contentDiv: HTMLDivElement | undefined = $state();
  let contentOffsetTop = $derived(contentDiv?.offsetTop ?? 0);

  let { data }: PageProps = $props();
  const { blogPost } = $derived(data);
</script>

<svelte:window bind:scrollY />

<div class="h-[150dvh] relative">
  <h1
    bind:this={title}
    id="title"
    style="font-size:{5 -
      1.5 * progress(scrollY, 0, contentOffsetTop * 0.75)}rem"
  >
    {blogPost.title}
  </h1>
</div>

<div class="min-h-[calc(100dvh-15rem)]" bind:this={contentDiv}>
  <sub id="blog-details">
    Created: {new Date(blogPost.createdAt).toLocaleString()}; Updated: {new Date(
      blogPost.updatedAt,
    ).toLocaleString()}
  </sub>

  <article id="blog-content">
    {@html blogPost.content.html}
  </article>
</div>
