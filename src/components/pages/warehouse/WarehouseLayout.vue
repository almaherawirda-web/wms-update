<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <h3 class="mb-5">Location</h3>

      <div class="card">
        <div class="card-header">
          <div class="card-title pt-5">
            <h3 class="mb-5">Rack Setting</h3>
          </div>
          <div class="card-toolbar">
            <button
              type="button"
              class="btn btn-primary btn-sm"
              @click="onAddLocation"
            >
              Add Location
            </button>
          </div>
        </div>
        <div class="card-body">
          <div class="row">
            <div class="col-3">
              <ul
                class="nav nav-tabs nav-pills flex-row border-0 flex-md-column me-5 mb-3 mb-md-0 fs-6 min-w-lg-200px"
              >
                <li
                  v-for="(location, index) in rackMapping"
                  :key="index"
                  class="nav-item w-100 me-0 mb-md-2"
                >
                  <a
                    :class="[index === 0 ? 'active' : '']"
                    class="nav-link w-100 btn btn-flex btn-active-light-primary"
                    data-bs-toggle="tab"
                    :href="`#location-${index}`"
                  >
                    <span class="svg-icon fs-2"><svg>...</svg></span>
                    <span class="d-flex flex-column align-items-start">
                      <span class="fs-4 fw-bold">{{ location.name }}</span>
                    </span>
                  </a>
                </li>
              </ul>
            </div>
            <div class="col-9">
              <div
                v-for="(location, index) in rackMapping"
                :key="index"
                class="tab-content"
              >
                <div
                  :class="[index === 0 ? 'active' : '']"
                  class="tab-pane fade show"
                  :id="`location-${index}`"
                  role="tabpanel"
                >
                  <div class="row">
                    <div class="col-12 col-lg-6">
                      <label class="col-form-label fw-semibold fs-6"
                        >Location Name</label
                      >
                      <input
                        type="text"
                        class="form-control"
                        v-model="location.name"
                      />
                    </div>
                    <div class="col-12 col-lg-4">
                      <label class="col-form-label fw-semibold fs-6"
                        >Material</label
                      >
                      <Field name="group" tabindex="1" v-slot="{ field }">
                        <Multiselect
                          :disabled="location.is_mix_area"
                          v-model="location.material"
                          :options="materialList.options"
                          :searchable="true"
                          :canClear="false"
                          placeholder="Select Material"
                          @search-change="searchMaterial"
                          @input="field.onChange"
                          @blur="field.onBlur"
                        ></Multiselect>
                      </Field>
                    </div>
                    <div class="col-12 col-lg-2">
                      <label class="col-form-label fw-semibold fs-6"
                        >Mix Area?</label
                      >
                      <div
                        class="form-check form-switch form-check-custom form-check-solid pt-2"
                      >
                        <input
                          class="form-check-input"
                          type="checkbox"
                          :checked="location.is_mix_area"
                          @click="
                            (event) => {
                              const target = event.target as HTMLInputElement;
                              location.is_mix_area = target.checked;
                              location.material = '';
                            }
                          "
                        />
                      </div>
                    </div>
                  </div>

                  <div class="row">
                    <div class="col-12 col-lg-2 pt-10">
                      <label class="col-form-label fw-semibold fs-6 text-muted"
                        >Slot:</label
                      >
                    </div>
                    <div class="col-12 col-lg-2">
                      <label class="col-form-label fw-semibold fs-6">x</label>
                      <input
                        v-if="location.slot"
                        type="number"
                        class="form-control"
                        v-model="location.slot.x"
                      />
                    </div>
                    <div class="col-12 col-lg-2">
                      <label class="col-form-label fw-semibold fs-6">y</label>
                      <input
                        v-if="location.slot"
                        type="number"
                        class="form-control"
                        v-model="location.slot.y"
                      />
                    </div>
                    <div class="col-12 col-lg-2">
                      <label class="col-form-label fw-semibold fs-6"
                        >z (level)</label
                      >
                      <input
                        v-if="location.slot"
                        type="number"
                        class="form-control"
                        v-model="location.slot.z"
                      />
                    </div>
                    <div class="col-12 col-lg-2">
                      <label class="col-form-label fw-semibold fs-6"
                        >d (deep)</label
                      >
                      <input
                        v-if="location.slot"
                        type="number"
                        class="form-control"
                        v-model="location.slot.d"
                      />
                    </div>
                  </div>

                  <div class="row">
                    <div class="col-12 col-lg-2 pt-10">
                      <label class="col-form-label fw-semibold fs-6 text-muted"
                        >Aisle:</label
                      >
                    </div>
                    <div class="col-12 col-lg-2">
                      <label class="col-form-label fw-semibold fs-6">top</label>
                      <input
                        v-if="location.hallway"
                        type="number"
                        class="form-control"
                        v-model="location.hallway.top"
                      />
                    </div>
                    <div class="col-12 col-lg-2">
                      <label class="col-form-label fw-semibold fs-6"
                        >right</label
                      >
                      <input
                        v-if="location.hallway"
                        type="number"
                        class="form-control"
                        v-model="location.hallway.right"
                      />
                    </div>
                    <div class="col-12 col-lg-2">
                      <label class="col-form-label fw-semibold fs-6"
                        >bottom</label
                      >
                      <input
                        v-if="location.hallway"
                        type="number"
                        class="form-control"
                        v-model="location.hallway.bottom"
                      />
                    </div>
                    <div class="col-12 col-lg-2">
                      <label class="col-form-label fw-semibold fs-6"
                        >left</label
                      >
                      <input
                        v-if="location.hallway"
                        type="number"
                        class="form-control"
                        v-model="location.hallway.left"
                      />
                    </div>
                  </div>

                  <div>
                    <h3 class="my-7 bg-secondary px-5 py-3 rounded">Preview</h3>
                    <RackMap :location="location" size="medium"></RackMap>
                  </div>

                  <div class="row mt-7">
                    <div class="col-12 text-end">
                      <button
                        type="button"
                        class="btn btn-danger btn-sm"
                        @click="onRemoveLocation(index)"
                      >
                        Remove Location
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="card-footer text-end">
          <button
            :disabled="loading"
            type="button"
            class="btn btn-primary btn-sm"
            @click="onSaveRack"
          >
            {{ loading ? "Please wait..." : "Save Rack Setting" }}
            <div v-if="loading" class="spinner-border spinner-border-sm" />
          </button>
        </div>
      </div>

      <div class="mt-7">
        <h3 class="mb-5">Warehouse Map</h3>

        <div class="d-flex">
          <template v-for="(location, index) in rackMapping" :key="index">
            <RackMap :location="location" size="small"></RackMap>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, watchEffect } from "vue";
