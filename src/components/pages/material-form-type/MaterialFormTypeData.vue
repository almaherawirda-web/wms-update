<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Name</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{ formType.name }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Code</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{ formType.code }}</span>
        </div>
      </div>

      <div class="row mb-15">
        <label class="col-lg-4 fw-semibold text-muted">Status</label>
        <div class="col-lg-8">
          <span v-if="formType.is_active" class="badge badge-success"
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
            {{ $dateFormat(formType.created_at) }}
            {{ $timeFormat(formType.created_at) }}
          </strong>
        </small>
        <small class="text-muted d-block">
          updated_at:
          <strong>
            {{ $dateFormat(formType.updated_at) }}
            {{ $timeFormat(formType.updated_at) }}
          </strong>
        </small>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, type PropType, ref } from "vue";
import errorHandler from "@/services/ErrorService";
import { useMaterialFormTypeStore } from "@/services/material-form-type/MaterialFormTypeService";
import type { MaterialFormType } from "@/services/material-form-type/type";

export default defineComponent({
  name: "material-form-type-data",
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
    const materialFormTypeStore = useMaterialFormTypeStore();
    const id = ref(props.dataId);
    const formType = ref<MaterialFormType>({
      uuid: "",
      name: "",
      code: "",
      is_active: false,
      created_at: "",
      updated_at: "",
    });

    materialFormTypeStore
      .detailMaterialFormType(id.value.toString())
      .then((response) => {
        formType.value = response.data.data;
      })
      .catch((error) => {
        errorHandler(error.response?.data?.message);
      });

    return {
      formType,
    };
  },
});
</script>
