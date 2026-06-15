<template>
  <VForm
    class="form"
    novalidate
    :validation-schema="formValidator"
    @submit="onSubmitForm"
  >
    <div class="row mb-5">
      <div class="col-12 col-md-8 mb-5 mb-md-0">
        <!-- Basic information -->
        <MaterialBasicInfoForm v-model="material" />
        <!-- End -->

        <div v-if="material.type != liquidType" class="card mb-7">
          <div class="card-header">
            <h3 class="card-title mb-0">Pallet Setup</h3>
          </div>
          <div class="card-body">
            <!-- On pallet type -->
            <div class="row mb-6">
              <label
                class="col-lg-3 col-form-label required fw-semibold fs-6 text-lg-end"
              >
                On Pallet Type
              </label>
              <div class="col-12 col-lg-5 fv-row">
                <Field name="on_pallet_type">
                  <UomDropdown
                    :default-value="String(material.on_pallet_type)"
                    @set-uom-value="onSetPalletUomValue"
                  />
                </Field>
              </div>
            </div>

            <!-- Full pallet qty -->
            <div class="row mb-6">
              <div class="col-12 col-lg-3 text-lg-end">
                <div class="d-flex flex-column">
                  <label class="col-form-label required fw-semibold fs-6 p-0">
                    Full Pallet Qty
                  </label>
                  <span class="text-muted fs-8">
                    (Quantity based on pallet type)
                  </span>
                </div>
              </div>
              <div class="col-12 col-lg-5 fv-row">
                <input
                  type="number"
                  name="full_pallet_qty"
                  class="form-control"
                  placeholder="Full Pallet Qty"
                  v-model="material.full_pallet_qty"
                />
              </div>
            </div>

            <!-- One item weight -->
            <div class="row mb-6">
              <div class="col-12 col-lg-3 text-lg-end">
                <div class="d-flex flex-column">
                  <label class="col-form-label required fw-semibold fs-6 p-0">
                    1 Item Weight
                  </label>
                  <span class="text-muted fs-8">
                    (Example: 1 bag equal 25 kg)
                  </span>
                </div>
              </div>
              <div class="col-10 col-lg-5 col-lg-4 fv-row">
                <input
                  type="number"
                  name="one_item_weight"
                  class="form-control"
                  placeholder="0"
                  v-model="material.one_item_weight"
                />
              </div>
              <div class="col-2 pt-4">
                <span>kg</span>
              </div>
            </div>

            <!-- Sub: 1 item -->
            <div class="row mb-6">
              <div class="col-12 col-md-3 text-lg-end">
                <div class="d-flex flex-column">
                  <label class="col-form-label fw-semibold fs-6 p-0">
                    1 Item Sub Qty
                  </label>
                  <span class="text-muted fs-8">
                    (Example: 1 box equal 20.000 pcs)
                  </span>
                </div>
              </div>
              <div class="col-10 col-md-5 fv-row">
                <input
                  type="number"
                  name="one_item_sub_qty"
                  class="form-control"
                  placeholder="0"
                  v-maska="'########'"
                  v-model="material.one_item_sub_qty"
                />
              </div>
              <div class="col-2 col-md-3">
                <Field name="on_pallet_type">
                  <UomDropdown
                    :default-value="String(material.one_item_sub_type)"
                    @set-uom-value="onSetSubUomValue"
                  />
                </Field>
              </div>
            </div>
          </div>
        </div>

        <div class="card mb-7">
          <div class="card-header">
            <h3 class="card-title mb-0">PSA Setting</h3>
          </div>
          <div class="card-body">
            <!-- Material type -->
            <div class="row">
              <label
                class="col-md-3 col-form-label required fw-semibold fs-6 text-lg-end"
              >
                Material Type
              </label>
              <div class="col-md-6 fv-row">
                <Field name="psa_material_type" tabindex="1">
                  <ProductionStagingAreaMaterialTypeDropdown
                    :default-value="String(material.psa_material_type)"
                    @set-psa-material-type-value="onSetPsaMaterialTypeValue"
                  />
                </Field>
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="psa_material_type" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="card mb-7">
          <div class="card-header">
            <h3 class="card-title mb-0">Location Setting</h3>
          </div>
          <div class="card-body">
            <div class="row">
              <div class="fv-row">
                <template
                  v-for="(item, index) in filteredLocations"
                  :key="index"
                >
                  <div class="card card-bordered mb-5">
                    <div class="card-body">
                      <h5 class="card-title mb-5">{{ item.name }}</h5>

                      <template
                        v-for="(level, index2) in item.level"
                        :key="index2"
                      >
                        <div class="border p-5 rounded border-dashed mb-3">
                          <label class="text-muted mb-2">{{
                            level.name
                          }}</label>
                          <div class="d-flex gap-3">
                            <div
                              v-for="(position, index3) in level.position"
                              :key="index3"
                              class="form-check"
                            >
                              <input
                                class="form-check-input"
                                type="checkbox"
                                :id="position.uuid"
                                :value="position.uuid"
                                v-model="selectedPositions"
                              />
                              <label
                                class="form-check-label"
                                :for="position.uuid"
                              >
                                {{ position.name }}
                              </label>
                            </div>
                          </div>
                        </div>
                      </template>
                    </div>
                  </div>
                </template>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-4">
        <div class="card mb-7">
          <div class="card-header">
            <h3 class="card-title mb-0">Additional Setting</h3>
          </div>
          <div class="card-body">
            <!-- Need chiller -->
            <div class="row">
              <label
                class="col-md-8 col-form-label fw-semibold fs-6 text-lg-end"
              >
                <span class="d-flex flex-column">
                  <span>Cold Storage</span>
                  <small class="text-muted">(Chiller, Freezer, etc.)</small>
                </span>
              </label>
              <div class="col-md-4 pt-2">
                <Field name="is_need_chiller" tabindex="8">
                  <div
                    class="form-check form-switch form-check-custom form-check-solid"
                  >
                    <input
                      class="form-check-input"
                      type="checkbox"
                      :value="material.is_need_chiller"
                      :checked="material.is_need_chiller"
                      @change="onChangeState('is_need_chiller', $event)"
                    />
                  </div>
                </Field>
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="is_need_chiller" />
                  </div>
                </div>
              </div>
            </div>

            <!-- Weight check -->
            <div class="row">
              <label
                class="col-md-8 col-form-label fw-semibold fs-6 text-lg-end"
              >
                Weighbridge Check
              </label>
              <div class="col-md-4 pt-2">
                <Field name="is_need_weighbridge" tabindex="8">
                  <div
                    class="form-check form-switch form-check-custom form-check-solid"
                  >
                    <input
                      class="form-check-input"
                      type="checkbox"
                      :value="material.is_need_weighbridge"
                      :checked="material.is_need_weighbridge"
                      @change="onChangeState('is_need_weighbridge', $event)"
                    />
                  </div>
                </Field>
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="is_need_weighbridge" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="d-flex justify-content-between">
          <div>
            <button
              v-if="!loading"
              type="button"
              class="btn btn-light d-flex align-items-center"
              @click="showMaterialGuideForm = true"
            >
              <KTIcon icon-name="information-2" icon-class="fs-3" />
              <span>Guide</span>
            </button>
          </div>
          <div>
            <a
              v-if="!loading"
              class="btn btn-light btn-active-light-primary me-2"
              @click="router.go(-1)"
            >
              Cancel
            </a>

            <button
              type="submit"
              ref="submitBtn"
              class="btn btn-primary"
              :disabled="loading"
            >
              <span class="indicator-label"> Save </span>
              <span class="indicator-progress">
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
  </VForm>

  <MaterialGuideFormModal
    v-if="showMaterialGuideForm"
    :show="showMaterialGuideForm"
    @close-modal="onCloseModal"
  />
