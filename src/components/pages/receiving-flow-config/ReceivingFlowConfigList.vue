<template>
  <div :class="widgetClasses" class="card">
    <div class="card-header border-0 pt-6">
      <div class="d-flex align-items-center gap-3 flex-wrap w-100">
        <div style="min-width: 220px">
          <FactoryDropdown
            :placeholder="`Filter by Factory`"
            @set-factory-value="onFactoryChange"
          />
        </div>
        <div class="ms-auto">
          <button
            class="btn btn-primary"
            data-bs-toggle="modal"
            data-bs-target="#add-config-modal"
            @click="resetForm"
          >
            <KTIcon icon-name="plus" icon-class="fs-3" />
            Add Config
          </button>
        </div>
      </div>
    </div>

    <div class="card-body pt-3">
      <Datatable
        table-style="table-hover"
        header-style="bg-light border-0"
        :header="tableHeader"
        :data="configs"
        :loading="loading"
        :items-per-page="options.length"
        :sort-order="options.sort"
        :sort-label="options.sortColumn"
        :current-page="options.page"
        :total="totalData"
        :total-per-page="totalPerPage"
        @page-change="onPageChange"
        @on-items-per-page-change="onItemPerPageChange"
        @on-sort="onSort"
      >
        <template v-slot:name="{ row: data }">
          <span class="text-black ps-4 fw-semibold">{{ data.name }}</span>
        </template>
        <template v-slot:factory="{ row: data }">
          <span class="text-muted">{{ data.factory?.name }}</span>
        </template>
        <template v-slot:status="{ row: data }">
          <span v-if="data.is_active" class="badge badge-light-success"
            >Active</span
          >
          <span v-else class="badge badge-light-secondary">Inactive</span>
        </template>
        <template v-slot:actions="{ row: data }">
          <RouterLink
            :to="`/receiving-flow-configs/${data.uuid}`"
            class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm"
          >
            <KTIcon icon-name="folder" icon-class="fs-3" />
          </RouterLink>
        </template>
      </Datatable>
    </div>
  </div>

  <div
    class="modal fade"
    id="add-config-modal"
    tabindex="-1"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-dialog-centered mw-500px">
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="fw-bold">Add Receiving Flow Config</h2>
          <button
            type="button"
            class="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          ></button>
        </div>
        <div class="modal-body py-8 px-lg-12">
          <div class="mb-6">
            <label class="form-label required fw-semibold">Factory</label>
            <FactoryDropdown
              @set-factory-value="(val) => (form.factory_uuid = val)"
            />
          </div>
          <div class="mb-6">
            <label class="form-label required fw-semibold">Config Name</label>
            <input
              v-model="form.name"
              type="text"
              class="form-control"
              placeholder="e.g. Default Flow Factory A"
            />
          </div>
        </div>
        <div class="modal-footer">
          <button
            type="button"
            class="btn btn-light me-3"
            data-bs-dismiss="modal"
          >
            Cancel
          </button>
          <button
            type="button"
            class="btn btn-primary"
            :data-kt-indicator="saving ? 'on' : null"
            @click="onSaveConfig"
          >
            <span v-if="!saving" class="indicator-label">Save</span>
            <span v-if="saving" class="indicator-progress">
              Please wait...
              <span
                class="spinner-border spinner-border-sm align-middle ms-2"
              ></span>
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import type { Options } from "@/core/types";
import { push } from "notivue";
import { Modal } from "bootstrap";
import errorHandler from "@/services/ErrorService";
import { useReceivingFlowConfigStore } from "@/services/receiving-flow-config/ReceivingFlowConfigService";
import type { ReceivingFlowConfigProperties } from "@/services/receiving-flow-config/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import FactoryDropdown from "@/components/pages/factory/FactoryDropdown.vue";

export default defineComponent({
  name: "receiving-flow-config-list",
  components: { FactoryDropdown, KTIcon, Datatable },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const configStore = useReceivingFlowConfigStore();

    const tableHeader = ref([
      {
        columnName: "Name",
        columnLabel: "name",
        sortEnabled: true,
        columnStyle: "ps-4",
      },
      {
        columnName: "Factory",
        columnLabel: "factory",
      },
      {
        columnName: "Status",
        columnLabel: "status",
      },
      {
        columnName: "",
        columnLabel: "actions",
      },
    ]);

    const configs = ref<ReceivingFlowConfigProperties[]>([]);
    const loading = ref(true);
    const totalData = ref(0);
    const totalPerPage = ref(0);
    const selectedFactory = ref<string | null>(null);

    const options = ref<Options>({
      page: 1,
      length: 10,
      sort: "desc",
      sortColumn: "id",
    });

    const form = ref({ factory_uuid: "", name: "" });
    const saving = ref(false);

    const fetchConfigs = () => {
      loading.value = true;
      configStore
        .fetchConfigs(
          { q: "", factory_uuid: selectedFactory.value ?? undefined },
          options.value
        )
        .then((res) => {
          configs.value = res.data.data.records;
          totalData.value = res.data.data.metadata.total_count;
          totalPerPage.value = res.data.data.metadata.page_count;
          loading.value = false;
        })
        .catch((err) => {
          errorHandler(err.response?.data?.message);
          loading.value = false;
        });
    };

    const resetForm = () => {
      form.value = { factory_uuid: "", name: "" };
    };

    const onSaveConfig = () => {
      if (!form.value.factory_uuid || !form.value.name) {
        push.error({
          title: "Error",
          message: "Factory and name are required.",
        });
        return;
      }
      saving.value = true;
      configStore
        .addConfig({
          factory_uuid: form.value.factory_uuid,
          name: form.value.name,
        })
        .then((res) => {
          saving.value = false;
          Modal.getInstance(
            document.getElementById("add-config-modal")!
          )?.hide();
          push.success(res.data?.message ?? "Config created.");
          fetchConfigs();
        })
        .catch((err) => {
          saving.value = false;
          errorHandler(err.response?.data?.message);
        });
    };

    const onFactoryChange = (val: string) => {
      selectedFactory.value = val;
      fetchConfigs();
    };

    const onPageChange = (page: number) => {
      options.value.page = page;
    };

    const onItemPerPageChange = (total: number) => {
      options.value.length = total;
    };

    const onSort = (sort: any) => {
      options.value.sort = sort.order;
      options.value.sortColumn = sort.label;
    };

    watchEffect(fetchConfigs);

    return {
      tableHeader,
      configs,
      loading,
      options,
      totalData,
      totalPerPage,
      selectedFactory,
      form,
      saving,
      resetForm,
      onSaveConfig,
      onFactoryChange,
      onPageChange,
      onItemPerPageChange,
      onSort,
    };
  },
});
</script>
