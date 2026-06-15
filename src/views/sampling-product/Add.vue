<template>
  <SamplingProductForm :random-id="randomId"></SamplingProductForm>
</template>
<script lang="ts">
import { defineComponent } from "vue";
import SamplingProductForm from "@/components/pages/sampling-product/SamplingProductForm.vue";
import moment from "moment";

export default defineComponent({
  name: "sampling-product-add",
  components: {
    SamplingProductForm,
  },
  setup() {
    const now = moment();
    const timeStr = now.format("YYMMDDHHmmssSSS");
    const random = Math.floor(Math.random() * 900) + 100;
    const combined = timeStr + random.toString();
    let randomId = combined;

    if (parseInt(randomId) > 2147483647) {
      randomId = combined.slice(-9);
    }

    return {
      randomId,
    };
  },
});
</script>
