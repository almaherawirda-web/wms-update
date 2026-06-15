<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row">
        <div class="col-12">
          <div class="row mb-6">
            <label
              class="col-12 col-md-3 col-form-label required fw-semibold fs-6"
            >
              Company
            </label>
            <div class="col-12 col-md-9 fv-row">
              <CustomerCompanyDropdown
                :disabled="loading"
                @set-customer-company-value="onSetCustomerCompanyValue"
              />
            </div>
          </div>

          <div class="row mb-6">
            <label
              class="col-12 col-md-3 col-form-label required fw-semibold fs-6"
            >
              Request Type
            </label>
            <div class="col-12 col-md-9 fv-row">
              <select
                :disabled="loading"
                class="form-control"
                v-model="orderForm.request_type"
              >
                <option value="pallet">Pallet</option>
                <option value="carton">Carton</option>
              </select>
            </div>
          </div>

          <div class="row mb-6">
            <label
              class="col-12 col-md-3 col-form-label required fw-semibold fs-6"
            >
              Date
            </label>
            <div class="col-12 col-md-3 fv-row">
              <Field name="estimated_arrival_time" class="d-block">
                <el-date-picker
                  type="date"
                  v-model="orderForm.request_date"
                  :disabled="loading"
                >
                </el-date-picker>
              </Field>
            </div>
          </div>

          <div class="mb-6">
            <div class="hover-scroll-x">
              <div class="d-grid">
                <ul class="nav nav-tabs flex-nowrap text-nowrap">
                  <template
                    v-for="(item, index) in orderForm.items"
                    :key="index"
                  >
                    <li class="nav-item">
                      <a
                        :class="[index === 0 ? 'active' : '']"
                        class="nav-link btn btn-active-light btn-color-gray-600 btn-active-color-primary rounded-bottom-0 p-5"
                        data-bs-toggle="tab"
                        :href="`#kt_tab_pane_${index}`"
                        >Location #{{ index + 1 }}</a
                      >
                    </li>
                  </template>
                  <li class="nav-item">
                    <button
                      type="button"
                      class="btn btn-secondary btn-icon btn-sm ms-4 mt-2"
                      @click="onAddItem"
                      :disabled="loading"
                    >
                      <i class="fas fa-plus"></i>
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            <div
              class="tab-content border rounded-bottom p-5"
              id="myTabContent"
            >
              <template v-for="(item, index) in orderForm.items" :key="index">
                <div
                  :class="[index === 0 ? 'show active' : '']"
                  class="tab-pane fade"
                  :id="`kt_tab_pane_${index}`"
                  role="tabpanel"
                >
                  <div class="row mb-6">
                    <label
                      class="col-12 col-md-3 col-form-label required fw-semibold fs-6"
                    >
                      Location
                    </label>
                    <div class="col-12 col-md-9 fv-row">
                      <input
                        type="text"
                        class="form-control"
                        placeholder="Destination Location"
                        v-model="item.location"
                      />
                    </div>
                  </div>

                  <table class="table table-bordered mt-10">
                    <thead>
                      <tr class="bg-light-primary">
                        <th class="text-center w-50px">No.</th>
                        <th class="text-center w-50">SKU</th>
                        <th class="text-center">Quantity Request</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      <template
                        v-for="(material, indexMaterial) in item.materials"
                        :key="indexMaterial"
                      >
                        <tr>
                          <td class="text-center align-middle">
                            {{ indexMaterial + 1 }}
                          </td>
                          <td>
                            <MaterialDropdown
                              :disabled="loading"
                              :category="`FG`"
                              @set-material-value="
                                (uuid) => onSetMaterialValue(uuid, material)
                              "
                            />
                          </td>
                          <td>
                            <input
                              type="number"
                              class="form-control"
                              v-model="material.quantity_request"
                              v-maska="'##########'"
                              :disabled="loading"
                              @change="onChangeLocationQty(item)"
                            />
                          </td>
                          <td class="w-50px">
                            <button
                              :disabled="loading"
                              type="button"
                              class="btn btn-icon btn-danger"
                              @click="
                                onRemoveMaterial(indexMaterial, item.materials)
                              "
                            >
                              <i class="fas fa-trash"></i>
                            </button>
                          </td>
                        </tr>
                      </template>
                      <tr>
                        <td colspan="4" class="text-end">
                          <button
                            type="button"
                            class="btn btn-primary"
                            @click="onAddMaterial(item)"
                            :disabled="loading"
                          >
                            <i class="fas fa-plus"></i> Add SKU
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="card-footer d-flex justify-content-end py-3 px-9">
      <button
        class="btn btn-light btn-active-light-primary me-2"
        @click="router.go(-1)"
        :disabled="loading"
      >
        Cancel
      </button>

      <button
        :disabled="loading"
        type="button"
        class="btn btn-primary"
        @click="onSubmitForm()"
      >
        {{ loading ? "Please wait..." : "Save" }}
        <div v-if="loading" class="spinner-border spinner-border-sm" />
      </button>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, type PropType, ref } from "vue";
