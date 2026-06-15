<template>
  <div :class="widgetClasses" class="card">
    <VForm
      id="company-form"
      class="form"
      novalidate
      :validation-schema="formValidator"
      @submit="onSubmit()"
    >
      <div class="card-body p-9">
        <div class="row">
          <!-- App Logo Upload -->
          <div class="col-12 mb-5">
            <div class="row">
              <label class="col-lg-3 col-form-label required fw-semibold fs-6">
                App Logo
              </label>
              <div class="col-lg-9 fv-row">
                <!-- Preview -->
                <div v-if="logoPreview || form.app_logo" class="mb-3">
                  <img
                    :src="logoPreview || form.app_logo"
                    alt="Logo Preview"
                    class="h-60px"
                    style="object-fit: contain"
                  />
                </div>

                <!-- Upload Area -->
                <div
                  class="upload-area border border-dashed border-gray-300 rounded p-4 text-center cursor-pointer position-relative"
                  :class="{ 'border-primary': isDraggingLogo }"
                  @click="triggerLogoInput"
                  @dragover.prevent="isDraggingLogo = true"
                  @dragleave.prevent="isDraggingLogo = false"
                  @drop.prevent="onDropLogo"
                >
                  <input
                    ref="logoInput"
                    type="file"
                    accept="image/*"
                    class="d-none"
                    @change="onLogoFileChange"
                  />
                  <i class="bi bi-cloud-upload fs-2 text-muted"></i>
                  <p class="text-muted mb-0 mt-1 fs-7">
                    Click or drag & drop your logo here
                  </p>
                  <p class="text-muted mb-0 fs-8">
                    Recommended: PNG, SVG (max 2MB)
                  </p>
                </div>

                <!-- Hidden field to carry the stored path for validation -->
                <Field type="hidden" name="app_logo" v-model="form.app_logo" />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="app_logo" />
                  </div>
                </div>
                <div v-if="uploadingLogo" class="mt-2 text-primary fs-7">
                  <span class="spinner-border spinner-border-sm me-1"></span>
                  Uploading logo...
                </div>
              </div>
            </div>
          </div>

          <!-- App Favicon Upload -->
          <div class="col-12">
            <div class="row">
              <label class="col-lg-3 col-form-label required fw-semibold fs-6">
                App Favicon
              </label>
              <div class="col-lg-9 fv-row">
                <!-- Preview -->
                <div v-if="faviconPreview || form.app_favicon" class="mb-3">
                  <img
                    :src="faviconPreview || form.app_favicon"
                    alt="Favicon Preview"
                    class="h-30px w-30px"
                    style="object-fit: contain"
                  />
                </div>

                <!-- Upload Area -->
                <div
                  class="upload-area border border-dashed border-gray-300 rounded p-4 text-center cursor-pointer position-relative"
                  :class="{ 'border-primary': isDraggingFavicon }"
                  @click="triggerFaviconInput"
                  @dragover.prevent="isDraggingFavicon = true"
                  @dragleave.prevent="isDraggingFavicon = false"
                  @drop.prevent="onDropFavicon"
                >
                  <input
                    ref="faviconInput"
                    type="file"
                    accept="image/x-icon,image/png,image/svg+xml"
                    class="d-none"
                    @change="onFaviconFileChange"
                  />
                  <i class="bi bi-cloud-upload fs-2 text-muted"></i>
                  <p class="text-muted mb-0 mt-1 fs-7">
                    Click or drag & drop your favicon here
                  </p>
                  <p class="text-muted mb-0 fs-8">
                    Recommended: ICO, PNG 32x32 (max 1MB)
                  </p>
                </div>

                <!-- Hidden field to carry the stored path for validation -->
                <Field
                  type="hidden"
                  name="app_favicon"
                  v-model="form.app_favicon"
                />
                <div class="fv-plugins-message-container">
                  <div class="fv-help-block">
                    <ErrorMessage name="app_favicon" />
                  </div>
                </div>
                <div v-if="uploadingFavicon" class="mt-2 text-primary fs-7">
                  <span class="spinner-border spinner-border-sm me-1"></span>
                  Uploading favicon...
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="card-footer d-flex justify-content-end py-3 px-9">
        <button type="submit" ref="submitBtn" class="btn btn-primary">
          <span class="indicator-label"> Update </span>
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
import { defineComponent, onMounted, ref } from "vue";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import { useWebSettingStore } from "@/services/web-setting/WebSettingService";
import type { WebSettingForm } from "@/services/web-setting/type";
import * as Yup from "yup";
import errorHandler from "@/services/ErrorService";
import { push } from "notivue";
import axios from "axios";

