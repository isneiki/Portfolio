<template>
  <BookPage next="/story/pilot">
    <template #left>
      <h1>My secret diary</h1>
      <p>
        I really hope nobody finds you! If someone were to peek into this...
        well, let's hope that won't happen!
      </p>
      <ul class="list-disc ml-4 md:ml-6 *:bg-yellow-200 *:w-24 *:mb-1">
        <li><NuxtLink>Story</NuxtLink></li>
        <li><NuxtLink>School</NuxtLink></li>
        <li><NuxtLink>Projects</NuxtLink></li>
        <li><NuxtLink>Resume</NuxtLink></li>
      </ul>
    </template>
    <template #right>
      <h1>Yo</h1>
      <p>
        As you may have noticed, this isn't a common portfolio. It's designed to
        be like diary of a wimpy kid, but with my touch on it. If you are a
        recruiter, you can jump to the important parts :)
      </p>
    </template>
  </BookPage>
</template>
