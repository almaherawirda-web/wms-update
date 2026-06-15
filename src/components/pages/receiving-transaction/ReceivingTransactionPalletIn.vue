<template>
  <div
    v-if="
      receivingTransactionReceiving && receivingTransactionReceiving.approved_at
    "
    class="mb-7"
  >
    <h3 class="mb-7">
      <KTIcon icon-name="delivery-2" icon-class="fs-3 me-1" /> Pallet In
    </h3>

    <template v-if="!firstRequestOrder">
      <!-- Form create request order -->
      <div class="row">
        <div class="col-12">
          <div class="alert alert-warning">
            There is no pallet distribution for this material, please create
            transaction data so that the forklift can distribute the pallet to
            the warehouse.
          </div>
        </div>
        <div class="col-12 col-lg-6 mb-5">
          <Multiselect
            v-model="firstRequestOrderForm.forklift"
            :options="forkliftList.options"
            :searchable="true"
            :canClear="false"
            placeholder="Select Forklift"
            @search-change="searchForklift"
          ></Multiselect>
        </div>
        <div class="col-6">
          <button
            :disabled="loadingOrderIn"
            class="btn btn-primary"
            @click="onCreateFirstOrder"
          >
            {{ loadingOrderIn ? "Please wait..." : "Create" }}
            <div
              v-if="loadingOrderIn"
              class="spinner-border spinner-border-sm"
            />
          </button>
        </div>
      </div>
    </template>
    <template v-else>
      <!-- List of request order -->
      <!-- Information -->
      <div class="row mb-7">
        <label class="col-12 col-lg-3 fw-semibold text-muted"
          >Order Number</label
        >
        <div class="col-12 col-lg-9">
          <span class="fw-bold fs-6 text-gray-900">{{
            firstRequestOrder.order_number
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-12 col-lg-3 fw-semibold text-muted">Created At</label>
        <div class="col-12 col-lg-9">
          <span class="fw-bold fs-6 text-gray-900"
            >{{ $dateFormat(firstRequestOrder.created_at) }}
            {{ $timeFormat(firstRequestOrder.created_at) }}</span
          >
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-12 col-lg-3 fw-semibold text-muted"
          >Start Movement</label
        >
        <div class="col-12 col-lg-9">
          <span class="fw-bold fs-6 text-gray-900">{{
            firstRequestOrder.start_order_date
              ? `${$dateFormat(firstRequestOrder.created_at)} ${$timeFormat(
                  firstRequestOrder.created_at
                )}`
              : "-"
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-12 col-lg-3 fw-semibold text-muted"
          >End Movement</label
        >
        <div class="col-12 col-lg-9">
          <span class="fw-bold fs-6 text-gray-900">{{
            firstRequestOrder.end_order_date
              ? `${$dateFormat(firstRequestOrder.end_order_date)} ${$timeFormat(
                  firstRequestOrder.end_order_date
                )}`
              : "-"
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-12 col-lg-3 fw-semibold text-muted">Origin</label>
        <div class="col-12 col-lg-9">
          <span class="fw-bold fs-6 text-gray-900">{{
            firstRequestOrder.origin
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-12 col-lg-3 fw-semibold text-muted"
          >Destination</label
        >
        <div class="col-12 col-lg-9">
          <span class="fw-bold fs-6 text-gray-900">{{
            firstRequestOrder.destination
          }}</span>
        </div>
      </div>

      <!-- Order List -->
      <table class="table table-bordered">
        <thead>
          <tr class="bg-light-primary">
            <th class="w-200px">Pallet Number</th>
            <th class="w-200px">Forklift</th>
            <th class="w-150px text-center">Start</th>
            <th class="w-150px text-center">End</th>
          </tr>
        </thead>
        <tbody>
          <template
            v-if="
              firstRequestOrder.request_order_items &&
              firstRequestOrder.request_order_items.length > 0
            "
          >
            <tr
              v-for="(item, index) in Array.isArray(
                firstRequestOrder.request_order_items
              )
                ? firstRequestOrder.request_order_items
                : []"
              :key="index"
            >
              <td>
                <div class="d-flex flex-column">
                  <span class="fw-bolder">{{
                    typeof item.receiving_transaction_distribution ===
                      "object" &&
                    item.receiving_transaction_distribution &&
                    item.receiving_transaction_distribution.pallet_number
                      ? item.receiving_transaction_distribution.pallet_number
                      : ""
                  }}</span>
                  <small class="text-muted"
                    >Location:
                    <b class="text-black fw-normal">{{
                      typeof item.receiving_transaction_distribution ===
                        "object" &&
                      item.receiving_transaction_distribution &&
                      item.receiving_transaction_distribution.location
                        ? $locationFormat(
                            item.receiving_transaction_distribution.location
                          )
                        : ""
                    }}</b></small
                  >
                </div>
              </td>
              <td>
                <div class="d-flex flex-column">
                  <span>
                    {{
                      typeof item.forklift_job === "object" &&
                      typeof item.forklift_job.forklift === "object" &&
                      item.forklift_job.forklift.name
                        ? item.forklift_job.forklift.name
                        : ""
                    }}
                  </span>
                  <small>
                    <small class="text-muted">Operator:</small>
                    {{
                      typeof item.forklift_job === "object" &&
                      typeof item.forklift_job.forklift === "object" &&
                      item.forklift_job.forklift.operator
                        ? item.forklift_job.forklift.operator
                        : ""
                    }}
                  </small>
                </div>
              </td>
              <td class="text-center">
                {{
                  $dateFormat(
                    typeof item.forklift_job === "object" &&
                      item.forklift_job.start_job_date
                      ? item.forklift_job.start_job_date
                      : ""
                  )
                }}

                {{
                  $timeFormat(
                    typeof item.forklift_job === "object" &&
                      item.forklift_job.start_job_date
                      ? item.forklift_job.start_job_date
                      : ""
                  )
                }}
              </td>
              <td class="text-center">
                {{
                  $dateFormat(
                    typeof item.forklift_job === "object" &&
                      item.forklift_job.end_job_date
                      ? item.forklift_job.end_job_date
                      : ""
                  )
                }}

                {{
                  $timeFormat(
                    typeof item.forklift_job === "object" &&
                      item.forklift_job.end_job_date
                      ? item.forklift_job.end_job_date
                      : ""
                  )
                }}
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </template>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import type { ReceivingTransactionReceiving } from "@/services/receiving-transaction-receiving/type";
import type {
  FirstRequestOrder,
  FirstRequestOrderForm,
} from "@/services/request-order/type";
import { push } from "notivue";
import errorHandler from "@/services/ErrorService";
import { useRequestOrderStore } from "@/services/request-order/RequestOrderService";
import { useForkliftStore } from "@/services/forklift/ForkliftService";
import type { DropdownListType } from "@/services/TypeService";
import type { Options } from "@/core/types";
import DropdownList from "@/utils/DropdownList";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";
import Multiselect from "@vueform/multiselect";

export default defineComponent({
  name: "receiving-transaction-pallet-in",
  components: { Multiselect },
  props: {
    payloads: {
      type: Object as () => ReceivingTransaction,
      required: true,
    },
    receivingTransactionReceiving: {
      type: Object as () => ReceivingTransactionReceiving,
      required: true,
    },
  },
  setup(props, { emit }) {
    const loadingOrderIn = ref<boolean>(false);
    const requestOrderStore = useRequestOrderStore();
    const firstRequestOrder = ref<FirstRequestOrder>({});
    const firstRequestOrderForm = ref<FirstRequestOrderForm>({
      receiving_transaction_id: "",
      forklift: "",
    });

    // fetch group list
    const forkliftStore = useForkliftStore();
    const forkliftSearch = ref("");
    const forkliftList = ref<DropdownListType>({
      value: "",
      options: [],
    });
    const optionForklifts = ref<Options>({
      page: 1,
      length: 10,
      sort: "asc",
      sortColumn: "name",
      search: undefined,
      isActive: true,
    });
    const fetchForklift = () => {
      forkliftStore
        .fetchForkliftWarehouse(
          {
            q: forkliftSearch.value,
          },
          optionForklifts.value
        )
        .then((response) => {
          forkliftList.value.options = DropdownList(response.data.data.records);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };
    const searchForklift = (query) => {
      forkliftSearch.value = query;
    };

    const firstRequest = () => {
      if (props.payloads.uuid) {
        requestOrderStore
          .getFirstRequestOrderIn(props.payloads.uuid ?? "")
          .then((response) => {
            firstRequestOrder.value = response.data.data;
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          });
      }
    };

    const onCreateFirstOrder = () => {
      loadingOrderIn.value = true;

      requestOrderStore
        .storeFirstRequestOrderIn(firstRequestOrderForm.value)
        .then(() => {
          push.success("Successfully create an order request");
          firstRequest();
          emit("update:payloads");
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loadingOrderIn.value = false;
        });
    };

    watch(
      () => props.payloads,
      () => {
        if (props.payloads && props.payloads.uuid) {
          fetchForklift();
          firstRequest();

          firstRequestOrderForm.value.receiving_transaction_id =
            props.payloads.uuid;
        }
      },
      { immediate: true }
    );

    return {
      firstRequestOrder,
      firstRequestOrderForm,
      forkliftList,
      searchForklift,
      loadingOrderIn,
      onCreateFirstOrder,
    };
  },
});
</script>
