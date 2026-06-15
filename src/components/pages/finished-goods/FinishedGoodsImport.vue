<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body">
      <div class="d-flex gap-3">
        <button
          v-for="tab in tabList"
          :key="tab.id"
          class="btn"
          :class="[activeTab === tab.name ? 'btn-primary' : 'btn-secondary']"
          @click="onChangeTab(tab.name)"
        >
          {{ tab.label }}
        </button>
      </div>

      <template v-for="tab in tabList" :key="tab.id">
        <div v-if="tab.name === activeTab" class="card card-bordered mt-3">
          <div class="card-header">
            <h3 class="card-title">Import {{ tab.label }}</h3>
            <div class="card-toolbar">
              <!-- -->
            </div>
          </div>
          <div class="card-body">
            <form @submit.prevent="onUploadFile">
              <div class="form-group mb-3 row">
                <div class="col-12 col-md-9">
                  <input
                    type="file"
                    id="file"
                    class="form-control"
                    :disabled="loading"
                    @change="onHandleFileUpload"
                  />
                </div>
                <div class="col-12 col-md-3 mt-2 mt-md-0">
                  <button
                    type="submit"
                    id="extract-btn"
                    class="btn btn-primary w-100"
                    :disabled="!file || loading"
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
          </div>
        </div>
      </template>

      <div v-if="loading" class="mt-3">Loading ...</div>

      <!-- Production -->
      <div
        v-if="
          !loading &&
          activeTab === 'production' &&
          typeof previewData.can_import === 'object'
        "
        class="card card-bordered mt-3"
      >
        <div class="card-header">
          <h3 class="card-title">Preview Import Production</h3>
          <div class="card-toolbar">
            <button
              v-if="previewData.can_import.length > 0"
              class="btn btn-primary"
              :disabled="loading"
              @click="onProcessToUpload"
            >
              Process to upload
            </button>
          </div>
        </div>
        <div class="card-body">
          <table class="table table-bordered table-striped">
            <thead>
              <tr class="bg-light-primary">
                <th class="w-50px">No</th>
                <th>Production Number</th>
                <th class="w-200px text-center">Factory</th>
                <th class="w-200px text-center">SKU Code</th>
              </tr>
            </thead>
            <tbody>
              <template
                v-for="(item, index) in previewData.can_import?.slice(0, 10) ||
                []"
                :key="index"
              >
                <tr
                  v-if="
                    'production_number' in item &&
                    'factory' in item &&
                    'sku_code' in item
                  "
                >
                  <td class="text-center">{{ index + 1 }}</td>
                  <td>{{ item.production_number }}</td>
                  <td class="text-center">{{ item.factory }}</td>
                  <td class="text-center">{{ item.sku_code }}</td>
                </tr>
              </template>
              <tr v-if="previewData.can_import.length > 10">
                <td class="fw-bolder" colspan="4">
                  +{{ previewData.can_import.length - 10 }} more to be imported.
                </td>
              </tr>
              <tr v-if="previewData.can_import.length === 0">
                <td colspan="4">No data.</td>
              </tr>
            </tbody>
          </table>

          <template
            v-if="
              typeof previewData.can_not_import === 'object' &&
              previewData.can_not_import.length > 0
            "
          >
            <table class="table table-bordered table-striped">
              <thead>
                <tr class="bg-light-danger">
                  <th class="w-50px">No</th>
                  <th class="w-50">Can't import</th>
                  <th class="w-50">Reason</th>
                </tr>
              </thead>
              <tbody>
                <template
                  v-for="(item, index) in previewData.can_not_import?.slice(
                    0,
                    20
                  ) || []"
                  :key="index"
                >
                  <tr
                    v-if="
                      'production_number' in item &&
                      'factory' in item &&
                      'sku_code' in item
                    "
                  >
                    <td class="text-center">{{ index + 1 }}</td>
                    <td>{{ item.production_number }}</td>
                    <td>{{ item.error_msg }}</td>
                  </tr>
                </template>
                <tr v-if="previewData.can_not_import.length > 20">
                  <td class="fw-bolder" colspan="3">
                    +{{ previewData.can_not_import.length - 20 }} more.
                  </td>
                </tr>
              </tbody>
            </table>
          </template>
        </div>
      </div>
      <!-- End -->

      <!-- Pallet -->
      <div
        v-if="
          !loading &&
          activeTab === 'pallet' &&
          typeof previewData.can_import === 'object'
        "
        class="card card-bordered mt-3"
      >
        <div class="card-header">
          <h3 class="card-title">Preview Import Pallet</h3>
          <div class="card-toolbar">
            <button
              v-if="previewData.can_import.length > 0"
              class="btn btn-primary"
              :disabled="loading"
              @click="onProcessToUpload"
            >
              Process to upload
            </button>
          </div>
        </div>
        <div class="card-body">
          <table class="table table-bordered table-striped">
            <thead>
              <tr class="bg-light-primary">
                <th class="w-50px">No</th>
                <th>Pallet Number</th>
                <th class="w-150px text-center">Location</th>
                <th class="w-150px text-center">Coordinate</th>
                <th class="w-150px text-center">Time In</th>
                <th class="w-150px text-center">Line</th>
              </tr>
            </thead>
            <tbody>
              <template
                v-for="(item, index) in previewData.can_import?.slice(0, 10) ||
                []"
                :key="index"
              >
                <tr
                  v-if="
                    'pallet_id' in item &&
                    'location' in item &&
                    'date_in' in item &&
                    'line' in item &&
                    'time_in' in item
                  "
                >
                  <td class="text-center">{{ index + 1 }}</td>
                  <td>{{ item.pallet_id }}</td>
                  <td class="text-center">{{ item.location }}</td>
                  <td class="text-center">{{ item.coordinate }}</td>
                  <td class="text-center">
                    <span v-if="item.time_in === '01-01-1997 00:00:00'">
                      -
                    </span>
                    <span v-else>
                      {{ $dateFormat(item.date_in) }} <br />
                      {{ item.time_in }}
                    </span>
                  </td>
                  <td class="text-center">{{ item.line }}</td>
                </tr>
              </template>
              <tr v-if="previewData.can_import.length > 10">
                <td class="fw-bolder" colspan="6">
                  +{{ previewData.can_import.length - 10 }} more to be imported.
                </td>
              </tr>
              <tr v-if="previewData.can_import.length === 0">
                <td colspan="6">No data.</td>
              </tr>
            </tbody>
          </table>

          <template
            v-if="
              typeof previewData.can_not_import === 'object' &&
              previewData.can_not_import.length > 0
            "
          >
            <table class="table table-bordered table-striped">
              <thead>
                <tr class="bg-light-danger">
                  <th class="w-50px">No</th>
                  <th class="w-50">Can't import</th>
                  <th class="w-50">Reason</th>
                </tr>
              </thead>
              <tbody>
                <template
                  v-for="(item, index) in previewData.can_not_import?.slice(
                    0,
                    20
                  ) || []"
                  :key="index"
                >
                  <tr
                    v-if="
                      'pallet_id' in item &&
                      'location' in item &&
                      'date_in' in item &&
                      'line' in item &&
                      'time_in' in item
                    "
                  >
                    <td class="text-center">{{ index + 1 }}</td>
                    <td>{{ item.pallet_id }}</td>
                    <td>{{ item.error_msg }}</td>
                  </tr>
                </template>
                <tr v-if="previewData.can_not_import.length > 20">
                  <td class="fw-bolder" colspan="3">
                    +{{ previewData.can_not_import.length - 20 }} more.
                  </td>
                </tr>
              </tbody>
            </table>
          </template>
        </div>
      </div>
      <!-- End -->

      <!-- Carton -->
      <div
        v-if="
          !loading &&
          activeTab === 'carton' &&
          typeof previewData.can_import === 'object'
        "
        class="card card-bordered mt-3"
      >
        <div class="card-header">
          <h3 class="card-title">Preview Import Carton</h3>
          <div class="card-toolbar">
            <button
              v-if="previewData.can_import.length > 0"
              class="btn btn-primary"
              :disabled="loading"
              @click="onProcessToUpload"
            >
              Process to upload
            </button>
          </div>
        </div>
        <div class="card-body">
          <table class="table table-bordered table-striped">
            <thead>
              <tr class="bg-light-primary">
                <th class="w-50px">No</th>
                <th>Carton Number</th>
                <th class="w-150px text-center">Prod Date</th>
                <th class="w-150px text-center">Prod Time</th>
                <th class="w-150px text-center">Expired Date</th>
                <th class="w-150px text-center">Qty Pack</th>
              </tr>
            </thead>
            <tbody>
              <template
                v-for="(item, index) in previewData.can_import?.slice(0, 10) ||
                []"
                :key="index"
              >
                <tr
                  v-if="
                    'carton_id' in item &&
                    'production_date' in item &&
                    'production_time' in item &&
                    'expired_date' in item &&
                    'qty_pack' in item
                  "
                >
                  <td class="text-center">{{ index + 1 }}</td>
                  <td>{{ item.carton_id }}</td>
                  <td class="text-center">
                    {{ $dateFormat(item.production_date) }}
                  </td>
                  <td class="text-center">{{ item.production_time }}</td>
                  <td class="text-center">
                    {{ $dateFormat(item.expired_date) }}
                  </td>
                  <td class="text-center">
                    {{ $numberFormat(item.qty_pack ?? 0) }}
                  </td>
                </tr>
              </template>
              <tr v-if="previewData.can_import.length > 10">
                <td class="fw-bolder" colspan="6">
                  +{{ previewData.can_import.length - 10 }} more to be imported.
                </td>
              </tr>
              <tr v-if="previewData.can_import.length === 0">
                <td colspan="6">No data.</td>
              </tr>
            </tbody>
          </table>

          <template
            v-if="
              typeof previewData.can_not_import === 'object' &&
              previewData.can_not_import.length > 0
            "
          >
            <table class="table table-bordered table-striped">
              <thead>
                <tr class="bg-light-danger">
                  <th class="w-50px">No</th>
                  <th class="w-50">Can't import</th>
                  <th class="w-50">Reason</th>
                </tr>
              </thead>
              <tbody>
                <template
                  v-for="(item, index) in previewData.can_not_import?.slice(
                    0,
                    20
                  ) || []"
                  :key="index"
                >
                  <tr
                    v-if="
                      'carton_id' in item &&
                      'production_date' in item &&
                      'production_time' in item &&
                      'expired_date' in item &&
                      'qty_pack' in item
                    "
                  >
                    <td class="text-center">{{ index + 1 }}</td>
                    <td>{{ item.carton_id }}</td>
                    <td>{{ item.error_msg }}</td>
                  </tr>
                </template>
                <tr v-if="previewData.can_not_import.length > 20">
                  <td class="fw-bolder" colspan="3">
                    +{{ previewData.can_not_import.length - 20 }} more.
                  </td>
                </tr>
              </tbody>
            </table>
          </template>
        </div>
      </div>
      <!-- End -->
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref } from "vue";
import { useRouter } from "vue-router";
import { push } from "notivue";
import errorHandler from "@/services/ErrorService";
import { useFinishedGoodsStore } from "@/services/finished-goods/FinishedGoodsService";
import type { ExtractedImport } from "@/services/finished-goods/type";

