<template>
  <div class="card mb-7">
    <div class="card-header">
      <h3 class="card-title mb-0">
        <span>Basic Information</span>
      </h3>
    </div>
    <div class="card-body">
      <!-- Name -->
      <div class="row mb-6">
        <label
          class="col-md-3 col-form-label required fw-semibold fs-6 text-lg-end"
        >
          Name
        </label>
        <div class="col-md-6 fv-row">
          <Field
            type="text"
            name="name"
            class="form-control"
            placeholder="Material name"
            :value="modelValue.name"
            @input="onUpdateValue('name', $event.target.value)"
          />
          <div class="fv-plugins-message-container">
            <div class="fv-help-block">
              <ErrorMessage name="name" />
            </div>
          </div>
        </div>
      </div>

      <!-- Category -->
      <div class="row mb-6">
        <label
          class="col-md-3 col-form-label required fw-semibold fs-6 text-lg-end"
        >
          Category
        </label>
        <div class="col-md-6 fv-row">
          <Field name="material_category">
            <MaterialCategory
              :default-value="String(modelValue.material_category)"
              @set-material-category-value="
                (val) => onUpdateValue('material_category', val)
              "
            />
          </Field>
          <div class="fv-plugins-message-container">
            <div class="fv-help-block">
              <ErrorMessage name="material_category" />
            </div>
          </div>
        </div>
      </div>

      <!-- UOM -->
      <div class="row mb-6">
        <label
          class="col-md-3 col-form-label required fw-semibold fs-6 text-lg-end"
        >
          UOM
        </label>
        <div class="col-md-6 fv-row">
          <Field name="uom">
            <Uom
              :default-value="String(modelValue.uom)"
              @set-uom-value="(val) => onUpdateValue('uom', val)"
            />
          </Field>
          <div class="fv-plugins-message-container">
            <div class="fv-help-block">
              <ErrorMessage name="uom" />
            </div>
          </div>
        </div>
      </div>

      <!-- Type -->
      <div class="row mb-6">
        <label
          class="col-md-3 col-form-label required fw-semibold fs-6 text-lg-end"
        >
          Type
        </label>
        <div class="col-md-6 fv-row">
          <Field name="type">
            <MaterialType
              :default-value="modelValue.type"
              @set-material-type-value="(val) => onUpdateValue('type', val)"
            />
          </Field>
          <div class="fv-plugins-message-container">
            <div class="fv-help-block">
              <ErrorMessage name="type" />
            </div>
          </div>
        </div>
      </div>

      <!-- Warehouse Prefix Name (liquid type only) -->
      <template v-if="isLiquidType">
        <div class="row mb-6">
          <label class="col-md-3 col-form-label fw-semibold fs-6 text-lg-end">
            Warehouse Prefix Name
          </label>
          <div class="col-md-6 fv-row">
            <Field
              type="text"
              name="warehouse_prefix_name"
              class="form-control"
              placeholder="Ex: FM"
              :value="modelValue.warehouse_prefix_name"
              @input="
                onUpdateValue('warehouse_prefix_name', $event.target.value)
              "
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="warehouse_prefix_name" />
              </div>
            </div>
          </div>
        </div>
      </template>

      <!-- SKU Code -->
      <div class="row mb-6">
        <label
          class="col-md-3 col-form-label required fw-semibold fs-6 text-lg-end"
        >
          SKU Code
        </label>
        <div class="col-md-6 fv-row">
          <Field
            type="text"
            name="sku_code"
            class="form-control"
            placeholder="SKU Code"
            :value="modelValue.sku_code"
            @input="onUpdateValue('sku_code', $event.target.value)"
          />
          <div class="fv-plugins-message-container">
            <div class="fv-help-block">
              <ErrorMessage name="sku_code" />
            </div>
          </div>
        </div>
      </div>

      <!-- SKU Name -->
      <div class="row mb-6">
        <label
          class="col-md-3 col-form-label required fw-semibold fs-6 text-lg-end"
        >
          SKU Name
        </label>
        <div class="col-md-6 fv-row">
          <Field
            type="text"
            name="sku_name"
            class="form-control"
            placeholder="SKU Name"
            :value="modelValue.sku_name"
            @input="onUpdateValue('sku_name', $event.target.value)"
          />
          <div class="fv-plugins-message-container">
            <div class="fv-help-block">
              <ErrorMessage name="sku_name" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { computed, defineComponent, type PropType } from "vue";
import { ErrorMessage, Field } from "vee-validate";
import type { Material } from "@/services/material/type";
import MaterialCategory from "@/components/pages/material-category/MaterialCategoryDropdown.vue";
import Uom from "@/components/pages/uom/UomDropdown.vue";
import MaterialType from "@/components/pages/material-type/MaterialTypeDropdown.vue";

const LIQUID_TYPE = "2";

export default defineComponent({
  name: "material-basic-info-form",
  components: {
    ErrorMessage,
    Field,
    MaterialCategory,
    Uom,
    MaterialType,
  },
  props: {
    modelValue: {
      type: Object as PropType<Material>,
      required: true,
    },
  },
  emits: ["update:modelValue"],
  setup(props, { emit }) {
    const isLiquidType = computed(() => props.modelValue.type === LIQUID_TYPE);

    const onUpdateValue = (field: keyof Material, value: any) => {
      if (field === "type" && value !== LIQUID_TYPE) {
        emit("update:modelValue", {
          ...props.modelValue,
          type: value,
          warehouse_prefix_name: "",
        });
        return;
      }

      emit("update:modelValue", { ...props.modelValue, [field]: value });
    };

    return {
      isLiquidType,
      onUpdateValue,
    };
  },
});
</script>
