<template>
  <BookPage last="/" next="/story/womb">
    <template #left>
      <h1>Me</h1>
      <p>
        Ok. It's hard to define who I am just with a few words. So I decided to
        start writing my entire story of life here, it's not like somebody's
        gonna find it anyway.
      </p>
    </template>

    <template #right>
      <div class="flex flex-col items-center">
        <p>First of all, this is me.</p>
        <NuxtImg src="/illustrations/me.svg" width="42"></NuxtImg>
        <p>
          I hope you are able to realize how beautiful I am by this drawing.
          Really big hair and diamond shaped face...
        </p>
      </div>
    </template>
  </BookPage>
</template>
