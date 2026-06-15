<template>
  <div class="g-5 g-xl-10 mb-5 mb-xl-10">
    <template v-if="isShowQr">
      <ForkliftPalletScan
        @on-cancel-scan="onCancelScan"
        @on-read-pallet="onCheckPallet"
      ></ForkliftPalletScan>
    </template>
    <template v-else>
      <template v-if="myJobs && myJobs.length > 0">
        <div v-for="(task, index) in myJobs" :key="index" class="card mb-3">
          <div class="card-body">
            <div class="bg-light-primary rounded p-3">
              <small class="text-muted d-block">Order Number</small>
              <span class="d-block">{{ task.order_number ?? "" }}</span>
            </div>

            <div class="row mt-7">
              <div class="col-6">
                <small class="text-muted">From</small>
                <h4>{{ task.origin ?? "" }}</h4>
              </div>
              <div class="col-6">
                <small class="text-muted">To</small>
                <h4>{{ task.destination ?? "" }}</h4>
              </div>
            </div>

            <template v-if="task.location">
              <div class="mt-7">
                <small class="text-muted">Location</small>
                <h4 class="d-flex">
                  {{ $locationFormat(task.location ?? "") }}
                  <template
                    v-if="
                      task.location && task.start_job_date && !task.end_job_date
                    "
                  >
                    <span
                      @click="onViewPalletLocation(task.location ?? '')"
                      class="bg-secondary rounded px-2 py-1 d-flex ms-3 cursor-pointer"
                    >
                      <KTIcon
                        icon-name="magnifier"
                        class="fs-7 text-primary"
                      ></KTIcon>
                      <small class="fw-normal fs-8 ms-1">View Location</small>
                    </span>
                  </template>
                </h4>
              </div>
            </template>

            <div class="mt-7">
              <small class="text-muted">Pallet Number</small>
              <div class="d-flex align-items-center gap-2">
                <h4>{{ task.pallet_number ?? "" }}</h4>
                <h6 class="text-muted">({{ task.pallet_id ?? "-" }})</h6>
              </div>
            </div>

            <template v-if="task.material">
              <div class="mt-7">
                <small class="text-muted">Material</small>
                <h4>
                  {{ task.material ?? "" }}
                  <span class="text-muted"
                    >({{ task.material_number ?? "" }})</span
                  >
                </h4>
              </div>
            </template>

            <div v-if="task.start_job_date" class="mt-7">
              <small class="text-muted">Start Date</small>
              <h4>
                {{ $dateFormat(task.start_job_date) }}
                {{ $timeFormat(task.start_job_date) }}
              </h4>
            </div>

            <!-- Button -->
            <div class="d-flex flex-column mt-10">
              <template v-if="index === 0 && !task.start_job_date">
                <button
                  :disabled="loading"
                  type="button"
                  class="btn btn-primary"
                  @click="onStartMoving(task)"
                >
                  {{ loading ? "Please wait..." : "Start Moving" }}
                  <div
                    v-if="loading"
                    class="spinner-border spinner-border-sm"
                  />
                </button>
              </template>

              <template
                v-if="
                  task.start_job_date &&
                  !task.end_job_date &&
                  task.destination !== 'psa'
                "
              >
                <button
                  :disabled="loading"
                  type="button"
                  class="btn btn-danger"
                  @click="onFinish(task)"
                >
                  {{ loading ? "Please wait..." : "Finish" }}
                  <div
                    v-if="loading"
                    class="spinner-border spinner-border-sm"
                  />
                </button>
              </template>

              <template
                v-if="
                  task.start_job_date &&
                  !task.end_job_date &&
                  task.destination === 'psa'
                "
              >
                <button disabled type="button" class="btn btn-secondary">
                  Delivery on Process
                </button>
              </template>
            </div>
            <!-- End -->
          </div>
        </div>
      </template>
      <template v-else>
        <div class="card">
          <div class="card-body">No order yet.</div>
        </div>
      </template>
    </template>
  </div>

  <RackPalletLocationModal
    :show="showPalletLocationModal"
    :selected-location="selectedLocation"
    @close-modal="onCloseModal"
  ></RackPalletLocationModal>

  <ForkliftInSign
    :show="showForkliftInSignModal"
    @close-modal="onCloseModal"
    @finish-task="onFinishTask"
  ></ForkliftInSign>
