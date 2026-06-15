<template>
  <ForkliftForm widget-classes="mb-5 mb-xl-8"></ForkliftForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import ForkliftForm from "@/components/pages/forklift/ForkliftForm.vue";

export default defineComponent({
  name: "forklift-add",
  components: {
    ForkliftForm,
  },
  setup() {},
});
</script>
