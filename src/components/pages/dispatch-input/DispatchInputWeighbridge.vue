<template>
  <div class="row">
    <div
      class="col-12"
      :class="[payloads.utils?.weighbridge_state === 'out' ? 'col-md-6' : '']"
    >
      <div class="card mt-5">
        <div class="card-body p-9">
          <h1 class="mb-10">Weighbridge In</h1>

          <template v-if="payloads.utils?.weighbridge_in_form_edit">
            <div class="row">
              <div class="col-12 col-md-10 mb-5 mb-md-0">
                <input
                  type="number"
                  class="form-control"
                  v-model="form.weigh_in"
                  :disabled="loading"
                />
              </div>
              <div class="col-12 col-md-2">
                <div class="d-flex flex-column">
                  <button
                    type="button"
                    class="btn btn-primary"
                    :disabled="loading"
                    @click="onSave"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          </template>
          <template v-else>
            <div class="row mb-5">
              <div class="col-12 col-md-4 col-xl-3">
                <div
                  class="d-flex justify-content-md-between gap-3 align-items-center"
                >
                  <label class="fs-4">Weight In</label>
                  <span>:</span>
                </div>
              </div>

              <div class="col-12 col-md-8 col-xl-9">
                <span class="fw-bolder fs-4"
                  >{{
                    $numberFormat(payloads.weighbridge_in_value ?? 0)
                  }}
                  kg</span
                >
              </div>
            </div>
            <div class="row">
              <div class="col-12 col-md-4 col-xl-3">
                <div
                  class="d-flex justify-content-md-between gap-3 align-items-center"
                >
                  <label class="fs-4">Approved At</label>
                  <span>:</span>
                </div>
              </div>

              <div class="col-12 col-md-8 col-xl-9">
                <span class="fw-bolder fs-4"
                  >{{ $dateFormat(payloads.weighbridge_in_approved_time) }}
                  {{ $timeFormat(payloads.weighbridge_in_approved_time) }}</span
                >
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>

    <div class="col-12 col-md-6">
      <div v-if="payloads.utils?.weighbridge_state === 'out'" class="card mt-5">
        <div class="card-body p-9">
          <h1 class="mb-10">Weighbridge Out</h1>

          <template v-if="payloads.utils?.weighbridge_out_form_edit">
            <div class="row">
              <div class="col-12 col-md-8 col-xl-10 mb-5 mb-md-0">
                <input
                  type="number"
                  class="form-control"
                  v-model="form.weigh_out"
                  :disabled="loading"
                />
              </div>
              <div class="col-12 col-md-4 col-xl-2">
                <div class="d-flex flex-column">
                  <button
                    type="button"
                    class="btn btn-primary"
                    :disabled="loading"
                    @click="onSave"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          </template>
          <template v-else>
            <div class="row mb-5">
              <div class="col-12 col-md-4 col-xl-3">
                <div
                  class="d-flex justify-content-md-between gap-3 align-items-center"
                >
                  <label class="fs-4">Weight Out</label>
                  <span>:</span>
                </div>
              </div>

              <div class="col-12 col-md-8 col-xl-9">
                <span class="fw-bolder fs-4"
                  >{{
                    $numberFormat(payloads.weighbridge_out_value ?? 0)
                  }}
                  kg</span
                >
              </div>
            </div>
            <div class="row">
              <div class="col-12 col-md-4 col-xl-3">
                <div
                  class="d-flex justify-content-md-between gap-3 align-items-center"
                >
                  <label class="fs-4">Approved At</label>
                  <span>:</span>
                </div>
              </div>

              <div class="col-12 col-md-8 col-xl-9">
                <span class="fw-bolder fs-4"
                  >{{ $dateFormat(payloads.weighbridge_out_approved_time) }}
                  {{
                    $timeFormat(payloads.weighbridge_out_approved_time)
                  }}</span
                >
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import type {
  DispatchOrder,
  DispatchOrderWeighbridgeForm,
} from "@/services/dispatch-order/type";
import { useDispatchOrderStore } from "@/services/dispatch-order/DispatchOrderService";
import { push } from "notivue";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "dispatch-input-weighbridge",
  components: {},
  props: {
    payloads: {
      type: Object as () => DispatchOrder,
      required: true,
    },
  },
  setup(props, { emit }) {
    const loading = ref<boolean>(false);
    const dispatchOrderStore = useDispatchOrderStore();
    const form = ref<DispatchOrderWeighbridgeForm>({
      weigh_in: 0,
      weigh_out: 0,
    });

    const onSave = () => {
      loading.value = true;

      dispatchOrderStore
        .storeWeighbridge(String(props.payloads.uuid), form.value)
        .then(() => {
          push.success("Value saved.");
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
      if (props.payloads.weighbridge_in_value) {
        form.value.weigh_in = props.payloads.weighbridge_in_value;
      }

      if (props.payloads.weighbridge_out_value) {
        form.value.weigh_out = props.payloads.weighbridge_out_value;
      }
    });

    return {
      loading,
      form,
      onSave,
    };
  },
});
</script>
