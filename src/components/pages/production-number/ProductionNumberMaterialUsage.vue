<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <h3 class="d-flex gap-2 mb-5">
        <KTIcon icon-name="cube-2" icon-class="fs-2" />
        <span>Raw Material</span>
      </h3>

      <MaterialUsageList :payloads="rawMaterials" />

      <h3 class="d-flex gap-2 mb-5">
        <KTIcon icon-name="cube-2" icon-class="fs-2" />
        <span>Packaging Material</span>
      </h3>

      <MaterialUsageList :payloads="packagingMaterials" />
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import type { ProductionNumber } from "@/services/production-number/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import { useReportMaterialStore } from "@/services/report/material/ReportMaterialService";
import type { ReportMaterialUsage } from "@/services/report/material/type";
import errorHandler from "@/services/ErrorService";
import MaterialUsageList from "@/components/particles/material/MaterialUsage1.vue";

export default defineComponent({
  name: "production-number-material-usage",
  components: { MaterialUsageList, KTIcon },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => ProductionNumber,
      required: true,
    },
  },
  setup(props) {
    const reportMaterialStore = useReportMaterialStore();
    const rawMaterials = ref<ReportMaterialUsage[]>([]);
    const packagingMaterials = ref<ReportMaterialUsage[]>([]);

    const getRawMaterial = () => {
      reportMaterialStore
        .getMaterialUsage(props.payloads.uuid, "RM")
        .then((response) => {
          rawMaterials.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const getPackagingMaterial = () => {
      reportMaterialStore
        .getMaterialUsage(props.payloads.uuid, "PM")
        .then((response) => {
          packagingMaterials.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    watch(
      () => props.payloads.uuid,
      (val) => {
        if (val) {
          getRawMaterial();
          getPackagingMaterial();
        }
      },
      { immediate: true }
    );

    return {
      rawMaterials,
      packagingMaterials,
    };
  },
});
</script>
