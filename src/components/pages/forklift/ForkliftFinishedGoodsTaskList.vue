<template>
  <div v-if="isShowScanQr">
    <ForkliftPalletScan
      @on-cancel-scan="onCancelScan"
      @on-read-pallet="onCheckPallet"
    />
  </div>
  <div v-else>
    <template v-for="(item, index) in taskList" :key="index">
      <div class="card mb-3" @click="onSelectTask(item)">
        <div class="card-body d-flex flex-column mb-2">
          <div class="d-flex justify-content-between mb-5">
            <span class="fw-bolder fs-5"># {{ item.order_number }}</span>
            <small class="text-muted"
              >{{ $dateFormat(item.created_at) }}
              {{ $timeFormat(item.created_at) }}</small
            >
          </div>
          <div class="fs-4 mb-3">
            <KTIcon icon-name="delivery-2" icon-class="fs-4 me-3" />
            <span class="text-muted me-3">Pallet Number</span>
            <span class="fw-bold">{{ item.pallet_number ?? "-" }}</span>
          </div>
          <div class="fs-4 mb-3">
            <KTIcon icon-name="delivery-2" icon-class="fs-4 me-3" />
            <span class="text-muted me-3">Pallet ID</span>
            <span>{{ item.pallet_id ?? "-" }}</span>
          </div>
          <div class="fs-4">
            <KTIcon icon-name="delivery" icon-class="fs-4 me-3" />
            <span class="text-muted me-2"
              >{{ item.origin }} <KTIcon icon-name="right"
            /></span>
            <span class="text-primary">{{ item.destination }}</span>
          </div>
        </div>
      </div>
    </template>
  </div>

  <template v-if="taskList.length <= 0">
    <div class="card">
      <div class="card-body">No task available.</div>
    </div>
  </template>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import { useForkliftStore } from "@/services/forklift/ForkliftService";
import errorHandler from "@/services/ErrorService";
import type { ForkliftFinishedGoodsTaskList } from "@/services/forklift/type";
import Swal from "sweetalert2/dist/sweetalert2.js";
import { push } from "notivue";
import ForkliftPalletScan from "@/components/pages/forklift/ForkliftPalletScan.vue";

export default defineComponent({
  name: "forklift-finished-goods-task-list",
  components: { ForkliftPalletScan },
  emits: ["on-select-task"],
  setup(props, { emit }) {
    const loading = ref<boolean>(false);
    const forkliftStore = useForkliftStore();
    const taskList = ref<ForkliftFinishedGoodsTaskList[]>([]);
    const selectedTask = ref<ForkliftFinishedGoodsTaskList>({});
    const isShowScanQr = ref<boolean>(false);

    const getTaskList = () => {
      forkliftStore
        .getFinishedGoodsTaskList()
        .then((response) => {
          taskList.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onSelectTask = (item: ForkliftFinishedGoodsTaskList) => {
      Swal.fire({
        title: "Select Task",
        text: "Are you sure want to select this order to your task? After accept the assignment, the task will be start.",
        icon: "warning",
        showCancelButton: true,
        customClass: {
          confirmButton: "btn btn-primary",
          cancelButton: "btn btn-secondary",
        },
        confirmButtonText: "Yes, Start!",
      }).then((result) => {
        if (result.isConfirmed) {
          selectedTask.value = item;
          isShowScanQr.value = true;
        }
      });
    };

    const onCheckPallet = (pallet: string) => {
      if (
        pallet != selectedTask.value.pallet_number &&
        pallet != selectedTask.value.pallet_id
      ) {
        push.error("Pallet is wrong");
      } else {
        push.success("Pallet is correct");
        onStartTask(selectedTask.value.uuid ?? "");
      }
    };

    const onStartTask = (taskId: string) => {
      loading.value = true;

      forkliftStore
        .setFinishedGoodsTask(taskId)
        .then(() => {
          push.success("Order successfully started");
          emit("on-select-task", "my-task");
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const onCancelScan = () => {
      isShowScanQr.value = false;
    };

    onMounted(() => {
      getTaskList();
    });

    return {
      loading,
      taskList,
      isShowScanQr,
      onSelectTask,
      onCancelScan,
      onCheckPallet,
    };
  },
});
</script>
