<template>
  <div class="card mb-5 mb-xl-8">
    <div class="card-header border-0 pt-6 row">
      <h3 class="card-title align-items-start flex-column">
        <span class="card-label fw-bold fs-3 mb-1">Raw Material</span>
        <span class="text-muted fw-semibold fs-7">
          Raw material summary data
        </span>
      </h3>
    </div>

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
                    v-for="(material, index) in rawMaterials.materials"
                    :key="index"
                  >
                    <th class="align-middle w-child-col fw-bolder">
                      {{ material.name }}
                    </th>
                  </template>
                </tr>
              </thead>

              <tbody>
                <tr v-if="loadingRM">
                  <td>Loading ...</td>
                </tr>

                <template
                  v-for="(factory, index) in rawMaterials.factories"
                  :key="index"
                >
                  <tr class="fs-7">
                    <td
                      class="sticky-col w-sticky-col ps-2 bg-light-primary"
                      role="button"
                      @click="onClickFactory(factory.uuid, 'RM')"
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

                <tr v-if="rawMaterials.factories.length < 1">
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

  <div class="card mb-5 mb-xl-8">
    <div class="card-header border-0 pt-6 row">
      <h3 class="card-title align-items-start flex-column">
        <span class="card-label fw-bold fs-3 mb-1">Packaging Material</span>
        <span class="text-muted fw-semibold fs-7"
          >Packaging material summary data</span
        >
      </h3>
    </div>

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
                    v-for="(material, index) in packagingMaterials.materials"
                    :key="index"
                  >
                    <th class="align-middle w-child-col fw-bolder">
                      {{ material.name }}
                    </th>
                  </template>
                </tr>
              </thead>

              <tbody>
                <tr v-if="loadingPM">
                  <td>Loading ...</td>
                </tr>

                <template
                  v-for="(factory, index) in packagingMaterials.factories"
                  :key="index"
                >
                  <tr class="fs-7">
                    <td
                      class="sticky-col w-sticky-col ps-2 bg-light-primary"
                      role="button"
                      @click="onClickFactory(factory.uuid, 'RM')"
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
              </tbody>

              <tr v-if="packagingMaterials.factories.length < 1">
                <td>No data.</td>
              </tr>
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

  <FactoryMaterialStockListModal
    v-if="showFactoryModal"
    :show="showFactoryModal"
    :factory="selectedFactory"
    :material-category="selectedMaterialCategory"
    @close-modal="onCloseModal"
  />
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import { useDashboardStore } from "@/services/dashboard/DashboardService";
import type { MaterialDashboardList } from "@/services/dashboard/type";
import errorHandler from "@/services/ErrorService";
import FactoryMaterialStockListModal from "@/components/modals/FactoryMaterialStockListModal.vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "material-dashboard-list",
  components: { KTIcon, FactoryMaterialStockListModal },
  setup() {
    const dashboardStore = useDashboardStore();
    const rawMaterials = ref<MaterialDashboardList>({
      materials: [],
      factories: [],
    });
    const packagingMaterials = ref<MaterialDashboardList>({
      materials: [],
      factories: [],
    });

    const showFactoryModal = ref<boolean>(false);
    const selectedFactory = ref<string>("");
    const selectedMaterialCategory = ref<string>("");
    const loadingRM = ref<boolean>(false);
    const loadingPM = ref<boolean>(false);

    const getRawMaterialSummary = () => {
      loadingRM.value = true;

      dashboardStore
        .getMaterialDashboardListSummary("RM")
        .then((response) => {
          rawMaterials.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loadingRM.value = false;
        });
    };

    const getPackagingMaterialSummary = () => {
      loadingPM.value = true;

      dashboardStore
        .getMaterialDashboardListSummary("PM")
        .then((response) => {
          packagingMaterials.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loadingPM.value = false;
        });
    };

    const onClickFactory = (uuid: string, materialCategory: string) => {
      showFactoryModal.value = true;
      selectedFactory.value = uuid;
      selectedMaterialCategory.value = materialCategory;
    };

    const onCloseModal = () => {
      showFactoryModal.value = false;
      selectedFactory.value = "";
      selectedMaterialCategory.value = "";
    };

    onMounted(() => {
      getRawMaterialSummary();
      getPackagingMaterialSummary();
    });

    return {
      loadingRM,
      loadingPM,
      rawMaterials,
      packagingMaterials,
      showFactoryModal,
      selectedFactory,
      selectedMaterialCategory,
      onClickFactory,
      onCloseModal,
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
