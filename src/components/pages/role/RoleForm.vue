<template>
  <div :class="widgetClasses" class="card">
    <VForm
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="submitForm"
    >
      <div class="card-body p-9">
        <div class="row mb-6">
          <label class="col-lg-4 col-form-label required fw-semibold fs-6"
            >Name</label
          >
          <div class="col-lg-8 fv-row">
            <Field
              type="text"
              name="name"
              class="form-control"
              placeholder="Role name"
              v-model="form.name"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="name" />
              </div>
            </div>
          </div>
        </div>

        <!-- Description -->
        <div class="row mb-6">
          <label class="col-lg-4 col-form-label fw-semibold fs-6"
            >Description</label
          >
          <div class="col-lg-8 fv-row">
            <textarea
              name="description"
              class="form-control"
              placeholder="Role description"
              rows="3"
              v-model="form.description"
            ></textarea>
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
          <span class="indicator-label">Save</span>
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
import { defineComponent, onMounted, type PropType, ref } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import * as Yup from "yup";
import { useRoleStore } from "@/services/role/RoleService";
import type { RoleForm } from "@/services/role/type";
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "role-form",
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
    const router = useRouter();
    const roleStore = useRoleStore();
    const submitBtn = ref<HTMLElement | null>(null);
    const id = props.dataId || null;

    const form = ref<RoleForm>({ name: "", description: "" });

    const formValidator = Yup.object().shape({
      name: Yup.string().required().label("Name"),
    });

    const getDetail = () => {
      if (id) {
        roleStore
          .detailRole(id.toString())
          .then((response) => {
            form.value = response.data.data;
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          });
      }
    };

    const submitForm = () => {
      submitBtn.value?.setAttribute("data-kt-indicator", "on");

      const action = id
        ? roleStore.updateRole(id.toString(), form.value)
        : roleStore.addRole(form.value);

      const successMsg = id
        ? `${form.value.name} has been updated.`
        : "New role has been added.";

      action
        .then(() => {
          push.success(successMsg);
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
      getDetail();
    });

    return { router, form, formValidator, submitBtn, submitForm };
  },
});
</script>
