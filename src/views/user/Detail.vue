<template>
  <UserData widget-classes="mb-5 mb-xl-8" :data-id="String(id)" />
</template>
<script lang="ts">
import { defineComponent } from "vue";
import { useRoute } from "vue-router";
import UserData from "@/components/pages/user/UserData.vue";

export default defineComponent({
  name: "user-detail",
  components: { UserData },
  setup() {
    const route = useRoute();
    const id = route.params.uuid;

    return {
      id,
    };
  },
});
</script>
