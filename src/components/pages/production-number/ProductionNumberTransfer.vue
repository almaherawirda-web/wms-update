<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <h3 class="d-flex gap-2 mb-5">
        <KTIcon icon-name="cube-2" icon-class="fs-2" />
        <span>Fresh Milk Transfer Information</span>
      </h3>

      <TransferList :payloads="transferList" />
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import type { ProductionNumber } from "@/services/production-number/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import { useReportMaterialStore } from "@/services/report/material/ReportMaterialService";
import type { ReportFreshMilkTransfer } from "@/services/report/fresh-milk/type";
import errorHandler from "@/services/ErrorService";
import TransferList from "@/components/particles/tank/TransferList1.vue";

export default defineComponent({
  name: "production-number-transfer",
  components: { TransferList, KTIcon },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => ProductionNumber,
      required: true,
    },
  },
  setup(props) {
    const reportMaterialStore = useReportMaterialStore();
    const transferList = ref<ReportFreshMilkTransfer[]>([]);

    const getTransferList = () => {
      reportMaterialStore
        .getFreshMilkTransfer(props.payloads.uuid)
        .then((response) => {
          transferList.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    watch(
      () => props.payloads.uuid,
      (val) => {
        if (val) {
          getTransferList();
        }
      },
      { immediate: true }
    );

    return {
      transferList,
    };
  },
});
</script>
