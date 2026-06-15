<template>
  <div class="card mb-5 mb-xl-8">
    <div class="card-body">
      <div class="card card-bordered">
        <div class="card-body p-0">
          <div class="table-responsive excel-table-wrapper">
            <table class="table table-row-dashed">
              <thead>
                <tr class="fs-8">
                  <th
                    class="align-middle sticky-col w-sticky-col fw-bolder text-center bg-light-secondary rounded-top"
                  >
                    Factory
                  </th>
                  <template
                    v-for="(material, index) in fgMaterials.materials"
                    :key="index"
                  >
                    <th class="align-middle w-child-col fw-bolder">
                      {{ material.name }}
                    </th>
                  </template>
                </tr>
              </thead>

              <tbody>
                <tr v-if="loading">
                  <td>Loading ...</td>
                </tr>

                <template
                  v-for="(factory, index) in fgMaterials.factories"
                  :key="index"
                >
                  <tr class="fs-7">
                    <td
                      class="sticky-col w-sticky-col ps-2 bg-light-primary"
                      role="button"
                    >
                      <span class="fw-bold">{{ factory.name }}</span>
                    </td>

                    <template
                      v-for="(material, idx) in factory.materials"
                      :key="idx"
                    >
                      <td>
                        <div
                          v-if="material.quantity"
                          class="d-flex gap-1 badge"
                        >
                          <span>{{
                            $numberFormat(material.quantity ?? 0)
                          }}</span>
                          <span class="text-muted">{{ material.uom }}</span>
                        </div>
                        <span v-else class="text-muted">-</span>
                      </td>
                    </template>
                  </tr>
                </template>

                <tr v-if="fgMaterials.factories.length < 1">
                  <td>No data.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Information -->
          <div
            class="alert alert-dismissible bg-light-primary d-flex flex-column flex-sm-row m-5 align-items-center gap-2"
          >
            <KTIcon icon-name="information-2" icon-class="fs-2 text-primary" />
            <span
              >Scroll or swipe the table left and right to see more
              information.</span
            >
          </div>
          <!-- End -->
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import { useDashboardStore } from "@/services/dashboard/DashboardService";
import type { MaterialDashboardList } from "@/services/dashboard/type";
import errorHandler from "@/services/ErrorService";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "finished-goods-dashboard-list",
  components: { KTIcon },
  setup() {
    const loading = ref<boolean>(false);
    const dashboardStore = useDashboardStore();
    const fgMaterials = ref<MaterialDashboardList>({
      materials: [],
      factories: [],
    });

    const getFgMaterialSummary = () => {
      loading.value = true;

      dashboardStore
        .getMaterialDashboardListSummary("FG")
        .then((response) => {
          fgMaterials.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    onMounted(() => {
      getFgMaterialSummary();
    });

    return {
      loading,
      fgMaterials,
    };
  },
});
</script>
<style scoped>
.excel-table-wrapper {
  overflow-x: auto;
  width: 100%;
}

.sticky-col {
  position: sticky;
  left: 0;
  background: #fff;
  z-index: 2;
}

thead .sticky-col {
  z-index: 3;
}

.w-sticky-col {
  min-width: 150px !important;
  max-width: 150px !important;
}

.w-child-col {
  min-width: 130px !important;
  max-width: 200px !important;
}
</style>
