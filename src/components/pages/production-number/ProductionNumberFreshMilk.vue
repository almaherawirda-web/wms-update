<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <template v-for="(item, index) in receptions" :key="index">
        <div class="card">
          <div class="card-body">
            <h3 class="d-flex gap-2 mb-5">
              <KTIcon icon-name="cube-2" icon-class="fs-2" />
              <span>Tank Information</span>
            </h3>
            <div class="mb-10">
              <TankInformation :payloads="item.tank_information" />
            </div>

            <!-- Spec -->
            <h3 class="d-flex gap-2 mb-5">
              <KTIcon icon-name="cube-2" icon-class="fs-2" />
              <span>Final Specification Information</span>
            </h3>
            <div class="mb-10">
              <FinalSpec :payloads="item.final_spec" />
            </div>
            <!-- End -->

            <!-- Reception list -->
            <div class="d-flex justify-content-between">
              <h3 class="d-flex gap-2 mb-5">
                <KTIcon icon-name="cube-2" icon-class="fs-2" />
                <span>Reception Information</span>
              </h3>

              <button
                class="btn btn-secondary btn-sm d-flex gap-2 align-items-center"
                @click="item.is_show_reception = !item.is_show_reception"
              >
                <template v-if="item.is_show_reception">
                  <KTIcon icon-name="eye-slash" icon-class="fs-4" />
                  <span>Hide</span>
                </template>
                <template v-else>
                  <KTIcon icon-name="eye" icon-class="fs-4" />
                  <span>Show</span>
                </template>
              </button>
            </div>
            <div v-if="item.is_show_reception" class="mb-10">
              <ReceptionList :payloads="item.receptions" />
            </div>
            <!-- End -->
          </div>
        </div>
      </template>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import type { ProductionNumber } from "@/services/production-number/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import { useReportMaterialStore } from "@/services/report/material/ReportMaterialService";
import type { ReportFreshMilkReceptionFinalSpec } from "@/services/report/fresh-milk/type";
import errorHandler from "@/services/ErrorService";
import ReceptionList from "@/components/particles/tank/ReceptionList1.vue";
import FinalSpec from "@/components/particles/tank/FinalSpec1.vue";
import TankInformation from "@/components/particles/tank/TankInformation1.vue";

export default defineComponent({
  name: "production-number-fresh-milk",
  components: { TankInformation, FinalSpec, ReceptionList, KTIcon },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => ProductionNumber,
      required: true,
    },
  },
  setup(props) {
    const reportMaterialStore = useReportMaterialStore();
    const receptions = ref<ReportFreshMilkReceptionFinalSpec[]>([]);

    const getData = () => {
      reportMaterialStore
        .getFreshMilkReception(props.payloads.uuid)
        .then((response) => {
          receptions.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    watch(
      () => props.payloads.uuid,
      (val) => {
        if (val) {
          getData();
        }
      },
      { immediate: true }
    );

    return {
      receptions,
    };
  },
});
</script>
