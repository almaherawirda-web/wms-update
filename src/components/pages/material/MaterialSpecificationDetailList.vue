<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <!-- List -->
      <div class="row mb-10">
        <div class="col-4 fw-bolder">Specification Name</div>
        <div class="col-2 fw-bolder">Operation</div>
        <div class="col-2 fw-bolder">Standard Value</div>
        <div class="col-2 fw-bolder">Is Mandatory?</div>
        <div class="col-2 fw-bolder">Status</div>
      </div>
      <div v-for="item in msd" :key="item.uuid" class="row mb-6">
        <div class="col-4">
          <input
            disabled
            type="text"
            class="form-control"
            placeholder="Specification"
            :value="getMaterialSpecificationName(item.material_specification)"
          />
        </div>
        <div class="col-2">
          {{ item.operation }}
        </div>
        <div class="col-2">
          <template
            v-if="
              typeof item.material_specification === 'object' &&
              item.material_specification.operation === 'CASE'
            "
          >
            <span class="d-flex pt-3">{{ item.standard_value_min }}</span>
          </template>
          <template v-else>
            <div class="d-flex pt-3">
              <span>{{ item.standard_value_min }}</span>
              <template v-if="item.standard_value_max">
                <span>&nbsp;-&nbsp;</span>
                <span>{{ item.standard_value_max }}</span>
              </template>
            </div>
          </template>
        </div>
        <div class="col-2 d-flex pt-2">
          <div
            class="form-check form-switch form-check-custom form-check-solid me-5"
          >
            <input
              class="form-check-input"
              type="checkbox"
              :value="item.uuid"
              :checked="item.is_mandatory"
              @click="onChangeMandatory"
            />
          </div>
        </div>
        <div class="col-2 d-flex pt-2">
          <div
            class="form-check form-switch form-check-custom form-check-solid me-5"
          >
            <input
              class="form-check-input"
              type="checkbox"
              :value="item.uuid"
              :checked="item.is_active"
              @click="onChangeStatus"
            />
          </div>
        </div>
      </div>

      <!-- Add new -->
      <a
        v-if="!isNewMsd"
        class="btn btn-primary btn-sm"
        @click="isNewMsd = true"
      >
        New Specification
      </a>
      <div v-else class="row">
        <hr class="col-12 border-dashed my-5" />
        <div class="col-8">
          <div class="d-flex flex-column gap-3">
            <span class="mt-3 fw-bolder">Select Spec</span>

            <Field name="group" tabindex="1" v-slot="{ field }">
              <Multiselect
                v-model="materialSpecificationList.value"
                :options="materialSpecificationList.options"
                :searchable="true"
                :canClear="false"
                placeholder="Select Specification"
                @search-change="searchMaterialSpecificationList"
                @input="field.onChange"
                @blur="field.onBlur"
              ></Multiselect>
            </Field>

            <template v-if="materialSpecificationList.value">
              <span class="mt-3 fw-bolder">Standard Value</span>
              <div class="d-flex gap-3">
                <template v-if="optionAnswer">
                  <select class="form-select" v-model="standardValueMin">
                    <option value="">-- Select Condition --</option>
                    <option value="NEGATIVE">NEGATIVE</option>
                    <option value="POSITIVE">POSITIVE</option>
                  </select>
                </template>
                <template v-else>
                  <input
                    type="number"
                    class="form-control w-50"
                    v-model="standardValueMin"
                    placeholder="Min"
                  />

                  <input
                    type="number"
                    v-if="doubleInput"
                    class="form-control w-50"
                    v-model="standardValueMax"
                    placeholder="Max"
                  />
                </template>
              </div>
            </template>

            <template
              v-if="
                materialSpecificationList.value && !optionAnswer && !doubleInput
              "
            >
              <span class="mt-3 fw-bolder">Operation</span>

              <div class="d-flex gap-3">
                <select class="form-control" v-model="operation">
                  <option value="">-- Select Operation --</option>
                  <option value="GREATER_THAN">GREATER_THAN</option>
                  <option value="LOWER_THAN">LOWER_THAN</option>
                </select>

                <input
                  disabled
                  type="text"
                  class="form-control w-50"
                  v-model="operationSymbol"
                  placeholder="Operation Symbol"
                />
              </div>
            </template>

            <div class="d-flex gap-3 mt-5">
              <button class="btn btn-secondary" @click="isNewMsd = false">
                <i class="fas fa-times fs-3"></i> Cancel
              </button>
              <button class="btn btn-primary" @click.prevent="onCreate()">
                <KTIcon icon-name="check" icon-class="fs-3" /> Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import {
  defineComponent,
  onMounted,
  type PropType,
  ref,
  watch,
  watchEffect,
} from "vue";
import { useMaterialSpecificationDetailStore } from "@/services/material-specification-detail/MaterialSpecificationDetailService";
import errorHandler from "@/services/ErrorService";
import type { MaterialSpecificationDetailProperties } from "@/services/material-specification-detail/type";
import { push } from "notivue";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";
import { useMaterialSpecificationStore } from "@/services/material-specification/MaterialSpecificationService";
import type { Options } from "@/core/types";
import DropdownList from "@/utils/DropdownList";
import { Field } from "vee-validate";
import Multiselect from "@vueform/multiselect";
import type { DropdownListType } from "@/services/TypeService";
import type { MaterialSpecification } from "@/services/material-specification/type";

