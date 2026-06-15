<template>
  <div :class="widgetClasses">
    <div class="card mb-5">
      <div class="card-body p-9">
        <div
          class="d-flex justify-content-between align-items-start flex-wrap gap-3"
        >
          <div>
            <div class="row mb-4">
              <label class="col-5 fw-semibold text-muted">Config Name</label>
              <div class="col-7">
                <span class="fw-bold fs-6 text-gray-900">
                  {{ config.name }}
                </span>
              </div>
            </div>
            <div class="row mb-4">
              <label class="col-5 fw-semibold text-muted">Factory</label>
              <div class="col-7">
                <span class="fw-bold fs-6 text-gray-900">
                  {{ config.factory?.name }}
                </span>
              </div>
            </div>
            <div class="row mb-4">
              <label class="col-5 fw-semibold text-muted">Status</label>
              <div class="col-7">
                <span v-if="config.is_active" class="badge badge-light-success">
                  Active
                </span>
                <span v-else class="badge badge-light-secondary">Inactive</span>
              </div>
            </div>
          </div>

          <div class="d-flex gap-2 flex-wrap">
            <button
              v-if="!config.is_active"
              class="btn btn-light-success btn-sm"
              :data-kt-indicator="activating ? 'on' : null"
              @click="onActivate"
            >
              <span v-if="!activating" class="indicator-label">
                <KTIcon icon-name="check-circle" icon-class="fs-4 me-1" />
                Set Active
              </span>
              <span v-if="activating" class="indicator-progress">
                <span
                  class="spinner-border spinner-border-sm align-middle me-2"
                ></span>
                Activating...
              </span>
            </button>

            <button
              class="btn btn-light-primary btn-sm"
              data-bs-toggle="modal"
              data-bs-target="#edit-config-modal"
              @click="openEditConfig"
            >
              <KTIcon icon-name="pencil" icon-class="fs-4 me-1" />
              Edit Name
            </button>

            <button
              v-if="!config.is_active"
              class="btn btn-light-danger btn-sm"
              @click="onDeleteConfig"
            >
              <KTIcon icon-name="trash" icon-class="fs-4 me-1" />
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <div
        class="card-header border-0 pt-6 d-flex justify-content-between align-items-center"
      >
        <h3 class="card-title fw-bold">Steps</h3>
        <button
          class="btn btn-primary btn-sm"
          data-bs-toggle="modal"
          data-bs-target="#step-modal"
          @click="openAddStep"
        >
          <KTIcon icon-name="plus" icon-class="fs-4 me-1" />
          Add Step
        </button>
      </div>

      <div class="card-body pt-0">
        <div v-if="loadingSteps" class="text-center py-10">
          <span class="spinner-border text-primary"></span>
        </div>

        <div
          v-else-if="steps.length === 0"
          class="text-center text-muted py-10"
        >
          No steps configured yet.
        </div>

        <div v-else class="table-responsive">
          <table
            class="table table-row-dashed table-row-gray-200 align-middle gs-0 gy-4"
          >
            <thead>
              <tr class="border-0">
                <th class="p-0 w-50px text-center">#</th>
                <th class="p-0 min-w-150px">Step Type</th>
                <th class="p-0 min-w-150px">Label</th>
                <th class="p-0 min-w-150px">Role</th>
                <th class="p-0 w-175px text-end pe-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(step, index) in steps" :key="step.uuid">
                <td class="text-center">
                  <span class="badge badge-light-primary rounded-pill">
                    {{ step.sequence }}
                  </span>
                </td>
                <td>
                  <span class="fw-semibold text-gray-800">
                    {{ getStepTypeLabel(step.step_type) }}
                  </span>
                </td>
                <td>
                  <span class="text-muted">{{ step.label || "-" }}</span>
                </td>
                <td>
                  <span class="text-muted">{{ step.role?.name || "-" }}</span>
                </td>
                <td class="text-end pe-3">
                  <button
                    class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
                    :disabled="index === 0"
                    @click="onMoveStep(index, 'up')"
                    title="Move Up"
                  >
                    <KTIcon icon-name="arrow-up" icon-class="fs-4" />
                  </button>
                  <button
                    class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
                    :disabled="index === steps.length - 1"
                    @click="onMoveStep(index, 'down')"
                    title="Move Down"
                  >
                    <KTIcon icon-name="arrow-down" icon-class="fs-4" />
                  </button>
                  <button
                    class="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
                    data-bs-toggle="modal"
                    data-bs-target="#step-modal"
                    @click="openEditStep(step)"
                    title="Edit"
                  >
                    <KTIcon icon-name="pencil" icon-class="fs-4" />
                  </button>
                  <button
                    class="btn btn-icon btn-bg-light btn-active-color-danger btn-sm"
                    @click="onDeleteStep(step)"
                    title="Delete"
                  >
                    <KTIcon icon-name="trash" icon-class="fs-4" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>

  <div
    class="modal fade"
    id="edit-config-modal"
    tabindex="-1"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-dialog-centered mw-450px">
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="fw-bold">Edit Config Name</h2>
          <button
            type="button"
            class="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          ></button>
        </div>
        <div class="modal-body py-8 px-lg-12">
          <div class="mb-6">
            <label class="form-label required fw-semibold">Config Name</label>
            <input
              v-model="editConfigForm.name"
              type="text"
              class="form-control"
              placeholder="Config name"
            />
          </div>
        </div>
        <div class="modal-footer">
          <button
            type="button"
            class="btn btn-light me-3"
            data-bs-dismiss="modal"
          >
            Cancel
          </button>
          <button
            type="button"
            class="btn btn-primary"
            :data-kt-indicator="savingConfig ? 'on' : null"
            @click="onUpdateConfig"
          >
            <span v-if="!savingConfig" class="indicator-label">Save</span>
            <span v-if="savingConfig" class="indicator-progress">
              Please wait...
              <span
                class="spinner-border spinner-border-sm align-middle ms-2"
              ></span>
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>

  <div class="modal fade" id="step-modal" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered mw-500px">
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="fw-bold">{{ editingStep ? "Edit Step" : "Add Step" }}</h2>
          <button
            type="button"
            class="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          ></button>
        </div>
        <div class="modal-body py-8 px-lg-12">
          <div class="mb-6">
            <label class="form-label required fw-semibold">Step Type</label>
            <Multiselect
              v-model="stepForm.step_type"
              :options="stepTypeOptions"
              :searchable="true"
              :canClear="false"
              placeholder="Select Step Type"
            />
          </div>
          <div class="mb-6">
            <label class="form-label required fw-semibold">Role</label>
            <Multiselect
              v-model="stepForm.role_uuid"
              :options="roleOptions"
              :searchable="true"
              :canClear="false"
              placeholder="Select Role"
            />
          </div>
          <div class="mb-6">
            <label class="form-label fw-semibold">
              Label <span class="text-muted fs-7">(optional)</span>
            </label>
            <input
              v-model="stepForm.label"
              type="text"
              class="form-control"
              placeholder="e.g. Pre-Receiving QC"
            />
          </div>
        </div>
        <div class="modal-footer">
          <button
            type="button"
            class="btn btn-light me-3"
            data-bs-dismiss="modal"
          >
            Cancel
          </button>
          <button
            type="button"
            class="btn btn-primary"
            :data-kt-indicator="savingStep ? 'on' : null"
            @click="onSaveStep"
          >
            <span v-if="!savingStep" class="indicator-label">Save</span>
            <span v-if="savingStep" class="indicator-progress">
              Please wait...
              <span
                class="spinner-border spinner-border-sm align-middle ms-2"
              ></span>
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, type PropType } from "vue";
import { useRouter } from "vue-router";
import Multiselect from "@vueform/multiselect";
import Swal from "sweetalert2";
import { push } from "notivue";
import { Modal } from "bootstrap";
import errorHandler from "@/services/ErrorService";
import { useReceivingFlowConfigStore } from "@/services/receiving-flow-config/ReceivingFlowConfigService";
import ApiService from "@/core/services/ApiService";
import type {
  ReceivingFlowConfig,
  ReceivingFlowStep,
} from "@/services/receiving-flow-config/type";
import KTIcon from "@/core/helpers/kt-icon/KTIcon.vue";

