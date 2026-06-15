<template>
  <div class="card mb-10">
    <div class="card-body">
      <!-- Initial loading state -->
      <div v-if="initialLoading" class="text-center py-20">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
        <div class="text-muted mt-3">Loading order data...</div>
      </div>

      <!-- Error state -->
      <div v-else-if="fetchError" class="text-center py-20">
        <i class="fas fa-exclamation-circle fs-2x text-danger d-block mb-3"></i>
        <div class="text-danger fw-semibold">Failed to load order data.</div>
        <div class="text-muted mt-1">
          Please check the link or try again later.
        </div>
      </div>

      <div v-else class="row justify-content-center">
        <div class="col-12 col-md-8">
          <!-- Compact PO summary header -->
          <div class="card card-bordered mb-6">
            <div class="card-body py-5">
              <div class="d-flex flex-wrap align-items-center gap-6">
                <div>
                  <div class="text-muted fs-7">PO Number</div>
                  <div class="fw-bold">{{ purchaseOrder.number ?? "-" }}</div>
                </div>
                <div>
                  <div class="text-muted fs-7">Company</div>
                  <div class="fw-bold">
                    {{
                      typeof purchaseOrder.supplier_source === "object" &&
                      typeof purchaseOrder.supplier_source.supplier === "object"
                        ? purchaseOrder.supplier_source.supplier.name
                        : "-"
                    }}
                  </div>
                </div>
                <div>
                  <div class="text-muted fs-7">Source</div>
                  <div class="fw-bold">
                    {{
                      typeof purchaseOrder.supplier_source === "object"
                        ? purchaseOrder.supplier_source.name
                        : "-"
                    }}
                  </div>
                </div>
                <div class="ms-auto text-end">
                  <div class="text-muted fs-7">Total Order</div>
                  <div class="fw-bold">
                    {{ $numberFormat(deliveryData.total) }}
                  </div>
                </div>
                <div class="text-end">
                  <div class="text-muted fs-7">Remaining</div>
                  <div
                    class="fw-bold fs-5"
                    :class="
                      deliveryData.total_left > 0
                        ? 'text-warning'
                        : 'text-success'
                    "
                  >
                    {{ $numberFormat(deliveryData.total_left) }}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Tab card -->
          <div class="card card-bordered">
            <div class="card-header">
              <ul
                class="nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fw-bold flex-nowrap"
              >
                <li class="nav-item">
                  <button
                    type="button"
                    class="nav-link text-active-primary me-4"
                    :class="activeTab === 'form' ? 'active' : ''"
                    @click="activeTab = 'form'"
                  >
                    <i class="fas fa-truck me-1"></i> Add Delivery
                  </button>
                </li>
                <li class="nav-item">
                  <button
                    type="button"
                    class="nav-link text-active-primary"
                    :class="activeTab === 'history' ? 'active' : ''"
                    @click="activeTab = 'history'"
                  >
                    <i class="fas fa-history me-1"></i> History
                    <span
                      v-if="deliveries.length > 0"
                      class="badge badge-sm badge-light-primary ms-2"
                    >
                      {{ deliveries.length }}
                    </span>
                  </button>
                </li>
              </ul>
            </div>

            <div class="card-body">
              <!-- Tab: Add Delivery -->
              <div v-show="activeTab === 'form'">
                <div
                  v-if="isAllDelivered && !isShowSaveBtn"
                  class="text-center py-20"
                >
                  <i
                    class="fas fa-check-circle fs-2x text-success d-block mb-3"
                  ></i>
                  <div class="fw-semibold text-success fs-5">
                    All deliveries have been submitted.
                  </div>
                  <div class="text-muted mt-1">
                    Thank you. This purchase order has been fully covered.
                  </div>
                </div>

                <template v-else>
                  <div class="d-flex gap-2 mb-5">
                    <button
                      v-if="isCanAddDelivery"
                      :disabled="loading"
                      type="button"
                      class="btn btn-secondary"
                      @click="onAddDelivery"
                    >
                      <i class="fas fa-truck me-1"></i> Add Delivery
                    </button>
                    <button
                      v-if="isShowSaveBtn"
                      :disabled="loading"
                      type="button"
                      class="btn btn-primary"
                      @click="onSaveDelivery"
                    >
                      {{ loading ? "Please wait..." : "Save Delivery" }}
                      <div
                        v-if="loading"
                        class="spinner-border spinner-border-sm"
                      />
                    </button>
                  </div>

                  <IncomingTransactionDeliveryForm
                    v-if="isShowSaveBtn"
                    v-model="deliveryData.form"
                    :vendor-mode="true"
                    :loading="loading"
                  />
                </template>
              </div>

              <!-- Tab: History -->
              <div v-show="activeTab === 'history'">
                <div
                  v-if="deliveries.length === 0"
                  class="text-center text-muted py-20"
                >
                  <i class="fas fa-inbox fs-2x d-block mb-2"></i>
                  No delivery history yet.
                </div>
                <div v-else class="table-responsive">
                  <table class="table table-bordered table-row-dashed">
                    <thead class="fw-semibold bg-light-primary">
                      <tr>
                        <th>Delivery Number</th>
                        <th>Material</th>
                        <th class="text-center">Qty</th>
                        <th class="text-center">Shipping Date</th>
                        <th class="text-center">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="(delivery, index) in deliveries" :key="index">
                        <td>{{ delivery.delivery_number }}</td>
                        <td>{{ delivery.material_name }}</td>
                        <td class="text-center">
                          {{ $numberFormat(delivery.quantity) }}
                          {{ delivery.uom }}
                        </td>
                        <td class="text-center">
                          {{ $dateFormat(delivery.shipping_date ?? "") }}
                        </td>
                        <td class="text-center">
                          <span
                            class="badge"
                            :class="
                              getDeliveryStatus(delivery.status).badgeClass
                            "
                          >
                            {{ getDeliveryStatus(delivery.status).label }}
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, onMounted, ref } from "vue";
import { useVendorStore } from "@/services/vendor/VendorService";
import errorHandler from "@/services/ErrorService";
import { useRoute } from "vue-router";
import type {
  PurchaseOrder,
  PurchaseOrderDelivery,
} from "@/services/purchase-order/type";
import type {
  BulkForm,
  BulkFormMaterial,
} from "@/services/incoming-transaction/type";
import { push } from "notivue";
import IncomingTransactionDeliveryForm from "@/components/pages/incoming-transaction/IncomingTransactionDeliveryForm.vue";

