<template>
  <div :class="widgetClasses" class="card">
    <VForm
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="onSubmitForm()"
    >
      <div class="card-body p-9">
        <div class="row">
          <!-- Factory Name -->
          <div class="col-12">
            <div class="row mb-6">
              <label
                class="col-12 col-md-3 col-form-label required fw-semibold fs-6 text-lg-end"
                >Factory Name</label
              >
              <div class="col-12 col-lg-5 fv-row">
                <Field
                  type="text"
                  name="factory_name"
                  class="form-control"
                  placeholder="Cicurug 3"
                  v-model="form.factory_name"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="factory_name" />
                  </div>
                </div>
                <small class="text-muted"
                  >(make sure the data is in accordance with GCS)</small
                >
              </div>
            </div>
          </div>

          <!-- Factory Code -->
          <div class="col-12">
            <div class="row mb-6">
              <label
                class="col-12 col-md-3 col-form-label required fw-semibold fs-6 text-lg-end"
                >Factory Code</label
              >
              <div class="col-12 col-lg-5 fv-row">
                <Field
                  type="text"
                  name="factory_code"
                  class="form-control"
                  placeholder="CI3"
                  v-model="form.factory_code"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="factory_code" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Add Order -->
          <div class="col-12">
            <div class="row mb-6">
              <label
                class="col-12 col-md-3 col-form-label required fw-semibold fs-6 text-lg-end"
                >Order List</label
              >
              <div class="col-12 col-lg-5 fv-row">
                <button
                  type="button"
                  class="btn btn-secondary"
                  @click="onAddOrder"
                >
                  + Add Order
                </button>
              </div>
            </div>
          </div>

          <!-- Order Form -->
          <div class="col-12">
            <div class="row mb-6">
              <!-- Tab List -->
              <div class="col-3">
                <ul
                  class="nav nav-tabs nav-pills flex-row border-0 flex-md-column me-5 mb-3 mb-md-0 fs-6 min-w-lg-200px"
                >
                  <template
                    v-for="(order, orderIndex) in form.orders"
                    :key="orderIndex"
                  >
                    <li
                      class="nav-item w-100 me-0 mb-md-2"
                      @click="activeTab = `order-${orderIndex}`"
                    >
                      <a
                        :class="[
                          activeTab === `order-${orderIndex}` ? 'active' : '',
                        ]"
                        class="nav-link w-100 btn btn-flex btn-active-light-primary"
                        data-bs-toggle="tab"
                      >
                        <span class="svg-icon fs-2"><svg>...</svg></span>
                        <span class="d-flex flex-column align-items-start">
                          <span class="fs-4 fw-bold"
                            >Order #{{ orderIndex + 1 }}</span
                          >
                          <span class="fs-7">{{
                            order.order_number ? order.order_number : "-"
                          }}</span>
                        </span>
                      </a>
                    </li>
                  </template>
                </ul>
              </div>

              <!-- Tab Content -->
              <div class="col-9">
                <template
                  v-for="(order, orderIndex) in form.orders"
                  :key="orderIndex"
                >
                  <div
                    v-if="activeTab === `order-${orderIndex}`"
                    class="card card-bordered"
                  >
                    <div class="card-body">
                      <div class="row">
                        <div class="col-12 mb-2">
                          <div class="row">
                            <label
                              class="col-12 col-md-3 col-form-label required fw-semibold fs-6 text-lg-end"
                              >Order Number</label
                            >
                            <div class="col-12 col-md-6 fv-row">
                              <input
                                type="text"
                                class="form-control mb-2"
                                placeholder="xxxx-xxxx-xxxx"
                                v-model="order.order_number"
                              />
                            </div>
                          </div>
                        </div>

                        <div class="col-12 mb-2">
                          <div class="row">
                            <label
                              class="col-12 col-md-3 col-form-label required fw-semibold fs-6 text-lg-end"
                              >Year</label
                            >
                            <div class="col-12 col-md-2 fv-row">
                              <input
                                type="number"
                                class="form-control mb-2"
                                placeholder="0"
                                v-model="order.time_year"
                              />
                            </div>
                          </div>
                        </div>

                        <div class="col-12 mb-2">
                          <div class="row">
                            <label
                              class="col-12 col-md-3 col-form-label required fw-semibold fs-6 text-lg-end"
                              >Month</label
                            >
                            <div class="col-12 col-md-2 fv-row">
                              <input
                                type="number"
                                class="form-control mb-2"
                                placeholder="0"
                                v-model="order.time_month"
                              />
                            </div>
                          </div>
                        </div>

                        <div class="col-12 mb-2">
                          <div class="row">
                            <label
                              class="col-12 col-md-3 col-form-label required fw-semibold fs-6 text-lg-end"
                              >Week</label
                            >
                            <div class="col-12 col-md-2 fv-row">
                              <input
                                type="number"
                                class="form-control mb-2"
                                placeholder="0"
                                v-model="order.time_week"
                              />
                            </div>
                          </div>
                        </div>

                        <div class="col-12 mb-2">
                          <div class="row">
                            <label
                              class="col-12 col-md-3 col-form-label required fw-semibold fs-6 text-lg-end"
                              >Priority</label
                            >
                            <div class="col-12 col-md-2 fv-row">
                              <input
                                type="number"
                                class="form-control mb-2"
                                placeholder="0"
                                v-model="order.priority"
                              />
                            </div>
                          </div>
                        </div>

                        <div class="col-12 mb-2">
                          <div class="row">
                            <label
                              class="col-12 col-md-3 col-form-label required fw-semibold fs-6 text-lg-end"
                              >Batch</label
                            >
                            <div class="col-12 col-md-2 fv-row">
                              <input
                                type="number"
                                class="form-control mb-2"
                                placeholder="0"
                                v-model="order.batch"
                              />
                            </div>
                          </div>
                        </div>

                        <div class="col-12 mb-2">
                          <div class="row">
                            <label
                              class="col-12 col-md-3 col-form-label required fw-semibold fs-6 text-lg-end"
                              >Material</label
                            >
                            <div class="col-12 col-md-6 fv-row">
                              <button
                                type="button"
                                class="btn btn-secondary"
                                @click="onAddMaterial(orderIndex)"
                              >
                                + Add Material
                              </button>
                            </div>
                          </div>
                        </div>

                        <div class="col-12 mb-2 mt-2">
                          <table class="table table-bordered">
                            <thead>
                              <tr class="bg-light-primary">
                                <th class="text-center w-50px">No.</th>
                                <th class="text-center">RM Number</th>
                                <th class="text-center w-150px">Lot</th>
                                <th class="text-center w-150px">
                                  Quantity Request
                                </th>
                                <th class="text-center w-50px"></th>
                              </tr>
                            </thead>
                            <tbody>
                              <template
                                v-for="(
                                  material, materialIndex
                                ) in order.materials"
                                :key="materialIndex"
                              >
                                <tr>
                                  <td class="text-center">
                                    {{ materialIndex + 1 }}
                                  </td>
                                  <td>
                                    <template v-if="material.rmid">
                                      {{ material.rmid }}
                                    </template>
                                    <template v-else>
                                      <button
                                        type="button"
                                        class="btn btn-light-primary"
                                        @click="onSearchMaterial(material)"
                                      >
                                        <i class="fas fa-search"></i> Search
                                        Material
                                      </button>
                                    </template>
                                  </td>
                                  <td>
                                    <input
                                      type="text"
                                      class="form form-control"
                                      v-model="material.lot"
                                      disabled
                                    />
                                  </td>
                                  <td>
                                    <input
                                      type="number"
                                      class="form form-control"
                                      v-model="material.quantity"
                                    />
                                  </td>
                                  <td>
                                    <template
                                      v-if="
                                        order.materials &&
                                        order.materials.length > 1
                                      "
                                    >
                                      <button
                                        class="btn btn-danger btn-sm btn-icon"
                                        @click="
                                          onRemoveMaterial(
                                            orderIndex,
                                            materialIndex
                                          )
                                        "
                                      >
                                        <i class="far fa-trash-alt"></i>
                                      </button>
                                    </template>
                                    <template v-else>
                                      <button
                                        class="btn btn-secondary btn-sm btn-icon"
                                        disabled
                                      >
                                        <i class="far fa-trash-alt"></i>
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
                    <div
                      v-if="form.orders && form.orders.length > 1"
                      class="card-footer p-3"
                    >
                      <button
                        type="button"
                        class="btn btn-danger btn-sm"
                        @click="onRemoveOrder(orderIndex)"
                      >
                        Remove Order
                      </button>
                    </div>
                  </div>
                </template>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="card-footer d-flex justify-content-end py-3 px-9">
        <a
          class="btn btn-light btn-active-light-primary me-2"
          @click="router.go(-1)"
        >
          Cancel
        </a>

        <button type="submit" ref="submitBtn" class="btn btn-primary">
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

  <RawMaterialListModal
    :show="showModal"
    @close-modal="onCloseModal"
    @select-material="onSelectMaterial"
  />
