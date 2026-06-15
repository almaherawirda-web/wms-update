<template>
  <div :class="widgetClasses" class="card">
    <VForm
      id="purchase-order-form"
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="submitForm()"
    >
      <div class="card-body p-9">
        <div class="row mb-6">
          <div class="col-12 col-lg-6 row">
            <label class="col-12 col-form-label required fw-semibold fs-6"
              >Supplier</label
            >
            <div class="col-12 fv-row">
              <Field name="supplier" tabindex="1" v-slot="{ field }">
                <Multiselect
                  v-model="supplierList.value"
                  :options="supplierList.options"
                  :searchable="true"
                  :canClear="false"
                  placeholder="Select Supplier"
                  @search-change="searchSupplierList"
                  @input="field.onChange"
                  @blur="field.onBlur"
                ></Multiselect>
              </Field>
              <div class="fv-plugins-message-container">
                <div class="fv-help-block">
                  <ErrorMessage name="supplier" />
                </div>
              </div>
            </div>
          </div>
          <div class="col-12 col-lg-6 row">
            <label class="col-lg-12 col-form-label required fw-semibold fs-6"
              >Supplier Source</label
            >
            <div class="col-lg-12 fv-row">
              <Field name="supplier_source" tabindex="2" v-slot="{ field }">
                <Multiselect
                  v-model="supplierSourceList.value"
                  :options="supplierSourceList.options"
                  :searchable="true"
                  :canClear="false"
                  placeholder="Select Source"
                  @input="field.onChange"
                  @blur="field.onBlur"
                ></Multiselect>
              </Field>
              <div class="fv-plugins-message-container">
                <div class="fv-help-block">
                  <ErrorMessage name="supplier_source" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row mb-6">
          <div class="col-12 col-lg-6 row">
            <label class="col-12 col-form-label required fw-semibold fs-6"
              >PO Number</label
            >
            <div class="col-12 fv-row row">
              <div class="col-11">
                <Field
                  id="po-number-form"
                  tabindex="3"
                  type="text"
                  name="number"
                  class="form-control"
                  placeholder="PO number"
                  v-model="purchaseOrder.number"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="number" />
                  </div>
                </div>
              </div>
              <div class="col-1">
                <a
                  href="#"
                  class="btn btn-icon btn-secondary"
                  data-bs-toggle="modal"
                  data-bs-target="#purchase-order-history-modal"
                  ><KTIcon icon-name="time" icon-class="fs-3"
                /></a>
              </div>
            </div>
          </div>
          <div class="col-12 col-lg-6 row">
            <label class="col-12 col-form-label required fw-semibold fs-6"
              >Purchased By</label
            >
            <div class="col-12 fv-row">
              <Field
                id="po-purchased-by-form"
                tabindex="4"
                type="text"
                name="purchased_by"
                class="form-control"
                placeholder="Purchased by"
                v-model="purchaseOrder.purchased_by"
              />
              <div class="fv-plugins-message-container">
                <div class="fv-help-block">
                  <ErrorMessage name="purchased_by" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="row">
          <label class="col-12 col-form-label required fw-semibold fs-6"
            >Materials</label
          >
          <template v-if="(purchaseOrder.materials ?? []).length > 0">
            <div
              v-for="(material, index) in purchaseOrder.materials"
              :key="index"
              class="col-12"
            >
              <div class="row">
                <div class="col-8 mb-3">
                  <input
                    type="text"
                    class="form-control"
                    v-model="material.name"
                    disabled
                  />
                </div>
                <div class="col-2 mb-3">
                  <input
                    type="text"
                    class="form-control"
                    v-model="material.quantity"
                  />
                </div>
                <div class="col-2 mb-3">
                  <button
                    type="button"
                    class="btn btn-danger"
                    @click="removeMaterial(index)"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </template>
          <div class="col-12">
            <a
              href="#"
              class="btn btn-primary btn-sm"
              data-bs-toggle="modal"
              data-bs-target="#purchase-order-select-material-modal"
              >Add Material</a
            >
          </div>
        </div>
      </div>
      <div class="card-footer d-flex justify-content-end py-3 px-9">
        <a
          id="purchase-order-btn-cancel-form"
          tabindex="5"
          class="btn btn-light btn-active-light-primary me-2"
          @click="router.go(-1)"
        >
          Cancel
        </a>

        <button
          id="purchase-order-btn-submit-form"
          tabindex="4"
          type="submit"
          ref="submitBtn"
          class="btn btn-primary"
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
    </VForm>
  </div>

  <PurchaseOrderHistoryModal></PurchaseOrderHistoryModal>
  <PurchaseOrderSelectMaterialModal
    @material-selected="addMaterial"
  ></PurchaseOrderSelectMaterialModal>
