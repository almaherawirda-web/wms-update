<template>
  <div :class="widgetClasses" class="card">
    <VForm
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="submitForm"
    >
      <div class="card-body p-9">
        <!-- Name -->
        <div class="row mb-6">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6">
            Name
          </label>
          <div class="col-lg-9 fv-row">
            <Field
              type="text"
              name="name"
              class="form-control"
              placeholder="Category name"
              v-model="form.name"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="name" />
              </div>
            </div>
          </div>
        </div>

        <!-- Code -->
        <div class="row mb-6">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6">
            Code
          </label>
          <div class="col-lg-9 fv-row">
            <Field
              type="text"
              name="code"
              class="form-control"
              placeholder="Code"
              v-model="form.code"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="code" />
              </div>
            </div>
          </div>
        </div>

        <!-- Color -->
        <div class="row mb-6">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6">
            Color
          </label>
          <div class="col-lg-9 fv-row">
            <div class="d-flex align-items-center gap-3">
              <el-color-picker
                v-model="form.color"
                :predefine="predefineColors"
              ></el-color-picker>
              <span>{{ form.color ?? "No color selected" }}</span>
            </div>
          </div>
        </div>

        <!-- Location checkbox -->
        <div class="row">
          <label class="col-lg-3 col-form-label required fw-semibold fs-6">
            Location
          </label>
          <div class="col-lg-9 fv-row">
            <template v-for="item in locationGroups" :key="item.uuid">
              <div class="card card-bordered mb-5">
                <div class="card-body">
                  <h5 class="card-title mb-5">{{ item.name ?? "" }}</h5>

                  <template v-for="level in item.level" :key="level.uuid">
                    <div class="border p-5 rounded border-dashed mb-3">
                      <label class="text-muted mb-2">{{ level.name }}</label>
                      <div class="d-flex gap-3">
                        <div
                          v-for="position in level.position"
                          :key="position.uuid"
                          class="form-check"
                        >
                          <input
                            class="form-check-input"
                            type="checkbox"
                            :id="position.uuid"
                            :value="position.uuid"
                            v-model="selectedPositions"
                          />
                          <label class="form-check-label" :for="position.uuid">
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
</template>
<script lang="ts">
import { computed, defineComponent, onMounted, type PropType, ref } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import * as Yup from "yup";
import type { MaterialCategoryForm } from "@/services/material-category/type";
import { useMaterialCategoryStore } from "@/services/material-category/MaterialCategoryService";
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";
import { useLocationStore } from "@/services/location/LocationService";
import type { Location } from "@/services/location/type";

export default defineComponent({
  name: "material-category-form",
  components: { ErrorMessage, Field, VForm },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    dataId: {
      type: String as PropType<string | string[]>,
      required: false,
      default: "",
    },
  },
  setup(props) {
    // Composable
    const router = useRouter();
    const materialCategoryStore = useMaterialCategoryStore();
    const locationStore = useLocationStore();

    // State
    const id = props.dataId || null;
    const submitBtn = ref<HTMLElement | null>(null);
    const form = ref<MaterialCategoryForm>({
      name: "",
      code: "",
      color: "",
      location_positions: [],
    });
    const locations = ref<Location[]>([]);
    const locationGroups = computed(() => locations.value);
    const selectedPositions = ref<string[]>([]);
    const predefineColors = [
      "#ff4500",
      "#ff8c00",
      "#ffd700",
      "#90ee90",
      "#00ced1",
      "#1e90ff",
      "#c71585",
      "#c7158577",
    ];

    // Validation
    const formValidator = Yup.object().shape({
      name: Yup.string().required().label("Category Name"),
      code: Yup.string().required().label("Code"),
    });

    const getDetail = () => {
      if (id) {
        materialCategoryStore
          .detailMaterialCategory(id.toString())
          .then((response) => {
            form.value = response.data.data;
            selectedPositions.value = response.data.data.location_positions;
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          });
      }
    };

    const getLocation = () => {
      locationStore
        .fetchLocation(
          { q: "" },
          {
            page: 1,
            length: 100,
            sort: "asc",
            sortColumn: "id",
            search: undefined,
          }
        )
        .then((response) => {
          locations.value = response.data.data.records;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const submitForm = () => {
      submitBtn.value?.setAttribute("data-kt-indicator", "on");

      const submittedData = {
        ...form.value,
        location_positions: selectedPositions.value,
      };

      const action = id
        ? materialCategoryStore.updateMaterialCategory(id, submittedData)
        : materialCategoryStore.addMaterialCategory(submittedData);

      const msg = id
        ? `${form.value.name} has been updated.`
        : "New Category has been added.";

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
        });
    };

    onMounted(() => {
      getLocation();
      getDetail();
    });

    return {
      router,
      form,
      formValidator,
      locationGroups,
      selectedPositions,
      submitBtn,
      predefineColors,
      submitForm,
    };
  },
});
</script>
