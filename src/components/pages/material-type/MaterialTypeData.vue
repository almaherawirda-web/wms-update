<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Name</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            materialType.name
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Code</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            materialType.code
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Used In</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            materialType.used_in_label
          }}</span>
        </div>
      </div>

      <div class="row mb-15">
        <label class="col-lg-4 fw-semibold text-muted">Status</label>
        <div class="col-lg-8">
          <span v-if="materialType.is_active" class="badge badge-success"
            >Active</span
          >
          <span v-else class="badge badge-danger">Non Active</span>
        </div>
      </div>

      <div
        class="notice bg-light-info rounded border-info border border-dashed p-6"
      >
        <small class="text-muted d-block">
          created_at:
          <strong>
            {{ $dateFormat(materialType.created_at) }}
            {{ $timeFormat(materialType.created_at) }}
          </strong>
        </small>
        <small class="text-muted d-block">
          updated_at:
          <strong>
            {{ $dateFormat(materialType.updated_at) }}
            {{ $timeFormat(materialType.updated_at) }}
          </strong>
        </small>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, type PropType, ref } from "vue";
import errorHandler from "@/services/ErrorService";
import { useMaterialTypeStore } from "@/services/material-type/MaterialTypeService";
import type { MaterialType } from "@/services/material-type/type";

export default defineComponent({
  name: "material-type-data",
  components: {},
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    dataId: {
      type: String as PropType<string | string[]>,
      required: false,
      default: "",
    },
  },
  setup(props) {
    const materialTypeStore = useMaterialTypeStore();
    const id = ref(props.dataId);
    const materialType = ref<MaterialType>({
      uuid: "",
      name: "",
      code: "",
      used_in: "",
      used_in_label: "",
      is_active: false,
      created_at: "",
      updated_at: "",
    });

    materialTypeStore
      .detailMaterialType(id.value.toString())
      .then((response) => {
        materialType.value = response.data.data;
      })
      .catch((error) => {
        errorHandler(error.response?.data?.message);
      });

    return {
      materialType,
    };
  },
});
</script>
