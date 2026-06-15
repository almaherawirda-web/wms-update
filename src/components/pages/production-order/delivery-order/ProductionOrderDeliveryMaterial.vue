<template>
  <div class="card">
    <div class="card-body">
      <h2 class="mb-10 d-flex gap-3 align-items-center">
        <KTIcon icon-name="cube-3" icon-class="fs-3x me-1" />
        <span class="d-flex flex-column">
          Material
          <small class="fw-normal fs-7 text-muted">
            List of all material in the production order number
          </small>
        </span>
      </h2>

      <MaterialRequest :loading="loading" :payloads="materials" />
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import type {
  ProductionOrder,
  ProductionOrderMaterial,
} from "@/services/production-order/type";
import MaterialRequest from "@/components/particles/material/MaterialRequest1.vue";
import { useProductionOrderStore } from "@/services/production-order/ProductionOrderService";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "production-order-delivery-material",
  components: { MaterialRequest, KTIcon },
  props: {
    payloads: {
      type: Object as () => ProductionOrder,
      required: true,
    },
  },
  setup(props) {
    const loading = ref<boolean>(false);
    const productionOrderStore = useProductionOrderStore();
    const materials = ref<ProductionOrderMaterial[]>([]);

    const getMaterialRequestList = () => {
      loading.value = true;

      productionOrderStore
        .getMaterialRequestList(String(props.payloads.uuid))
        .then((response) => {
          materials.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    watch(
      () => props.payloads.uuid,
      (val) => {
        if (val) {
          getMaterialRequestList();
        }
      },
      { immediate: true }
    );

    return {
      loading,
      materials,
    };
  },
});
</script>