import type { RackLocation, Warehouse } from "@/services/warehouse/type";
import RackMap from "@/components/pages/rack/RackMap.vue";
import { useMaterialStore } from "@/services/material/MaterialService";
import type { Options } from "@/core/types";
import DropdownList from "@/utils/DropdownList";
import errorHandler from "@/services/ErrorService";
import type { DropdownListType } from "@/services/TypeService";
import { Field } from "vee-validate";
import Multiselect from "@vueform/multiselect";
import { push } from "notivue";
import { useWarehouseStore } from "@/services/warehouse/WarehouseService";

export default defineComponent({
  name: "warehouse-layout",
  components: { Field, RackMap, Multiselect },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    payloads: {
      type: Object as () => Warehouse,
      required: true,
    },
  },
  setup(props, { emit }) {
    const rackMapping = ref<RackLocation[]>([]);
    const warehouseStore = useWarehouseStore();
    const loading = ref<boolean>(false);

    // fetch material
    const materialStore = useMaterialStore();
    const materialList = ref<DropdownListType>({
      value: "",
      options: [],
    });
    const materialSearch = ref("");
    const optionMaterials = ref<Options>({
      page: 1,
      length: 10,
      sort: "asc",
      sortColumn: "name",
      search: undefined,
      isActive: true,
    });
    function fetchMaterial() {
      materialStore
        .fetchMaterial(
          {
            q: materialSearch.value,
          },
          optionMaterials.value
        )
        .then((response) => {
          materialList.value.options = DropdownList(response.data.data.records);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }
    const searchMaterial = (query) => {
      materialSearch.value = query;
    };

    watchEffect(fetchMaterial);

    // setup existing location setting
    if (props.payloads.location_map) {
      const locations = JSON.parse(props.payloads.location_map);
      for (const location of locations) {
        rackMapping.value.push(location);
      }
    }

    function onAddLocation() {
      rackMapping.value.push({
        name: "Rack Name",
        material: "",
        is_mix_area: false,
        hallway: {
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        },
        slot: {
          x: 1,
          y: 1,
          z: 1,
          d: 1,
        },
      });
    }

    function onRemoveLocation(index) {
      rackMapping.value.splice(index, 1);
    }

    function onSaveRack() {
      loading.value = true;

      const submittedData = {
        location_map: JSON.stringify(rackMapping.value),
      };

      warehouseStore
        .updateRackSetting(String(props.payloads.uuid), submittedData)
        .then(() => {
          push.success("Location already updated.");
          emit("update:payloads");
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    }

    return {
      rackMapping,
      materialList,
      searchMaterial,
      onAddLocation,
      onRemoveLocation,
      onSaveRack,
      loading,
    };
  },
});
</script>
