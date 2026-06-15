<template>
  <div>
    <div class="row">
      <div
        v-for="(item, index) in modelValue"
        :key="(item as any)._key ?? index"
        class="col-12"
      >
        <div class="rounded border-secondary border-dashed px-7 py-5 my-4">
          <div class="row">
            <!-- Header -->
            <div
              class="col-12 d-flex justify-content-between align-items-center mb-7"
            >
              <h3 class="mb-0">Delivery #{{ index + 1 }}</h3>
              <button
                :disabled="loading"
                type="button"
                class="btn btn-danger btn-sm"
                @click="onRemoveDelivery(index)"
              >
                <i class="fas fa-trash me-1"></i> Remove
              </button>
            </div>

            <!-- Shipping number -->
            <div class="col-12 mb-5">
              <label class="col-form-label required fw-semibold fs-6">
                Shipping Number
              </label>
              <input
                :disabled="loading"
                type="text"
                class="form-control"
                placeholder="IDL-xxxx-xxx"
                v-model="item.delivery_number"
              />
            </div>

            <!-- Shipping date + Estimated arrival -->
            <div class="col-12 col-lg-6 mb-5">
              <label class="col-form-label required fw-semibold fs-6">
                Shipping Date
              </label>
              <el-date-picker
                class="w-100"
                type="date"
                v-model="item.shipping_date"
                :disabled="loading"
              />
            </div>
            <div class="col-12 col-lg-6 mb-5">
              <label class="col-form-label required fw-semibold fs-6 d-block">
                Estimated Arrival Time
              </label>
              <el-date-picker
                class="w-100"
                type="date"
                v-model="item.estimated_arrival_time"
                :disabled="loading"
              />
            </div>

            <!-- Collapsible truck info -->
            <div class="col-12 mb-5">
              <button
                type="button"
                class="btn btn-sm btn-light"
                @click="toggleTruckInfo((item as any)._key ?? index)"
              >
                <i class="fas fa-truck me-1"></i>
                {{
                  isTruckInfoExpanded((item as any)._key ?? index)
                    ? "Hide"
                    : "Add"
                }}
                Truck Info
                <i
                  class="ms-1 fas"
                  :class="
                    isTruckInfoExpanded((item as any)._key ?? index)
                      ? 'fa-chevron-up'
                      : 'fa-chevron-down'
                  "
                ></i>
              </button>
            </div>

            <template v-if="isTruckInfoExpanded((item as any)._key ?? index)">
              <div class="col-12 col-lg-6 mb-5">
                <label class="col-form-label fw-semibold fs-6">Truck ID</label>
                <input
                  :disabled="loading"
                  type="text"
                  class="form-control"
                  placeholder="e.g. B 1234 ABC"
                  v-model="item.truck_number"
                />
              </div>
              <div class="col-12 col-lg-6 mb-5">
                <label class="col-form-label fw-semibold fs-6"
                  >Truck Type</label
                >
                <TransportVehicleDropdown
                  :default-value="item.truck_type"
                  :emit-label="true"
                  :vendor-mode="vendorMode"
                  @set-transport-vehicle-value="
                    (val) => (item.truck_type = val)
                  "
                />
              </div>
            </template>

            <!-- Materials -->
            <div class="col-12 mt-3">
              <h5 class="mb-4">Materials</h5>
              <template
                v-for="(material, index2) in item.materials"
                :key="index2"
              >
                <div class="border rounded p-5 mb-4">
                  <!-- Material header -->
                  <div
                    class="d-flex justify-content-between align-items-center mb-4"
                  >
                    <div>
                      <span class="fw-bold">{{ material.material_name }}</span>
                      <span class="badge badge-light-info ms-2">
                        {{ $numberFormat(material.ordered_qty ?? 0) }}
                        {{ material.uom }}
                      </span>
                    </div>
                    <button
                      v-if="material.is_need_lots || material.lots.length === 0"
                      :disabled="loading"
                      type="button"
                      class="btn btn-sm btn-light-primary"
                      @click="handleAddLot(index, index2, material)"
                    >
                      <i class="fas fa-plus me-1"></i> Add Lot
                    </button>
                  </div>

                  <!-- Empty lot state -->
                  <div
                    v-if="material.lots.length === 0"
                    class="text-center text-muted py-5"
                  >
                    <i class="fas fa-inbox fs-2x d-block mb-2"></i>
                    No lots added yet. Click "Add Lot" to begin.
                  </div>

                  <!-- Tab layout -->
                  <div v-else class="d-flex">
                    <!-- Left: lot tabs -->
                    <div
                      class="d-flex flex-column gap-2 me-4"
                      style="min-width: 80px"
                    >
                      <button
                        v-for="(lot, lotIndex) in material.lots"
                        :key="(lot as any)._key ?? lotIndex"
                        type="button"
                        class="btn btn-sm text-start"
                        :class="
                          getActiveLot(index, index2) === lotIndex
                            ? 'btn-primary'
                            : 'btn-light'
                        "
                        @click="setActiveLot(index, index2, lotIndex)"
                      >
                        Lot #{{ lotIndex + 1 }}
                      </button>
                    </div>

                    <!-- Right: active lot content -->
                    <div class="flex-grow-1 border-start ps-4">
                      <div
                        v-for="(lot, lotIndex) in material.lots"
                        :key="(lot as any)._key ?? lotIndex"
                        v-show="getActiveLot(index, index2) === lotIndex"
                      >
                        <div
                          class="d-flex justify-content-between align-items-center mb-4"
                        >
                          <span class="fw-semibold text-muted">
                            Lot #{{ lotIndex + 1 }}
                          </span>
                          <button
                            :disabled="loading"
                            type="button"
                            class="btn btn-sm btn-light-danger"
                            @click="
                              handleRemoveLot(
                                index,
                                index2,
                                lotIndex,
                                material.lots
                              )
                            "
                          >
                            <i class="fas fa-trash me-1"></i> Remove
                          </button>
                        </div>

                        <div class="row g-4">
                          <div
                            v-if="material.is_need_lots"
                            class="col-12 col-lg-6"
                          >
                            <label class="form-label fw-semibold"
                              >Expired Date</label
                            >
                            <el-date-picker
                              class="w-100"
                              type="datetime"
                              v-model="lot.expired_date"
                              :disabled="loading"
                              :disabled-date="disabledDate"
                              placeholder="Select expired date"
                            />
                          </div>
                          <div
                            v-if="material.is_need_lots"
                            class="col-12 col-lg-6"
                          >
                            <label class="form-label fw-semibold"
                              >Lot Number</label
                            >
                            <input
                              :disabled="loading"
                              type="text"
                              class="form-control"
                              v-model="lot.lot_number"
                              placeholder="Lot Number"
                            />
                          </div>

                          <div class="col-12 col-lg-6">
                            <label class="form-label fw-semibold"
                              >Quantity on Delivery</label
                            >
                            <input
                              :disabled="loading"
                              type="number"
                              class="form-control"
                              v-model="lot.quantity"
                              placeholder="0"
                              v-maska="'######'"
                            />
                          </div>

                          <div
                            v-if="material.is_need_lots"
                            class="col-12 col-lg-6"
                          >
                            <label class="form-label fw-semibold">
                              Max Total Height (cm, include pallet)
                            </label>
                            <input
                              :disabled="loading"
                              type="number"
                              class="form-control"
                              v-model="lot.max_total_height"
                              placeholder="0"
                              v-maska="'######'"
                            />
                          </div>

                          <div
                            v-if="material.is_need_lots"
                            class="col-12 col-lg-6"
                          >
                            <label class="form-label fw-semibold d-block">
                              On Pallet Type
                            </label>
                            <div
                              class="form-check form-switch form-check-custom form-check-solid mt-2"
                            >
                              <input
                                class="form-check-input"
                                type="checkbox"
                                :checked="lot.is_pallet_type"
                                @click="
                                  lot.is_pallet_type = !lot.is_pallet_type
                                "
                              />
                            </div>
                          </div>

                          <template v-if="material.is_need_lots">
                            <div
                              v-if="!lot.is_pallet_type"
                              class="col-12 col-lg-6"
                            >
                              <label class="form-label fw-semibold">Type</label>
                              <UomDropdown
                                :default-value="lot.item_type_uom"
                                :placeholder="`Select Type`"
                                @set-uom-value="
                                  (val) => (lot.item_type_uom = val)
                                "
                              />
                            </div>
                          </template>

                          <div
                            v-if="material.is_need_lots"
                            class="col-12 col-lg-6"
                          >
                            <label class="form-label fw-semibold">
                              Total Item on Type
                            </label>
                            <input
                              :disabled="loading"
                              type="number"
                              class="form-control"
                              v-model="lot.item_type_quantity"
                              placeholder="0"
                              v-maska="'######'"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, type PropType, ref } from "vue";
