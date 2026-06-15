<template>
  <div class="row mb-5">
    <div class="col-12">
      <div class="card">
        <div class="card-body p-0">
          <div
            class="table-responsive"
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
import WarehouseLayoutBase from "@/components/pages/warehouse-layout/WarehouseLayoutBase.vue";
import type { WarehouseLayoutConfig as LayoutConfig } from "@/services/warehouse-layout-config/type";
import { useRouter } from "vue-router";

export default defineComponent({
  name: "dummy-floor-five",
  components: { WarehouseLayoutBase },
  setup() {
    const router = useRouter();

    const colors = {
      green: "#e2efda", // Hijau untuk produksi
      blue: "#ddebf7", // Biru untuk area simpan/logistik
      orange: "#fff2cc", // Oranye untuk ruang ganti/kantor
      grey: "#d9d9d9", // Abu-abu untuk koridor/jalan
    };

    const layout = ref<LayoutConfig>({
      base: {
        cols: 61,
        rows: 31,
        cell_size: 22, // in px per square
      },
      pillars: [],
      obstacles: [],
      architecture: [
        {
          name: "外包裝區",
          x: 0,
          y: 0,
          w: 18,
          h: 14,
          color: colors.green,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
          clickable: true,
          urlLocation: "/prod/packaging-area",
        },
        {
          name: "緩衝區",
          x: 12,
          y: 0,
          w: 6,
          h: 6,
          color: colors.grey,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
          clickable: true,
        },
        {
          name: "外包裝區",
          x: 0,
          y: 14,
          w: 18,
          h: 15,
          color: colors.green,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
          clickable: true,
          urlLocation: "/prod/finished-goods-area",
        },
        {
          name: "逃生梯",
          x: 0,
          y: 14,
          w: 5,
          h: 9,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "梯廳",
          x: 5,
          y: 14,
          w: 7,
          h: 5,
          color: colors.orange,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "貨梯",
          x: 5,
          y: 19,
          w: 6,
          h: 4,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "走道",
          x: 18,
          y: 0,
          w: 4,
          h: 29,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },

        {
          name: "自動生產區",
          x: 22,
          y: 0,
          w: 24,
          h: 7,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
          clickable: true,
          urlLocation: "/prod/automatic-production-area",
        },
        {
          name: "浴塵室",
          x: 22,
          y: 7,
          w: 2,
          h: 2,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          x: 22,
          y: 9,
          w: 2,
          h: 4,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "二次更衣區",
          x: 24,
          y: 7,
          w: 6,
          h: 6,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "洗手區",
          x: 30,
          y: 7,
          w: 3,
          h: 6,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "女更衣室",
          x: 33,
          y: 7,
          w: 7,
          h: 3,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "男更衣室",
          x: 33,
          y: 10,
          w: 7,
          h: 3,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "換鞋區",
          x: 40,
          y: 7,
          w: 6,
          h: 6,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },

        {
          name: "液體區",
          x: 22,
          y: 13,
          w: 9,
          h: 6,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
          clickable: true,
          urlLocation: "/prod/liquid-production-area",
        },
        {
          name: "洗滌區",
          x: 31,
          y: 13,
          w: 6,
          h: 6,
          color: colors.green,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "粉體區",
          x: 22,
          y: 19,
          w: 15,
          h: 5,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
          clickable: true,
          urlLocation: "/prod/powder-production-area",
        },
        {
          name: "物料浴塵室",
          x: 37,
          y: 13,
          w: 9,
          h: 3,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "緩衝區",
          x: 37,
          y: 16,
          w: 9,
          h: 5,
          color: colors.grey,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "緩衝區",
          x: 37,
          y: 21,
          w: 9,
          h: 3,
          color: colors.grey,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "配料區",
          x: 22,
          y: 24,
          w: 11,
          h: 5,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
          clickable: true,
          urlLocation: "/formula-rooms/summary",
        },
        {
          name: "餘料區",
          x: 33,
          y: 24,
          w: 13,
          h: 5,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
          clickable: true,
          urlLocation: "/production-staging-areas/summary",
        },

        {
          name: "客貨梯",
          x: 46,
          y: 18,
          w: 6,
          h: 5,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "陽台",
          x: 46,
          y: 23,
          w: 6,
          h: 6,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },

        {
          name: "機房",
          x: 55,
          y: 0,
          w: 6,
          h: 24,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          x: 46,
          y: 0,
          w: 9,
          h: 18,
          color: colors.orange,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          x: 52,
          y: 18,
          w: 3,
          h: 13,
          color: colors.orange,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          x: 55,
          y: 24,
          w: 6,
          h: 4,
          color: colors.orange,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          x: 55,
          y: 28,
          w: 3,
          h: 3,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "廁所",
          x: 58,
          y: 28,
          w: 3,
          h: 3,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
      ],
    });

    const isShowRackLabel = ref<boolean>(false);
    const selectedLocation = ref<any>(null);
    const selectedArea = ref<any>(null);

    const onSelectedCell = (val) => {
      selectedLocation.value = val;
    };

    const onSelectedArea = (val) => {
      selectedArea.value = val;
      console.log(selectedArea.value.area.urlLocation);
      console.log(selectedArea.value.label);

      if (!selectedArea.value.area.urlLocation) return;

      router.push(selectedArea.value.area.urlLocation);
    };

    return {
      layout,
      isShowRackLabel,
      onSelectedCell,
      onSelectedArea,
    };
  },
});
</script>
<style scoped>
.table-responsive::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}
.table-responsive::-webkit-scrollbar-thumb {
  background: #e1e3ea;
}
</style>
