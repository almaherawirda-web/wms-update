<template>
  <div class="card">
    <div class="card-body">
      <div class="d-flex justify-content-between mb-10">
        <h2 class="d-flex gap-3 align-items-center">
          <KTIcon icon-name="delivery-2" icon-class="fs-3x me-1" />
          <span class="d-flex flex-column">
            Delivery List
            <small class="fw-normal fs-7 text-muted">
              Confirmation data before request material from the warehouse
            </small>
          </span>
        </h2>

        <button
          v-if="!showForm"
          type="button"
          class="btn btn-primary"
          @click="onShowForm"
        >
          Add Delivery Order
        </button>
      </div>

      <!-- Form -->
      <div v-if="showForm" class="border p-5 rounded bg-light mb-10">
        <div class="row align-items-end">
          <div class="col-md-4">
            <label class="form-label fw-bold">Select Material</label>
            <select
              class="form-select"
              v-model="deliveryOrderForm.raw_material_number"
            >
              <option value="" disabled>-- Choose Material --</option>
              <option
                v-for="material in materialOptions"
                :key="material.raw_material_number"
                :value="material.raw_material_number"
              >
                {{ material.name }}
              </option>
            </select>
          </div>
          <div class="col-md-3">
            <button
              class="btn btn-secondary w-100"
              :disabled="!deliveryOrderForm.raw_material_number"
              @click="onBrowsePallet"
            >
              Browse Pallet
            </button>
          </div>
          <div class="col-md-5 d-flex justify-content-end gap-2">
            <button class="btn btn-light" @click="showForm = false">
              Cancel
            </button>
            <button
              class="btn btn-primary"
              :disabled="loading"
              @click="onSaveDeliveryOrder"
            >
              <span
                v-if="loading"
                class="spinner-border spinner-border-sm me-1"
              ></span>
              {{ loading ? "Saving..." : "Save Order" }}
            </button>
          </div>
        </div>

        <div class="row">
          <div class="col-12 pt-10">
            <template
              v-if="
                deliveryOrderForm.items && deliveryOrderForm.items.length > 0
              "
            >
              <table class="table table-row-dashed">
                <thead>
                  <tr class="bg-white fw-bold">
                    <th colspan="2" class="text-center">
                      <span>Pallet List (Ready to delivery)</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <template
                    v-for="(item, index) in deliveryOrderForm.items"
                    :key="index"
                  >
                    <tr class="bg-white">
                      <td class="ps-5">
                        <div class="d-flex gap-5 align-items-center">
                          <KTIcon
                            icon-name="delivery-2"
                            icon-class="fs-2x text-primary"
                          />
                          <div class="d-flex flex-column">
                            <span class="fw-bolder">{{
                              item.pallet_number
                            }}</span>
                            <small class="text-muted">
                              Material ID:
                              {{ item.raw_material_number }}
                            </small>
                          </div>
                        </div>
                      </td>
                      <td class="w-25 pe-5">
                        <div class="d-flex justify-content-end">
                          <button
                            type="button"
                            class="btn btn-icon"
                            @click="onRemovePallet(index)"
                          >
                            <KTIcon
                              icon-name="trash"
                              icon-class="fs-1 text-danger"
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  </template>
                </tbody>
              </table>
            </template>
          </div>
        </div>
      </div>
      <!-- ENd -->

      <template v-if="deliveryOrderList && deliveryOrderList.length > 0">
        <table class="table table-row-dashed">
          <thead>
            <tr class="text-muted">
              <th>Delivery Order Number</th>
              <th>Status</th>
              <th class="w-250px">Forklift</th>
              <th class="w-150px"></th>
            </tr>
          </thead>
          <tbody>
            <template v-for="(item, index) in deliveryOrderList" :key="index">
              <tr>
                <td class="align-middle">
                  <span class="fw-bold">{{ item.delivery_order_number }}</span>
                </td>
                <td class="align-middle">
                  <span
                    :class="[
                      'badge',
                      item.is_complete
                        ? 'badge-light-success'
                        : 'badge-light-warning',
                    ]"
                  >
                    {{ item.is_complete ? "Done" : "On Progress" }}
                  </span>
                </td>
                <td class="align-middle">
                  <div class="d-flex gap-1">
                    <template v-if="item.is_need_request_order">
                      <ForkliftDropdown
                        @set-forklift-value="
                          (val) => onSetForkliftValue(val, item)
                        "
                      />
                      <button
                        class="btn btn-primary btn-sm"
                        @click="onCreateForkliftJob(item)"
                      >
                        Create
                      </button>
                    </template>
                    <template v-else>
                      <span>Assigned</span>
                    </template>
                  </div>
                </td>
                <td class="align-middle">
                  <button
                    v-if="!item.is_show_pallet_list"
                    type="button"
                    class="btn btn-light-primary"
                    @click="
                      item.is_show_pallet_list = !item.is_show_pallet_list
                    "
                  >
                    Show Pallet
                  </button>
                  <button
                    v-if="item.is_show_pallet_list"
                    type="button"
                    class="btn btn-secondary"
                    @click="
                      item.is_show_pallet_list = !item.is_show_pallet_list
                    "
                  >
                    Hide
                  </button>
                </td>
              </tr>
              <tr
                v-if="item.is_show_pallet_list"
                class="bg-light-primary rounded"
              >
                <td colspan="4">
                  <div class="d-flex flex-column gap-3 px-6">
                    <DeliveryPallet v-if="item.items" :payloads="item.items" />
                  </div>
                </td>
              </tr>
            </template>
          </tbody>
        </table>
      </template>

      <!-- Loading -->
      <span v-if="loadingList">Loading list...</span>

      <!-- if data was empty -->
      <span v-if="!loadingList && deliveryOrderList.length < 1"
        >No data found.</span
      >
    </div>
  </div>

  <SelectPalletModal
    :is-open="isModalOpen"
    :pallets="materialPalletList"
    :selected-protein-range="selectedProteinRange"
    :selected-rows="selectedRows"
    @close="closeModal"
    @select="toggleRowSelection"
  />
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import type {
  ProductionOrder,
  ProductionOrderMaterialForm,
  ProductionOrderPsaInformation,
} from "@/services/production-order/type";
import errorHandler from "@/services/ErrorService";
import type {
  DeliveryOrder,
  DeliveryOrderForm,
  DeliveryOrderItem,
  DeliveryOrderList,
  MaterialOption,
} from "@/services/delivery-order/type";
import { usePalletStore } from "@/services/pallet/PalletService";
import type {
  MaterialPalletList,
  ProteinPalletSorting,
} from "@/services/pallet/type";
import { useProductionOrderStore } from "@/services/production-order/ProductionOrderService";
import { push } from "notivue";
import { useRequestOrderStore } from "@/services/request-order/RequestOrderService";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import ForkliftDropdown from "@/components/pages/forklift/ForkliftDropdown.vue";
import DeliveryPallet from "@/components/particles/pallet/DeliveryPalletList1.vue";
import SelectPalletModal from "@/components/pages/production-order/delivery-order/ProductionOrderDeliverySelectPalletModal.vue";

