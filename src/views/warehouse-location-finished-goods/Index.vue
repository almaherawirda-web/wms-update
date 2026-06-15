<template>
  <div class="card mb-5 mb-xl-8">
    <div class="card-header border-0 pt-5">
      <h3 class="card-title align-items-start flex-column">
        <span class="card-label fw-bold fs-3 mb-1">Warehouse List</span>
        <span class="text-muted mt-1 fw-semibold fs-7"
          >Pallet and material monitoring</span
        >
      </h3>
      <div class="card-toolbar">
        <!-- -->
      </div>
    </div>

    <div class="card-body p-9">
      <div class="d-flex">
        <template v-if="loading">
          <span>Rendering the layout...</span>
        </template>
        <template v-else>
          <FinishedGoodsWarehouseRackItem
            v-if="finishedGoodsWarehouse && finishedGoodsWarehouse.location_map"
            :location="finishedGoodsWarehouse.location_map"
            :filled-block="filledBlock"
          />
        </template>
      </div>

      <div class="d-flex mt-5 gap-5">
        <div class="d-flex gap-1">
          <div class="w-15px h-15px" style="background-color: #c1856d">
            &nbsp;
          </div>
          <small>Booked Location</small>
        </div>

        <div class="d-flex gap-1">
          <div class="w-15px h-15px" style="background-color: #94a0b2">
            &nbsp;
          </div>
          <small>In</small>
        </div>

        <div class="d-flex gap-1">
          <div class="w-15px h-15px" style="background-color: #fcf300">
            &nbsp;
          </div>
          <small>Hold</small>
        </div>

        <div class="d-flex gap-1">
          <div class="bg-warning w-15px h-15px">&nbsp;</div>
          <small>Isolation</small>
        </div>

        <div class="d-flex gap-1">
          <div class="bg-danger w-15px h-15px">&nbsp;</div>
          <small>Rejected</small>
        </div>

        <div class="d-flex gap-1">
          <div class="bg-primary w-15px h-15px">&nbsp;</div>
          <small>Buffer Stock</small>
        </div>

        <div class="d-flex gap-1">
          <div class="bg-info w-15px h-15px">&nbsp;</div>
          <small>Near Expired</small>
        </div>

        <div class="d-flex gap-1">
          <div class="bg-success w-15px h-15px">&nbsp;</div>
          <small>Released</small>
        </div>
      </div>

      <div class="row mt-5">
        <div class="col-12 col-md-6">
          <WarehouseRackInformationList :stock-information="stockInformation" />
        </div>

        <div class="col-12 col-md-6">
          <table class="table table-bordered">
            <thead>
              <tr class="bg-light-primary">
                <th class="text-center">SKU</th>
                <th class="text-center w-100px">Full Pallet</th>
                <th class="text-center w-100px">Half Pallet</th>
                <th class="text-center w-100px">Total Pack</th>
              </tr>
            </thead>
            <tbody>
              <template
                v-if="
                  typeof stockInformation === 'object' &&
                  stockInformation.materials &&
                  stockInformation.materials?.length > 0
                "
              >
                <tr
                  v-for="(item, index) in stockInformation.materials"
                  :key="index"
                >
                  <td class="py-0">{{ item.material_name }}</td>
                  <td class="py-0 text-center">
                    {{
                      $numberFormat(
                        Number(item.material_total_full_pallet ?? 0)
                      )
                    }}
                  </td>
                  <td class="py-0 text-center">
                    {{
                      $numberFormat(
                        Number(item.material_total_half_pallet ?? 0)
                      )
                    }}
                  </td>
                  <td class="py-0 text-center">
                    {{ $numberFormat(Number(item.total_unit_quantity ?? 0)) }}
                  </td>
                </tr>
                <tr>
                  <td class="text-end">
                    <span class="fw-bolder">Total</span>
                  </td>
                  <td class="text-center">
                    <span class="fw-bolder">{{
                      typeof stockInformation === "object" &&
                      typeof stockInformation.total_material_info === "object"
                        ? $numberFormat(
                            Number(
                              stockInformation.total_material_info
                                .full_pallet ?? 0
                            )
                          )
                        : 0
                    }}</span>
                  </td>
                  <td class="text-center">
                    <span class="fw-bolder">{{
                      typeof stockInformation === "object" &&
                      typeof stockInformation.total_material_info === "object"
                        ? $numberFormat(
                            Number(
                              stockInformation.total_material_info
                                .half_pallet ?? 0
                            )
                          )
                        : 0
                    }}</span>
                  </td>
                  <td class="text-center">
                    <span class="fw-bolder"
                      >{{
                        typeof stockInformation === "object" &&
                        typeof stockInformation.total_material_info === "object"
                          ? $numberFormat(
                              Number(
                                stockInformation.total_material_info
                                  .total_unit_quantity ?? 0
                              )
                            )
                          : 0
                      }}
                    </span>
                  </td>
                </tr>
              </template>
              <template v-else>
                <tr>
                  <td colspan="4">No Data.</td>
                </tr>
              </template>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import FinishedGoodsWarehouseRackItem from "@/components/pages/finished-goods/FinishedGoodsWarehouseRackItem.vue";
