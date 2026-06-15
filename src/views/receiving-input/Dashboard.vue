<template>
  <div class="d-flex gap-3">
    <template v-if="utility.scan_truck">
      <div class="card flex-fill">
        <div class="card-body">
          <div class="d-flex flex-column align-items-center">
            <KTIcon icon-name="truck" icon-class="fs-5tx py-5 text-warning" />

            <h2>Scan Incoming Truck</h2>
            <span class="text-muted">
              Point the camera at the license plate
            </span>

            <RouterLink :to="`/receiving-input/truck`">
              <button type="button" class="btn btn-warning mt-10">
                Scan Now
              </button>
            </RouterLink>
          </div>
        </div>
      </div>
    </template>

    <template v-if="utility.scan_incoming_document">
      <div class="card flex-fill">
        <div class="card-body">
          <div class="d-flex flex-column align-items-center">
            <KTIcon icon-name="document" icon-class="fs-5tx py-5 text-info" />

            <h2>Scan Incoming Document</h2>
            <span class="text-muted">
              Point the camera on the document QR Code
            </span>

            <RouterLink :to="`/receiving-input/document`">
              <button type="button" class="btn btn-info mt-10">Scan Now</button>
            </RouterLink>
          </div>
        </div>
      </div>
    </template>

    <template v-if="utility.scan_receiving">
      <div class="card flex-fill">
        <div class="card-body">
          <div class="d-flex flex-column align-items-center">
            <KTIcon
              icon-name="scan-barcode"
              icon-class="fs-5tx py-5 text-primary"
            />

            <h2>Scan Document QR Code</h2>
            <span class="text-muted">Point the camera at qr code document</span>

            <RouterLink :to="`/receiving-input/qrcode?step=1`">
              <button type="button" class="btn btn-primary mt-10">
                Scan Now
              </button>
            </RouterLink>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import { useWorkstationStore } from "@/services/workstation/WorkstationService";
import errorHandler from "@/services/ErrorService";
import type { WorkstationUtility } from "@/services/workstation/type";

export default defineComponent({
  name: "receiving-dashboard",
  components: { KTIcon },
  setup() {
    const workstationStore = useWorkstationStore();
    const utility = ref<WorkstationUtility>({} as WorkstationUtility);

    const getUtility = () => {
      workstationStore
        .getWorkstationUtility()
        .then((response) => {
          utility.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    onMounted(() => {
      getUtility();
    });

    return {
      utility,
    };
  },
});
</script>
