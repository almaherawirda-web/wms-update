<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <!-- Information -->
      <div class="mb-10">
        <h3 class="d-flex gap-2 mb-5">
          <KTIcon icon-name="information-2" icon-class="fs-2" />
          <span>Tank Information</span>
        </h3>
        <div class="mb-10">
          <TankInformation :payloads="tankInformation" />
        </div>
      </div>

      <!-- Reception -->
      <div class="mb-10">
        <h3 class="d-flex gap-2 mb-5">
          <KTIcon icon-name="truck" icon-class="fs-2" />
          <span>Reception Information</span>
        </h3>
        <div class="mb-10">
          <ReceptionList :payloads="receptionList" />
        </div>
      </div>

      <!-- Final Spec -->
      <div class="mb-10">
        <h3 class="d-flex gap-2 mb-5">
          <KTIcon icon-name="notepad-bookmark" icon-class="fs-2" />
          <span>Final Specification Information</span>
        </h3>
        <div class="mb-10">
          <FinalSpec :payloads="finalSpec" />
        </div>
      </div>

      <!-- Transfer -->
      <div class="mb-10">
        <h3 class="d-flex gap-2 mb-5">
          <KTIcon icon-name="arrow-mix" icon-class="fs-2" />
          <span>Fresh Milk Transfer Information</span>
        </h3>
        <div class="mb-5">
          <TransferList :payloads="transferList" />
        </div>
      </div>

      <!-- Total left -->
      <div class="mb-10">
        <table class="table table-bordered">
          <tbody>
            <tr>
              <td class="w-75">
                <span>Total Receiving</span>
              </td>
              <td class="w-25 bg-light-primary text-end">
                <span class="fw-bolder"
                  >{{ $numberFormat(totalReceiving ?? 0) }} kg</span
                >
              </td>
            </tr>
            <tr>
              <td class="w-75">
                <span>Total Transfer</span>
              </td>
              <td class="w-25 bg-light-primary text-end">
                <span class="fw-bolder"
                  >{{ $numberFormat(totalTransfer ?? 0) }} kg</span
                >
              </td>
            </tr>
            <tr>
              <td class="w-75">
                <span>Total left</span>
              </td>
              <td class="w-25 bg-light-primary text-end">
                <span class="fw-bolder"
                  >{{ $numberFormat(totalLeft ?? 0) }} kg</span
                >
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref, watch } from "vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import TankInformation from "@/components/particles/tank/TankInformation1.vue";
import ReceptionList from "@/components/particles/tank/ReceptionList1.vue";
import TransferList from "@/components/particles/tank/TransferList1.vue";
import { useReportFreshMilkStore } from "@/services/report/fresh-milk/ReportFreshMilkService";
import errorHandler from "@/services/ErrorService";
import type {
  ReportFreshMilkFinalSpec,
  ReportFreshMilkReception,
  ReportFreshMilkTankInformation,
  ReportFreshMilkTransfer,
} from "@/services/report/fresh-milk/type";
import FinalSpec from "@/components/particles/tank/FinalSpec1.vue";

export default defineComponent({
  name: "warehouse-report-fresh-milk-data",
  components: {
    FinalSpec,
    TransferList,
    ReceptionList,
    TankInformation,
    KTIcon,
  },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    tankNumber: {
      type: String,
      required: true,
    },
  },
  setup(props) {
    const reportFreshMilkStore = useReportFreshMilkStore();
    const tankInformation = ref<ReportFreshMilkTankInformation>({
      tank_number: "",
      tank_id: "",
      first_receiving: "",
      last_receiving: "",
      expired_date: "",
    });
    const receptionList = ref<ReportFreshMilkReception[]>([]);
    const transferList = ref<ReportFreshMilkTransfer[]>([]);
    const finalSpec = ref<ReportFreshMilkFinalSpec>({
      system: {
        protein: 0,
        fat: 0,
        total_solid: 0,
        quantity: 0,
        is_confirmed: false,
      },
      qc: {
        protein: 0,
        fat: 0,
        total_solid: 0,
        quantity: 0,
        is_confirmed: false,
      },
    });
    const totalReceiving = ref<number>(0);
    const totalTransfer = ref<number>(0);
    const totalLeft = ref<number>(0);

    const getTankInformation = () => {
      reportFreshMilkStore
        .getTankInformation(props.tankNumber)
        .then((response) => {
          tankInformation.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const getReceptionList = () => {
      reportFreshMilkStore
        .getReceptions(props.tankNumber)
        .then((response) => {
          receptionList.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const getTransferList = () => {
      reportFreshMilkStore
        .getTransfers(props.tankNumber)
        .then((response) => {
          transferList.value = response.data.data;
          countTransfer();
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const getFinalSpec = () => {
      reportFreshMilkStore
        .getFinalSpec(props.tankNumber)
        .then((response) => {
          finalSpec.value = response.data.data;
          countSpec();
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const countSpec = () => {
      if (finalSpec.value.system.is_confirmed) {
        totalReceiving.value = finalSpec.value.system.quantity;
      } else {
        totalReceiving.value = finalSpec.value.qc.quantity;
      }
    };

    const countTransfer = () => {
      if (transferList.value.length > 0) {
        for (const item of transferList.value) {
          totalTransfer.value += item.actual;
        }
      }
    };

    onMounted(() => {
      getTankInformation();
      getReceptionList();
      getTransferList();
      getFinalSpec();
    });

    watch(
      () => [totalReceiving.value, totalTransfer.value],
      (val) => {
        if (val[0] > 0) {
          totalLeft.value = val[0] - val[1];
        }
      },
      { immediate: true }
    );

    return {
      tankInformation,
      receptionList,
      transferList,
      finalSpec,
      totalReceiving,
      totalTransfer,
      totalLeft,
    };
  },
});
</script>
