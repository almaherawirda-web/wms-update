<template>
  <table class="table table-bordered table-striped mb-10">
    <thead>
      <tr class="bg-light-primary">
        <th class="text-center w-50px">#</th>
        <th>Material</th>
        <th class="text-center w-150px">Request</th>
        <th class="text-center w-150px">Usage</th>
      </tr>
    </thead>
    <tbody>
      <template v-for="(item, index) in payloads" :key="index">
        <tr>
          <td class="text-center">
            <KTIcon
              icon-name="search-list"
              icon-class="fs-2"
              role="button"
              @click="onShowMaterialDetailModal"
            />
          </td>
          <td>{{ item.material }}</td>
          <td class="text-end">
            {{ $numberFormat(item.request_amount ?? 0) }}
          </td>
          <td class="text-end">{{ $numberFormat(item.usage_amount ?? 0) }}</td>
        </tr>
      </template>

      <tr v-if="payloads.length < 1">
        <td colspan="4">No data found.</td>
      </tr>
    </tbody>
  </table>

  <ProductionNumberMaterialDetailModal
    v-if="showMaterialDetailModal"
    :show="showMaterialDetailModal"
    @close-modal="onCloseModal"
  />
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import type { ReportMaterialUsage } from "@/services/report/material/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import ProductionNumberMaterialDetailModal from "@/components/pages/production-number/ProductionNumberMaterialDetailModal.vue";

export default defineComponent({
  name: "particles-material-usage-1",
  components: { ProductionNumberMaterialDetailModal, KTIcon },
  props: {
    payloads: {
      type: Object as () => ReportMaterialUsage[],
      required: true,
    },
  },
  setup() {
    const showMaterialDetailModal = ref<boolean>(false);

    const onShowMaterialDetailModal = () => {
      showMaterialDetailModal.value = true;
    };

    const onCloseModal = () => {
      showMaterialDetailModal.value = false;
    };

    return {
      showMaterialDetailModal,
      onShowMaterialDetailModal,
      onCloseModal,
    };
  },
});
</script>
