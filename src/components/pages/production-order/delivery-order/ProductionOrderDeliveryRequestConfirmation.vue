<template>
  <div class="card">
    <div class="card-body">
      <h2 class="mb-10 d-flex gap-3 align-items-center">
        <KTIcon icon-name="tablet-text-down" icon-class="fs-3x me-1" />
        <span class="d-flex flex-column">
          Request Confirmation
          <small class="fw-normal fs-7 text-muted">
            Confirmation data before request material from the warehouse
          </small>
        </span>
      </h2>

      <table class="table table-bordered border-white mb-10">
        <thead>
          <tr class="bg-light-primary">
            <th rowspan="2" class="align-middle text-center">Material</th>
            <th rowspan="2" class="w-150px align-middle text-center">
              PSA Qty
            </th>
            <th colspan="3" class="text-center">Final Request</th>
            <th rowspan="2" class="w-250px align-middle text-center">
              Pallet Need to Send
            </th>
          </tr>
          <tr>
            <th class="w-100px text-center bg-light-info">Qty</th>
            <th class="w-100px text-center bg-light-warning">Bag</th>
            <th class="w-100px text-center bg-light-success">Pallet</th>
          </tr>
        </thead>
        <tbody>
          <template v-for="(item, index) in form" :key="index">
            <tr>
              <td class="align-middle">
                <div class="d-flex gap-1">
                  <span class="fw-bold">{{ item.material ?? "" }}</span>
                  <span class="text-muted">
                    ({{ item.material_number ?? "" }})
                  </span>
                </div>
                <span class="text-muted fs-8"
                  >Request: {{ $numberFormat(item.req_qty ?? 0) }} kg</span
                >
              </td>
              <td class="text-center">
                <div class="d-flex flex-column">
                  <span> {{ $numberFormat(item.psa_qty ?? 0) }} kg </span>
                  <small class="text-muted">
                    Bag:
                    <b class="text-dark fw-normal">
                      {{ item.psa_qty_bag ?? 0 }}
                    </b>
                  </small>
                </div>
              </td>
              <td class="text-center align-middle fw-bold">
                {{ $numberFormat(item.final_req_qty ?? 0) }} kg
              </td>
              <td class="text-center align-middle fw-bold">
                {{ item.final_req_bag ?? 0 }}
              </td>
              <td class="text-center align-middle fw-bold">
                {{ item.final_req_pallet ?? 0 }}
              </td>
              <td class="text-center align-middle fw-bolder">
                <template v-if="!payloads.is_request_confirmed">
                  <div class="d-flex justify-content-center gap-2">
                    <button
                      class="btn btn-secondary btn-icon btn-sm"
                      @click="item.pallet_needed!--"
                    >
                      <i class="fas fa-minus"></i>
                    </button>

                    <input
                      type="number"
                      class="form-control form-control-sm w-80px"
                      v-model="item.pallet_needed"
                      readonly
                    />

                    <button
                      class="btn btn-secondary btn-icon btn-sm"
                      @click="item.pallet_needed!++"
                    >
                      <i class="fas fa-plus"></i>
                    </button>
                  </div>
                </template>
                <template v-else>
                  {{ item.pallet_needed }}
                </template>
              </td>
            </tr>
          </template>

          <tr>
            <td v-if="loading" colspan="6">Loading ...</td>
          </tr>
        </tbody>
      </table>

      <div v-if="!payloads.is_request_confirmed" class="text-end">
        <button type="button" class="btn btn-primary" @click="onConfirmRequest">
          Confirm Request
        </button>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import type {
  ProductionOrder,
  ProductionOrderRequestConfirmationForm,
} from "@/services/production-order/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import errorHandler from "@/services/ErrorService";
import { useProductionOrderStore } from "@/services/production-order/ProductionOrderService";
import { push } from "notivue";
import Swal from "sweetalert2/dist/sweetalert2.js";

export default defineComponent({
  name: "production-order-delivery-request-confirmation",
  components: { KTIcon },
  props: {
    payloads: {
      type: Object as () => ProductionOrder,
      required: true,
    },
  },
  setup(props, { emit }) {
    const loading = ref<boolean>(false);
    const productionOrderStore = useProductionOrderStore();
    const form = ref<ProductionOrderRequestConfirmationForm[]>([]);

    const getConfirmationList = () => {
      loading.value = true;

      productionOrderStore
        .getConfirmationList(String(props.payloads.uuid))
        .then((response) => {
          form.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const onConfirmRequest = () => {
      Swal.fire({
        title: "Request Confirmation",
        text: "Are you sure want to confirm this request data?",
        icon: "warning",
        showCancelButton: true,
        customClass: {
          confirmButton: "btn btn-primary",
          cancelButton: "btn btn-secondary",
        },
        confirmButtonText: "Yes, Confirm!",
      }).then((result) => {
        if (result.isConfirmed) {
          productionOrderStore
            .confirmMaterialRequest(
              String(props.payloads.uuid ?? ""),
              form.value
            )
            .then(() => {
              push.success("Request successfully confirmed.");
              emit("update:payloads");
            })
            .catch((error) => {
              errorHandler(error.response?.data?.message);
            });
        }
      });
    };

    watch(
      () => props.payloads.uuid,
      (val) => {
        if (val) {
          getConfirmationList();
        }
      },
      { immediate: true }
    );

    return {
      loading,
      form,
      onConfirmRequest,
    };
  },
});
</script>
