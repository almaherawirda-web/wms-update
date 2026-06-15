<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body">
      <div class="row mb-7">
        <label class="col-12 col-md-4 fw-semibold text-muted"
          >Pallet Number</label
        >
        <div class="col-12 col-md-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            detail.pallet_number
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-12 col-md-4 fw-semibold text-muted">Location</label>
        <div class="col-12 col-md-8">
          <span class="fw-bold fs-6 text-gray-900">{{ detail.location }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-12 col-md-4 fw-semibold text-muted">Coordinate</label>
        <div class="col-12 col-md-8">
          <span class="fw-bold fs-6 text-gray-900">{{
            detail.coordinate
          }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-12 col-md-4 fw-semibold text-muted">Time In</label>
        <div class="col-12 col-md-8">
          <span class="fw-bold fs-6 text-gray-900"
            >{{ $dateFormat(detail.time_in) }}
            {{ $timeFormat(detail.time_in) }}</span
          >
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-12 col-md-4 fw-semibold text-muted">Status</label>
        <div class="col-12 col-md-8">
          <span class="badge" :class="`badge-${detail.status_color}`">{{
            detail.status_label
          }}</span>
        </div>
      </div>

      <table class="table table-bordered mb-7">
        <thead>
          <tr class="bg-light-primary">
            <th class="text-center w-50px">No.</th>
            <th class="text-center w-200px">Carton</th>
            <th class="text-center w-200px">Product ID</th>
          </tr>
        </thead>
        <tbody>
          <template v-for="(carton, index) in detail.cartons" :key="index">
            <tr>
              <td class="text-center">{{ index + 1 }}</td>
              <td>
                <div class="d-flex flex-column">
                  <span class="text-muted"
                    >Number
                    <strong class="text-black">{{
                      carton.carton_number
                    }}</strong></span
                  >
                  <span class="text-muted"
                    >Prod. time
                    <strong class="text-black"
                      >{{ $dateFormat(carton.production_time) }}
                      {{ $timeFormat(carton.production_time) }}</strong
                    ></span
                  >
                  <span class="text-muted"
                    >Exp. date
                    <strong class="text-black">{{
                      $dateFormat(carton.expired_date)
                    }}</strong></span
                  >
                  <span class="text-muted"
                    >Qty
                    <strong class="text-black">{{
                      carton.quantity_pack
                    }}</strong></span
                  >
                </div>
              </td>
              <td>
                <div class="d-flex flex-column">
                  <ul>
                    <template
                      v-for="(item, indexProduct) in carton.product_ids"
                      :key="indexProduct"
                    >
                      <li class="d-flex flex-column">
                        <span class="text-muted"
                          >Product ID
                          <strong class="text-black">{{
                            item.product_id
                          }}</strong></span
                        >
                        <span class="text-muted"
                          >Remarks
                          <strong class="text-black">{{
                            item.remarks ?? "-"
                          }}</strong></span
                        >
                        <div>
                          <span
                            class="badge"
                            :class="`badge-${item.status_color}`"
                            >{{ item.status_label }}</span
                          >
                        </div>
                      </li>
                    </template>
                  </ul>
                </div>
              </td>
            </tr>
          </template>
        </tbody>
      </table>

      <div class="notice rounded border border-dashed p-6">
        <h2 class="mb-7">Change Status</h2>

        <div class="row mb-7">
          <label class="col-12 col-md-4 fw-semibold text-muted pt-2"
            >Status Change</label
          >
          <div class="col-12 col-md-8">
            <select class="form-control" v-model="statusChangeForm.status">
              <option value="4">Buffer Stock</option>
              <option value="5">Rejected</option>
            </select>
          </div>
        </div>

        <div class="row mb-7">
          <label class="col-12 col-md-4 fw-semibold text-muted pt-2"
            >Remarks</label
          >
          <div class="col-12 col-md-8">
            <textarea
              class="form-control resize-none"
              rows="3"
              placeholder="Type ..."
              v-model="statusChangeForm.remarks"
            ></textarea>
          </div>
        </div>

        <div
          class="d-flex flex-column text-center py-5 signature-container bg-light-secondary border border-dashed border-secondary rounded"
        >
          <div>
            <canvas ref="canvas" width="500" height="200"></canvas>
          </div>
          <div class="mt-3">
            <button
              :disabled="loading"
              type="button"
              class="btn btn-secondary btn-lg me-3"
              @click="onClearSignature"
            >
              Reset Signature
            </button>
            <button
              :disabled="loading"
              type="submit"
              class="btn btn-primary btn-lg"
              @click="onSaveChanges"
            >
              <KTIcon
                v-if="!loading"
                icon-name="check-square"
                class="fs-2"
              ></KTIcon>
              {{ loading ? "Please wait..." : "Save" }}
              <div v-if="loading" class="spinner-border spinner-border-sm" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";
import { useFinishedGoodsStore } from "@/services/finished-goods/FinishedGoodsService";
import type {
  IsolationPallet,
  IsolationStatusForm,
} from "@/services/finished-goods/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import SignaturePad from "signature_pad";
import { push } from "notivue";
import Swal from "sweetalert2/dist/sweetalert2.js";

export default defineComponent({
  name: "isolation-pallet-data",
  components: { KTIcon },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const route = useRoute();
    const router = useRouter();
    const id = route.params.uuid;

    const finishedGoodsStore = useFinishedGoodsStore();
    const detail = ref<IsolationPallet>({});

    const statusChangeForm = ref<IsolationStatusForm>({
      status: "4",
      remarks: "",
    });

    const signaturePad = ref<SignaturePad | null>(null);
    const canvas = ref<HTMLCanvasElement | null>(null);
    const loading = ref<boolean>(false);

    const getIsolation = () => {
      finishedGoodsStore
        .detailIsolationPallet(id.toString())
        .then((response) => {
          detail.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onClearSignature = () => {
      if (signaturePad.value) {
        signaturePad.value.clear();
      }
    };

    const onSaveChanges = () => {
      if (statusChangeForm.value.remarks === "") {
        push.error("Please write the remarks.");
        return;
      }

      if (signaturePad.value && signaturePad.value.isEmpty()) {
        push.error("Please provide a signature.");
        return;
      }

      Swal.fire({
        title: "Save Confirmation",
        text: "By clicking the save button, the data will be processed in the next step. Make sure there are no wrong inputs.",
        icon: "warning",
        showCancelButton: true,
        customClass: {
          confirmButton: "btn btn-primary",
          cancelButton: "btn btn-secondary",
        },
        confirmButtonText: "Save!",
      }).then((result) => {
        if (result.isConfirmed) {
          loading.value = true;
          onSaveChangesProcess();
        }
      });
    };

    const onSaveChangesProcess = () => {
      finishedGoodsStore
        .updateIsolationPallet(statusChangeForm.value, id.toString())
        .then(() => {
          push.success("Data has been approved.");
          doUploadSignature();
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const doUploadSignature = async () => {
      const formData = new FormData();

      if (signaturePad.value) {
        formData.append("resource_from", "isolation_pallet");
        formData.append("resource_id", id.toString());

        const signatureDataUrl = signaturePad.value.toDataURL("image/png");
        formData.append("file", signatureDataUrl);
      }

      finishedGoodsStore
        .attachmentUpload(formData)
        .then(() => {
          push.success("Signature has been added.");
          router.go(-1);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    onMounted(() => {
      getIsolation();

      if (canvas.value) {
        const canvasElement = canvas.value;
        const ctx = canvasElement.getContext("2d");

        canvasElement.width = canvasElement.offsetWidth;
        canvasElement.height = canvasElement.offsetHeight;

        if (ctx) {
          ctx.clearRect(0, 0, canvasElement.width, canvasElement.height);
        }

        signaturePad.value = new SignaturePad(canvasElement);
      }
    });

    return {
      detail,
      loading,
      statusChangeForm,
      signaturePad,
      canvas,
      onClearSignature,
      onSaveChanges,
    };
  },
});
</script>
<style scoped>
canvas {
  border: 1px dashed #ccc;
  background-color: #fff;
}
</style>
