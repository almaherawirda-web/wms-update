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
  name: "dummy-floor-four",
  components: { WarehouseLayoutBase },
  setup() {
    const router = useRouter();

    const colors = {
      green: "#e2efda", // Hijau untuk produksi
      blue: "#ddebf7", // Biru untuk area simpan/logistik
      orange: "#fff2cc", // Oranye untuk ruang ganti/kantor
      grey: "#d9d9d9", // Abu-abu untuk koridor/jalan
      yellow: "#fcf300",
    };

    const layout = ref<LayoutConfig>({
      base: {
        cols: 70,
        rows: 32,
        cell_size: 22, // in px per square
      },
      pillars: [],
      obstacles: [],
      architecture: [
        // row 1
        {
          name: "樓梯間",
          x: 0,
          y: 0,
          w: 4,
          h: 5,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "乾燥區",
          x: 4,
          y: 0,
          w: 10,
          h: 5,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "手動給袋充填包裝區 2",
          x: 14,
          y: 0,
          w: 22,
          h: 5,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "手動給袋充填包裝區 1",
          x: 36,
          y: 0,
          w: 8,
          h: 5,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },

        // row 2
        {
          name: "洗滌區",
          x: 0,
          y: 5,
          w: 7,
          h: 5,
          color: colors.green,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "水平機包裝區",
          x: 7,
          y: 5,
          w: 25,
          h: 7,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "自動給袋充填包裝區",
          x: 32,
          y: 5,
          w: 12,
          h: 7,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },

        // row 3
        {
          name: "晾乾區",
          x: 0,
          y: 10,
          w: 7,
          h: 9,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "秤料區",
          x: 7,
          y: 12,
          w: 9,
          h: 7,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "混拌區",
          x: 16,
          y: 12,
          w: 16,
          h: 7,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "過篩區",
          x: 32,
          y: 12,
          w: 12,
          h: 7,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },

        // row 3-1
        {
          name: "外包裝區 2",
          x: 44,
          y: 0,
          w: 12,
          h: 10,
          color: colors.green,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          x: 44,
          y: 9,
          w: 7,
          h: 1,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          x: 44,
          y: 10,
          w: 2,
          h: 4,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "洗手區",
          x: 46,
          y: 10,
          w: 5,
          h: 4,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "浴塵室",
          x: 46,
          y: 12,
          w: 3,
          h: 2,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "女更衣區",
          x: 51,
          y: 10,
          w: 3,
          h: 2,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "男更衣區",
          x: 51,
          y: 12,
          w: 3,
          h: 2,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "換鞋區",
          x: 54,
          y: 10,
          w: 2,
          h: 4,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "外包裝區 1",
          x: 44,
          y: 14,
          w: 12,
          h: 5,
          color: colors.green,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          x: 44,
          y: 14,
          w: 7,
          h: 1,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },

        // row 4
        {
          name: "走道",
          x: 0,
          y: 19,
          w: 56,
          h: 3,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },

        // row 5
        {
          name: "鹹式香料區",
          x: 0,
          y: 22,
          w: 7,
          h: 9,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "餘料暫存區",
          x: 7,
          y: 22,
          w: 9,
          h: 9,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "一噸區",
          x: 16,
          y: 22,
          w: 8,
          h: 9,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "造粒區",
          x: 24,
          y: 22,
          w: 8,
          h: 5,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          x: 24,
          y: 27,
          w: 4,
          h: 4,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          x: 28,
          y: 27,
          w: 4,
          h: 4,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "真空吸料區",
          x: 32,
          y: 22,
          w: 12,
          h: 9,
          color: colors.blue,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "生產用料倉庫",
          x: 44,
          y: 22,
          w: 12,
          h: 9,
          color: colors.green,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },

        // right
        {
          name: "",
          x: 56,
          y: 0,
          w: 12,
          h: 31,
          color: colors.orange,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "廁所",
          x: 65,
          y: 0,
          w: 3,
          h: 5,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "洗衣區",
          x: 65,
          y: 5,
          w: 3,
          h: 3,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "客貨梯",
          x: 60,
          y: 8,
          w: 4,
          h: 2,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "",
          x: 64,
          y: 8,
          w: 4,
          h: 2,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "貨梯",
          x: 60,
          y: 27,
          w: 4,
          h: 2,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "樓梯間",
          x: 60,
          y: 29,
          w: 4,
          h: 2,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "辦公室",
          x: 64,
          y: 24,
          w: 4,
          h: 7,
          color: "#FFF",
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },

        // yellow block
        {
          name: "   5",
          x: 16,
          y: 1,
          w: 2,
          h: 1,
          color: colors.yellow,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "   7",
          x: 19,
          y: 1,
          w: 2,
          h: 1,
          color: colors.yellow,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "   8",
          x: 22,
          y: 1,
          w: 2,
          h: 1,
          color: colors.yellow,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "  14",
          x: 27,
          y: 1,
          w: 2,
          h: 1,
          color: colors.yellow,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "  13",
          x: 19,
          y: 10,
          w: 2,
          h: 1,
          color: colors.yellow,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "  12",
          x: 39,
          y: 1,
          w: 2,
          h: 1,
          color: colors.yellow,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "  4",
          x: 34,
          y: 11,
          w: 2,
          h: 1,
          color: colors.yellow,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "  9",
          x: 36,
          y: 10,
          w: 2,
          h: 1,
          color: colors.yellow,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "  6",
          x: 38,
          y: 10,
          w: 2,
          h: 1,
          color: colors.yellow,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "  2",
          x: 16,
          y: 16,
          w: 2,
          h: 1,
          color: colors.yellow,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "  11",
          x: 34,
          y: 13,
          w: 2,
          h: 1,
          color: colors.yellow,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "  1",
          x: 24,
          y: 23,
          w: 2,
          h: 1,
          color: colors.yellow,
          type: "others",
          numberingMode: "legacy",
          labelPosition: "right",
        },
        {
          name: "  3",
          x: 40,
          y: 29,
          w: 2,
          h: 1,
          color: colors.yellow,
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
