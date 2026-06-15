<template>
  <div class="row mb-5">
    <div class="col-12">
      <div class="card">
        <div class="card-body">
          <div
            class="table-responsive border rounded"
            style="min-height: 200px; overflow: auto"
          >
            <WarehouseLayoutBase
              :layout="layout"
              :is-show-rack-label="isShowRackLabel"
              :location-font="`16px`"
              @selected-cell="onSelectedCell"
              @selected-area="onSelectedArea"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import type { WarehouseLayoutConfig as LayoutConfig } from "@/services/warehouse-layout-config/type";
import WarehouseLayoutBase from "@/components/pages/warehouse-layout/WarehouseLayoutBase.vue";

export default defineComponent({
  name: "prod-automatic-production-area",
  components: { WarehouseLayoutBase },
  setup() {
    const colors = {
      green: "#e2efda", // Hijau untuk produksi
      blue: "#ddebf7", // Biru untuk area simpan/logistik
      orange: "#fff2cc", // Oranye untuk ruang ganti/kantor
      grey: "#d9d9d9", // Abu-abu untuk koridor/jalan
    };

    const layout = ref<LayoutConfig>({
      base: {
        cols: 50,
        rows: 20,
        cell_size: 20, // in px per square
      },
      pillars: [],
      obstacles: [],
      architecture: [
        {
          name: "自動生產區",
          x: 0,
          y: 0,
          w: 24,
          h: 7,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
      ],
    });

    const isShowRackLabel = ref<boolean>(false);

    const onSelectedCell = () => {};

    const onSelectedArea = () => {};

    return {
      layout,
      isShowRackLabel,
      onSelectedCell,
      onSelectedArea,
    };
  },
});
</script>
