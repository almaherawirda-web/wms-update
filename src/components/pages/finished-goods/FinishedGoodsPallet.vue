<template>
  <div :class="widgetClasses" class="card">
    <div class="card-header border-0 pt-6 row">
      <div class="col-12 col-lg-6">
        <div
          v-if="typeof payloads === 'object' && !payloads.uuid"
          class="d-flex gap-2"
        >
          <Multiselect
            placeholder="Choose Cycle"
            v-model="filterCycle.value"
            v-bind="filterCycle"
          ></Multiselect>
          <Multiselect
            placeholder="Choose Flavor"
            v-model="filterSku.value"
            v-bind="filterSku"
          ></Multiselect>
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
        <template v-slot:pallet_number="{ row: data }">
          <div class="d-block ps-4">
            <span class="badge" :class="`badge-${data.status_color}`">{{
              data.status_label
            }}</span>
          </div>
          <span class="text-black ps-4">{{ data.pallet_number }}</span>
          <template v-if="typeof payloads === 'object' && !payloads.uuid">
            <div class="ps-4">
              <small class="d-block text-muted">{{
                typeof data.finished_goods === "object"
                  ? data.finished_goods.production_number
                  : "-"
              }}</small>
              <small class="d-block text-muted">{{
                typeof data.finished_goods === "object"
                  ? data.finished_goods.sku_code
                  : "-"
              }}</small>
            </div>
          </template>
        </template>
        <template v-slot:location="{ row: data }">
          <div class="d-flex flex-column">
            <div v-if="data.dispatch_number">
              <span class="badge badge-light-info">
                <RouterLink
                  :to="`/dispatch-orders/${data.dispatch_uuid}`"
                  class="text-info"
                >
                  Dispatched: {{ data.dispatch_number }}
                </RouterLink>
              </span>
            </div>
            <div v-else>
              <div class="d-flex gap-1">
                <span
                  v-if="data.is_dispatch_booking"
                  class="badge badge-light-success"
                >
                  Used in Dispatch
                </span>
                <span
                  v-if="data.is_staging_area"
                  class="badge badge-light-info"
                >
                  Staging Area
                </span>
              </div>
            </div>
            <span class="fw-bol text-black">{{ data.location ?? "-" }}</span>
            <small>{{ data.coordinate ?? "-" }}</small>
            <div
              v-if="
                typeof data.pallet === 'object' &&
                data.pallet &&
                data.pallet.name
              "
              class="d-flex gap-2 align-items-center"
            >
              <small class="text-primary">
                <RouterLink :to="`/pallets/${data.pallet.uuid}`">
                  Pallet ID: {{ data.pallet.name }}
                </RouterLink>
              </small>
              <KTIcon
                icon-name="scan-barcode"
                icon-class="text-primary"
                role="button"
                @click="onOpenQrModal(`${data.pallet_number}`, 'id')"
              />
            </div>
          </div>
        </template>
        <template v-slot:status="{ row: data }">
          <span v-if="data.is_half_pallet" class="badge badge-secondary"
            >Half Pallet</span
          >
          <span v-else class="badge badge-light-success">Full Pallet</span>
        </template>
        <template v-slot:time_in="{ row: data }">
          <span v-if="$dateFormat(data.time_in) === '01-01-1997'"> - </span>
          <span v-else>
            {{
              data.time_in
                ? `${$dateFormat(data.time_in)} ${$timeFormat(data.time_in)}`
                : "-"
            }}
          </span>
        </template>
        <template v-slot:line="{ row: data }">
          {{ data.line }}
        </template>
        <template v-slot:qty="{ row: data }">
          <div class="flex text-end">
            <span class="text-black pe-1">{{
              $numberFormat(data.total_carton ?? 0)
            }}</span>
            <small>ctn</small>
          </div>
          <div class="flex text-end">
            <span class="text-black pe-1">{{
              $numberFormat(data.total_pack ?? 0)
            }}</span>
            <small>pack</small>
          </div>
        </template>
        <template v-slot:actions="{ row: data }">
          <button
            class="btn btn-icon"
            @click="onOpenQrModal(`${data.pallet_number}`, 'number')"
          >
            <KTIcon icon-name="scan-barcode" icon-class="fs-1" />
          </button>
          <button
            class="btn btn-icon"
            @click="onOpenCartonModal(`${data.uuid}`, data)"
          >
            <KTIcon icon-name="folder" icon-class="fs-1" />
          </button>
        </template>
      </Datatable>
    </div>
  </div>

  <QrCodeModal
    v-if="showQrModal"
    :show="showQrModal"
    :qr-code="qrcode"
    :qr-code-alt="qrcodeAlt"
    :qr-code-text="qrcodeText"
    @close-modal="onCloseModal"
  ></QrCodeModal>

  <FinishedGoodsCartonList
    v-if="showCartonModal"
    :show="showCartonModal"
    :pallet="pallet"
    @close-modal="onCloseModal"
  />
