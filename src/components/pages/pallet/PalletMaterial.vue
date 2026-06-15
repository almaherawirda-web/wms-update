<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body">
      <template v-if="pallet && pallet.material">
        <div class="row">
          <div class="col-12 mb-2">
            <h2>{{ pallet.material }}</h2>
          </div>
          <div class="col-12 mb-7">
            <div class="d-flex flex-wrap flex-stack mb-7">
              <div class="d-flex flex-column flex-grow-1">
                <div class="d-flex flex-wrap">
                  <div
                    class="border bg-light-primary border-primary border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"
                  >
                    <div class="d-flex align-items-center h-100">
                      <KTIcon
                        icon-name="delivery-2"
                        class="fs-2tx text-primary me-4"
                      ></KTIcon>
                      <div>
                        <small class="text-muted d-block pe-3"
                          >Total Pallet</small
                        >
                        <span class="fs-4 fw-bold d-block">
                          {{ pallet.total_pallet ?? 0 }}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div
                    class="border bg-light-info border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-1 mb-3"
                  >
                    <div class="d-flex align-items-center h-100">
                      <KTIcon
                        icon-name="parcel"
                        class="fs-2tx text-info me-4"
                      ></KTIcon>
                      <div>
                        <small class="text-muted d-block pe-5"
                          >Full Pallet</small
                        >
                        <span class="fs-4 fw-bold d-block">
                          {{ pallet.full_pallet ?? 0 }}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div
                    class="border bg-light-info border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"
                  >
                    <div class="d-flex align-items-center h-100">
                      <KTIcon
                        icon-name="minus-square"
                        class="fs-2tx text-info me-4"
                      ></KTIcon>
                      <div>
                        <small class="text-muted d-block pe-5"
                          >Half Pallet</small
                        >
                        <span class="fs-4 fw-bold d-block">
                          {{ pallet.half_pallet ?? 0 }}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div
                    class="border bg-light-success border-success border-dashed rounded min-w-125px py-3 px-4 me-1 mb-3"
                  >
                    <div class="d-flex align-items-center h-100">
                      <KTIcon
                        icon-name="minus-square"
                        class="fs-2tx text-success me-4"
                      ></KTIcon>
                      <div>
                        <small class="text-muted d-block pe-5">Total Bag</small>
                        <span class="fs-4 fw-bold d-block">
                          {{ $numberFormat(Number(pallet.total_bag ?? "")) }}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div
                    class="border bg-light-success border-success border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"
                  >
                    <div class="d-flex align-items-center h-100">
                      <KTIcon
                        icon-name="minus-square"
                        class="fs-2tx text-success me-4"
                      ></KTIcon>
                      <div>
                        <small class="text-muted d-block pe-5"
                          >Total Quantity (kg)</small
                        >
                        <span class="fs-4 fw-bold d-block">
                          {{ $numberFormat(Number(pallet.total_qty ?? "")) }}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3>
                <KTIcon icon-name="home-2" icon-class="fs-3 me-1" /> Location
              </h3>

              <table class="table table-bordered">
                <thead>
                  <tr>
                    <th colspan="4" class="text-center bg-light-warning">
                      Warehouse
                    </th>
                    <th colspan="4" class="text-center bg-light-danger">PSA</th>
                    <th colspan="2" class="text-center bg-light-info">
                      Others
                    </th>
                  </tr>
                  <tr>
                    <!-- WH -->
                    <th class="text-center bg-light-warning">Full</th>
                    <th class="text-center bg-light-warning">Half</th>
                    <th class="text-center bg-light-warning">Total</th>
                    <th class="text-center bg-light-warning">Qty</th>

                    <!-- PSA -->
                    <th class="text-center bg-light-danger">Full</th>
                    <th class="text-center bg-light-danger">Half</th>
                    <th class="text-center bg-light-danger">Total</th>
                    <th class="text-center bg-light-danger">Qty</th>

                    <!-- OTHERS -->
                    <th class="text-center bg-light-info">Bag</th>
                    <th class="text-center bg-light-info">Kg</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <!-- WH -->
                    <td class="text-center">
                      {{ pallet.warehouse_full_pallet ?? 0 }}
                    </td>
                    <td class="text-center">
                      {{ pallet.warehouse_half_pallet ?? 0 }}
                    </td>
                    <td class="text-center">
                      {{ pallet.warehouse_total_pallet ?? 0 }}
                    </td>
                    <td class="text-end">
                      <div class="d-flex flex-column">
                        <span
                          >{{
                            $numberFormat(
                              Number(pallet.warehouse_total_bag ?? 0)
                            )
                          }}
                          bag</span
                        >
                        <small class="text-muted"
                          >{{
                            $numberFormat(
                              Number(pallet.warehouse_total_qty ?? 0)
                            )
                          }}
                          kg</small
                        >
                      </div>
                    </td>

                    <!-- PSA -->
                    <td class="text-center">
                      {{ pallet.psa_full_pallet ?? 0 }}
                    </td>
                    <td class="text-center">
                      {{ pallet.psa_half_pallet ?? 0 }}
                    </td>
                    <td class="text-center">
                      {{ pallet.psa_total_pallet ?? 0 }}
                    </td>
                    <td class="text-end">
                      <div class="d-flex flex-column">
                        <span
                          >{{
                            $numberFormat(Number(pallet.psa_total_bag ?? 0))
                          }}
                          bag</span
                        >
                        <small class="text-muted"
                          >{{
                            $numberFormat(Number(pallet.psa_total_qty ?? 0))
                          }}
                          kg</small
                        >
                      </div>
                    </td>

                    <!-- OTHER -->
                    <td class="text-end">
                      {{ $numberFormat(Number(pallet.other_total_bag ?? 0)) }}
                    </td>
                    <td class="text-end">
                      {{ $numberFormat(Number(pallet.other_total_qty ?? 0)) }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div class="col-12">
            <h3>
              <KTIcon icon-name="dropbox" icon-class="fs-3 me-1" /> Pallet List
            </h3>

            <table class="table table-bordered" style="font-size: 12px">
              <thead>
                <tr class="bg-light-primary">
                  <th class="w-10px text-center">No.</th>
                  <th
                    @click="onSortTable('pallet_number')"
                    class="cursor-pointer"
                  >
                    Pallet Number
                    <KTIcon
                      v-if="sortBy === 'pallet_number'"
                      :icon-name="
                        sortDirection === 'asc' ? 'arrow-up' : 'arrow-down'
                      "
                      class="ms-2"
                    />
                  </th>
                  <th
                    @click="onSortTable('material_number')"
                    class="cursor-pointer"
                  >
                    Material ID
                    <KTIcon
                      v-if="sortBy === 'material_number'"
                      :icon-name="
                        sortDirection === 'asc' ? 'arrow-up' : 'arrow-down'
                      "
                      class="ms-2"
                    />
                  </th>
                  <th>Location</th>
                  <th @click="onSortTable('quantity')" class="cursor-pointer">
                    Quantity
                    <KTIcon
                      v-if="sortBy === 'quantity'"
                      :icon-name="
                        sortDirection === 'asc' ? 'arrow-up' : 'arrow-down'
                      "
                      class="ms-2"
                    />
                  </th>
                  <th @click="onSortTable('bag')" class="cursor-pointer">
                    Bag
                    <KTIcon
                      v-if="sortBy === 'bag'"
                      :icon-name="
                        sortDirection === 'asc' ? 'arrow-up' : 'arrow-down'
                      "
                      class="ms-2"
                    />
                  </th>
                  <th @click="onSortTable('protein')" class="cursor-pointer">
                    Protein
                    <KTIcon
                      v-if="sortBy === 'protein'"
                      :icon-name="
                        sortDirection === 'asc' ? 'arrow-up' : 'arrow-down'
                      "
                      class="ms-2"
                    />
                  </th>
                  <th @click="onSortTable('fat')" class="cursor-pointer">
                    Fat
                    <KTIcon
                      v-if="sortBy === 'fat'"
                      :icon-name="
                        sortDirection === 'asc' ? 'arrow-up' : 'arrow-down'
                      "
                      class="ms-2"
                    />
                  </th>
                  <th @click="onSortTable('expired_at')" class="cursor-pointer">
                    Expired
                    <KTIcon
                      v-if="sortBy === 'expired_at'"
                      :icon-name="
                        sortDirection === 'asc' ? 'arrow-up' : 'arrow-down'
                      "
                      class="ms-2"
                    />
                  </th>
                </tr>
              </thead>
              <tbody>
                <template
                  v-if="pallet.pallet_list && pallet.pallet_list.length > 0"
                >
                  <tr v-for="(item, index) in pallet.pallet_list" :key="index">
                    <td class="text-center">{{ index + 1 }}</td>
                    <td>
                      <div class="d-flex flex-column">
                        <span class="fw-bolder">{{
                          item.pallet_number ?? ""
                        }}</span>
                        <span class="text-muted"
                          >Type:
                          {{ item.is_half_pallet ? "Half" : "Full" }}
                          Pallet</span
                        >
                      </div>
                    </td>
                    <td>
                      <div class="d-flex flex-column">
                        <span>{{ item.material_number ?? "" }}</span>
                        <span class="text-muted"
                          >Lot: {{ item.lot ?? "" }}</span
                        >
                      </div>
                    </td>
                    <td>
                      <div class="d-flex flex-column">
                        <template v-if="item.location && item.warehouse_name">
                          <span>{{
                            $locationFormat(item.location ?? "")
                          }}</span>
                          <span class="text-muted">{{
                            item.warehouse_name ?? ""
                          }}</span>
                        </template>
                        <template v-else>
                          <span>{{ item.psa_name ?? "" }}</span>
                        </template>
                      </div>
                    </td>
                    <td class="text-center">
                      {{ $numberFormat(Number(item.quantity ?? 0)) }} kg
                    </td>
                    <td class="text-center">{{ Number(item.bag ?? 0) }}</td>
                    <td class="text-center">{{ item.protein ?? "0" }}</td>
                    <td class="text-center">{{ item.fat ?? "0" }}</td>
                    <td class="text-center">
                      {{ $dateFormat(item.expired_at ?? "") }}
                    </td>
                  </tr>
                </template>
              </tbody>
            </table>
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
import { usePalletStore } from "@/services/pallet/PalletService";
import type { PalletMaterial } from "@/services/pallet/type";
import errorHandler from "@/services/ErrorService";
import { useRoute } from "vue-router";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "pallet-material",
  components: { KTIcon },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const route = useRoute();
    const loading = ref<boolean>(false);
    const sortBy = ref<string>("");
    const sortDirection = ref<string>("asc");
    const palletStore = usePalletStore();
    const pallet = ref<PalletMaterial>({
      material: "",
      total_pallet: 0,
      full_pallet: 0,
      half_pallet: 0,
      pallet_list: [],
    });

    const getSummary = () => {
      let materialUuid = ref("");

      if (route.query && route.query.material) {
        materialUuid.value = String(route.query.material);
      }

      loading.value = true;
      palletStore
        .summaryPalletMaterial(materialUuid.value)
        .then((response) => {
          pallet.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const onSortTable = (key: string) => {
      if (sortBy.value === key) {
        sortDirection.value = sortDirection.value === "asc" ? "desc" : "asc";
      } else {
        sortBy.value = key;
        sortDirection.value = "asc";
      }

      if (pallet.value.pallet_list) {
        pallet.value.pallet_list.sort((a, b) => {
          const valA = a[key] ?? 0;
          const valB = b[key] ?? 0;

          if (sortDirection.value === "asc") {
            return valA > valB ? 1 : -1;
          } else {
            return valA < valB ? 1 : -1;
          }
        });
      }
    };

    watchEffect(getSummary);

    return {
      loading,
      pallet,
      sortBy,
      sortDirection,
      onSortTable,
    };
  },
});
</script>
