<template>
  <div class="w-lg-500px p-2">
    <VForm
      class="form w-100"
      @submit="onSubmitLogin"
      :validation-schema="login"
    >
      <div class="text-center mb-10">
        <h1 class="text-gray-900 mb-3 fs-2tx">
          Full Information Warehouse Management System
        </h1>
      </div>

      <div class="fv-row mb-5">
        <label class="form-label fs-6 fw-bold text-gray-900">Username</label>

        <Field
          class="form-control form-control-lg form-control-solid"
          type="text"
          name="username"
          autocomplete="off"
          placeholder="username"
          autofocus="autofocus"
        />

        <div class="fv-plugins-message-container">
          <div class="fv-help-block">
            <ErrorMessage name="username" />
          </div>
        </div>
      </div>

      <div class="fv-row mb-10">
        <div class="d-flex flex-stack mb-2">
          <label class="form-label fw-bold text-gray-900 fs-6 mb-0">
            Password
          </label>
        </div>

        <Field
          class="form-control form-control-lg form-control-solid"
          type="password"
          name="password"
          autocomplete="off"
          placeholder="********"
        />

        <div class="fv-plugins-message-container">
          <div class="fv-help-block">
            <ErrorMessage name="password" />
          </div>
        </div>
      </div>

      <div class="text-center">
        <button
          type="submit"
          ref="submitButton"
          id="kt_sign_in_submit"
          class="btn btn-lg btn-primary w-100 mb-5"
        >
          <span class="indicator-label"> Login </span>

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
import { defineComponent, ref } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import { useAuthStore } from "@/stores/auth";
import Swal from "sweetalert2/dist/sweetalert2.js";
import * as Yup from "yup";
import type { LoginCredentials } from "@/stores/types/auth";

export default defineComponent({
  name: "user-login",
  components: {
    Field,
    VForm,
    ErrorMessage,
  },
  setup() {
    const store = useAuthStore();
    const submitButton = ref<HTMLButtonElement | null>(null);
    const login = Yup.object().shape({
      username: Yup.string().required().label("Username"),
      password: Yup.string().min(4).required().label("Password"),
    });

    const onSubmitLogin = async (values: any) => {
      values = values as LoginCredentials;
      store.logout();

      if (submitButton.value) {
        // eslint-disable-next-line
        submitButton.value!.disabled = true;
        submitButton.value.setAttribute("data-kt-indicator", "on");
      }

      await store.login(values);
      const errorMessages = Object.values(store.errors);
      if (errorMessages.length === 0) {
        await store.me();

        setTimeout(() => {
          Swal.fire({
            text: "You have successfully logged in!",
            icon: "success",
            buttonsStyling: false,
            confirmButtonText: "Ok, got it!",
            heightAuto: false,
            customClass: {
              confirmButton: "btn fw-semibold btn-light-primary",
            },
          }).then(() => {
            const storedUser = store.getUserInformation();
            if (storedUser) {
              const userInformation = JSON.parse(storedUser);
              document.location = getRedirectPath(userInformation.role);
            }

            submitButton.value?.removeAttribute("data-kt-indicator");
            submitButton.value!.disabled = false;
          });
        }, 2000);
      } else {
        Swal.fire({
          text: (errorMessages[1] ??
            "Login failed. Please try again.") as string,
          icon: "error",
          buttonsStyling: false,
          confirmButtonText: "Try again!",
          heightAuto: false,
          customClass: {
            confirmButton: "btn fw-semibold btn-light-danger",
          },
        }).then(() => {
          store.errors = {};
        });

        submitButton.value?.removeAttribute("data-kt-indicator");
        submitButton.value!.disabled = false;
      }
    };

    const getRedirectPath = (role: string): string => {
      const roleRoutes: Record<string, string> = {
        root: "/dashboard",
        admin: "/dashboard",
        sales: "/dashboard",
        ppic: "/dashboard",
        factory_spv: "/dashboard",
        factory_ppic: "/dashboard",
        factory_finished_goods_quality_check: "/dashboard",
        factory_forklift: "/forklift-operation",
        factory_psa: "/psa-operation/monitoring",
        factory_palletizer: "/palletizer-operation",
        factory_loading: "/dispatch-input",
      };
      return roleRoutes[role] ?? "/receiving-input";
    };

    return {
      onSubmitLogin,
      login,
      submitButton,
    };
  },
});
</script>