</template>
<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import errorHandler from "@/services/ErrorService";
import { useQrcodeStore } from "@/services/qr-code/QrcodeService";
import QrCodeModal from "@/components/modals/QrCodeModal.vue";
import FinishedGoodsCartonList from "@/components/modals/FinishedGoodsCartonList.vue";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import { useFinishedGoodsStore } from "@/services/finished-goods/FinishedGoodsService";
import type {
  FinishedGoods,
  FinishedGoodsPallet,
  FinishedGoodsPalletProperties,
} from "@/services/finished-goods/type";
import type { Options } from "@/core/types";
import Multiselect from "@vueform/multiselect";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "finished-goods-pallet",
  components: {
    KTIcon,
    Datatable,
    FinishedGoodsCartonList,
    QrCodeModal,
    Multiselect,
  },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: [Object as () => FinishedGoods, String],
      required: true,
    },
    palletIn: {
      type: Boolean,
      default: false,
      required: false,
    },
  },
  setup(props) {
    const tableHeader = ref([
      {
        columnName: "Pallet Number",
        columnLabel: "pallet_number",
        sortEnabled: true,
        columnStyle: "ps-4",
      },
      {
        columnName: "Location",
        columnLabel: "location",
      },
      {
        columnName: "Status",
        columnLabel: "status",
      },
      {
        columnName: "Time In",
        columnLabel: "time_in",
      },
      {
        columnName: "Line",
        columnLabel: "line",
      },
      {
        columnName: "Quantity",
        columnLabel: "qty",
      },
      {
        columnName: "",
        columnLabel: "actions",
      },
    ]);

    const finishedGoodsStore = useFinishedGoodsStore();
    const pallets = ref<FinishedGoodsPalletProperties[]>([]);
    const pallet = ref<FinishedGoodsPallet>({});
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

    const filterSku = ref({
      value: "",
      options: [],
      searchable: true,
    });
    const filterCycle = ref({
      value: "",
      options: [],
      searchable: true,
    });

    const fetchPallet = () => {
      if (props.payloads) {
        finishedGoodsStore
          .fetchFinishedGoodsPallet(
            {
              q: searchQuery.value,
              filter_cycle: filterCycle.value.value,
              filter_sku: filterSku.value.value,
              empty_location: props.palletIn,
            },
            options.value,
            typeof props.payloads === "object" && props.payloads.uuid
              ? props.payloads.uuid
              : null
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
      }
    };

    const getPalletFilter = async () => {
      finishedGoodsStore
        .getPalletFilter()
        .then((response) => {
          filterSku.value.options = response.data.data.sku_opt;
          filterCycle.value.options = response.data.data.cycle_opt;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const showQrModal = ref<boolean>(false);
    const showCartonModal = ref<boolean>(false);
    const qrcodeStore = useQrcodeStore();
    const qrcode = ref<string>("");
    const qrcodeAlt = ref<string>("");
    const qrcodeText = ref<string>("");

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
      fetchPallet();
    };

    const onOpenQrModal = (item: string, type: string) => {
      qrcode.value = "";
      qrcodeAlt.value = "";
      qrcodeText.value = "";

      showQrModal.value = true;

      const qrLabel = type === "id" ? "Pallet ID" : "Pallet Number";

      qrcodeStore
        .generateQrcode(String(item))
        .then((response) => {
          const qrCodeBlob = response.data;
          qrcode.value = URL.createObjectURL(qrCodeBlob);
          qrcodeAlt.value = `${qrLabel}: ${item}` ?? "";
          qrcodeText.value = `${qrLabel}: ${item}` ?? "";
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onOpenCartonModal = (uuid, item) => {
      showCartonModal.value = true;
      pallet.value = item;
    };

    const onCloseModal = () => {
      showQrModal.value = false;
      showCartonModal.value = false;
    };

    watchEffect(fetchPallet);
    watchEffect(getPalletFilter);

    return {
      tableHeader,
      pallet,
      pallets,
      loading,
      options,
      totalData,
      totalPerPage,
      showQrModal,
      showCartonModal,
      qrcode,
      qrcodeAlt,
      qrcodeText,
      filterCycle,
      filterSku,
      onPageChange,
      onItemPerPageChange,
      onSort,
      onSearch,
      onOpenQrModal,
      onOpenCartonModal,
      onCloseModal,
    };
  },
});
</script>