</template>
<script lang="ts">
import { defineComponent, type PropType, ref } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import * as Yup from "yup";
import { useRouter } from "vue-router";
import { useProductionOrderStore } from "@/services/production-order/ProductionOrderService";
import type {
  ProductionOrderForm,
  ProductionOrderFormOrderMaterial,
} from "@/services/production-order/type";
import RawMaterialListModal from "@/components/modals/RawMaterialListModal.vue";

export default defineComponent({
  name: "production-order-form",
  components: { RawMaterialListModal, ErrorMessage, Field, VForm },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    dataId: {
      type: String as PropType<string | string[]>,
      required: false,
      default: "",
    },
  },
  setup() {
    const router = useRouter();
    const productionOrderStore = useProductionOrderStore();
    const form = ref<ProductionOrderForm>({
      factory_name: "",
      factory_code: "",
      orders: [
        {
          order_number: "",
          materials: [
            {
              material_id: "",
              quantity: 0,
            },
          ],
        },
      ],
    });

    const submitBtn = ref<HTMLElement | null>(null);
    const activeTab = ref<string>("order-0");
    const showModal = ref<boolean>(false);
    const selectedMaterial = ref<ProductionOrderFormOrderMaterial>({});

    const formValidator = Yup.object().shape({
      factory_name: Yup.string().required().label("Factory Name"),
      factory_code: Yup.string().required().label("Factory Code"),
    });

    const onAddOrder = () => {
      if (form.value.orders) {
        form.value.orders.push({
          order_number: "",
          materials: [
            {
              material_id: "",
              quantity: 0,
            },
          ],
        });
      }
    };

    const onRemoveOrder = (index: number) => {
      if (form.value.orders) {
        form.value.orders.splice(index, 1);
      }
    };

    const onAddMaterial = (index: number) => {
      const material = form.value.orders?.[index]?.materials;
      if (material) {
        material.push({
          material_id: "",
          rmid: "",
          lot: "",
          quantity: 0,
        });
      }
    };

    const onRemoveMaterial = (orderIndex: number, materialIndex: number) => {
      const material = form.value.orders?.[orderIndex]?.materials;
      if (material) {
        material.splice(materialIndex, 1);
      }
    };

    const onSearchMaterial = (data) => {
      showModal.value = true;
      selectedMaterial.value = data;
    };

    const onCloseModal = () => {
      showModal.value = false;
    };

    const onSelectMaterial = (material) => {
      onCloseModal();

      selectedMaterial.value.material_id = material.material;
      selectedMaterial.value.rmid = material.raw_material_id;
      selectedMaterial.value.lot = material.lot;
    };

    const onSubmitForm = () => {};

    return {
      router,
      productionOrderStore,
      form,
      formValidator,
      submitBtn,
      activeTab,
      showModal,
      onAddOrder,
      onRemoveOrder,
      onAddMaterial,
      onRemoveMaterial,
      onSearchMaterial,
      onSelectMaterial,
      onCloseModal,
      onSubmitForm,
    };
  },
});
</script>
