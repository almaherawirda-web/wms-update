<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div
        v-if="!showForm"
        class="d-flex justify-content-between align-items-center mb-5"
      >
        <h1>Loading Bay List</h1>
        <button
          type="button"
          class="btn btn-primary"
          @click="showForm = !showForm"
        >
          <KTIcon icon-name="plus" icon-class="fs-3" />
          <span>Add New</span>
        </button>
      </div>
      <div v-else class="row border border-dashed border-3 rounded p-5 mb-5">
        <div class="col-12 mb-5">
          <div class="row mb-5">
            <label
              class="col-12 col-md-3 col-form-label required fw-semibold fs-6"
            >
              Name
            </label>
            <div class="col-12 col-md-9 fv-row">
              <input
                :disabled="loading"
                class="form-control"
                type="text"
                placeholder="Name"
                v-model="loadingBayForm.name"
              />
            </div>
          </div>

          <div class="row">
            <label
              class="col-12 col-md-3 col-form-label required fw-semibold fs-6"
            >
              Vehicles
            </label>
            <div class="col-12 col-md-4 fv-row">
              <table class="table">
                <tbody>
                  <template
                    v-for="(item, index) in loadingBayForm.vehicles"
                    :key="index"
                  >
                    <tr>
                      <td>
                        <TransportVehicleDropdown
                          :disabled="loading"
                          @set-transport-vehicle-value="
                            (val) => onSetTransportVehicleValue(val, index)
                          "
                        />
                      </td>
                      <td class="w-50px">
                        <template
                          v-if="index + 1 === loadingBayForm.vehicles.length"
                        >
                          <button
                            :disabled="loading"
                            class="btn btn-icon btn-primary"
                            @click="onAddVehicle"
                          >
                            <i class="fas fa-plus"></i>
                          </button>
                        </template>
                        <template v-else>
                          <button
                            :disabled="loading"
                            class="btn btn-icon btn-danger"
                            @click="onRemoveVehicle(index)"
                          >
                            <i class="fas fa-times"></i>
                          </button>
                        </template>
                      </td>
                    </tr>
                  </template>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="col-12 text-end">
          <button
            type="button"
            class="btn btn-secondary me-2"
            @click="onCancel"
          >
            Cancel
          </button>
          <button type="button" class="btn btn-primary" @click="onSave">
            Save
          </button>
        </div>
      </div>

      <div class="row">
        <template v-for="(item, index) in loadingBays" :key="index">
          <div class="col-12 col-md-4 p-2">
            <div class="card">
              <div class="card-body d-flex flex-column">
                <h3 class="d-flex align-items-center gap-3 mb-5">
                  <span>{{ item.name }}</span>
                  <small
                    :class="[
                      item.is_available ? 'text-success' : 'text-danger',
                    ]"
                    class="fs-8"
                    >{{
                      item.is_available ? "Available" : "Not Available"
                    }}</small
                  >
                </h3>
                <div class="d-flex flex-column mt-2">
                  <span
                    class="mb-5 text-center bg-light-secondary py-2 rounded fw-bolder"
                    >Vehicle List</span
                  >
                  <template
                    v-for="(vehicle, indexVehicle) in item.transport_vehicles"
                    :key="indexVehicle"
                  >
                    <div class="d-flex flex-stack">
                      <span>{{ vehicle.vehicle_name }}</span>
                      <i
                        class="fas fa-trash"
                        role="button"
                        @click="onDeleteVehicle(item, vehicle.id)"
                      ></i>
                    </div>
                    <div class="separator separator-dashed my-3"></div>
                  </template>
                  <span
                    v-if="item.transport_vehicles.length === 0"
                    class="text-muted"
                  >
                    No item.
                  </span>
                </div>
                <div
                  v-if="!item.show_add_form"
                  class="d-flex bg-primary rounded text-white justify-content-center gap-1 py-1 align-items-center mt-5"
                  @click="item.show_add_form = !item.show_add_form"
                  role="button"
                >
                  <span class="fs-5">
                    <KTIcon icon-name="plus" icon-class="text-white" />
                  </span>
                  <span class="fs-5">Add</span>
                </div>
                <div v-else class="d-flex align-items-center gap-2 mt-5">
                  <TransportVehicleDropdown
                    @set-transport-vehicle-value="
                      (val) => onSetTransportVehicleItemValue(val, item)
                    "
                  />
                  <div>
                    <button
                      type="button"
                      class="btn btn-icon btn-primary btn-sm gap-2"
                      @click="onAddVehicleItem(item)"
                    >
                      <KTIcon icon-name="check" icon-class="fs-3" />
                    </button>
                  </div>
                  <div>
                    <button
                      type="button"
                      class="btn btn-icon btn-danger btn-sm gap-2"
                      @click="item.show_add_form = !item.show_add_form"
                    >
                      <i class="fas fa-times"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import type {
  Warehouse,
  WarehouseLoadingBay,
  WarehouseLoadingBayForm,
} from "@/services/warehouse/type";
import { useWarehouseStore } from "@/services/warehouse/WarehouseService";
import errorHandler from "@/services/ErrorService";
import TransportVehicleDropdown from "@/components/pages/transport-vehicle/TransportVehicleDropdown.vue";
import { push } from "notivue";
import Swal from "sweetalert2/dist/sweetalert2.js";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "warehouse-loading-bay",
  components: { KTIcon, TransportVehicleDropdown },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => Warehouse,
      required: true,
    },
  },
  setup(props) {
    const warehouseStore = useWarehouseStore();
    const loading = ref<boolean>(false);
    const loadingBays = ref<WarehouseLoadingBay[]>([]);
    const showForm = ref<boolean>(false);
    const loadingBayForm = ref<WarehouseLoadingBayForm>({
      name: "",
      vehicles: [{ transport_vehicle_id: "" }],
    });

    const fetchLoadingBay = () => {
      warehouseStore
        .fetchLoadingBay(String(props.payloads.uuid ?? ""))
        .then((response) => {
          loadingBays.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onAddVehicle = () => {
      loadingBayForm.value.vehicles.push({
        transport_vehicle_id: "",
      });
    };

    const onRemoveVehicle = (index: number) => {
      loadingBayForm.value.vehicles.splice(index, 1);
    };

    const onSetTransportVehicleValue = (val, index) => {
      if (loadingBayForm.value.vehicles[index]) {
        loadingBayForm.value.vehicles[index].transport_vehicle_id = val;
      }
    };

    const onSave = () => {
      loading.value = true;

      warehouseStore
        .addLoadingBay(String(props.payloads.uuid ?? ""), loadingBayForm.value)
        .then(() => {
          fetchLoadingBay();
          onCancel();
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const onCancel = () => {
      showForm.value = false;
      loadingBayForm.value = {
        name: "",
        vehicles: [{ transport_vehicle_id: "" }],
      };
    };

    const onAddVehicleItem = (loadingBay: WarehouseLoadingBay) => {
      if (!loadingBay.selected_add_vehicle) {
        push.error("Please select a vehicle!");
        return;
      }

      loading.value = true;

      warehouseStore
        .addLoadingBayVehicle(
          String(props.payloads.uuid),
          String(loadingBay.uuid),
          String(loadingBay.selected_add_vehicle)
        )
        .then(() => {
          fetchLoadingBay();
          loadingBay.show_add_form = false;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    const onDeleteVehicle = (
      loadingBay: WarehouseLoadingBay,
      vehicleId: string
    ) => {
      Swal.fire({
        title: "Delete Vehicle",
        text: "Are you sure want delete this vehicle?",
        icon: "warning",
        showCancelButton: true,
        customClass: {
          confirmButton: "btn btn-danger",
          cancelButton: "btn btn-secondary",
        },
        confirmButtonText: "Delete",
      }).then((result) => {
        if (result.isConfirmed) {
          warehouseStore
            .deleteLoadingBayVehicle(
              String(props.payloads.uuid),
              String(loadingBay.uuid),
              String(vehicleId)
            )
            .then(() => {
              push.success("Vehicle has been deleted.");
              fetchLoadingBay();
            })
            .catch((error) => {
              errorHandler(error.response?.data?.message);
            });
        }
      });
    };

    const onSetTransportVehicleItemValue = (
      val: string,
      loadingBay: WarehouseLoadingBay
    ) => {
      loadingBay.selected_add_vehicle = val;
    };

    watch(
      () => props.payloads.uuid,
      () => {
        if (props.payloads.uuid) {
          fetchLoadingBay();
        }
      },
      { immediate: true }
    );

    return {
      loading,
      loadingBays,
      showForm,
      loadingBayForm,
      onAddVehicle,
      onRemoveVehicle,
      onSetTransportVehicleValue,
      onSave,
      onCancel,
      onDeleteVehicle,
      onSetTransportVehicleItemValue,
      onAddVehicleItem,
    };
  },
});
</script>