</template>
<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import { useForkliftStore } from "@/services/forklift/ForkliftService";
import type { ForkliftMyJob } from "@/services/forklift/type";
import errorHandler from "@/services/ErrorService";
import { push } from "notivue";
import ForkliftPalletScan from "@/components/pages/forklift/ForkliftPalletScan.vue";
import Swal from "sweetalert2/dist/sweetalert2.js";
import RackPalletLocationModal from "@/components/pages/rack/RackPalletLocationModal.vue";
import ForkliftInSign from "@/components/pages/forklift/ForkliftInSign.vue";

export default defineComponent({
  name: "forklift-to-do-list",
  components: { ForkliftInSign, RackPalletLocationModal, ForkliftPalletScan },
  setup() {
    const loading = ref<boolean>(false);
    const forkliftStore = useForkliftStore();
    const myJobs = ref<ForkliftMyJob[]>([]);
    const selectedPallet = ref<string>("");
    const selectedPalletId = ref<string>("");
    const scannedPallet = ref<string>("");
    const isShowQr = ref<boolean>(false);
    const selectedTask = ref<ForkliftMyJob>({});
    const showPalletLocationModal = ref<boolean>(false);
    const selectedLocation = ref<string>("");
    const showForkliftInSignModal = ref<boolean>(false);
    const selectedJob = ref<ForkliftMyJob>({});

    const getMyJob = () => {
      forkliftStore
        .getMyJob()
        .then((response) => {
          myJobs.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onViewPalletLocation = (location) => {
      selectedLocation.value = location;
      showPalletLocationModal.value = true;
    };

    const onCloseModal = () => {
      showPalletLocationModal.value = false;
      showForkliftInSignModal.value = false;
    };

    const onStartMoving = (task) => {
      Swal.fire({
        title: "Start Activity",
        text: "Are you sure want to start moving this order?",
        icon: "warning",
        showCancelButton: true,
        customClass: {
          confirmButton: "btn btn-primary",
          cancelButton: "btn btn-secondary",
        },
        confirmButtonText: "Yes, Start!",
      }).then((result) => {
        if (result.isConfirmed) {
          selectedPallet.value = task.pallet_number;
          selectedPalletId.value = task.pallet_id;
          selectedTask.value = task;

          if (task.destination === "psa") {
            doStartMoving();
          } else {
            isShowQr.value = true;
          }
        }
      });
    };

    const onCancelScan = () => {
      isShowQr.value = false;
    };

    const onCheckPallet = (palletNumber) => {
      scannedPallet.value = palletNumber;

      if (
        scannedPallet.value != selectedPallet.value &&
        scannedPallet.value != selectedPalletId.value
      ) {
        push.error("Pallet is wrong");
      } else {
        push.success("Pallet is correct");
        doStartMoving();
      }
    };

    const doStartMoving = () => {
      loading.value = true;
      isShowQr.value = false;

      forkliftStore
        .startJob(
          selectedTask.value.request_order_item_uuid ?? "",
          selectedTask.value.forklift_job_uuid ?? ""
        )
        .then(() => {
          push.success("Order successfully started");
          getMyJob();
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const onFinish = (task) => {
      Swal.fire({
        title: "Finish Task",
        text: "Are you sure want to finish the task?",
        icon: "warning",
        showCancelButton: true,
        customClass: {
          confirmButton: "btn btn-primary",
          cancelButton: "btn btn-secondary",
        },
        confirmButtonText: "Finish!",
      }).then((result) => {
        if (result.isConfirmed) {
          selectedJob.value = task;

          if (!task.is_last_item) {
            loading.value = true;
            doFinish(task);
          } else {
            showForkliftInSignModal.value = true;
          }
        }
      });
    };

    const doFinish = (task) => {
      forkliftStore
        .finishJob(
          task.request_order_item_uuid ?? "",
          task.forklift_job_uuid ?? ""
        )
        .then(() => {
          push.success("Task successfully finished");
          getMyJob();
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const onFinishTask = () => {
      doFinish(selectedJob.value);
      onCloseModal();
    };

    watchEffect(getMyJob);

    return {
      loading,
      isShowQr,
      myJobs,
      showPalletLocationModal,
      selectedLocation,
      showForkliftInSignModal,
      onViewPalletLocation,
      onCloseModal,
      onStartMoving,
      onCheckPallet,
      onCancelScan,
      onFinish,
      onFinishTask,
    };
  },
});
</script>