</template>
<script lang="ts">
import { defineComponent, type PropType, ref, watch, watchEffect } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import * as Yup from "yup";
import type { PurchaseOrder } from "@/services/purchase-order/type";
import { usePurchaseOrderStore } from "@/services/purchase-order/PurchaseOrderService";
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";
import { useSupplierStore } from "@/services/supplier/SupplierService";
import { useSupplierSourceStore } from "@/services/supplier-source/SupplierSourceService";
import type { Options } from "@/core/types";
import DropdownList from "@/utils/DropdownList";
import Multiselect from "@vueform/multiselect";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import PurchaseOrderHistoryModal from "@/components/pages/purchase-order/PurchaseOrderHistoryModal.vue";
import PurchaseOrderSelectMaterialModal from "@/components/pages/purchase-order/PurchaseOrderSelectMaterialModal.vue";
import type { DropdownListType } from "@/services/TypeService";

export default defineComponent({
  name: "purchase-order-form",
  components: {
    KTIcon,
    ErrorMessage,
    Field,
    VForm,
    Multiselect,
    PurchaseOrderHistoryModal,
    PurchaseOrderSelectMaterialModal,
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
    const purchaseOrderStore = usePurchaseOrderStore();
    const router = useRouter();
    const purchaseOrder = ref<PurchaseOrder>({
      supplier: "",
      supplier_source: "",
      number: "",
      purchased_by: "",
      materials: [],
    });
    const id = props.dataId !== undefined ? ref(props.dataId).value : null;

    // fetch supplier
    const supplierList = ref<DropdownListType>({
      value: "",
      options: [],
    });
    const supplierStore = useSupplierStore();
    const supplierSearch = ref("");
    const optionSuppliers = ref<Options>({
      page: 1,
      length: 10,
      sort: "asc",
      sortColumn: "name",
      search: undefined,
      isActive: true,
    });
    function fetchSupplier() {
      supplierStore
        .fetchSupplier(
          {
            q: supplierSearch.value,
          },
          optionSuppliers.value
        )
        .then((response) => {
          supplierList.value.options = DropdownList(response.data.data.records);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }
    const searchSupplierList = (query) => {
      supplierSearch.value = query;
    };

    // fetch supplier store
    const supplierSourceList = ref<DropdownListType>({
      value: "",
      options: [],
    });
    const supplierSourceStore = useSupplierSourceStore();
    function fetchSupplierSource() {
      supplierSourceStore
        .getSupplierSource(supplierList.value.value)
        .then((response) => {
          supplierSourceList.value.options = DropdownList(response.data.data);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    }

    // fetch existing data
    if (id) {
      purchaseOrderStore
        .detailPurchaseOrder(id.toString())
        .then((response) => {
          fetchSupplier();

          purchaseOrder.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    } else {
      watchEffect(fetchSupplier);
    }

    const formValidator = Yup.object().shape({
      supplier: Yup.string().when("id", {
        is: (id) => !id && !supplierList.value.value,
        then: (schema) => schema.required().label("Supplier"),
        otherwise: (schema) => schema,
      }),
      supplier_source: Yup.string().when("id", {
        is: (id) => !id && !supplierSourceList.value.value,
        then: (schema) => schema.required().label("Source"),
        otherwise: (schema) => schema,
      }),
      number: Yup.string().required().label("PO Number"),
      purchased_by: Yup.string().required().label("Purchased By"),
    });

    const submitBtn = ref<HTMLElement | null>(null);

    const submitForm = () => {
      if (submitBtn.value) {
        submitBtn.value?.setAttribute("data-kt-indicator", "on");

        const selectedMaterials = purchaseOrder.value.materials
          ? purchaseOrder.value.materials.map((material) => {
              return {
                material_id: material.uuid,
                uom_id:
                  typeof material.uom === "object" && material.uom !== null
                    ? material.uom?.uuid
                    : "",
                quantity: material.quantity ? (material.quantity, 10) : 0,
              };
            })
          : [];

        const submittedData = {
          supplier_source_id: supplierSourceList.value.value,
          number: purchaseOrder.value.number,
          purchased_by: purchaseOrder.value.purchased_by,
          materials: selectedMaterials,
        };

        const purchaseOrderAction = id
          ? purchaseOrderStore.updatePurchaseOrder(id, submittedData)
          : purchaseOrderStore.addPurchaseOrder(submittedData);

        const purchaseOrderSuccessMsg = id
          ? `PO ${purchaseOrder.value.number} has been updated.`
          : "New Purchase Order has been added.";

        purchaseOrderAction
          .then(() => {
            push.success(purchaseOrderSuccessMsg);
            router.go(-1);
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          })
          .finally(() => {
            submitBtn.value?.removeAttribute("data-kt-indicator");
          });
      }
    };

    watch(
      () => supplierList.value.value,
      (value) => {
        if (value) {
          fetchSupplierSource();
        }
      }
    );

    const addMaterial = (material) => {
      if (!purchaseOrder.value.materials) {
        purchaseOrder.value.materials = [];
      }

      purchaseOrder.value.materials.push(material);
    };

    const removeMaterial = (index) => {
      if (purchaseOrder.value.materials) {
        purchaseOrder.value.materials = purchaseOrder.value.materials.filter(
          (_, i) => i !== index
        );
      }
    };

    return {
      router,
      purchaseOrder,
      formValidator,
      submitBtn,
      submitForm,
      supplierList,
      searchSupplierList,
      supplierSourceList,
      addMaterial,
      removeMaterial,
    };
  },
});
</script>
