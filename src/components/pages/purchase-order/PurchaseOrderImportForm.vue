<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body">
      <!-- Form upload -->
      <form @submit.prevent="uploadFile">
        <div class="form-group mb-3 row">
          <div class="col-10">
            <input
              type="file"
              id="file"
              class="form-control"
              @change="handleFileUpload"
            />
          </div>
          <div class="col-2">
            <button
              type="submit"
              ref="extractBtn"
              class="btn btn-primary"
              :disabled="!file"
            >
              <span class="indicator-label"> Extract </span>
              <span class="indicator-progress">
                Please wait...
                <span
                  class="spinner-border spinner-border-sm align-middle ms-2"
                ></span>
              </span>
            </button>
          </div>
        </div>
      </form>
      <div v-if="loading">Loading ...</div>
      <!-- End -->

      <!-- Can be proceed -->
      <div v-if="hasImportable" class="mt-7">
        <h5>Preview Excel Data</h5>
        <table class="table table-bordered table-striped">
          <thead>
            <tr>
              <th class="text-center w-50px">No</th>
              <th class="text-center">PO Number</th>
              <th class="text-center">Company</th>
              <th class="text-center">Source</th>
              <th class="text-center">Material</th>
              <th class="text-center">Qty</th>
              <th class="text-center">Created Date</th>
              <th class="text-center">Estimated Arrival</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in previewData.can_import" :key="index">
              <td class="text-center">{{ index + 1 }}</td>
              <td>
                <div class="d-flex flex-column">
                  <div class="d-flex gap-2">
                    <span class="fw-bolder">{{ item.po_number }}</span>
                    <span v-if="item.sub_po_number" class="text-muted"
                      >({{ item.sub_po_number }})</span
                    >
                  </div>
                  <div v-if="item.asset">
                    <small class="badge badge-light-info fs-9">
                      {{ item.asset }}
                    </small>
                  </div>
                </div>
              </td>
              <td class="text-center">{{ item.company ?? "-" }}</td>
              <td class="text-center">{{ item.source ?? "-" }}</td>
              <td>
                <div class="d-flex flex-column">
                  <span class="fw-bolder">{{ item.material ?? "-" }}</span>
                  <div>
                    <small class="badge badge-light-warning fs-9">{{
                      item.material_category
                    }}</small>
                  </div>
                </div>
              </td>
              <td class="text-center">
                <div class="d-flex gap-1 justify-content-end">
                  <span class="fw-bold">{{
                    $numberFormat(item.quantity)
                  }}</span>
                  <span class="text-muted">{{ item.uom }}</span>
                </div>
              </td>
              <td class="text-center">
                {{ $dateFormat(item.created_date) }}
              </td>
              <td class="text-center">
                {{ $dateFormat(item.estimated_arrival) }}
              </td>
            </tr>
          </tbody>
        </table>
        <div class="d-block text-end">
          <button
            @click="onProcessToUpload"
            type="button"
            ref="processBtn"
            class="btn btn-primary"
          >
            <span class="indicator-label"> Process to upload </span>
            <span class="indicator-progress">
              Please wait...
              <span
                class="spinner-border spinner-border-sm align-middle ms-2"
              ></span>
            </span>
          </button>
        </div>
      </div>
      <!-- End -->

      <!-- Can't be proceed -->
      <hr v-if="hasErrors" class="border-dashed border-dark my-10" />
      <div v-if="hasErrors" class="mt-7">
        <div class="alert alert-danger">
          Can't upload the extracted row data
        </div>
        <table class="table table-bordered table-striped">
          <thead>
            <tr>
              <th class="text-center w-50px">No</th>
              <th class="text-center">PO Number</th>
              <th class="text-center">Material</th>
              <th class="text-center">Error Message</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(item, index) in previewData.can_not_import"
              :key="index"
            >
              <td class="text-center">{{ index + 1 }}</td>
              <td>{{ item.po_number }}</td>
              <td class="text-center">{{ item.material }}</td>
              <td class="text-center w-25">
                <span class="badge badge-danger">{{ item.error_msg }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <!-- End -->
    </div>
  </div>
</template>
<script lang="ts">
import { computed, defineComponent, ref } from "vue";
import { usePurchaseOrderStore } from "@/services/purchase-order/PurchaseOrderService";
import errorHandler from "@/services/ErrorService";
import { push } from "notivue";
import type { ExtractedImport } from "@/services/purchase-order/type";
import { useRouter } from "vue-router";

export default defineComponent({
  name: "purchase-order-import-form",
  components: {},
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const purchaseOrderStore = usePurchaseOrderStore();
    const file = ref<File | null>(null);
    const previewData = ref<ExtractedImport>({
      can_import: [],
      can_not_import: [],
    });
    const loading = ref(false);
    const router = useRouter();
    const extractBtn = ref<HTMLElement | null>(null);
    const processBtn = ref<HTMLElement | null>(null);
    const hasImportable = computed(
      () => (previewData.value.can_import ?? []).length > 0 && !loading.value
    );
    const hasErrors = computed(
      () =>
        (previewData.value.can_not_import ?? []).length > 0 && !loading.value
    );

    const getSupplierName = (item: any): string =>
      typeof item.supplier_source === "object"
        ? item.supplier_source?.name ?? ""
        : "";

    const handleFileUpload = (event: Event) => {
      const target = event.target as HTMLInputElement;
      if (target.files && target.files.length > 0) {
        file.value = target.files[0];
      }
    };

    const uploadFile = () => {
      if (!file.value) {
        push.error("Please select file to upload.");
        return;
      }

      extractBtn.value?.setAttribute("data-kt-indicator", "on");

      const formData = new FormData();
      formData.append("file", file.value);

      loading.value = true;

      purchaseOrderStore
        .extractFileUpload(formData)
        .then((response) => {
          previewData.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
          file.value = null;
          extractBtn.value?.removeAttribute("data-kt-indicator");
        });
    };

    const onProcessToUpload = () => {
      processBtn.value?.setAttribute("data-kt-indicator", "on");

      purchaseOrderStore
        .bulkAddPurchaseOrder(previewData.value.can_import || [])
        .then(() => {
          push.success("File uploaded");
          router.go(-1);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          processBtn.value?.removeAttribute("data-kt-indicator");
        });
    };

    return {
      loading,
      file,
      previewData,
      extractBtn,
      processBtn,
      hasImportable,
      hasErrors,
      getSupplierName,
      handleFileUpload,
      uploadFile,
      onProcessToUpload,
    };
  },
});
</script>