import type {
  RackBlock,
  WarehouseStockInformation,
  WarehouseStockInformationRack,
} from "@/services/warehouse/type";
import { useFinishedGoodsStore } from "@/services/finished-goods/FinishedGoodsService";
import errorHandler from "@/services/ErrorService";
import type { Options } from "@/core/types";
import type { FinishedGoodsWarehouse } from "@/services/finished-goods/type";
import WarehouseRackInformationList from "@/components/pages/warehouse/WarehouseRackInformationList.vue";

export default defineComponent({
  name: "warehouse-location-finished-goods-index",
  components: { WarehouseRackInformationList, FinishedGoodsWarehouseRackItem },
  setup() {
    const loading = ref<boolean>(false);
    const finishedGoodsStore = useFinishedGoodsStore();
    const finishedGoodsWarehouse = ref<FinishedGoodsWarehouse>({
      uuid: "",
      name: "",
      location_map: "",
      factory_name: "",
      distributions: [],
    });
    const options = ref<Options>({
      page: 1,
      length: 100,
      sort: "asc",
      sortColumn: "id",
      search: undefined,
    });
    const filledBlock = ref<RackBlock[]>([]);
    const stockInformation = ref<WarehouseStockInformation>({});

    const fetchWarehouse = () => {
      loading.value = true;

      finishedGoodsStore
        .fetchFinishedGoodsWarehouse(
          {
            q: "",
            monitoring: true,
          },
          options.value
        )
        .then((response) => {
          finishedGoodsWarehouse.value = response.data.data;
          generateFilledBlock();
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const racks = ref<WarehouseStockInformationRack[]>([
      {
        rack_name: "A",
        rack_occupied: "0",
        rack_available: "60",
        rack_total: "60",
      },
      {
        rack_name: "B",
        rack_occupied: "0",
        rack_available: "80",
        rack_total: "80",
      },
      {
        rack_name: "C",
        rack_occupied: "0",
        rack_available: "80",
        rack_total: "80",
      },
      {
        rack_name: "D",
        rack_occupied: "0",
        rack_available: "80",
        rack_total: "80",
      },
      {
        rack_name: "E",
        rack_occupied: "0",
        rack_available: "80",
        rack_total: "80",
      },
      {
        rack_name: "F",
        rack_occupied: "0",
        rack_available: "80",
        rack_total: "80",
      },
      {
        rack_name: "G",
        rack_occupied: "0",
        rack_available: "80",
        rack_total: "80",
      },
      {
        rack_name: "H",
        rack_occupied: "0",
        rack_available: "80",
        rack_total: "80",
      },
      {
        rack_name: "I",
        rack_occupied: "0",
        rack_available: "80",
        rack_total: "80",
      },
    ]);

    const generateFilledBlock = () => {
      if (
        finishedGoodsWarehouse.value &&
        finishedGoodsWarehouse.value.distributions.length > 0
      ) {
        for (const item of finishedGoodsWarehouse.value.distributions) {
          if (item.location) {
            const match = item.location.match(
              /loc:(\w);row:(\d+);col:(\d+);stack:(\d+);deep:(\d+)/
            );

            if (match) {
              const [, loc, row, col, stack, deep] = match;
              filledBlock.value.push({
                loc: loc,
                row: Number(row),
                col: Number(col),
                stack: Number(stack),
                deep: Number(deep),
                color: item.pallet_color,
              });
            }
          }
        }
      }
    };

    const getStockInformation = () => {
      finishedGoodsStore
        .stockInformation()
        .then((response) => {
          stockInformation.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    onMounted(() => {
      fetchWarehouse();
      getStockInformation();
    });

    return {
      loading,
      finishedGoodsWarehouse,
      filledBlock,
      racks,
      stockInformation,
    };
  },
});
</script>
<style scoped>
.warehouse-container {
  padding: 20px;
  font-family: Arial, sans-serif;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.warehouse-title {
  text-align: center;
  margin-bottom: 30px;
  color: #333;
  font-size: 24px;
  font-weight: bold;
}

.warehouse-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.warehouse-section {
  background: white;
  border: 2px solid #333;
  border-radius: 8px;
  padding: 15px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.section-header {
  text-align: center;
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 10px;
  padding: 8px;
  background-color: #333;
  color: white;
  border-radius: 4px;
}

.section-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2px;
}

.location-cell {
  width: 100%;
  height: 25px;
  border: 1px solid #333;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 500;
  background-color: white;
  cursor: pointer;
  transition: all 0.2s ease;
}

.location-cell:hover {
  background-color: #e3f2fd;
  border-color: #1976d2;
}

.location-cell.selected {
  background-color: #2196f3;
  color: white;
  border-color: #1565c0;
}

@media (max-width: 768px) {
  .warehouse-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
  }

  .location-cell {
    height: 30px;
    font-size: 8px;
  }
}

@media (max-width: 480px) {
  .warehouse-grid {
    grid-template-columns: 1fr;
  }

  .warehouse-container {
    padding: 10px;
  }
}
</style>
