<template>
  <div
    class="modal fade"
    id="raw-material-list-modal"
    tabindex="-1"
    :class="{ show: show }"
    :style="{ display: show ? 'block' : 'none' }"
  >
    <div class="modal-dialog modal-dialog-centered modal-fullscreen">
      <div class="modal-content">
        <!-- Header -->
        <div
          class="modal-header d-flex align-items-center justify-content-between"
        >
          <h2>
            Carton List -
            {{ pallet.pallet_number ?? "{undefined pallet number}" }}
            <span class="text-muted">{{
              pallet.pallet && pallet.pallet.name
                ? `(${pallet.pallet.name})`
                : ""
            }}</span>
          </h2>
          <div
            class="btn btn-sm btn-icon btn-active-color-primary"
            @click="onClose"
          >
            <KTIcon icon-name="cross" icon-class="fs-1" />
          </div>
        </div>

        <!-- Body -->
        <div class="modal-body py-lg-3 px-lg-10">
          <div class="d-flex flex-wrap">
            <div
              class="border bg-light-info border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-2 mb-3"
            >
              <div class="d-flex align-items-center">
                <KTIcon
                  icon-name="dropbox"
                  class="fs-2tx text-info me-4"
                ></KTIcon>
                <div>
                  <small class="text-muted d-block">Total Carton</small>
                  <span class="fs-4 fw-bold d-block">{{
                    $numberFormat(totalCarton ?? 0)
                  }}</span>
                </div>
              </div>
            </div>

            <div
              class="border bg-light-primary border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-2 mb-3"
            >
              <div class="d-flex align-items-center">
                <KTIcon
                  icon-name="archive"
                  class="fs-2tx text-primary me-4"
                ></KTIcon>
                <div>
                  <small class="text-muted d-block">Total Pack</small>
                  <span class="fs-4 fw-bold d-block">{{
                    $numberFormat(totalPack ?? 0)
                  }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="card">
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
                  <span
                    class="input-group-text bg-transparent"
                    id="basic-addon2"
                  >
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
                :data="cartons"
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
                <template v-slot:carton_number="{ row: data }">
                  <div class="d-flex flex-column ps-4">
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
                    <div v-else class="d-flex gap-1">
                      <span
                        v-if="data.is_dispatch_booking"
                        class="badge badge-light-success"
                        >Used in Dispatch</span
                      >
                      <span
                        v-if="data.is_staging_area"
                        class="badge badge-light-info"
                        >Staging Area</span
                      >
                    </div>
                    <span class="text-black">{{ data.carton_number }}</span>
                  </div>
                </template>
                <template v-slot:layer="{ row: data }">
                  {{ data.layer }}
                </template>
                <template v-slot:production_time="{ row: data }">
                  {{ $dateFormat(data.production_time) }}
                  {{ $timeFormat(data.production_time) }}
                </template>
                <template v-slot:expired_date="{ row: data }">
                  {{ $dateFormat(data.expired_date) }}
                </template>
                <template v-slot:quantity_pack="{ row: data }">
                  {{ data.quantity_pack }}
                </template>
                <template v-slot:product_id="{ row: data }">
                  <template
                    v-if="data.product_ids && data.product_ids.length > 0"
                  >
                    <ul>
                      <li
                        v-for="(item, index) in data.product_ids"
                        :key="index"
                        class="text-info"
                      >
                        {{ item.product_id }}
                      </li>
                    </ul>
                  </template>
                  <template v-else>
                    <span> - </span>
                  </template>
                </template>
                <template v-slot:actions="{ row: data }">
                  <button
                    class="btn btn-icon"
                    @click="onOpenQrModal(data.carton_number)"
                  >
                    <KTIcon icon-name="scan-barcode" icon-class="fs-1" />
                  </button>
                </template>
              </Datatable>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div v-if="show" class="modal-backdrop fade show"></div>

  <QrCodeModal
    :show="showQrModal"
    :qr-code="qrcode"
    :qr-code-alt="qrcodeAlt"
    :qr-code-text="qrcodeText"
    @close-modal="onCloseModal"
  ></QrCodeModal>
</template>
<script lang="ts">
import { defineComponent, onMounted, ref, watchEffect } from "vue";
import type {
  FinishedGoodsCartonProperties,
  FinishedGoodsPallet,
} from "@/services/finished-goods/type";
import Datatable from "@/components/kt-datatable/KTDataTable.vue";
import { useFinishedGoodsStore } from "@/services/finished-goods/FinishedGoodsService";
import type { Options } from "@/core/types";
import errorHandler from "@/services/ErrorService";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import QrCodeModal from "@/components/modals/QrCodeModal.vue";
import { useQrcodeStore } from "@/services/qr-code/QrcodeService";

export default defineComponent({
  name: "finished-goods-carton-list-modal",
  components: { QrCodeModal, KTIcon, Datatable },
  props: {
    show: {
      type: Boolean,
      required: true,
    },
    pallet: {
      type: Object as () => FinishedGoodsPallet,
      required: true,
    },
  },
  emits: ["close-modal"],
  setup(props, { emit }) {
    const tableHeader = ref([
      {
        columnName: "Carton Number",
        columnLabel: "carton_number",
        sortEnabled: true,
        columnStyle: "ps-4",
      },
      {
        columnName: "Layer",
        columnLabel: "layer",
      },
      {
        columnName: "Production Time",
        columnLabel: "production_time",
      },
      {
        columnName: "Expired Date",
        columnLabel: "expired_date",
      },
      {
        columnName: "Quantity Pack",
        columnLabel: "quantity_pack",
      },
      {
        columnName: "Product ID",
        columnLabel: "product_id",
      },
      {
        columnName: "",
        columnLabel: "actions",
      },
    ]);

    const finishedGoodsStore = useFinishedGoodsStore();
    const cartons = ref<FinishedGoodsCartonProperties[]>([]);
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

    const totalCarton = ref<number>(0);
    const totalPack = ref<number>(0);

    const showQrModal = ref<boolean>(false);
    const qrcodeStore = useQrcodeStore();
    const qrcode = ref<string>("");
    const qrcodeAlt = ref<string>("");
    const qrcodeText = ref<string>("");
    const selectedCarton = ref<string>("");

    const fetchCartons = () => {
      if (props.pallet && props.pallet.uuid) {
        finishedGoodsStore
          .fetchFinishedGoodsCarton(
            {
              q: searchQuery.value,
            },
            options.value,
            props.pallet.uuid
          )
          .then((response) => {
            cartons.value = response.data.data.records;
            totalCarton.value = response.data.data.summary.total_cartons;
            totalPack.value = response.data.data.summary.total_packs;
            loading.value = false;
            totalData.value = response.data.data.metadata.total_count;
            totalPerPage.value = response.data.data.metadata.page_count;
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          });
      }
    };

    const onClose = () => {
      emit("close-modal");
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
      fetchCartons();
    };

    const onOpenQrModal = (item) => {
      showQrModal.value = true;

      qrcodeStore
        .generateQrcode(item)
        .then((response) => {
          const qrCodeBlob = response.data;
          qrcode.value = URL.createObjectURL(qrCodeBlob);
          qrcodeAlt.value = item;
          qrcodeText.value = item;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onCloseModal = () => {
      showQrModal.value = false;
      selectedCarton.value = "";
    };

    watchEffect(fetchCartons);

    onMounted(() => {
      cartons.value = [];
    });

    return {
      tableHeader,
      cartons,
      loading,
      options,
      totalData,
      totalPerPage,
      totalCarton,
      totalPack,
      showQrModal,
      qrcode,
      qrcodeAlt,
      qrcodeText,
      onClose,
      onPageChange,
      onItemPerPageChange,
      onSort,
      onSearch,
      onOpenQrModal,
      onCloseModal,
    };
  },
});
</script>
