<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body">
      <div class="row">
        <div class="col-12 mb-7">
          <h3 class="mb-3">
            <KTIcon icon-name="graph-2" icon-class="fs-3 me-1" /> Summary
          </h3>
          <div class="d-flex flex-wrap flex-stack">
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
                        {{ pallets.total_pallet ?? 0 }}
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
                      <small class="text-muted d-block pe-5">Full Pallet</small>
                      <span class="fs-4 fw-bold d-block">
                        {{ pallets.full_pallet ?? 0 }}
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  class="border bg-light-info border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-1 mb-3"
                >
                  <div class="d-flex align-items-center h-100">
                    <KTIcon
                      icon-name="minus-square"
                      class="fs-2tx text-info me-4"
                    ></KTIcon>
                    <div>
                      <small class="text-muted d-block pe-5">Half Pallet</small>
                      <span class="fs-4 fw-bold d-block">
                        {{ pallets.half_pallet ?? 0 }}
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  class="border bg-light-info border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"
                >
                  <div class="d-flex align-items-center h-100">
                    <KTIcon
                      icon-name="dropbox"
                      class="fs-2tx text-info me-4"
                    ></KTIcon>
                    <div>
                      <small class="text-muted d-block pe-5"
                        >Empty Pallet</small
                      >
                      <span class="fs-4 fw-bold d-block"> 0 </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="col-12">
          <h3 class="mb-3">
            <KTIcon icon-name="chart-pie-3" icon-class="fs-3 me-1" /> Material
            Pallet
          </h3>

          <table class="table table-bordered">
            <thead>
              <tr class="bg-light-primary">
                <th class="w-50px text-center">No.</th>
                <th @click="onSortTable('name')" class="w-250px cursor-pointer">
                  Material
                  <KTIcon
                    v-if="sortBy === 'name'"
                    :icon-name="
                      sortDirection === 'asc' ? 'arrow-up' : 'arrow-down'
                    "
                    class="ms-2"
                  />
                </th>
                <th
                  @click="onSortTable('full_pallet')"
                  class="w-105px text-center cursor-pointer"
                >
                  Full Pallet
                  <KTIcon
                    v-if="sortBy === 'full_pallet'"
                    :icon-name="
                      sortDirection === 'asc' ? 'arrow-up' : 'arrow-down'
                    "
                    class="ms-2"
                  />
                </th>
                <th
                  @click="onSortTable('half_pallet')"
                  class="w-105px text-center cursor-pointer"
                >
                  Half Pallet
                  <KTIcon
                    v-if="sortBy === 'half_pallet'"
                    :icon-name="
                      sortDirection === 'asc' ? 'arrow-up' : 'arrow-down'
                    "
                    class="ms-2"
                  />
                </th>
                <th
                  @click="onSortTable('total_pallet')"
                  class="w-105px text-center cursor-pointer"
                >
                  Total Pallet
                  <KTIcon
                    v-if="sortBy === 'total_pallet'"
                    :icon-name="
                      sortDirection === 'asc' ? 'arrow-up' : 'arrow-down'
                    "
                    class="ms-2"
                  />
                </th>
                <th class="w-150px text-center">Quantity</th>
                <th class="w-150px"></th>
              </tr>
            </thead>
            <tbody>
              <template
                v-if="pallets.material_list && pallets.material_list.length > 0"
              >
                <template
                  v-for="(item, index) in pallets.material_list"
                  :key="index"
                >
                  <tr>
                    <td class="text-center">{{ index + 1 }}</td>
                    <td>{{ item.name ?? "" }}</td>
                    <td class="text-center">{{ item.full_pallet ?? 0 }}</td>
                    <td class="text-center">{{ item.half_pallet ?? 0 }}</td>
                    <td class="text-center">{{ item.total_pallet ?? 0 }}</td>
                    <td class="text-end">
                      <div class="d-flex flex-column">
                        <span class="fw-bolder"
                          >{{
                            $numberFormat(Number(item.total_bag ?? ""))
                          }}
                          bag</span
                        >
                        <small
                          >{{
                            $numberFormat(Number(item.total_qty ?? ""))
                          }}
                          kg</small
                        >
                      </div>
                    </td>
                    <td class="text-center">
                      <RouterLink
                        :to="`/pallets/summary?material=${item.uuid}`"
                        class="btn btn-bg-light btn-active-color-primary btn-sm"
                      >
                        <KTIcon icon-name="folder" icon-class="fs-3" /> Detail
                      </RouterLink>
                    </td>
                  </tr>
                  <tr>
                    <td colspan="7">
                      <table class="table">
                        <tbody>
                          <tr>
                            <td class="ps-3">
                              <KTIcon
                                icon-name="home-2"
                                class="fs-5 text-primary me-2"
                              ></KTIcon>
                              Warehouse
                            </td>
                            <td class="w-150px text-end">
                              <div class="d-flex flex-column">
                                <small class="text-muted">Full Pallet</small>
                                <span>{{
                                  item.warehouse_full_pallet ?? 0
                                }}</span>
                              </div>
                            </td>
                            <td class="w-150px text-end">
                              <div class="d-flex flex-column">
                                <small class="text-muted">Half Pallet</small>
                                <span>{{
                                  item.warehouse_half_pallet ?? 0
                                }}</span>
                              </div>
                            </td>
                            <td class="w-150px text-end">
                              <div class="d-flex flex-column">
                                <small class="text-muted">Total Pallet</small>
                                <span>{{
                                  item.warehouse_total_pallet ?? 0
                                }}</span>
                              </div>
                            </td>
                            <td class="w-150px text-end">
                              <div class="d-flex flex-column">
                                <small class="text-muted">Quantity</small>
                                <span
                                  >{{
                                    $numberFormat(
                                      Number(item.warehouse_total_bag ?? 0)
                                    )
                                  }}
                                  bag</span
                                >
                                <small class="text-muted"
                                  >{{
                                    $numberFormat(
                                      Number(item.warehouse_total_qty ?? 0)
                                    )
                                  }}
                                  kg</small
                                >
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td class="ps-3">
                              <KTIcon
                                icon-name="home-2"
                                class="fs-5 text-primary me-2"
                              ></KTIcon>
                              PSA
                            </td>
                            <td class="w-150px text-end">
                              <div class="d-flex flex-column">
                                <small class="text-muted">Full Pallet</small>
                                <span>{{ item.psa_full_pallet ?? 0 }}</span>
                              </div>
                            </td>
                            <td class="w-150px text-end">
                              <div class="d-flex flex-column">
                                <small class="text-muted">Half Pallet</small>
                                <span>{{ item.psa_half_pallet ?? 0 }}</span>
                              </div>
                            </td>
                            <td class="w-150px text-end">
                              <div class="d-flex flex-column">
                                <small class="text-muted">Total Pallet</small>
                                <span>{{ item.psa_total_pallet ?? 0 }}</span>
                              </div>
                            </td>
                            <td class="w-150px text-end">
                              <div class="d-flex flex-column">
                                <small class="text-muted">Quantity</small>
                                <span
                                  >{{
                                    $numberFormat(
                                      Number(item.psa_total_bag ?? 0)
                                    )
                                  }}
                                  bag</span
                                >
                                <small class="text-muted"
                                  >{{
                                    $numberFormat(
                                      Number(item.psa_total_qty ?? 0)
                                    )
                                  }}
                                  kg</small
                                >
                              </div>
                            </td>
                          </tr>
                          <tr>
                            <td class="ps-3">
                              <KTIcon
                                icon-name="home-2"
                                class="fs-5 text-primary me-2"
                              ></KTIcon>
                              Others
                            </td>
                            <td class="w-150px text-end">
                              <div class="d-flex flex-column">
                                <small class="text-muted">Full Pallet</small>
                                <span>{{ item.other_full_pallet ?? 0 }}</span>
                              </div>
                            </td>
                            <td class="w-150px text-end">
                              <div class="d-flex flex-column">
                                <small class="text-muted">Half Pallet</small>
                                <span>{{ item.other_half_pallet ?? 0 }}</span>
                              </div>
                            </td>
                            <td class="w-150px text-end">
                              <div class="d-flex flex-column">
                                <small class="text-muted">Total Pallet</small>
                                <span>{{ item.other_total_pallet ?? 0 }}</span>
                              </div>
                            </td>
                            <td class="w-150px text-end">
                              <div class="d-flex flex-column">
                                <small class="text-muted">Quantity</small>
                                <span
                                  >{{
                                    $numberFormat(
                                      Number(item.other_total_bag ?? 0)
                                    )
                                  }}
                                  bag</span
                                >
                                <small class="text-muted"
                                  >{{
                                    $numberFormat(
                                      Number(item.other_total_qty ?? 0)
                                    )
                                  }}
                                  kg</small
                                >
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </template>
              </template>
              <template v-else>
                <tr>
                  <td colspan="6">
                    {{ loading ? "Loading ..." : "No data recorded." }}
                  </td>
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
import { defineComponent, ref, watchEffect } from "vue";
import { usePalletStore } from "@/services/pallet/PalletService";
import errorHandler from "@/services/ErrorService";
import type { PalletSummary } from "@/services/pallet/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "pallet-summary",
  components: { KTIcon },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const loading = ref<boolean>(false);
    const sortBy = ref<string>("");
    const sortDirection = ref<string>("asc");
    const palletStore = usePalletStore();
    const pallets = ref<PalletSummary>({
      total_pallet: 0,
      full_pallet: 0,
      half_pallet: 0,
      material_list: [],
    });

    const getSummary = () => {
      loading.value = true;
      palletStore
        .summaryPallet()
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

    const onSortTable = (key: string) => {
      if (sortBy.value === key) {
        sortDirection.value = sortDirection.value === "asc" ? "desc" : "asc";
      } else {
        sortBy.value = key;
        sortDirection.value = "asc";
      }

      if (pallets.value.material_list) {
        pallets.value.material_list.sort((a, b) => {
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
      pallets,
      sortBy,
      sortDirection,
      onSortTable,
    };
  },
});
</script>