export default defineComponent({
  name: "vendor-form",
  components: { IncomingTransactionDeliveryForm },
  setup() {
    const loading = ref<boolean>(false);
    const initialLoading = ref<boolean>(true);
    const fetchError = ref<boolean>(false);
    const activeTab = ref<"form" | "history">("form");
    const vendorStore = useVendorStore();
    const route = useRoute();
    const rawId = route.query.po;
    const id = Array.isArray(rawId) ? rawId[0] : rawId;

    const purchaseOrder = ref<PurchaseOrder>({
      supplier: "",
      supplier_source: "",
      number: "",
      po_created_date: "",
      purchase_order_materials: [],
      estimated_arrival_time: "",
    });
    const deliveries = ref<PurchaseOrderDelivery[]>([]);
    const deliveryData = ref<{
      total: number;
      total_left: number;
      form: BulkForm[];
    }>({
      total: 0,
      total_left: 0,
      form: [],
    });

    const supplier = computed(() => {
      const source =
        typeof purchaseOrder.value.supplier_source === "object"
          ? purchaseOrder.value.supplier_source
          : null;
      return source && typeof source.supplier === "object"
        ? source.supplier
        : null;
    });
    const materials = computed(
      () => purchaseOrder.value.purchase_order_materials ?? null
    );

    const isCanAddDelivery = computed(() => deliveryData.value.total_left > 0);
    const isShowSaveBtn = computed(() => deliveryData.value.form.length > 0);
    const isAllDelivered = computed(
      () => deliveryData.value.total > 0 && deliveryData.value.total_left <= 0
    );

    const generatePurchaseOrderMaterial = () => {
      deliveryData.value.total = 0;
      deliveryData.value.total_left = 0;

      if (!materials.value || materials.value.length === 0) return;

      const total = materials.value.reduce(
        (sum, item) => sum + Number(item.quantity),
        0
      );
      deliveryData.value.total = total;
      deliveryData.value.total_left = total;
    };

    const generateDeliveryMaterial = () => {
      if (deliveries.value.length === 0) return;

      const total = deliveries.value.reduce(
        (sum, item) => sum + Number(item.quantity),
        0
      );
      deliveryData.value.total_left = deliveryData.value.total - total;
    };

    const fetchDeliveries = async () => {
      if (!purchaseOrder.value.uuid) return;

      const response = await vendorStore.getPurchaseOrderDelivery(
        purchaseOrder.value.uuid
      );
      deliveries.value = response.data.data;
    };

    const getDetailPurchaseOrder = async () => {
      initialLoading.value = true;
      fetchError.value = false;
      try {
        const response = await vendorStore.detailPurchaseOrder(
          String(id ?? "")
        );
        purchaseOrder.value = response.data.data;
        await fetchDeliveries();
        generatePurchaseOrderMaterial();
        generateDeliveryMaterial();
      } catch (error: any) {
        fetchError.value = true;
        errorHandler(error.response?.data?.message);
      } finally {
        initialLoading.value = false;
      }
    };

    let deliveryKey = 0;

    const onAddDelivery = () => {
      if (!supplier.value) return;

      const materialList: BulkFormMaterial[] = [];

      if (materials.value && materials.value.length > 0) {
        for (const item of materials.value) {
          materialList.push({
            purchase_order_material_id: item.uuid,
            material_name:
              typeof item.material === "object" ? item.material.name : "",
            uom:
              typeof item.material === "object" &&
              typeof item.material.uom === "object"
                ? item.material.uom.abbreviation
                : "",
            quantity: 0,
            ordered_qty: Number(item.quantity),
            lot_number: "",
            lots: [],
            is_need_lots:
              typeof item.material === "object"
                ? item.material.type?.toLowerCase() !== "liquid"
                : true,
          });
        }
      }

      (deliveryData.value.form as any[]).push({
        _key: ++deliveryKey,
        supplier_id: supplier.value.uuid ?? "",
        delivery_number: "",
        truck_number: "",
        truck_type: "",
        shipping_date: "",
        estimated_arrival_time: "",
        materials: materialList,
      });
    };

    const onSaveDelivery = () => {
      loading.value = true;

      const normalizedForm = deliveryData.value.form.map((delivery) => ({
        ...delivery,
        truck_number: delivery.truck_number
          .trim()
          .replace(/\s+/g, "-")
          .toUpperCase(),
      }));

      vendorStore
        .bulkAddIncomingTransaction(normalizedForm)
        .then(async () => {
          push.success("Delivery has been added.");
          deliveryData.value.form = [];
          await fetchDeliveries();
          generatePurchaseOrderMaterial();
          generateDeliveryMaterial();
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const deliveryStatusMap: Record<
      number,
      { badgeClass: string; label: string }
    > = {
      1: { badgeClass: "badge-warning", label: "On Delivery" },
      2: { badgeClass: "badge-success", label: "Received" },
      3: { badgeClass: "badge-danger", label: "Cancelled" },
      4: { badgeClass: "badge-secondary", label: "Adjusted" },
    };

    const getDeliveryStatus = (status: number | undefined) =>
      deliveryStatusMap[status ?? 0] ?? {
        badgeClass: "badge-light",
        label: "-",
      };

    onMounted(() => {
      getDetailPurchaseOrder();
    });

    return {
      loading,
      initialLoading,
      fetchError,
      activeTab,
      purchaseOrder,
      deliveries,
      deliveryData,
      isCanAddDelivery,
      isShowSaveBtn,
      isAllDelivered,
      getDeliveryStatus,
      onAddDelivery,
      onSaveDelivery,
    };
  },
});
</script>
