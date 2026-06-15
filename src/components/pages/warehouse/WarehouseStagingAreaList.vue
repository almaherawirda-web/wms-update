<template>
  <div :class="widgetClasses" class="card borderless">
    <div class="card-header border-0 pt-6 row">
      <div class="col-12 col-lg-6">
        <div class="d-flex justify-content-between">
          <h3 class="d-flex align-items-center gap-3 mt-3">
            <KTIcon icon-name="parcel" icon-class="fs-1" />
            <span>{{ warehouseStagingArea.name }}</span>
            <small
              :class="[
                warehouseStagingArea.is_available
                  ? 'badge-success'
                  : 'badge-danger',
              ]"
              class="fs-8 badge"
            >
              {{
                warehouseStagingArea.is_available
                  ? "Available"
                  : "Not Available"
              }}
            </small>
          </h3>

          <button
            type="button"
            class="btn"
            :class="[isHistory ? 'btn-primary' : 'btn-secondary']"
            @click="isHistory = !isHistory"
          >
            <div class="d-flex align-items-center gap-2">
              <KTIcon icon-name="save-2" icon-class="fs-3" />
              <span>History</span>
            </div>
          </button>
        </div>
      </div>
      <div class="col-12 col-lg-6">
        <div class="input-group">
          <input
            @keyup.enter="onSearch"
            type="text"
            class="form-control border-end-0"
            placeholder="Search"
            aria-label="Search"
            aria-describedby="basic-addon2"
          />
          <span class="input-group-text bg-transparent" id="basic-addon2">
            <i class="fas fa-search fs-4"></i>
          </span>
        </div>
      </div>
    </div>

    <div class="card-body pt-3">
      <Datatable
        table-style="table-hover"
        header-style="bg-light border-0"
        :header="tableHeader"
        :data="list"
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
        <template v-slot:source="{ row: data }">
          <div class="d-flex flex-column ps-4">
            <div class="d-flex gap-2">
              <span>Pallet Number:</span>
              <span class="fw-bolder text-black">
                {{ data.pallet_number }}
              </span>
              <span
                class="text-primary"
                role="button"
                @click="onOpenQRModal(data, 'id')"
              >
                ({{ data.pallet_id ?? "-" }})
              </span>
            </div>
            <div class="d-flex gap-2">
              <span>Location:</span>
              <span class="fw-bolder text-black">
                {{ data.pallet_location }}
              </span>
            </div>
            <div class="d-flex gap-2">
              <span>Coordinate:</span>
              <span class="fw-bolder text-black">
                {{ data.pallet_coordinate }}
              </span>
            </div>
            <div class="d-flex gap-2">
              <span>Line:</span>
              <span class="fw-bolder text-black">
                {{ data.pallet_line ?? "-" }}
              </span>
            </div>
          </div>
        </template>
        <template v-slot:status="{ row: data }">
          <div v-if="data.dispatch_number" class="d-flex flex-column">
            <div>
              <span class="badge badge-info">Dispatched</span>
            </div>
            <span>
              <RouterLink :to="`/dispatch-orders/${data.dispatch_uuid}`">
                {{ data.dispatch_number }}
              </RouterLink>
            </span>
          </div>
          <div v-else>
            <span v-if="data.on_stock" class="badge badge-success">
              On Stock
            </span>
            <span v-else class="badge badge-warning"> Warehouse Pick Up </span>
          </div>
        </template>
        <template v-slot:moved_by="{ row: data }">
          {{ data.moved_by }}
        </template>
        <template v-slot:moved_at="{ row: data }">
          {{ $dateFormat(data.moved_at) }}
          {{ $timeFormat(data.moved_at) }}
        </template>
        <template v-slot:actions="{ row: data }">
          <button class="btn btn-icon" @click="onOpenQRModal(data, 'number')">
            <KTIcon icon-name="scan-barcode" icon-class="fs-2" />
          </button>
        </template>
      </Datatable>
    </div>
  </div>

  <QrCodeModal
    :show="showQrModal"
    :qr-code="qrcode"
    :qr-code-alt="qrcodeAlt"
    :qr-code-text="qrcodeText"
    @close-modal="onCloseModal"
  ></QrCodeModal>
