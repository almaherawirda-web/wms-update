<template>
  <div class="row">
    <div
      v-if="userRole === 'factory_security'"
      class="col-12 col-md-6 mb-5 mb-md-0"
    >
      <div class="card">
        <div class="card-body">
          <div class="d-flex flex-column align-items-center">
            <KTIcon icon-name="truck" icon-class="fs-5tx py-5" />

            <h2>Scan Dispatch Truck</h2>
            <span class="text-muted"
              >Point the camera at the license plate</span
            >

            <RouterLink :to="`/dispatch-input/truck`">
              <button type="button" class="btn btn-primary mt-10">
                Scan Now
              </button>
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
    <div
      class="col-12"
      :class="[userRole === 'factory_security' ? 'col-md-6' : '']"
    >
      <div class="card">
        <div class="card-body">
          <div class="d-flex flex-column align-items-center">
            <KTIcon icon-name="scan-barcode" icon-class="fs-5tx py-5" />

            <h2>Scan Document QR Code</h2>
            <span class="text-muted">Point the camera at qr code document</span>

            <RouterLink :to="`/dispatch-input/qrcode?step=1`">
              <button type="button" class="btn btn-primary mt-10">
                Scan Now
              </button>
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import { useAuthStore } from "@/stores/auth";
import { getAssetPath } from "@/core/helpers/assets";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "dispatch-input-dashboard",
  components: { KTIcon },
  setup() {
    const authStore = useAuthStore();
    const userRole = ref<string>("");
    const storedUser = authStore.getUserInformation();

    if (storedUser) {
      const userInformation = JSON.parse(storedUser);
      userRole.value = userInformation.role;
    }

    return {
      getAssetPath,
      userRole,
    };
  },
});
</script>