import type {
  BulkForm,
  BulkFormMaterial,
  BulkFormMaterialLot,
} from "@/services/incoming-transaction/type";
import UomDropdown from "@/components/pages/uom/UomDropdown.vue";
import TransportVehicleDropdown from "@/components/pages/transport-vehicle/TransportVehicleDropdown.vue";

export default defineComponent({
  name: "incoming-transaction-delivery-form",
  components: { TransportVehicleDropdown, UomDropdown },
  props: {
    modelValue: { type: Array as PropType<BulkForm[]>, required: true },
    vendorMode: { type: Boolean, default: false, required: false },
    loading: { type: Boolean, default: false },
  },
  emits: ["update:modelValue"],
  setup(props, { emit }) {
    const disabledDate = (time: Date) => time.getTime() < Date.now();

    const truckInfoExpanded = ref<Record<number, boolean>>({});

    const toggleTruckInfo = (key: number) => {
      truckInfoExpanded.value[key] = !truckInfoExpanded.value[key];
    };

    const isTruckInfoExpanded = (key: number) => !!truckInfoExpanded.value[key];

    const onRemoveDelivery = (index: number) => {
      const updated = [...props.modelValue];
      updated.splice(index, 1);
      emit("update:modelValue", updated);
    };

    let lotKey = 0;

    const onAddLot = (material: BulkFormMaterial) => {
      (material.lots as any[]).push({
        _key: ++lotKey,
        lot_number: material.is_need_lots ? "" : "0",
        quantity: 0,
        expired_date: "",
        is_pallet_type: true,
        item_type_quantity: 0,
        item_type_uom: "",
        max_total_height: 0,
      } as BulkFormMaterialLot);
    };

    const onRemoveLot = (index: number, lots: BulkFormMaterialLot[]) => {
      lots.splice(index, 1);
    };

    const activeLotTab = ref<Record<string, number>>({});

    const lotTabKey = (deliveryIndex: number, materialIndex: number) =>
      `${deliveryIndex}-${materialIndex}`;

    const getActiveLot = (deliveryIndex: number, materialIndex: number) =>
      activeLotTab.value[lotTabKey(deliveryIndex, materialIndex)] ?? 0;

    const setActiveLot = (
      deliveryIndex: number,
      materialIndex: number,
      lotIndex: number
    ) => {
      activeLotTab.value[lotTabKey(deliveryIndex, materialIndex)] = lotIndex;
    };

    const handleAddLot = (
      deliveryIndex: number,
      materialIndex: number,
      material: BulkFormMaterial
    ) => {
      onAddLot(material);
      setActiveLot(deliveryIndex, materialIndex, material.lots.length - 1);
    };

    const handleRemoveLot = (
      deliveryIndex: number,
      materialIndex: number,
      lotIndex: number,
      lots: BulkFormMaterialLot[]
    ) => {
      onRemoveLot(lotIndex, lots);
      const current = getActiveLot(deliveryIndex, materialIndex);
      if (current >= lots.length) {
        setActiveLot(
          deliveryIndex,
          materialIndex,
          Math.max(0, lots.length - 1)
        );
      }
    };

    return {
      disabledDate,
      truckInfoExpanded,
      toggleTruckInfo,
      isTruckInfoExpanded,
      onRemoveDelivery,
      getActiveLot,
      setActiveLot,
      handleAddLot,
      handleRemoveLot,
    };
  },
});
</script>