</template>
<script lang="ts">
import { defineComponent, ref, watch, watchEffect } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import type { Options } from "@/core/types";
import errorHandler from "@/services/ErrorService";
import { useWarehouseStore } from "@/services/warehouse/WarehouseService";
import type {
  Warehouse,
  WarehouseStagingArea,
  WarehouseStagingAreaItemProperties,
} from "@/services/warehouse/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import QrCodeModal from "@/components/modals/QrCodeModal.vue";
import { useQrcodeStore } from "@/services/qr-code/QrcodeService";

export default defineComponent({
  name: "warehouse-staging-area-list",
  components: {
    QrCodeModal,
    KTIcon,
    Datatable,
  },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    warehouse: {
      type: Object as () => Warehouse,
      required: true,
    },
    warehouseStagingArea: {
      type: Object as () => WarehouseStagingArea,
      required: true,
    },
  },
  setup(props) {
    const tableHeader = ref([
      {
        columnName: "Source",
        columnLabel: "source",
        columnStyle: "ps-4",
      },
      {
        columnName: "Status",
        columnLabel: "status",
      },
      {
        columnName: "Moved By",
        columnLabel: "moved_by",
      },
      {
        columnName: "Moved At",
        columnLabel: "moved_at",
      },
      {
        columnName: "",
        columnLabel: "actions",
      },
    ]);

    const warehouseStore = useWarehouseStore();
    const list = ref<WarehouseStagingAreaItemProperties[]>([]);
    const loading = ref(true);
    const totalData = ref(0);
    const totalPerPage = ref(0);
    const searchQuery = ref("");
    const options = ref<Options>({
      page: 1,
      length: 10,
      sort: "desc",
      sortColumn: "id",
      search: undefined,
    });
    const qrCodeStore = useQrcodeStore();
    const showQrModal = ref<boolean>(false);
    const qrcode = ref<string>("");
    const qrcodeAlt = ref<string>("QR Code Image");
    const qrcodeText = ref<string>("QR Code Text");
    const isHistory = ref<boolean>(false);

    const fetchItems = () => {
      warehouseStore
        .fetchStagingAreaItem(
          {
            q: searchQuery.value,
          },
          options.value,
          String(props.warehouse.uuid),
          String(props.warehouseStagingArea.uuid),
          isHistory.value
        )
        .then((response) => {
          list.value = response.data.data.records;
          loading.value = false;
          totalData.value = response.data.data.metadata.total_count;
          totalPerPage.value = response.data.data.metadata.page_count;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onPageChange = (pageNumber) => {
      options.value.page = pageNumber;
    };

    const onItemPerPageChange = (total) => {
      options.value.length = total;
    };

    const onSort = (sort) => {
      options.value.sort = sort.order;
      options.value.sortColumn = sort.label;
    };

    const onSearch = (event) => {
      searchQuery.value = event.target.value;
      fetchItems();
    };

    const onOpenQRModal = (item, type: string) => {
      qrcode.value = "";
      qrcodeAlt.value = "";
      qrcodeText.value = "";

      showQrModal.value = true;

      const qrValue = type === "id" ? item.pallet_id : item.pallet_number;
      const qrLabel = type === "id" ? "Pallet ID" : "Pallet Number";

      qrCodeStore
        .generateQrcode(String(qrValue))
        .then((response) => {
          const qrCodeBlob = response.data;
          qrcode.value = URL.createObjectURL(qrCodeBlob);
          qrcodeAlt.value = `${qrLabel}: ${qrValue}` ?? "";
          qrcodeText.value = `${qrLabel}: ${qrValue}` ?? "";
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onCloseModal = () => {
      showQrModal.value = false;
    };

    watchEffect(fetchItems);

    watch(
      () => isHistory.value,
      () => {
        fetchItems();
      }
    );

    return {
      tableHeader,
      list,
      loading,
      options,
      totalData,
      totalPerPage,
      showQrModal,
      qrcode,
      qrcodeAlt,
      qrcodeText,
      isHistory,
      onPageChange,
      onItemPerPageChange,
      onSort,
      onSearch,
      onOpenQRModal,
      onCloseModal,
    };
  },
});
</script>
