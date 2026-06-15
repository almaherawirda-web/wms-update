<template>
  <div
    class="modal fade"
    id="purchase-order-history-modal"
    tabindex="-1"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-dialog-centered mw-650px">
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="fw-bold">Purchase Number History</h2>
        </div>

        <div class="modal-body py-10 px-lg-17">
          <div class="table-responsive">
            <table class="table table-bordered">
              <thead>
                <tr class="fw-bold fs-6 text-gray-800">
                  <th class="text-center bg-secondary">
                    Purchase Order Number
                  </th>
                </tr>
              </thead>
              <tbody>
                <template v-if="loadingList">
                  <tr>
                    <td>Loading...</td>
                  </tr>
                </template>
                <template v-else>
                  <template v-if="purchaseOrders.length > 0">
                    <tr v-for="(po, index) in purchaseOrders" :key="index">
                      <td>{{ po.number }}</td>
                    </tr>
                  </template>
                  <tr v-else>
                    <td>No data.</td>
                  </tr>
                </template>
              </tbody>
            </table>
          </div>
        </div>

        <div class="modal-footer">
          <button
            type="reset"
            id="purchase-order-history-modal-close"
            class="btn btn-light me-3"
            data-bs-dismiss="modal"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import { usePurchaseOrderStore } from "@/services/purchase-order/PurchaseOrderService";
import type { PurchaseOrderProperties } from "@/services/purchase-order/type";
import type { Options } from "@/core/types";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "purchase-order-history-modal",
  components: {},
  mounted() {
    this.fetchPurchaseOrder();
  },
  setup() {
    const loadingList = ref(false);

    const purchaseOrderStore = usePurchaseOrderStore();
    const purchaseOrders = ref<PurchaseOrderProperties[]>([]);
    const options = ref<Options>({
      page: 1,
      length: 5,
      sort: "desc",
      sortColumn: "id",
      search: undefined,
    });

    function fetchPurchaseOrder() {
      loadingList.value = true;

      purchaseOrderStore
        .fetchPurchaseOrder({}, options.value)
        .then((response) => {
          purchaseOrders.value = response.data.data.records;
          loadingList.value = false;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loadingList.value = false;
        });
    }

    return {
      loadingList,
      fetchPurchaseOrder,
      purchaseOrders,
    };
  },
});
</script>