</template>
<script lang="ts">
import { computed, defineComponent, onMounted, type PropType, ref } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import * as Yup from "yup";
import type { Material } from "@/services/material/type";
import { useMaterialStore } from "@/services/material/MaterialService";
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";
import UomDropdown from "@/components/pages/uom/UomDropdown.vue";
import MaterialGuideFormModal from "@/components/pages/material/MaterialGuideFormModal.vue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import ProductionStagingAreaMaterialTypeDropdown from "@/components/pages/production-staging-area-material-type/ProductionStagingAreaMaterialTypeDropdown.vue";
import { useLocationStore } from "@/services/location/LocationService";
import type { Location } from "@/services/location/type";
import type { Options } from "@/core/types";
import { useMaterialCategoryStore } from "@/services/material-category/MaterialCategoryService";
import MaterialBasicInfoForm from "@/components/pages/material/form/MaterialBasicInfoForm.vue";

export default defineComponent({
  name: "material-form",
  components: {
    MaterialBasicInfoForm,
    ProductionStagingAreaMaterialTypeDropdown,
    KTIcon,
    MaterialGuideFormModal,
    UomDropdown,
    ErrorMessage,
    Field,
    VForm,
  },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    dataId: {
      type: String as PropType<string | string[]>,
      required: false,
      default: "",
    },
  },
  setup(props) {
    const loading = ref<boolean>(false);
    const materialStore = useMaterialStore();
    const router = useRouter();
    const material = ref<Material>({
      material_category: "",
      uom: "",
      type: "",
      name: "",
      sku_code: "",
      sku_name: "",
      bag_conversion_weight: "",
      is_need_chiller: false,
      is_need_weighbridge: false,
      on_pallet_type: "",
      full_pallet_qty: 0,
      one_item_weight: 0,
      one_item_sub_qty: 0,
      one_item_sub_type: "",
      psa_material_type: "",
    });
    const id = props.dataId !== undefined ? ref(props.dataId).value : null;
    const liquidType = ref<string>("2");
    const showMaterialGuideForm = ref<boolean>(false);
    const locationStore = useLocationStore();
    const materialCategoryStore = useMaterialCategoryStore();
    const locations = ref<Location[]>([]);
    const selectedPositions = ref<string[]>([]);
    const categoryPositions = ref<string[]>([]);
    const searchQuery = ref("");
    const options = ref<Options>({
      page: 1,
      length: 10,
      sort: "asc",
      sortColumn: "id",
      search: undefined,
    });

    // fetch existing data
    if (id) {
      loading.value = true;

      materialStore
        .detailMaterial(id.toString())
        .then((response) => {
          const result = response.data.data;
          material.value = result;
          material.value.material_category = result?.material_category?.uuid;
          material.value.uom = result?.uom?.uuid;
          material.value.psa_material_type = result?.psa_material_type?.uuid;

          selectedPositions.value = result?.positions ?? [];

          if (result?.material_category?.uuid) {
            materialCategoryStore
              .detailMaterialCategory(result.material_category.uuid)
              .then((catRes) => {
                categoryPositions.value = catRes.data.data.positions ?? [];
              })
              .catch((error) => {
                errorHandler(error.response?.data?.message);
              });
          }

          material.value.type = result?.type;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    }

    const formValidator = Yup.object().shape({
      material_category: Yup.string().when("id", {
        is: (id) => !id && !material.value.material_category,
        then: (schema) => schema.required().label("Category"),
        otherwise: (schema) => schema,
      }),
      uom: Yup.string().when("id", {
        is: (id) => !id && !material.value.uom,
        then: (schema) => schema.required().label("UOM"),
        otherwise: (schema) => schema,
      }),
      type: Yup.string().when("id", {
        is: (id) => !id && !material.value.type,
        then: (schema) => schema.required().label("Type"),
        otherwise: (schema) => schema,
      }),
      psa_material_type: Yup.string().when("id", {
        is: (id) => !id && !material.value.psa_material_type,
        then: (schema) => schema.required().label("PSA Material Type"),
        otherwise: (schema) => schema,
      }),
      name: Yup.string().required().label("Material Name"),
      sku_code: Yup.string().required().label("SKU Code"),
      sku_name: Yup.string().required().label("SKU Name"),
    });

    const submitBtn = ref<HTMLElement | null>(null);

    const onSubmitForm = () => {
      if (submitBtn.value) {
        loading.value = true;

        submitBtn.value?.setAttribute("data-kt-indicator", "on");

        const submittedData = {
          material_category_id: String(material.value.material_category),
          uom_id: String(material.value.uom),
          type: material.value.type,
          name: material.value.name,
          sku_code: material.value.sku_code,
          sku_name: material.value.sku_name,
          bag_conversion_weight: material.value.bag_conversion_weight,
          is_need_chiller: material.value.is_need_chiller,
          is_need_weighbridge: material.value.is_need_weighbridge,
          warehouse_prefix_name: material.value.warehouse_prefix_name,
          on_pallet_type: material.value.on_pallet_type,
          full_pallet_qty: material.value.full_pallet_qty,
          one_item_weight: material.value.one_item_weight,
          one_item_sub_qty: material.value.one_item_sub_qty,
          one_item_sub_type: material.value.one_item_sub_type,
          psa_material_type: material.value.psa_material_type,
          location_positions: selectedPositions.value,
        };

        const action = id
          ? materialStore.updateMaterial(id, submittedData)
          : materialStore.addMaterial(submittedData);

        const msg = id
          ? `${material.value.name} has been updated.`
          : "New Material has been added.";

        action
          .then(() => {
            push.success(msg);
            router.go(-1);
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          })
          .finally(() => {
            submitBtn.value?.removeAttribute("data-kt-indicator");
            loading.value = false;
          });
      }
    };

    const onChangeState = (property: string, event: Event) => {
      material.value[property] = (event.target as HTMLInputElement).checked;
    };

    const onSetMaterialCategoryValue = (val: string) => {
      material.value.material_category = val;
      if (val) {
        materialCategoryStore
          .detailMaterialCategory(val)
          .then((res) => {
            categoryPositions.value = res.data.data.positions ?? [];
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          });
      } else {
        categoryPositions.value = [];
      }
    };

    const onSetUomValue = (val: string) => {
      material.value.uom = val;
    };

    const onSetPalletUomValue = (val: string) => {
      material.value.on_pallet_type = val;
    };

    const onSetSubUomValue = (val: string) => {
      material.value.one_item_sub_type = val;
    };

    const onCloseModal = () => {
      showMaterialGuideForm.value = false;
    };

    const onSetPsaMaterialTypeValue = (val: string) => {
      material.value.psa_material_type = val;
    };

    const onSetMaterialTypeValue = (val: string) => {
      material.value.type = val;
    };

    const getLocation = () => {
      locationStore
        .fetchLocation(
          {
            q: searchQuery.value,
          },
          options.value
        )
        .then((response) => {
          locations.value = response.data.data.records;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const filteredLocations = computed(() => {
      let base: Location[];

      if (!material.value.is_need_chiller) {
        base = locations.value;
      } else {
        const coldStorageLevelNames = [
          "Cold Storage 1",
          "Cold Storage 2",
          "Freezer",
        ];
        base = locations.value
          .filter((floor) => floor.name === "2nd Floor")
          .map((floor) => ({
            ...floor,
            level: floor.level.filter((lvl) =>
              coldStorageLevelNames.includes(lvl.name)
            ),
          }));
      }

      if (categoryPositions.value.length === 0) {
        return base;
      }

      return base
        .map((floor) => ({
          ...floor,
          level: floor.level
            .map((level) => ({
              ...level,
              position: level.position.filter((pos) =>
                categoryPositions.value.includes(pos.uuid)
              ),
            }))
            .filter((level) => level.position.length > 0),
        }))
        .filter((floor) => floor.level.length > 0);
    });

    onMounted(() => {
      getLocation();
    });

    return {
      router,
      loading,
      material,
      formValidator,
      submitBtn,
      liquidType,
      showMaterialGuideForm,
      locations,
      filteredLocations,
      selectedPositions,
      onSubmitForm,
      onChangeState,
      onSetMaterialCategoryValue,
      onSetUomValue,
      onSetPalletUomValue,
      onSetSubUomValue,
      onCloseModal,
      onSetPsaMaterialTypeValue,
      onSetMaterialTypeValue,
    };
  },
});
</script>
