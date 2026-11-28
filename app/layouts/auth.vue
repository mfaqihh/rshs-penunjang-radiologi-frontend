<template>
  <div class="grid min-h-dvh lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
    <!-- Panel kiri hanya tampil di layar lebar. Isinya dekoratif, kecuali pernyataan singkat produk. -->
    <aside class="hidden flex-col overflow-hidden bg-film-900 text-white lg:flex">
      <div class="flex flex-1 flex-col justify-between gap-12 p-12">
        <AppLogo inverted />

        <div class="max-w-md">
          <p class="text-3xl font-bold leading-tight tracking-tight text-balance xl:text-4xl">
            Order, pemeriksaan, dan hasil radiologi dalam satu sistem.
          </p>
          <p class="mt-4 text-film-200">
            Untuk radiografer, dokter spesialis radiologi, dan admin unit radiologi.
          </p>
        </div>
      </div>

      <div class="h-[min(38vh,22rem)] min-h-48">
        <AuthStepWedge />
      </div>
    </aside>

    <main class="flex flex-col justify-center bg-white px-6 py-10 sm:px-12">
      <div class="mx-auto w-full max-w-sm">
        <AppLogo class="mb-10 lg:hidden" />
        <slot />
      </div>
    </main>
  </div>
</template>
