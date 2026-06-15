<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Name</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{ materialCategory.name }}
          </span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Code</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{ materialCategory.code }}
          </span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Color</label>
        <div class="col-lg-8">
          <div
            class="rounded-circle"
            :style="{
              backgroundColor: materialCategory.color ?? '#99A1B7',
              width: '20px',
              height: '20px',
            }"
          ></div>
        </div>
      </div>

      <div class="row">
        <label class="col-lg-4 fw-semibold text-muted">Status</label>
        <div class="col-lg-8">
          <span v-if="materialCategory.is_active" class="badge badge-success">
            Active
          </span>
          <span v-else class="badge badge-danger">Non Active</span>
        </div>
      </div>
    </div>
  </div>

  <div class="card mb-5">
    <div class="card-body">
      <template
        v-if="
          materialCategory.locations && materialCategory.locations?.length > 0
        "
      >
        <table
          class="table table-row-dashed table-row-gray-300 align-middle gs-0 gy-3"
        >
          <thead>
            <tr>
              <th class="text-muted fw-semibold min-w-150px">Floor</th>
              <th class="text-muted fw-semibold min-w-120px">Location</th>
              <th class="text-muted fw-semibold">Positions</th>
            </tr>
          </thead>
          <tbody>
            <template
              v-for="(location, lIdx) in materialCategory.locations"
              :key="lIdx"
            >
              <template v-if="location.levels">
                <template
                  v-for="(level, lvIdx) in location.levels"
                  :key="lvIdx"
                >
                  <tr>
                    <td
                      v-if="lvIdx === 0"
                      :rowspan="location.levels.length"
                      class="fw-bold align-middle"
                    >
                      {{ location.name }}
                    </td>
                    <td class="fw-semibold text-muted">{{ level.name }}</td>
                    <td>
                      <div class="d-flex flex-wrap gap-1">
                        <span
                          v-for="(pos, pIdx) in level.positions"
                          :key="pIdx"
                          class="badge badge-light-primary fw-semibold"
                        >
                          {{ pos }}
                        </span>
                      </div>
                    </td>
                  </tr>
                </template>
              </template>
            </template>
          </tbody>
        </table>
      </template>
      <template v-else>
        <div class="text-muted">Location not found.</div>
      </template>
    </div>
  </div>

  <MaterialSimpleList
    v-if="materialCategory.uuid"
    widget-classes="mb-5 mb-xl-8"
    :material-category-data="materialCategory.uuid"
  />
</template>
<script lang="ts">
import { defineComponent, onMounted, type PropType, ref } from "vue";
import { useMaterialCategoryStore } from "@/services/material-category/MaterialCategoryService";
import type { MaterialCategory } from "@/services/material-category/type";
import errorHandler from "@/services/ErrorService";
import MaterialSimpleList from "@/components/pages/material/MaterialSimpleList.vue";

export default defineComponent({
  name: "material-category-data",
  components: { MaterialSimpleList },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    dataId: {
      type: String as PropType<string | string[]>,
      required: false,
      default: "",
    },
  },
  setup(props) {
    const materialCategoryStore = useMaterialCategoryStore();
    const id = ref(props.dataId);
    const materialCategory = ref<MaterialCategory>({
      uuid: "",
      name: "",
      code: "",
      color: "",
      is_active: false,
      locations: [],
      location_positions: [],
      created_at: "",
      updated_at: "",
    });

    const getDetail = () => {
      materialCategoryStore
        .detailMaterialCategory(id.value.toString())
        .then((response) => {
          materialCategory.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    onMounted(() => {
      getDetail();
    });

    return {
      materialCategory,
    };
  },
});
</script>
