<template>
  <div class="card card-bordered">
    <div class="card-body row">
      <div class="col-12 col-md-5">
        <div class="row">
          <div class="col-1">
            <!-- -->
          </div>
          <div class="col-2">
            <div class="progress progress-bar-vertical h-100">
              <div
                class="progress-bar progress-bar-striped progress-bar-animated"
                :style="`height: ${tankInformation.filled_percentage}%`"
              >
                <small>{{ tankInformation.filled_percentage }}%</small>
              </div>
            </div>
          </div>
          <div class="col-6 text-center">
            <img
              class="h-400px"
              :src="getAssetPath('silo-storage.png')"
              alt=""
            />
          </div>
        </div>
      </div>

      <div class="col-12 col-md-7">
        <div class="row">
          <h3 class="col-12 mb-3">
            <KTIcon icon-name="tablet-text-up" icon-class="fs-3 me-1" />
            Information
          </h3>

          <div class="col-6">
            <div class="row mb-2">
              <label class="col-4 fw-semibold text-muted">Status</label>
              <div class="col-8">
                <span class="fw-bold fs-6 text-gray-900">
                  <span>
                    <i
                      :class="`text-${tankInformation.status_color}`"
                      class="fas fa-circle fs-7 me-2"
                    ></i
                    >{{ tankInformation.status_label }}
                  </span>
                </span>
              </div>
            </div>

            <div class="row mb-2">
              <label class="col-4 fw-semibold text-muted">Name</label>
              <div class="col-8">
                <span class="fw-bold fs-6 text-gray-900">
                  {{ tankInformation.name }}
                </span>
              </div>
            </div>

            <div class="row mb-2">
              <label class="col-4 fw-semibold text-muted">Expired Date</label>
              <div class="col-8">
                <span class="fw-bold fs-6 text-gray-900">
                  {{ $dateFormat(tankInformation.expired_date) }}
                  {{ $timeFormat(tankInformation.expired_date) }}
                </span>
              </div>
            </div>

            <div class="row mb-2">
              <label class="col-4 fw-semibold text-muted">Fat</label>
              <div class="col-8">
                <span class="fw-bold fs-6 text-gray-900">
                  {{ tankInformation.specs?.fat }}
                </span>
              </div>
            </div>

            <div class="row mb-2">
              <label class="col-4 fw-semibold text-muted">Protein</label>
              <div class="col-8">
                <span class="fw-bold fs-6 text-gray-900">
                  {{ tankInformation.specs?.protein }}
                </span>
              </div>
            </div>
          </div>

          <div class="col-6">
            <div class="row mb-2">
              <label class="col-4 fw-semibold text-muted">Capacity</label>
              <div class="col-8">
                <span class="fw-bold fs-6 text-gray-900">
                  {{ $numberFormat(tankInformation.capacity ?? 0) }}
                  kg
                </span>
              </div>
            </div>

            <div class="row mb-2">
              <label class="col-4 fw-semibold text-muted">Filled</label>
              <div class="col-8">
                <span class="fw-bold fs-6 text-gray-900">
                  {{ $numberFormat(tankInformation.filled ?? 0) }}
                  kg
                </span>
              </div>
            </div>

            <div class="row mb-2">
              <label class="col-4 fw-semibold text-muted">Available</label>
              <div class="col-8">
                <span class="fw-bold fs-6 text-gray-900">
                  {{
                    $numberFormat(
                      (tankInformation.capacity ?? 0) -
                        (tankInformation.filled ?? 0) ?? 0
                    )
                  }}
                  kg
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-10">
          <h3 class="mb-3">
            <KTIcon icon-name="tablet-text-up" icon-class="fs-3 me-1" />
            Incoming List
          </h3>

          <table class="table table-bordered">
            <thead>
              <tr class="bg-light-primary">
                <th>RM Number</th>
                <th class="w-70px text-center">Fat</th>
                <th class="w-70px text-center">Protein</th>
                <th class="w-100px text-center">Quantity</th>
                <th class="w-200px text-center">Receiving Date</th>
              </tr>
            </thead>
            <tbody>
              <template
                v-for="(item, index) in tankInformation.materials"
                :key="index"
              >
                <tr>
                  <td>
                    {{ item.raw_material_number }}
                  </td>
                  <td class="text-center">
                    {{ $numberFormat(item.fat ?? 0) }}
                  </td>
                  <td class="text-center">
                    {{ $numberFormat(item.protein ?? 0) }}
                  </td>
                  <td class="text-end">
                    {{ $numberFormat(item.quantity ?? 0) }} kg
                  </td>
                  <td class="text-center">
                    {{ $dateFormat(item.receiving_date) }}
                    {{ $timeFormat(item.receiving_date) }}
                  </td>
                </tr>
              </template>

              <tr
                v-if="
                  tankInformation.materials &&
                  tankInformation.materials.length < 1
                "
              >
                <td colspan="5">No information.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import type {
  Warehouse,
  WarehouseTankInformation,
} from "@/services/warehouse/type";
import { useWarehouseStore } from "@/services/warehouse/WarehouseService";
import errorHandler from "@/services/ErrorService";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import { getAssetPath } from "@/core/helpers/assets";

export default defineComponent({
  name: "warehouse-location-tank",
  methods: { getAssetPath },
  components: { KTIcon },
  props: {
    payloads: {
      type: Object as () => Warehouse,
      required: true,
    },
  },
  setup(props) {
    const warehouseStore = useWarehouseStore();
    const tankInformation = ref<WarehouseTankInformation>({});

    const getTankInformation = (warehouse) => {
      warehouseStore
        .tankInformation(warehouse.uuid)
        .then((response) => {
          tankInformation.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    watch(
      () => props.payloads,
      () => {
        getTankInformation(props.payloads);
      },
      { immediate: true }
    );

    return {
      tankInformation,
    };
  },
});
</script>
<style>
.progress-bar-vertical {
  width: 40px;
  min-height: 100px;
  display: flex;
  align-items: flex-end;
  float: left;
}

.progress-bar-vertical .progress-bar {
  width: 100%;
  height: 0;
  -webkit-transition: height 0.6s ease;
  -o-transition: height 0.6s ease;
  transition: height 0.6s ease;
}
</style>
