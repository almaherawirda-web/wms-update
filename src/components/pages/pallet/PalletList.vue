<template>
  <div :class="widgetClasses" class="card">
    <div class="card-header border-0 pt-6 row">
      <div class="col-12 col-lg-6"></div>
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
        :data="pallets"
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
          <div class="d-flex flex-column ps-4">
            <span class="text-black">{{ data.name }}</span>
            <small class="text-muted">{{ data.factory }}</small>
          </div>
        </template>
        <template v-slot:pallet_number="{ row: data }">
          <div class="d-flex flex-column">
            <span class="text-dark">{{ data.pallet_number ?? "" }}</span>
            <small v-if="!data.pallet_number"><i>(empty)</i></small>
            <template v-if="data.location_source">
              <small
                >Location:
                <small v-if="data.location_source === 'warehouse'">
                  {{ data.location_warehouse ?? "-" }} <br />
                  {{ data.location ?? "-" }}
                </small>
                <small v-if="data.location_source === 'psa'">{{
                  data.location_psa ?? "-"
                }}</small>
              </small>
            </template>
          </div>
        </template>
        <template v-slot:category="{ row: data }">
          {{ data.pallet_category ?? "" }}
        </template>
        <template v-slot:type="{ row: data }">
          <template v-if="data.pallet_number">
            {{ data.is_half_pallet ? "Half" : "Full" }} Pallet
          </template>
          <template v-else>
            <small><i>(empty)</i></small>
          </template>
        </template>
        <template v-slot:quantity="{ row: data }">
          <template v-if="data.pallet_number">
            <div class="d-flex flex-column text-end">
              <span class="text-dark"
                >{{ $numberFormat(Number(data.unit_quantity ?? 0)) }} bag</span
              >
              <small>{{ $numberFormat(Number(data.quantity ?? 0)) }} kg</small>
            </div>
          </template>
          <template v-else>
            <small><i>(empty)</i></small>
          </template>
        </template>
        <template v-slot:material="{ row: data }">
          <template v-if="data.pallet_number">
            <div class="d-flex flex-column">
              <span class="text-dark">{{ data.material ?? "-" }} </span>
              <small>Material ID: {{ data.raw_material_number ?? "-" }}</small>
            </div>
          </template>
          <template v-else>
            <small><i>(empty)</i></small>
          </template>
        </template>
        <template v-slot:actions="{ row: data }">
          <RouterLink
            :to="`/pallets/${data.uuid}`"
            class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
          >
            <KTIcon icon-name="folder" icon-class="fs-3" />
          </RouterLink>

          <button
            class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
            @click="onOpenModal(data)"
          >
            <KTIcon icon-name="scan-barcode" icon-class="fs-3" />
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
import { defineComponent, ref, watchEffect } from "vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import { usePalletStore } from "@/services/pallet/PalletService";
import type { PalletProperties } from "@/services/pallet/type";
import type { Options } from "@/core/types";
import errorHandler from "@/services/ErrorService";
import QrCodeModal from "@/components/modals/QrCodeModal.vue";
import { useQrcodeStore } from "@/services/qr-code/QrcodeService";

export default defineComponent({
  name: "pallet-list",
  components: {
    QrCodeModal,
    Datatable,
  },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    palletType: {
      type: String,
      required: false,
    },
  },
  setup(props) {
    const tableHeader = ref([
      {
        columnName: "Name / ID",
        columnLabel: "name",
        sortEnabled: true,
        columnStyle: "ps-4",
      },
      {
        columnName: "Pallet Number",
        columnLabel: "pallet_number",
      },
      {
        columnName: "Category",
        columnLabel: "category",
      },
      {
        columnName: "Type",
        columnLabel: "type",
      },
      {
        columnName: "Quantity",
        columnLabel: "quantity",
      },
      {
        columnName: "Material",
        columnLabel: "material",
      },
      {
        columnName: "",
        columnLabel: "actions",
      },
    ]);

    const palletStore = usePalletStore();
    const pallets = ref<PalletProperties[]>([]);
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

    const fetchPallet = () => {
      palletStore
        .fetchPallet(
          {
            q: searchQuery.value,
            type: props.palletType,
          },
          options.value
        )
        .then((response) => {
          pallets.value = response.data.data.records;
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
      options.value.page = 1;
    };

    const onSort = (sort) => {
      options.value.sort = sort.order;
      options.value.sortColumn = sort.label;
    };

    const onSearch = (event) => {
      searchQuery.value = event.target.value;
      fetchPallet();
    };

    const onOpenModal = (item) => {
      qrcode.value = "";
      qrcodeAlt.value = "";
      qrcodeText.value = "";

      showQrModal.value = true;

      qrCodeStore
        .generateQrcode(item.name ?? "")
        .then((response) => {
          const qrCodeBlob = response.data;
          qrcode.value = URL.createObjectURL(qrCodeBlob);
          qrcodeAlt.value = `Pallet ID: ${item.name}` ?? "";
          qrcodeText.value = `Pallet ID: ${item.name}` ?? "";
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onCloseModal = () => {
      showQrModal.value = false;
    };

    watchEffect(fetchPallet);

    return {
      tableHeader,
      pallets,
      loading,
      options,
      totalData,
      totalPerPage,
      showQrModal,
      qrcode,
      qrcodeAlt,
      qrcodeText,
      onPageChange,
      onItemPerPageChange,
      onSort,
      onSearch,
      onOpenModal,
      onCloseModal,
    };
  },
});
</script>
