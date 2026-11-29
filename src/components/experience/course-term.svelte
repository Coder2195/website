<script lang="ts">
  import type { GetExperienceMappedCourseTerm } from "#lib/graphql/index.ts";

  let { name, courses, endDate, startDate }: GetExperienceMappedCourseTerm =
    $props();

  const current = $derived(endDate == null || Date.now() < Date.parse(endDate));
  const upcoming = $derived(Date.now() < Date.parse(startDate));
</script>

<div class="my-4 border-1 rounded-lg backdrop-blur-sm bg-white/5 p-4 pl-6 pb-2">
  <h3>
    {name}
  </h3>
  <span
    class="w-4 h-4 absolute -left-2 top-4.5 rounded-full block z-10 {upcoming
      ? ' bg-yellow-500'
      : current
        ? 'bg-green-400'
        : ' bg-zinc-800 border-1 bordered'}"
    >{#if current || upcoming}<span
        class="{upcoming
          ? ' bg-yellow-500'
          : 'bg-green-400'} animate-ping w-4 h-4 inline-block rounded-full absolute top-0 left-0"
      ></span>
    {/if}</span
  >
  <div class="flex whitespace-nowrap overflow-x-auto gap-4 pt-4 pb-2">
    {#each courses as { name, courseCode }}
      <div
        class="rounded-lg border p-2 px-4 backdrop-blur-sm transition-all duration-300 flex gap-1 flex-col"
      >
        <div class="font-bold text-base leading-none">{name}</div>
        <div class="text-sm">
          {courseCode}
        </div>
      </div>
    {/each}
  </div>
</div>
