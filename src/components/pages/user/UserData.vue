<template>
  <div :class="widgetClasses" class="card">
    <div class="card-body p-9">
      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Username</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">{{ user.username }}</span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Full Name</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{ user.user_information?.full_name || "-" }}
          </span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Email</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{ user.user_information?.email || "-" }}
          </span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Phone Number</label>
        <div class="col-lg-8">
          <span class="fw-bold fs-6 text-gray-900">
            {{ user.user_information?.phone_number || "-" }}
          </span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Role</label>
        <div class="col-lg-8">
          <span class="badge badge-light-primary fw-semibold fs-7">
            {{ user.role || "-" }}
          </span>
        </div>
      </div>

      <div class="row mb-7">
        <label class="col-lg-4 fw-semibold text-muted">Status</label>
        <div class="col-lg-8">
          <span
            class="badge fw-semibold fs-7"
            :class="
              user.is_active ? 'badge-light-success' : 'badge-light-danger'
            "
          >
            {{ user.is_active ? "Active" : "Inactive" }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, onMounted, ref } from "vue";
import errorHandler from "@/services/ErrorService";
import { useUserStore } from "@/services/user/UserService";
import type { User } from "@/services/user/type";

export default defineComponent({
  name: "user-data",
  props: {
    widgetClasses: { type: String, required: false, default: "" },
    dataId: { type: String, required: false, default: "" },
  },
  setup(props) {
    const userStore = useUserStore();
    const user = ref<User>({});

    const getDetail = () => {
      userStore
        .detailUser(props.dataId)
        .then((response) => {
          user.value = response.data.data;
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        });
    };

    onMounted(() => {
      getDetail();
    });

    return {
      user,
    };
  },
});
</script>