export default defineComponent({
  name: "production-order-delivery-list",
  components: {
    SelectPalletModal,
    DeliveryPallet,
    ForkliftDropdown,
    KTIcon,
  },
  props: {
    payloads: {
      type: Object as () => ProductionOrder,
      required: true,
    },
  },
  setup(props, { emit }) {
    const productionOrderStore = useProductionOrderStore();
    const requestOrderStore = useRequestOrderStore();
    const palletStore = usePalletStore();

    const deliveryOrderForm = ref<DeliveryOrderForm>({
      production_staging_area_id: "",
      production_order_number: "",
      raw_material_number: "",
      items: [],
    });
    const information = ref<ProductionOrderPsaInformation>({
      uuid: "",
      name: "",
      factory: "",
      max_capacity: 0,
      stocks: [],
    });
    const loading = ref<boolean>(false);
    const loadingList = ref<boolean>(false);
    const deliveryOrder = ref<DeliveryOrder>({
      production_staging_area_id: "",
      production_order_number: "",
      delivery_order_items: [],
    });

    const materialList = ref<MaterialOption[]>([]);
    const materialOptions = ref<MaterialOption[]>([]);

    const onActiveItem = ref<DeliveryOrderItem>({});
    const isModalOpen = ref<boolean>(false);
    const materialPalletList = ref<MaterialPalletList[]>([]);
    const selectedProteinRange = ref<ProteinPalletSorting>({});
    const selectedRows = ref<Array<string>>([]);
    const showForm = ref<boolean>(false);

    const deliveryOrderList = ref<DeliveryOrderList[]>([]);
    const requestMaterialList = ref<ProductionOrderMaterialForm[]>([]);

    const getStagingAreaInformation = () => {
      productionOrderStore
        .getStagingAreaInformation(String(props.payloads.uuid))
        .then((response) => {
          information.value = response.data.data;
          deliveryOrderForm.value.production_staging_area_id =
            information.value.uuid;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const getPalletMaterial = (material) => {
      palletStore
        .getPalletMaterial(material)
        .then((response) => {
          materialPalletList.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const getDeliveryOrder = () => {
      loadingList.value = true;

      productionOrderStore
        .getDeliveryOrder(String(props.payloads.uuid ?? ""))
        .then((response) => {
          deliveryOrderList.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loadingList.value = false;
        });
    };

    const getMaterialRequestList = () => {
      loading.value = true;

      productionOrderStore
        .getMaterialRequestList(String(props.payloads.uuid))
        .then((response) => {
          materialOptions.value = [];
          for (const item of response.data.data) {
            materialOptions.value.push({
              name: item.name,
              raw_material_number: item.raw_material_number,
            });
          }
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const onRemovePallet = (index) => {
      if (deliveryOrderForm.value.items) {
        const item = deliveryOrderForm.value.items[index];

        if (item.pallet_number) {
          const selectedIndex = selectedRows.value.indexOf(item.pallet_number);
          if (selectedIndex !== -1) {
            selectedRows.value.splice(selectedIndex, 1);
          }
        }

        deliveryOrderForm.value.items.splice(index, 1);
      }
    };

    const onBrowsePallet = () => {
      isModalOpen.value = true;
      materialPalletList.value = [];
      getPalletMaterial(deliveryOrderForm.value.raw_material_number);
    };

    const closeModal = () => {
      isModalOpen.value = false;
    };

    const isRowSelected = (palletNumber: string) => {
      return selectedRows.value.includes(palletNumber);
    };

    const toggleRowSelection = (item: any) => {
      if (isRowSelected(item.pallet_number)) {
        return;
      }
      selectedRows.value.push(item.pallet_number);

      if (deliveryOrderForm.value.items) {
        deliveryOrderForm.value.items.push({
          raw_material_number: item.material_number,
          pallet_number: item.pallet_number,
        });
      }
    };

    const onSaveDeliveryOrder = () => {
      if (deliveryOrderForm.value.items?.length === 0) {
        push.error("Please add pallet to the delivery order item!");
        return;
      }

      loading.value = true;

      productionOrderStore
        .addDeliveryOrder(props.payloads.uuid, deliveryOrderForm.value)
        .then(() => {
          push.success("Data has been saved");
          showForm.value = false;
          deliveryOrderForm.value.raw_material_number = "";
          deliveryOrderForm.value.items = [];
          getDeliveryOrder();
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const onShowForm = () => {
      showForm.value = true;
      deliveryOrder.value.production_staging_area_id = "";
      deliveryOrder.value.delivery_order_items = [];
    };

    const onCreateForkliftJob = (item) => {
      requestOrderStore
        .storeDeliveryOrder(item)
        .then(() => {
          push.success("Successfully create forklift job");
          emit("update:payloads");
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onSetForkliftValue = (val: string, item) => {
      item.forklift = val;
    };

    watch(
      () => props.payloads.uuid,
      (val) => {
        if (val) {
          getMaterialRequestList();
          getStagingAreaInformation();
        }
      },
      { immediate: true }
    );

    watch(
      () => props.payloads,
      () => {
        if (props.payloads && props.payloads.uuid) {
          getDeliveryOrder();

          deliveryOrderForm.value.production_staging_area_id =
            props.payloads.production_staging_area_id;
          deliveryOrderForm.value.production_order_number =
            props.payloads.order_number;
        }
      },
      { immediate: true }
    );

    return {
      loading,
      loadingList,
      materialOptions,
      deliveryOrder,
      materialList,
      onActiveItem,
      isModalOpen,
      materialPalletList,
      selectedProteinRange,
      toggleRowSelection,
      selectedRows,
      showForm,
      deliveryOrderList,
      requestMaterialList,
      deliveryOrderForm,
      onShowForm,
      onSaveDeliveryOrder,
      onBrowsePallet,
      onRemovePallet,
      onCreateForkliftJob,
      onSetForkliftValue,
      closeModal,
    };
  },
});
</script>
