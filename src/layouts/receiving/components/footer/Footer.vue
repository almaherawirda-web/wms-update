<template>
  <div v-if="footerDisplay" id="kt_app_footer" class="app-footer">
    <div
      class="app-container d-flex flex-column flex-md-row flex-center flex-md-stack py-3"
      :class="{
        'container-fluid': footerWidthFluid,
        'container-xxl': !footerWidthFluid,
      }"
    >
      <div class="text-gray-900 order-2 order-md-1">
        <span class="text-muted fw-semibold me-1"
          >{{ new Date().getFullYear() }}©</span
        >
        <a
          href="https://google.com"
          target="_blank"
          class="text-gray-800 text-hover-primary"
        >
          {{ copyrightLabel }}
        </a>
      </div>
      <ul
        class="menu menu-gray-600 menu-hover-primary fw-semibold order-1"
      ></ul>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import {
  footerDisplay,
  footerWidthFluid,
} from "@/layouts/default-layout/config/helper";
import { useAuthStore } from "@/stores/auth";

export default defineComponent({
  name: "receiving-theme-footer",
  components: {},
  setup() {
    const authStore = useAuthStore();
    const copyrightLabel = ref<string>("");

    onMounted(() => {
      if (authStore) {
        const setting = JSON.parse(authStore.getWebSetting() ?? "");
        copyrightLabel.value = setting.app_name;
      }
    });

    return {
      footerWidthFluid,
      footerDisplay,
      copyrightLabel,
    };
  },
});
</script>
