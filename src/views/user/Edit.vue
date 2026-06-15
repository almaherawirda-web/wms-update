<template>
  <UserForm widget-classes="mb-5 mb-xl-8" :data-id="String(id)" />
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import UserForm from "@/components/pages/user/UserForm.vue";

export default defineComponent({
  name: "user-edit",
  components: { UserForm },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return { id };
  },
});
</script>
