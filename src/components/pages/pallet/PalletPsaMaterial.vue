<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <template v-if="pallets && pallets.length > 0">
        <div
          v-for="(item, index) in pallets"
          :key="index"
          class="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 mb-3"
        >
          <h3 class="mt-2 mb-7">
            <KTIcon icon-name="dropbox" icon-class="fs-3 me-1" />
            {{ item.material ?? "" }}
          </h3>

          <table class="table table-bordered mb-7">
            <thead>
              <tr>
                <th class="text-center bg-light-warning">Full Pallet</th>
                <th class="text-center bg-light-warning">Half Pallet</th>
                <th class="text-center bg-light-warning">Total Pallet</th>
                <th class="text-center bg-light-success w-150px">Bag</th>
                <th class="text-center bg-light-success w-150px">Kg</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="text-center bg-white">
                  {{ item.full_pallet ?? 0 }}
                </td>
                <td class="text-center bg-white">
                  {{ item.half_pallet ?? 0 }}
                </td>
                <td class="text-center bg-white">
                  {{ item.total_pallet ?? 0 }}
                </td>
                <td class="text-center bg-white">
                  {{ $numberFormat(Number(item.total_bag ?? 0)) }}
                </td>
                <td class="text-center bg-white">
                  {{ $numberFormat(Number(item.total_qty ?? 0)) }}
                </td>
              </tr>
            </tbody>
          </table>

          <div class="row">
            <div class="col-12">
              <table class="table table-bordered" style="font-size: 12px">
                <thead>
                  <tr class="bg-light-primary">
                    <th class="w-10px text-center">No.</th>
                    <th>Pallet ID</th>
                    <th>Material ID</th>
                    <th class="text-center">Quantity</th>
                    <th class="text-center">Bag</th>
                    <th class="text-center">Protein</th>
                    <th class="text-center">Fat</th>
                    <th class="text-center">Expired</th>
                  </tr>
                </thead>
                <tbody>
                  <template
                    v-if="item.pallet_list && item.pallet_list.length > 0"
                  >
                    <tr
                      v-for="(item2, index2) in item.pallet_list"
                      :key="index2"
                    >
                      <td class="text-center bg-white">{{ index2 + 1 }}</td>
                      <td class="bg-white">
                        <div class="d-flex flex-column">
                          <span class="fw-bolder">{{
                            item2.pallet_number ?? ""
                          }}</span>
                          <span class="text-muted"
                            >Type:
                            {{ item2.is_half_pallet ? "Half" : "Full" }}
                            Pallet</span
                          >
                        </div>
                      </td>
                      <td class="bg-white">
                        <div class="d-flex flex-column">
                          <span>{{ item2.material_number ?? "" }}</span>
                          <span class="text-muted"
                            >Lot: {{ item2.lot ?? "" }}</span
                          >
                        </div>
                      </td>

                      <td class="text-center bg-white">
                        {{ $numberFormat(Number(item2.quantity ?? 0)) }} kg
                      </td>
                      <td class="text-center bg-white">
                        {{ Number(item2.bag ?? 0) }}
                      </td>
                      <td class="text-center bg-white">
                        {{ item2.protein ?? "0" }}
                      </td>
                      <td class="text-center bg-white">
                        {{ item2.fat ?? "0" }}
                      </td>
                      <td class="text-center bg-white">
                        {{ $dateFormat(item2.expired_at ?? "") }}
                      </td>
                    </tr>
                  </template>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </template>
      <template v-else>
        <span>{{ loading ? "Loading ..." : "Material not found." }}</span>
      </template>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import type { ProductionStagingArea } from "@/services/production-staging-area/type";
import { usePalletStore } from "@/services/pallet/PalletService";
import type { PalletPsaMaterial } from "@/services/pallet/type";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "pallet-psa-material",
  components: {},
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => ProductionStagingArea,
      required: true,
    },
  },
  setup(props) {
    const loading = ref<boolean>(false);
    const palletStore = usePalletStore();
    const pallets = ref<PalletPsaMaterial[]>([]);

    const getSummary = () => {
      loading.value = true;
      palletStore
        .summaryPalletPsaMaterial(String(props.payloads.uuid ?? ""))
        .then((response) => {
          pallets.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    watchEffect(getSummary);

    const locationFormat = (location) => {
      if (location) {
        const match = location.match(
          /loc:(\w);row:(\d+);col:(\d+);stack:(\d+);deep:(\d+)/
        );

        if (match) {
          const [, loc, row, col, stack, deep] = match;
          return `Bank ${loc} (x: ${row}; y: ${col}; z: ${stack}; deep: ${deep})`;
        }

        return location;
      }
    };

    return {
      loading,
      pallets,
      locationFormat,
    };
  },
});
</script>
