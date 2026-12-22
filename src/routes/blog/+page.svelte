<script lang="ts">
  import { progress } from "#lib/math.ts";
  import type { PageProps } from "./$types";

  let scrollY: number = $state(0);

  let blogPostsDiv: HTMLDivElement | undefined = $state();
  let blogPostsOffsetTop = $derived(blogPostsDiv?.offsetTop ?? 0);

  let { data }: PageProps = $props();
  const { blogPosts } = $derived(data);
</script>

<svelte:window bind:scrollY />

<h1
  id="title"
  style="margin-bottom: calc(-3.5rem + 50vh); font-size:{5 -
    1.5 * progress(scrollY, 0, blogPostsOffsetTop * 0.75)}rem"
>
  Blog Posts
</h1>

<div bind:this={blogPostsDiv} class="flex gap-4 flex-col mb-8">
  {#each blogPosts as blogPost}
    <a href="/blog/{blogPost.slug}" class="button block rounded-2xl">
      <h2>{blogPost.title}</h2>
      <p>{blogPost.excerpt}</p>
    </a>
  {/each}
</div>
