<template>
  <template v-for="(task, index) in myJobs" :key="index">
    <div class="card mb-3">
      <div class="card-body d-flex flex-column mb-2">
        <div class="d-flex justify-content-between mb-5">
          <span class="fw-bolder fs-5"># {{ task.order_number }}</span>
          <small class="text-muted">{{ task.factory }}</small>
        </div>
        <div class="fs-4 mb-3 d-flex flex-column">
          <small class="text-muted me-3">Pallet</small>
          <span class="fw-bolder">{{ task.pallet_number }}</span>
        </div>
        <div class="fs-4 mb-3 d-flex flex-column">
          <small class="text-muted me-3">Location</small>
          <span class="fw-bolder"
            >{{ task.coordinate }} ({{ task.location }})</span
          >
        </div>
        <div class="fs-4 mb-3 d-flex flex-column">
          <small class="text-muted me-3">Product</small>
          <span class="fw-bolder"
            >{{ task.sku_code }} ({{ task.production_number }})</span
          >
        </div>

        <template v-if="task.start_job_date && !task.end_job_date">
          <button
            :disabled="loading"
            type="button"
            class="btn btn-danger"
            @click="onFinish(task)"
          >
            {{ loading ? "Please wait..." : "Finish" }}
            <div v-if="loading" class="spinner-border spinner-border-sm" />
          </button>
        </template>
      </div>
      <div class="card-footer">
        <div>
          <span class="text-muted me-2"
            >{{ task.origin }} <KTIcon icon-name="right"
          /></span>
          <span>{{ task.destination }}</span>
        </div>
      </div>
    </div>
  </template>
  <template v-if="myJobs.length <= 0">
    <div class="card">
      <div class="card-body">No job available.</div>
    </div>
  </template>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import { useForkliftStore } from "@/services/forklift/ForkliftService";
import errorHandler from "@/services/ErrorService";
import type { ForkliftMyFinishedGoodsJob } from "@/services/forklift/type";
import { push } from "notivue";
import Swal from "sweetalert2/dist/sweetalert2.js";

export default defineComponent({
  name: "forklift-finished-goods-my-task",
  setup() {
    const loading = ref<boolean>(false);
    const forkliftStore = useForkliftStore();
    const myJobs = ref<ForkliftMyFinishedGoodsJob[]>([]);
    const selectedJob = ref<ForkliftMyFinishedGoodsJob>({});

    const getMyJob = () => {
      forkliftStore
        .getFinishedGoodsJob()
        .then((response) => {
          myJobs.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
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
          doFinish(task);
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

    onMounted(() => {
      getMyJob();
    });

    return {
      loading,
      myJobs,
      onFinish,
    };
  },
});
</script>