export default defineComponent({
  name: "receiving-flow-config-detail",
  components: { KTIcon, Multiselect },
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
    const configStore = useReceivingFlowConfigStore();

    const config = ref<ReceivingFlowConfig>({});
    const steps = ref<ReceivingFlowStep[]>([]);
    const loadingSteps = ref(true);
    const activating = ref(false);
    const savingConfig = ref(false);

    const stepTypeOptions = ref<Array<{ value: string; label: string }>>([]);
    const roleOptions = ref<Array<{ value: string; label: string }>>([]);

    const editConfigForm = ref({ name: "" });
    const stepForm = ref({ step_type: "", role_uuid: "", label: "" });
    const editingStep = ref<ReceivingFlowStep | null>(null);
    const savingStep = ref(false);

    const loadConfig = () => {
      loadingSteps.value = true;
      configStore
        .detailConfig(props.dataId.toString())
        .then((res) => {
          config.value = res.data.data;
          steps.value = (res.data.data.steps ?? []).sort(
            (a: ReceivingFlowStep, b: ReceivingFlowStep) =>
              (a.sequence ?? 0) - (b.sequence ?? 0)
          );
          loadingSteps.value = false;
        })
        .catch((err) => {
          errorHandler(err.response?.data?.message);
          loadingSteps.value = false;
        });
    };

    configStore
      .fetchStepTypes()
      .then((res) => {
        stepTypeOptions.value = res.data.data.map((t: any) => ({
          value: t.type,
          label: t.label,
        }));
      })
      .catch((err) => errorHandler(err.response?.data?.message));

    ApiService.query("roles", { params: { length: 100 } })
      .then((res) => {
        roleOptions.value = res.data.data.records.map((r: any) => ({
          value: r.uuid,
          label: r.name,
        }));
      })
      .catch(() => {});

    loadConfig();

    const getStepTypeLabel = (type?: string) => {
      const found = stepTypeOptions.value.find((t) => t.value === type);
      return found ? found.label : type ?? "-";
    };

    const openEditConfig = () => {
      editConfigForm.value.name = config.value.name ?? "";
    };

    const onUpdateConfig = () => {
      if (!editConfigForm.value.name) {
        push.error({ title: "Error", message: "Name is required." });
        return;
      }
      savingConfig.value = true;
      configStore
        .updateConfig(props.dataId.toString(), {
          name: editConfigForm.value.name,
        })
        .then((res) => {
          savingConfig.value = false;
          Modal.getInstance(
            document.getElementById("edit-config-modal")!
          )?.hide();
          push.success(res.data?.message ?? "Config updated.");
          config.value.name = editConfigForm.value.name;
        })
        .catch((err) => {
          savingConfig.value = false;
          errorHandler(err.response?.data?.message);
        });
    };

    const onActivate = () => {
      activating.value = true;
      configStore
        .activateConfig(props.dataId.toString())
        .then((res) => {
          activating.value = false;
          push.success(res.data?.message ?? "Config activated.");
          config.value.is_active = true;
        })
        .catch((err) => {
          activating.value = false;
          errorHandler(err.response?.data?.message);
        });
    };

    const onDeleteConfig = () => {
      Swal.fire({
        title: "Delete Config",
        text: "Are you sure you want to delete this config? This action cannot be undone.",
        icon: "warning",
        showCancelButton: true,
        customClass: {
          confirmButton: "btn btn-danger",
          cancelButton: "btn btn-secondary",
        },
        confirmButtonText: "Yes, Delete!",
      }).then((result) => {
        if (result.isConfirmed) {
          configStore
            .deleteConfig(props.dataId.toString())
            .then(() => {
              push.success("Config deleted.");
              router.push("/receiving-flow-configs");
            })
            .catch((err) => errorHandler(err.response?.data?.message));
        }
      });
    };

    const openAddStep = () => {
      editingStep.value = null;
      stepForm.value = { step_type: "", role_uuid: "", label: "" };
    };

    const openEditStep = (step: ReceivingFlowStep) => {
      editingStep.value = step;
      stepForm.value = {
        step_type: step.step_type ?? "",
        role_uuid: step.role?.uuid ?? "",
        label: step.label ?? "",
      };
    };

    const onSaveStep = () => {
      if (!stepForm.value.step_type || !stepForm.value.role_uuid) {
        push.error({
          title: "Error",
          message: "Step type and role are required.",
        });
        return;
      }
      savingStep.value = true;
      const configUuid = props.dataId.toString();
      const params = {
        step_type: stepForm.value.step_type,
        role_uuid: stepForm.value.role_uuid,
        label: stepForm.value.label || undefined,
        sequence: editingStep.value
          ? editingStep.value.sequence
          : steps.value.length + 1,
      };

      const action = editingStep.value
        ? configStore.updateStep(configUuid, editingStep.value.uuid!, params)
        : configStore.addStep(configUuid, params);

      action
        .then((res) => {
          savingStep.value = false;
          Modal.getInstance(document.getElementById("step-modal")!)?.hide();
          push.success(res.data?.message ?? "Step saved.");
          loadConfig();
        })
        .catch((err) => {
          savingStep.value = false;
          errorHandler(err.response?.data?.message);
        });
    };

    const onDeleteStep = (step: ReceivingFlowStep) => {
      Swal.fire({
        title: "Delete Step",
        text: `Delete step "${getStepTypeLabel(step.step_type)}"?`,
        icon: "warning",
        showCancelButton: true,
        customClass: {
          confirmButton: "btn btn-danger",
          cancelButton: "btn btn-secondary",
        },
        confirmButtonText: "Yes, Delete!",
      }).then((result) => {
        if (result.isConfirmed) {
          configStore
            .deleteStep(props.dataId.toString(), step.uuid!)
            .then((res) => {
              push.success(res.data?.message ?? "Step deleted.");
              loadConfig();
            })
            .catch((err) => errorHandler(err.response?.data?.message));
        }
      });
    };

    const onMoveStep = (index: number, direction: "up" | "down") => {
      const swapIndex = direction === "up" ? index - 1 : index + 1;
      const reordered = [...steps.value];

      const tempSeq = reordered[index].sequence;
      reordered[index].sequence = reordered[swapIndex].sequence;
      reordered[swapIndex].sequence = tempSeq;

      const temp = reordered[index];
      reordered[index] = reordered[swapIndex];
      reordered[swapIndex] = temp;

      steps.value = reordered;

      configStore
        .reorderSteps(
          props.dataId.toString(),
          reordered.map((s) => ({ uuid: s.uuid!, sequence: s.sequence! }))
        )
        .catch((err) => {
          errorHandler(err.response?.data?.message);
          loadConfig();
        });
    };

    return {
      config,
      steps,
      loadingSteps,
      activating,
      savingConfig,
      editConfigForm,
      stepForm,
      stepTypeOptions,
      roleOptions,
      editingStep,
      savingStep,
      getStepTypeLabel,
      openEditConfig,
      onUpdateConfig,
      onActivate,
      onDeleteConfig,
      openAddStep,
      openEditStep,
      onSaveStep,
      onDeleteStep,
      onMoveStep,
    };
  },
});
</script>
