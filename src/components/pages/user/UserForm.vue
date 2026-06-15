<template>
  <div :class="widgetClasses" class="card">
    <VForm
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="submitForm"
    >
      <div class="card-body p-9">
        <!-- Username (Add only) -->
        <div v-if="!isEdit" class="row mb-6">
          <label class="col-lg-4 col-form-label required fw-semibold fs-6">
            Username
          </label>
          <div class="col-lg-8 fv-row">
            <Field
              type="text"
              name="username"
              class="form-control"
              placeholder="Username"
              v-model="form.username"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="username" />
              </div>
            </div>
          </div>
        </div>

        <!-- Full Name -->
        <div class="row mb-6">
          <label class="col-lg-4 col-form-label fw-semibold fs-6">
            Full Name
          </label>
          <div class="col-lg-8 fv-row">
            <Field
              type="text"
              name="full_name"
              class="form-control"
              placeholder="Full name"
              v-model="form.full_name"
            />
          </div>
        </div>

        <!-- Email (Add only) -->
        <div v-if="!isEdit" class="row mb-6">
          <label class="col-lg-4 col-form-label fw-semibold fs-6">
            Email
          </label>
          <div class="col-lg-8 fv-row">
            <Field
              type="email"
              name="email"
              class="form-control"
              placeholder="Email address"
              v-model="form.email"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="email" />
              </div>
            </div>
          </div>
        </div>

        <!-- Phone Number -->
        <div class="row mb-6">
          <label class="col-lg-4 col-form-label fw-semibold fs-6">
            Phone Number
          </label>
          <div class="col-lg-8 fv-row">
            <Field
              type="text"
              name="phone_number"
              class="form-control"
              placeholder="Phone number"
              v-model="form.phone_number"
            />
          </div>
        </div>

        <!-- Password (Add only) -->
        <div v-if="!isEdit" class="row mb-6">
          <label class="col-lg-4 col-form-label required fw-semibold fs-6">
            Password
          </label>
          <div class="col-lg-8 fv-row">
            <Field
              type="password"
              name="password"
              class="form-control"
              placeholder="Password"
              v-model="form.password"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="password" />
              </div>
            </div>
          </div>
        </div>

        <!-- Confirm Password (Add only) -->
        <div v-if="!isEdit" class="row mb-6">
          <label class="col-lg-4 col-form-label required fw-semibold fs-6">
            Confirm Password
          </label>
          <div class="col-lg-8 fv-row">
            <Field
              type="password"
              name="password_confirmation"
              class="form-control"
              placeholder="Confirm password"
              v-model="form.password_confirmation"
            />
            <div class="fv-plugins-message-container">
              <div class="fv-help-block">
                <ErrorMessage name="password_confirmation" />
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
import { computed, defineComponent, onMounted, type PropType, ref } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import * as Yup from "yup";
import { useUserStore } from "@/services/user/UserService";
import type { UserForm } from "@/services/user/type";
import { push } from "notivue";
import { useRouter } from "vue-router";
import errorHandler from "@/services/ErrorService";

export default defineComponent({
  name: "user-form",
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
    const userStore = useUserStore();
    const submitBtn = ref<HTMLElement | null>(null);
    const id = props.dataId || null;
    const isEdit = computed(() => !!id);

    const form = ref<UserForm>({
      username: "",
      password: "",
      password_confirmation: "",
      full_name: "",
      email: "",
      phone_number: "",
    });

    const formValidator = computed(() =>
      isEdit.value
        ? Yup.object().shape({})
        : Yup.object().shape({
            username: Yup.string().required().label("Username"),
            email: Yup.string().email().nullable().label("Email"),
            password: Yup.string().required().min(8).label("Password"),
            password_confirmation: Yup.string()
              .required()
              .oneOf([Yup.ref("password")], "Passwords must match")
              .label("Confirm Password"),
          })
    );

    const getDetail = () => {
      if (id) {
        userStore
          .detailUser(id.toString())
          .then((response) => {
            const data = response.data.data;
            form.value.username = data.username ?? "";
            form.value.full_name = data.user_information?.full_name ?? "";
            form.value.email = data.user_information?.email ?? "";
            form.value.phone_number = data.user_information?.phone_number ?? "";
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          });
      }
    };

    const submitForm = () => {
      submitBtn.value?.setAttribute("data-kt-indicator", "on");

      const submittedData: UserForm = isEdit.value
        ? {
            username: form.value.username,
            full_name: form.value.full_name,
            phone_number: form.value.phone_number,
          }
        : {
            username: form.value.username,
            full_name: form.value.full_name,
            email: form.value.email,
            phone_number: form.value.phone_number,
            password: form.value.password,
            password_confirmation: form.value.password_confirmation,
          };

      const action = id
        ? userStore.updateUser(id.toString(), submittedData)
        : userStore.addUser(submittedData);

      const successMsg = id
        ? `${form.value.username} has been updated.`
        : "New user has been added.";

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

    return {
      router,
      form,
      formValidator,
      isEdit,
      submitBtn,
      submitForm,
    };
  },
});
</script>
