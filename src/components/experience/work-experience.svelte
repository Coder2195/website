<script lang="ts">
  import LucideClock3 from "~icons/lucide/clock-3";
  import MaterialSymbolsOpenInNew from "~icons/material-symbols/open-in-new";
  import MdiMapMarker from "~icons/mdi/map-marker";

  let {
    name,
    position,
    startDate: startDateString,
    endDate: endDateString,
    location,
    locationUrl,
    description,
  }: {
    name: string;
    position: string;
    location: string;
    startDate: string;
    endDate?: string | null;
    locationUrl?: string | null;
    description?: string | null;
  } = $props();

  const startDate = $derived(new Date(startDateString));
  const endDate = $derived(endDateString && new Date(endDateString));

  const current = $derived(!endDate || endDate > new Date());
</script>

<div
  role="menuitem"
  tabindex="0"
  class="border rounded-lg p-4 px-6 text-base bg-white/5 backdrop-blur-sm relative group duration-300 transition-all ease-out cursor-pointer"
>
  <span
    class="w-4 h-4 absolute -left-2 top-4.5 rounded-full block z-10 {current
      ? ' bg-green-400'
      : ' bg-zinc-800 border-1 bordered'}"
  >
    {#if current}<span
        class="bg-green-500 animate-ping w-4 h-4 inline-block rounded-full absolute top-0 left-0"
      ></span>
    {/if}
  </span>
  <span class="w-4 h-4 absolute -left-2 top-4.5 rounded-full block z-5 bg-black"
  ></span>

  <h3>{name}</h3>
  <div class="text-sm flex gap-x-6 flex-wrap mt-2">
    <span>
      <a
        href={locationUrl ||
          `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`}
        class="text-sm text-blue-500 items-center hover-underline w-fit inline"
        target="_blank"
      >
        <MdiMapMarker
          aria-label="Location: "
          class="inline align-text-top mr-0.5"
        />
        {location}
        <MaterialSymbolsOpenInNew
          aria-label="(open link in new tab)"
          class="inline align-text-top"
        />
      </a>
    </span>
    <span class="text-amber-500">{position}</span>
    <span class="text-gray-400">
      <LucideClock3
        aria-label="Time Frame: "
        class="inline align-text-top mr-0.5"
      />
      {startDate.toLocaleDateString(undefined, {
        month: "long",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      })} - {endDate && endDate < new Date()
        ? endDate.toLocaleDateString(undefined, {
            month: "long",
            day: "numeric",
            year: "numeric",
            timeZone: "UTC",
          })
        : "Current"}
    </span>
  </div>
  {#if description}
    <div class="mt-2 description">
      {@html description}
    </div>
  {/if}
</div>
