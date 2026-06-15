<template>
  <div class="card mt-5">
    <div class="card-body p-9">
      <h1 class="mb-10">Loading Destination</h1>

      <template v-if="!payloads.loading_bay_uuid">
        <div class="row mb-7">
          <template
            v-for="(warehouse, indexWarehouse) in dispatchWarehouses"
            :key="indexWarehouse"
          >
            <div class="col-12 col-md-6">
              <div
                class="card"
                :class="[
                  selectedWarehouse === warehouse.uuid
                    ? 'border-primary border-dashed bg-light-primary'
                    : '',
                ]"
              >
                <div class="card-body">
                  <span class="fw-bold d-flex align-items-center gap-2 mb-10">
                    <KTIcon icon-name="home-3" />
                    {{ warehouse.name }}
                  </span>

                  <div class="d-flex flex-column gap-5">
                    <span>Select Loading Bay:</span>
                    <template
                      v-for="(
                        loadingBay, indexLoadingBay
                      ) in warehouse.loading_bays"
                      :key="indexLoadingBay"
                    >
                      <button
                        type="button"
                        :class="[
                          selectedLoadingBay === loadingBay.uuid
                            ? 'btn-primary'
                            : 'border bg-white',
                        ]"
                        class="btn d-flex justify-content-center align-items-center gap-2 py-5"
                        @click="
                          onSelectLoadingBay(warehouse.uuid, loadingBay.uuid)
                        "
                      >
                        <div class="d-flex flex-column">
                          <span>{{ loadingBay.name }}</span>
                          <small>Queue: {{ loadingBay.queue }}</small>
                        </div>
                        <KTIcon
                          v-if="selectedLoadingBay === loadingBay.uuid"
                          icon-name="check"
                          class="fs-3"
                        />
                      </button>
                    </template>
                  </div>
                </div>
              </div>
            </div>
          </template>
        </div>

        <div class="d-flex justify-content-end">
          <button
            :disabled="loading"
            type="button"
            class="btn btn-primary"
            @click="onSave"
          >
            Save
          </button>
        </div>
      </template>
      <template v-else>
        <div class="row mb-7">
          <template
            v-for="(warehouse, indexWarehouse) in dispatchWarehouses"
            :key="indexWarehouse"
          >
            <div v-if="warehouse.uuid === selectedWarehouse" class="col-12">
              <div class="card">
                <div class="card-body">
                  <span class="fw-bold d-flex align-items-center gap-2 mb-5">
                    <KTIcon icon-name="home-3" />
                    {{ warehouse.name }}
                  </span>

                  <div class="d-flex gap-2">
                    <span class="fs-4">Select Loading Bay:</span>
                    <template
                      v-for="(
                        loadingBay, indexLoadingBay
                      ) in warehouse.loading_bays"
                      :key="indexLoadingBay"
                    >
                      <span
                        v-if="loadingBay.uuid === selectedLoadingBay"
                        class="fs-4 fw-bolder"
                        >{{ loadingBay.name }}</span
                      >
                    </template>
                  </div>
                </div>
              </div>
            </div>
          </template>
        </div>
      </template>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import type {
  DispatchOrder,
  DispatchOrderSecurityForm,
  DispatchWarehouse,
} from "@/services/dispatch-order/type";
import { useDispatchOrderStore } from "@/services/dispatch-order/DispatchOrderService";
import errorHandler from "@/services/ErrorService";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import { push } from "notivue";

export default defineComponent({
  name: "dispatch-input-security",
  components: { KTIcon },
  props: {
    payloads: {
      type: Object as () => DispatchOrder,
      required: true,
    },
  },
  setup(props, { emit }) {
    const loading = ref<boolean>(false);
    const dispatchOrderStore = useDispatchOrderStore();
    const dispatchWarehouses = ref<DispatchWarehouse[]>([]);
    const selectedWarehouse = ref<string>("");
    const selectedLoadingBay = ref<string>("");
    const form = ref<DispatchOrderSecurityForm>({
      warehouse_uuid: "",
      warehouse_loading_bay_uuid: "",
    });

    const getWarehouseLoadingBay = () => {
      dispatchOrderStore
        .getWarehouseLoadingBay(String(props.payloads.uuid))
        .then((response) => {
          dispatchWarehouses.value = response.data.data;

          selectedWarehouse.value = props.payloads.warehouse_uuid ?? "";
          selectedLoadingBay.value = props.payloads.loading_bay_uuid ?? "";
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onSelectLoadingBay = (
      warehouseUuid: string,
      loadingBayUuid: string
    ) => {
      selectedWarehouse.value = warehouseUuid;
      selectedLoadingBay.value = loadingBayUuid;
    };

    const onSave = () => {
      if (!selectedWarehouse.value) {
        push.error("Please select the destination first!");
        return;
      }

      loading.value = true;
      form.value.warehouse_uuid = selectedWarehouse.value;
      form.value.warehouse_loading_bay_uuid = selectedLoadingBay.value;

      dispatchOrderStore
        .storeSecurity(String(props.payloads.uuid), form.value)
        .then(() => {
          push.success("Destination saved.");
          emit("update:payloads");
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    onMounted(() => {
      getWarehouseLoadingBay();
    });

    return {
      loading,
      dispatchWarehouses,
      selectedWarehouse,
      selectedLoadingBay,
      onSelectLoadingBay,
      onSave,
    };
  },
});
</script>