export default defineComponent({
  name: "finished-goods-import",
  components: {},
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const router = useRouter();
    const finishedGoodsStore = useFinishedGoodsStore();

    const file = ref<File | null>(null);
    const loading = ref(false);
    const previewData = ref<ExtractedImport>({
      can_import: [],
      can_not_import: [],
      batch: "",
    });
    const activeTab = ref("production");
    const tabList = [
      {
        id: 1,
        classId: "production",
        name: "production",
        label: "Production",
      },
      {
        id: 2,
        classId: "pallet",
        name: "pallet",
        label: "Pallet",
      },
      {
        id: 3,
        classId: "carton",
        name: "carton",
        label: "Carton",
      },
      {
        id: 3,
        classId: "product-id",
        name: "product-id",
        label: "Product ID",
      },
    ];

    const clearData = () => {
      previewData.value.can_import = [];
      previewData.value.can_not_import = [];
      previewData.value.batch = "";
    };

    const onChangeTab = (tabName: string) => {
      activeTab.value = tabName;
      clearData();
    };

    const onHandleFileUpload = (event: Event) => {
      const target = event.target as HTMLInputElement;
      if (target.files && target.files.length > 0) {
        file.value = target.files[0];
      }
    };

    const onUploadFile = async () => {
      if (!file.value) {
        push.error("Please select file to upload.");
        return;
      }

      const extractBtn = ref<HTMLElement | null>(null);
      extractBtn.value = document.querySelector("#extract-btn");
      extractBtn.value?.setAttribute("data-kt-indicator", "on");

      const formData = new FormData();
      formData.append("file", file.value);
      formData.append("type", activeTab.value);

      loading.value = true;

      finishedGoodsStore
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
      const processBtn = ref<HTMLElement | null>(null);
      processBtn.value = document.querySelector("#process-btn");
      processBtn.value?.setAttribute("data-kt-indicator", "on");

      loading.value = true;

      finishedGoodsStore
        .bulkAddFinishedGoods(previewData.value.batch ?? "", activeTab.value)
        .then(() => {
          push.success("File uploaded");
          router.go(-1);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
          processBtn.value?.removeAttribute("data-kt-indicator");
          clearData();
        });
    };

    return {
      loading,
      activeTab,
      tabList,
      file,
      previewData,
      onChangeTab,
      onHandleFileUpload,
      onUploadFile,
      onProcessToUpload,
    };
  },
});
</script>
