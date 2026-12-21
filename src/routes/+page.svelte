<script lang="ts">
  import ScrollProgress from "#/components/ui/scroll-progress.svelte";
  import { progress } from "#lib/math.ts";
  import BiDiscord from "~icons/bi/discord";
  import MaterialSymbolsKey from "~icons/material-symbols/key";
  import MdiEmail from "~icons/mdi/email";
  import MdiGithub from "~icons/mdi/github";

  const LINKS = [
    {
      name: "Github",
      href: "https://github.com/coder2195",
      icon: MdiGithub,
    },
    {
      name: "Email",
      href: "mailto:me@coder2195.dev",
      icon: MdiEmail,
    },
    {
      name: "Discord",
      href: "https://discord.coder2195.dev",
      icon: BiDiscord,
    },
    {
      name: "Public Key",
      href: "/amber.asc",
      icon: MaterialSymbolsKey,
    },
  ];

  let scrollY: number = $state(0);
  let howEndUp: HTMLDivElement | undefined = $state();
  let howEndUpOffsetTop = $derived(howEndUp?.offsetTop ?? 0);
  let howEndUpHeight = $state(0);
  let howEndUpContentHeight = $state(0);
  // min is offsetTop - clientHeight/2
  let howEndUpMin = $derived(howEndUpOffsetTop - howEndUpHeight / 2);
  // max is offsetTop + clientHeight/2 - howEndUpContent.clientHeight
  let howEndUpMax = $derived(
    howEndUpOffsetTop + howEndUpHeight / 2 - howEndUpContentHeight,
  );
  let howEndUpProgress = $derived(progress(scrollY, howEndUpMin, howEndUpMax));

  let aboutMe: HTMLDivElement | undefined = $state();
  let aboutMeOffsetTop = $derived(aboutMe?.offsetTop ?? 0);
  let aboutMeHeight = $state(0);
  let aboutMeContentHeight = $state(0);
  let aboutMeMin = $derived(aboutMeOffsetTop - aboutMeHeight / 2);
  let aboutMeMax = $derived(
    aboutMeOffsetTop + aboutMeHeight / 2 - aboutMeContentHeight,
  );
  let aboutMeProgress = $derived(progress(scrollY, aboutMeMin, aboutMeMax));

  let projects: HTMLDivElement | undefined = $state();
  let projectsOffsetTop = $derived(projects?.offsetTop ?? 0);
  let projectsHeight = $state(0);
  let projectsContentHeight = $state(0);
  let projectsMin = $derived(projectsOffsetTop - projectsHeight / 2);
  let projectsMax = $derived(
    projectsOffsetTop + projectsHeight / 2 - projectsContentHeight,
  );
  let projectsProgress = $derived(progress(scrollY, projectsMin, projectsMax));

  let experience: HTMLDivElement | undefined = $state();
  let experienceOffsetTop = $derived(experience?.offsetTop ?? 0);
  let experienceHeight = $state(0);
  let experienceContentHeight = $state(0);
  let experienceMin = $derived(experienceOffsetTop - experienceHeight / 2);
  let experienceMax = $derived(
    experienceOffsetTop + experienceHeight / 2 - experienceContentHeight,
  );
  let experienceProgress = $derived(
    progress(scrollY, experienceMin, experienceMax),
  );
  let contactHeight = $state(0);
  let contact: HTMLDivElement | undefined = $state();

  const progressEnd = $derived(
    progress(
      scrollY,
      experienceMax,
      experienceMax + (experienceHeight * 5) / 12,
    ),
  );

  const redBackgroundOpacity = $derived(
    progress(
      scrollY,
      (contact?.offsetTop || 999999) - contactHeight,
      (contact?.offsetTop || 999999) - contactHeight / 3,
    ),
  );
</script>

<div
  class="w-screen h-screen fixed left-0 top-0 bg-red-700 -z-50"
  style="opacity:{redBackgroundOpacity};"
></div>

<svelte:window
  bind:scrollY
  onresize={() => {
    howEndUpOffsetTop = howEndUp?.offsetTop ?? 0;
    aboutMeOffsetTop = aboutMe?.offsetTop ?? 0;
    projectsOffsetTop = projects?.offsetTop ?? 0;
    experienceOffsetTop = experience?.offsetTop ?? 0;
  }}
/>

<div>
  <h1
    id="title"
    style="opacity:{1 - progressEnd}; transform:translateX({-progressEnd *
      100}%); font-size:{5 -
      1.5 *
        progress(scrollY, howEndUpMin + howEndUpHeight / 3, howEndUpMax)}rem"
  >
    Amber here.
  </h1>

  <div
    class="h-screen relative"
    bind:clientHeight={howEndUpHeight}
    bind:this={howEndUp}
  >
    <div class="sticky top-1/2 pb-4" bind:clientHeight={howEndUpContentHeight}>
      <h2>How did you end up here? :3</h2>
      <span class="absolute right-0 -bottom-16">
        <ScrollProgress progress={howEndUpProgress} />
      </span>
    </div>
  </div>
  <div class="h-screen"></div>
  <div
    class="h-screen relative"
    bind:clientHeight={aboutMeHeight}
    bind:this={aboutMe}
  >
    <div class="sticky top-1/2" bind:clientHeight={aboutMeContentHeight}>
      <h2>A curious queer programmer.</h2>
      <a href="about-me" class="button mt-2 inline-block">
        Learn more about me.
      </a>
      <span class="absolute right-0 -bottom-16">
        <ScrollProgress progress={aboutMeProgress} />
      </span>
    </div>
  </div>
  <div class="h-screen"></div>
  <div
    class="h-screen relative"
    bind:clientHeight={projectsHeight}
    bind:this={projects}
  >
    <div class="sticky top-1/2" bind:clientHeight={projectsContentHeight}>
      <h2>An aspiring software engineer specializing in web development.</h2>
      <a href="projects" class="button mt-2 inline-block">See my work.</a>
      <span class="absolute right-0 -bottom-16">
        <ScrollProgress progress={projectsProgress} />
      </span>
    </div>
  </div>
  <div class="h-screen"></div>
  <div
    class="h-screen relative"
    bind:clientHeight={experienceHeight}
    bind:this={experience}
  >
    <div class="sticky top-1/2" bind:clientHeight={experienceContentHeight}>
      <h2>A girl with 7 years of experience.</h2>
      <a href="experience" class="button mt-2 inline-block">
        See my experience.
      </a>
      <span class="absolute right-0 -bottom-16">
        <ScrollProgress progress={experienceProgress} />
      </span>
    </div>
  </div>
  <div class="h-screen"></div>
</div>
<div
  class="min-h-screen flex justify-center items-center gap-16 flex-col"
  bind:clientHeight={contactHeight}
  bind:this={contact}
>
  <h2>Get in touch.</h2>
  <div class="flex gap-4 flex-wrap justify-center">
    {#each LINKS as link}
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        class="button flex items-center gap-2"
      >
        <link.icon class="w-6 h-6" aria-label="({link.name} Icon)" />
        <span>{link.name}</span>
      </a>
    {/each}
  </div>
</div>
