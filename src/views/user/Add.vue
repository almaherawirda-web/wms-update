<template>
  <UserForm widget-classes="mb-5 mb-xl-8" />
</template>

<script lang="ts">
import { defineComponent } from "vue";
import UserForm from "@/components/pages/user/UserForm.vue";

export default defineComponent({
  name: "user-add",
  components: { UserForm },
});
</script>
