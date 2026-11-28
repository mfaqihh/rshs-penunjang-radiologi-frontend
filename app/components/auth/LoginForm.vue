<script setup lang="ts">
const { username, usernameAttrs, password, passwordAttrs, errors, isSubmitting, submitError, onSubmit } =
  useLoginForm()
</script>

<template>
  <form class="flex flex-col gap-5" novalidate @submit.prevent="onSubmit">
    <Message v-if="submitError" severity="error" icon="pi pi-exclamation-circle">
      {{ submitError }}
    </Message>

    <FormField id="username" label="NIP atau nama pengguna" :error="errors.username">
      <InputText
        id="username"
        v-model="username"
        v-bind="usernameAttrs"
        type="text"
        autocomplete="username"
        autofocus
        fluid
        :invalid="Boolean(errors.username)"
        :aria-describedby="errors.username ? 'username-error' : undefined"
      />
    </FormField>

    <FormField id="password" label="Kata sandi" :error="errors.password">
      <Password
        v-model="password"
        v-bind="passwordAttrs"
        input-id="password"
        :feedback="false"
        toggle-mask
        fluid
        :invalid="Boolean(errors.password)"
      />
    </FormField>

    <Button type="submit" label="Masuk" size="large" fluid :loading="isSubmitting" />
  </form>
</template>