export default defineComponent({
  name: "material-specification-detail-list",
  components: { Field, KTIcon, Multiselect },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    dataId: {
      type: String as PropType<string | string[]>,
      required: false,
      default: "",
    },
  },
  setup(props) {
    const msdStore = useMaterialSpecificationDetailStore();
    const msd = ref<MaterialSpecificationDetailProperties[]>([]);
    const isNewMsd = ref(false);
    const newMsd = ref<MaterialSpecificationDetailProperties>({
      material_specification: "",
    });
    const standardValueMin = ref<string>("");
    const standardValueMax = ref<string>("");
    const optionAnswer = ref<boolean>(false);
    const doubleInput = ref<boolean>(false);
    const operation = ref<string>("");
    const operationSymbol = ref<string>("");

    const fetchMsd = () => {
      msdStore
        .getMsd(props.dataId)
        .then((response) => {
          msd.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const getMsd = () => {
      standardValueMin.value = "";
      standardValueMax.value = "";
      operation.value = "";
      operationSymbol.value = "";

      msdStore
        .getMsdDetail(props.dataId, materialSpecificationList.value.value)
        .then((response) => {
          const data = response.data.data;

          optionAnswer.value = !!(data && data.operation === "CASE");
          doubleInput.value = !!(data && data.operation === "-");
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    // fetch material specification
    const materialSpecificationList = ref<DropdownListType>({
      value: "",
      options: [],
    });
    const materialSpecificationStore = useMaterialSpecificationStore();
    const materialSpecificationSearch = ref("");
    const optionMaterialSpecifications = ref<Options>({
      page: 1,
      length: 10,
      sort: "asc",
      sortColumn: "name",
      search: undefined,
      isActive: true,
    });
    const fetchMaterialSpecification = () => {
      materialSpecificationStore
        .fetchMaterialSpecification(
          {
            q: materialSpecificationSearch.value,
          },
          optionMaterialSpecifications.value
        )
        .then((response) => {
          materialSpecificationList.value.options = DropdownList(
            response.data.data.records
          );
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };
    const searchMaterialSpecificationList = (query) => {
      materialSpecificationSearch.value = query;
    };

    const onCreate = () => {
      const submittedData = {
        material_specification_id: materialSpecificationList.value.value,
        standard_value_min: standardValueMin.value,
        standard_value_max: standardValueMax.value,
        operation: operation.value,
        operation_symbol: operationSymbol.value,
      };

      msdStore
        .addMsd(props.dataId.toString(), submittedData)
        .then(() => {
          push.success("New Specification has been added.");
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          isNewMsd.value = false;
          materialSpecificationList.value.value = "";
          fetchMsd();
        });
    };

    const onChangeStatus = (event) => {
      const uuid = event.target.value;
      const status = event.target.checked;

      msdStore
        .updateStatusMsd(props.dataId.toString(), uuid, status)
        .then((response) => {
          push.success(response.data?.message);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const getMaterialSpecificationName = (
      data: string | MaterialSpecification
    ) => {
      return typeof data === "object" ? data.name : "";
    };

    const onChangeMandatory = (event) => {
      const uuid = event.target.value;
      const status = event.target.checked;

      msdStore
        .updateMandatoryMsd(props.dataId.toString(), uuid, status)
        .then((response) => {
          push.success(response.data?.message);
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    onMounted(() => {
      fetchMsd();
    });

    watch(
      () => materialSpecificationList.value.value,
      () => {
        getMsd();
      },
      { immediate: true }
    );

    watch(
      () => operation.value,
      () => {
        if (operation.value === "GREATER_THAN") {
          operationSymbol.value = ">";
        } else if (operation.value === "LOWER_THAN") {
          operationSymbol.value = "<";
        } else {
          operationSymbol.value = "";
        }
      },
      { immediate: true }
    );

    watchEffect(fetchMaterialSpecification);

    return {
      msd,
      isNewMsd,
      newMsd,
      materialSpecificationList,
      standardValueMin,
      standardValueMax,
      optionAnswer,
      doubleInput,
      operation,
      operationSymbol,
      searchMaterialSpecificationList,
      getMaterialSpecificationName,
      onCreate,
      onChangeStatus,
      onChangeMandatory,
    };
  },
});
</script>
