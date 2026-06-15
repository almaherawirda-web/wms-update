<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Name</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            materialSpecification.name
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Operation</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            materialSpecification.operation
          }}</span>
        </div>
      </div>

      <template v-if="materialSpecification.value_max">
        <!-- Show 2 value -->
        <div class="row mb-7">
          <label class="col-lg-4 fw-semibold text-muted">Value Min</label>
          <div class="col-lg-8">
            <span class="fw-bold fs-6 text-gray-900">{{
              materialSpecification.value_min
            }}</span>
          </div>
        </div>

        <div class="row mb-7">
          <label class="col-lg-4 fw-semibold text-muted">Value Max</label>
          <div class="col-lg-8">
            <span class="fw-bold fs-6 text-gray-900">{{
              materialSpecification.value_max
            }}</span>
          </div>
        </div>
      </template>
      <template v-else>
        <!-- Show 1 value-->
        <div class="row mb-7">
          <label class="col-lg-4 fw-semibold text-muted">Value</label>
          <div class="col-lg-8">
            <span class="fw-bold fs-6 text-gray-900">{{
              materialSpecification.value_min
            }}</span>
          </div>
        </div>
      </template>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Unit</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            materialSpecification.unit
          }}</span>
        </div>
      </div>

      <div class="row mb-15">
        <label class="col-lg-4 fw-semibold text-muted">Status</label>
        <div class="col-lg-8">
          <span
            v-if="materialSpecification.is_active"
            class="badge badge-success"
            >Active</span
          >
          <span v-else class="badge badge-danger">Non Active</span>
        </div>
      </div>

      <div
        class="notice bg-light-info rounded border-info border border-dashed p-6"
      >
        <small class="text-muted d-block"
          >created_at:
          <strong>{{
            formattedDate(materialSpecification.created_at)
          }}</strong></small
        >
        <small class="text-muted d-block"
          >updated_at:
          <strong>{{
            formattedDate(materialSpecification.updated_at)
          }}</strong></small
        >
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, type PropType, ref } from "vue";
import { useMaterialSpecificationStore } from "@/services/material-specification/MaterialSpecificationService";
import type { MaterialSpecification } from "@/services/material-specification/type";
import moment from "moment";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "material-specification-data",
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
    const materialSpecificationStore = useMaterialSpecificationStore();
    const id = ref(props.dataId);
    const materialSpecification = ref<MaterialSpecification>({
      name: "",
      operation: "",
      value_min: 0.0,
      value_max: 0.0,
      unit: "",
      is_active: false,
      created_at: "",
      updated_at: "",
    });

    materialSpecificationStore
      .detailMaterialSpecification(id.value.toString())
      .then((response) => {
        materialSpecification.value = response.data.data;
      })
      .catch((error) => {
        errorHandler(error.response?.data?.message);
      });

    function formattedDate(date) {
      return date ? moment(date).format("YYYY-MM-DD HH:mm:ss") : "";
    }

    return {
      materialSpecification,
      formattedDate,
    };
  },
});
</script>