export default defineComponent({
  name: "web-setting-form-appearance",
  components: { ErrorMessage, Field, VForm },
  props: {
    widgetClasses: { type: String, required: false, default: "" },
  },
  setup() {
    const webSettingStore = useWebSettingStore();
    const loading = ref<boolean>(false);
    const form = ref<WebSettingForm>({
      app_name: "",
      app_description: "",
      app_logo: "",
      app_favicon: "",
    });
    const submitBtn = ref<HTMLElement | null>(null);

    // File input refs
    const logoInput = ref<HTMLInputElement | null>(null);
    const faviconInput = ref<HTMLInputElement | null>(null);

    // Preview URLs (blob URLs for instant preview before upload completes)
    const logoPreview = ref<string>("");
    const faviconPreview = ref<string>("");

    // Upload states
    const uploadingLogo = ref<boolean>(false);
    const uploadingFavicon = ref<boolean>(false);

    // Drag states
    const isDraggingLogo = ref<boolean>(false);
    const isDraggingFavicon = ref<boolean>(false);

    const formValidator = Yup.object().shape({
      app_logo: Yup.string().required().label("App Logo"),
      app_favicon: Yup.string().required().label("App Favicon"),
    });

    // ─── Upload helper ─────────────────────────────────────────────────────────
    const uploadFile = async (file: File): Promise<string> => {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_path", "/public/media/logos/");

      // Adjust the endpoint to your backend's file-upload route
      const response = await axios.post("/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // Expect the server to return the stored path, e.g.:
      // { data: { path: "/public/media/logos/my-logo.png" } }
      return response.data.data.path as string;
    };

    // ─── Logo handlers ──────────────────────────────────────────────────────────
    const triggerLogoInput = () => logoInput.value?.click();

    const handleLogoFile = async (file: File) => {
      if (!file.type.startsWith("image/")) {
        push.error("Please upload a valid image file.");
        return;
      }
      // Instant local preview
      logoPreview.value = URL.createObjectURL(file);
      uploadingLogo.value = true;
      try {
        form.value.app_logo = await uploadFile(file);
        push.success("Logo uploaded successfully.");
      } catch (error: any) {
        errorHandler(error.response?.data?.message ?? "Logo upload failed.");
        logoPreview.value = "";
      } finally {
        uploadingLogo.value = false;
      }
    };

    const onLogoFileChange = (event: Event) => {
      const file = (event.target as HTMLInputElement).files?.[0];
      if (file) handleLogoFile(file);
    };

    const onDropLogo = (event: DragEvent) => {
      isDraggingLogo.value = false;
      const file = event.dataTransfer?.files?.[0];
      if (file) handleLogoFile(file);
    };

    // ─── Favicon handlers ───────────────────────────────────────────────────────
    const triggerFaviconInput = () => faviconInput.value?.click();

    const handleFaviconFile = async (file: File) => {
      const allowed = ["image/x-icon", "image/png", "image/svg+xml"];
      if (!allowed.includes(file.type)) {
        push.error("Please upload a valid favicon (ICO, PNG, or SVG).");
        return;
      }
      faviconPreview.value = URL.createObjectURL(file);
      uploadingFavicon.value = true;
      try {
        form.value.app_favicon = await uploadFile(file);
        push.success("Favicon uploaded successfully.");
      } catch (error: any) {
        errorHandler(error.response?.data?.message ?? "Favicon upload failed.");
        faviconPreview.value = "";
      } finally {
        uploadingFavicon.value = false;
      }
    };

    const onFaviconFileChange = (event: Event) => {
      const file = (event.target as HTMLInputElement).files?.[0];
      if (file) handleFaviconFile(file);
    };

    const onDropFavicon = (event: DragEvent) => {
      isDraggingFavicon.value = false;
      const file = event.dataTransfer?.files?.[0];
      if (file) handleFaviconFile(file);
    };

    // ─── Form ───────────────────────────────────────────────────────────────────
    const getDetail = () => {
      webSettingStore
        .detailAppearance()
        .then((response) => {
          form.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    const onSubmit = () => {
      if (submitBtn.value) {
        submitBtn.value.setAttribute("data-kt-indicator", "on");

        webSettingStore
          .updateSetting(form.value)
          .then(() => {
            push.success("Data has been updated.");
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          })
          .finally(() => {
            submitBtn.value?.removeAttribute("data-kt-indicator");
          });
      }
    };

    onMounted(() => {
      getDetail();
    });

    return {
      loading,
      form,
      formValidator,
      submitBtn,
      logoInput,
      faviconInput,
      logoPreview,
      faviconPreview,
      uploadingLogo,
      uploadingFavicon,
      isDraggingLogo,
      isDraggingFavicon,
      triggerLogoInput,
      triggerFaviconInput,
      onLogoFileChange,
      onFaviconFileChange,
      onDropLogo,
      onDropFavicon,
      onSubmit,
    };
  },
});
</script>

<style scoped>
.upload-area {
  transition: border-color 0.2s, background-color 0.2s;
}
.upload-area:hover {
  border-color: var(--bs-primary) !important;
  background-color: var(--bs-light);
}
.cursor-pointer {
  cursor: pointer;
}
</style>
