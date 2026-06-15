<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted mt-3"
          >Incoming Receiving Count By</label
        >
        <div class="col-lg-8 d-flex">
          <select class="form-select me-3" v-model="receivingCountBy">
            <option value="weighbridge">Weighbridge</option>
            <option value="final_receiving">Final Receiving</option>
          </select>
        </div>
      </div>
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted mt-3"
          >Gap Tolerance</label
        >
        <div class="col-lg-2 d-flex">
          <input class="form-control" v-model="gapTolerance" />
          <span class="py-3 ms-3">%</span>
        </div>
      </div>
      <div class="row">
        <div class="col-12">
          <button
            :disabled="loading"
            class="btn btn-primary"
            @click="onSaveSetting"
          >
            {{ loading ? "Please wait..." : "Update Settings" }}
            <div v-if="loading" class="spinner-border spinner-border-sm" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import type { Factory } from "@/services/factory/type";
import { push } from "notivue";
import errorHandler from "@/services/ErrorService";
import { useFactoryStore } from "@/services/factory/FactoryService";

export default defineComponent({
  name: "factory-setting",
  components: {},
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => Factory,
      required: true,
    },
  },
  setup(props) {
    const receivingCountBy = ref<string>("weighbridge");
    const gapTolerance = ref<string>("0");
    const factoryStore = useFactoryStore();
    const loading = ref<boolean>(false);

    const onSaveSetting = () => {
      loading.value = true;

      factoryStore
        .updateSettingFactory(
          String(props.payloads.uuid),
          receivingCountBy.value,
          gapTolerance.value
        )
        .then(() => {
          push.success("Setting has been updated");
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    onMounted(() => {
      receivingCountBy.value = props.payloads.receiving_count_by
        ? props.payloads.receiving_count_by
        : "";
      gapTolerance.value = props.payloads.gap_tolerance
        ? props.payloads.gap_tolerance
        : "";
    });

    return {
      receivingCountBy,
      gapTolerance,
      loading,
      onSaveSetting,
    };
  },
});
</script>