import { Field } from "vee-validate";
import { useRouter } from "vue-router";
import type { CustomerDeliveryOrderForm } from "@/services/customer-delivery-order/type";
import MaterialDropdown from "@/components/pages/material/MaterialDropdown.vue";
import { push } from "notivue";
import errorHandler from "@/services/ErrorService";
import { useCustomerDeliveryOrderStore } from "@/services/customer-delivery-order/CustomerDeliveryOrderService";
import CustomerCompanyDropdown from "@/components/pages/customer-company/CustomerCompanyDropdown.vue";

export default defineComponent({
  name: "customer-delivery-order-form",
  components: {
    CustomerCompanyDropdown,
    MaterialDropdown,
    Field,
  },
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
    const loading = ref<boolean>(false);
    const customerDeliveryOrderStore = useCustomerDeliveryOrderStore();
    const selectedSku = ref<string>("");
    const activeLocationTab = ref<string>("tab-0");
    const orderForm = ref<CustomerDeliveryOrderForm>({
      company: "",
      request_type: "pallet",
      request_date: "",
      items: [
        {
          location: "",
          quantity_request: 0,
          materials: [{ sku: "", quantity_request: 0 }],
        },
      ],
    });

    const submitBtn = ref<HTMLElement | null>(null);

    const onSetCustomerCompanyValue = (val) => {
      orderForm.value.company = val;
    };

    const onSetMaterialValue = (uuid, material) => {
      material.sku = uuid;
    };

    const onAddItem = () => {
      push.info("Available soon!");
      // orderForm.value.items.push({
      //   location: "",
      //   quantity_request: 0,
      //   materials: [{ sku: "", quantity_request: 0 }],
      // });
    };

    const onRemoveItem = (index: number) => {
      orderForm.value.items.splice(index, 1);
    };

    const onAddMaterial = (location) => {
      if (location.materials) {
        location.materials.push({
          sku: "",
          quantity_request: 0,
        });
      }
    };

    const onRemoveMaterial = (index: number, materials) => {
      if (materials) {
        materials.splice(index, 1);
      }
    };

    const onChangeLocationQty = (location) => {
      if (location.materials) {
        let total = 0;
        for (const material of location.materials) {
          total = total + material.quantity_request;
        }

        location.quantity_request = total;
      }
    };

    const onSubmitForm = () => {
      const submittedData = {
        company: orderForm.value.company,
        request_type: orderForm.value.request_type,
        request_date: orderForm.value.request_date,
        items: orderForm.value.items,
      };

      loading.value = true;

      customerDeliveryOrderStore
        .addOrder(submittedData)
        .then(() => {
          push.success("New Order has been added.");
          router.go(-1);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    return {
      router,
      loading,
      orderForm,
      submitBtn,
      selectedSku,
      activeLocationTab,
      onSetCustomerCompanyValue,
      onSetMaterialValue,
      onAddItem,
      onRemoveItem,
      onAddMaterial,
      onRemoveMaterial,
      onChangeLocationQty,
      onSubmitForm,
    };
  },
});
</script>
