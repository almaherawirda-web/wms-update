<template>
  <div class="d-flex flex-column flex-lg-row flex-column-fluid min-vh-100">
    <div
      class="d-flex flex-column flex-lg-row-fluid w-lg-50 p-10 order-2 order-lg-1 justify-content-center"
    >
      <div class="d-flex flex-center flex-column flex-lg-row-fluid">
        <div class="w-lg-500px p-2">
          <router-view></router-view>
        </div>
      </div>
    </div>

    <div
      class="d-flex flex-lg-row-fluid w-lg-50 bgi-size-cover bgi-position-center order-1 order-lg-2"
      :style="`background-image: url('${getAssetPath(
        'media/illustrations/bg-future-warehouse.png'
      )}')`"
    >
      <div class="d-flex flex-column flex-center py-3 px-md-15 w-100">
        <div class="text-login mt-auto d-none d-lg-block">
          <h1
            class="d-none d-lg-block text-white fs-2qx fw-bolder text-center mb-3"
          >
            Flexible-Precision-Reliable-Real Time
          </h1>

          <div class="d-none d-lg-block text-white fs-base text-center">
            We provide you full warehouse information system, with data link in
            every workstation.<br />
          </div>
          <span
            class="d-none d-lg-block text-white fs-2 fw-bolder text-center mb-3"
          >
            :: Easy Efficiency Information ::
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { getAssetPath } from "@/core/helpers/assets";
import { defineComponent, onMounted } from "vue";
import LayoutService from "@/core/services/LayoutService";
import { useBodyStore } from "@/stores/body";

export default defineComponent({
  name: "auth-layout",
  components: {},
  setup() {
    const store = useBodyStore();

    onMounted(() => {
      LayoutService.emptyElementClassesAndAttributes(document.body);

      store.addBodyClassname("app-blank");
      store.addBodyClassname("bg-body");
    });

    return {
      getAssetPath,
    };
  },
});
</script>
<style scoped>
.text-login {
  background-color: #000;
  padding: 15px;
  border-radius: 15px;
  opacity: 0.9;
}
</style>
