<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Name</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            palletCategory.name
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Code</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            palletCategory.code
          }}</span>
        </div>
      </div>

      <div class="row mb-15">
        <label class="col-lg-4 fw-semibold text-muted">Status</label>
        <div class="col-lg-8">
          <span v-if="palletCategory.is_active" class="badge badge-success"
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
          <strong>
            {{ $dateFormat(palletCategory.created_at, true) }}
            {{ $timeFormat(palletCategory.created_at) }}
          </strong>
        </small>
        <small class="text-muted d-block"
          >updated_at:
          <strong>
            {{ $dateFormat(palletCategory.updated_at, true) }}
            {{ $timeFormat(palletCategory.updated_at) }}
          </strong></small
        >
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, type PropType, ref } from "vue";
import errorHandler from "@/services/ErrorService";
import { usePalletCategoryStore } from "@/services/pallet-category/PalletCategoryService";
import type { PalletCategory } from "@/services/pallet-category/type";

export default defineComponent({
  name: "pallet-category-data",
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
    const palletCategoryStore = usePalletCategoryStore();
    const id = ref(props.dataId);
    const palletCategory = ref<PalletCategory>({
      name: "",
      code: "",
      is_active: false,
      created_at: "",
      updated_at: "",
    });

    palletCategoryStore
      .detailPalletCategory(id.value.toString())
      .then((response) => {
        palletCategory.value = response.data.data;
      })
      .catch((error) => {
        errorHandler(error.response?.data?.message);
      });

    return {
      palletCategory,
    };
  },
});
</script>
