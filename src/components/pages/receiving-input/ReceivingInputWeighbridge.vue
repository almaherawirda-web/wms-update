<template>
  <div class="row">
    <div
      :class="[
        typeof payloads.utils === 'object' &&
        payloads.utils.weighbridge_out_form
          ? 'col-6'
          : 'col-12',
      ]"
    >
      <div
        class="card mt-5"
        v-if="
          typeof payloads.utils === 'object' && payloads.utils.weighbridge_form
        "
      >
        <VForm
          class="form"
          novalidate
          :validation-schema="formValidator"
          @submit="submitForm()"
        >
          <div class="card-body p-9">
            <h1 class="mb-10">Weight In Check</h1>

            <template
              v-if="!receivingTransactionWeighbridge.weight_in_approved_at"
            >
              <div class="row mb-6">
                <label class="col-3 fs-4">Weight In</label>
                <div class="col-8 fv-row">
                  <Field
                    type="text"
                    name="weight_in"
                    class="form-control"
                    placeholder="0"
                    v-model="weightIn"
                    v-maska="'####'"
                    data-maska-number
                    data-maska-number-fraction="2"
                  />
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="weight_in" />
                    </div>
                  </div>
                </div>
                <label class="col-1 fs-4 pt-3">kg</label>
              </div>

              <div class="row">
                <div class="col-12 text-end">
                  <button
                    :disabled="loading"
                    type="submit"
                    ref="submitBtn"
                    class="btn btn-primary"
                  >
                    {{ loading ? "Please wait..." : "Submit" }}
                    <div
                      v-if="loading"
                      class="spinner-border spinner-border-sm"
                    />
                  </button>
                </div>
              </div>
            </template>
            <template v-else>
              <div class="row mb-5">
                <label class="col-12 col-lg-4 fs-4">Weight In</label>
                <div class="col-12 col-lg-8 fs-4 fw-bolder">
                  {{
                    $numberFormat(
                      receivingTransactionWeighbridge.weight_in ?? 0
                    )
                  }}
                  kg
                </div>
                <div class="col-12 separator separator-dashed mt-3"></div>
              </div>

              <div class="row mb-5">
                <label class="col-12 col-lg-4 fs-4">Submitted At</label>
                <div class="col-12 col-lg-8 fs-4 fw-bolder">
                  {{
                    $dateFormat(
                      receivingTransactionWeighbridge.date_in
                        ? receivingTransactionWeighbridge.date_in
                        : ""
                    )
                  }}

                  {{
                    $timeFormat(
                      receivingTransactionWeighbridge.date_in
                        ? receivingTransactionWeighbridge.date_in
                        : ""
                    )
                  }}
                </div>
                <div class="col-12 separator separator-dashed mt-3"></div>
              </div>

              <div class="row mb-5">
                <label class="col-12 col-lg-4 fs-4">Approved At</label>
                <div class="col-12 col-lg-8 fs-4 fw-bolder">
                  {{
                    $dateFormat(
                      receivingTransactionWeighbridge.weight_in_approved_at
                        ? receivingTransactionWeighbridge.weight_in_approved_at
                        : ""
                    )
                  }}

                  {{
                    $timeFormat(
                      receivingTransactionWeighbridge.weight_in_approved_at
                        ? receivingTransactionWeighbridge.weight_in_approved_at
                        : ""
                    )
                  }}
                </div>
                <div class="col-12 separator separator-dashed mt-3"></div>
              </div>

              <div class="row mb-5">
                <label class="col-12 col-lg-4 fs-4">Approved By</label>
                <div class="col-12 col-lg-8 fs-4 fw-bolder">
                  {{
                    receivingTransactionWeighbridge.weight_in_approved_by &&
                    typeof receivingTransactionWeighbridge.weight_in_approved_by ===
                      "object" &&
                    typeof receivingTransactionWeighbridge.weight_in_approved_by
                      .user_information === "object" &&
                    receivingTransactionWeighbridge.weight_in_approved_by
                      .user_information.full_name
                      ? receivingTransactionWeighbridge.weight_in_approved_by
                          .user_information.full_name
                      : "-"
                  }}
                </div>
                <div class="col-12 separator separator-dashed mt-3"></div>
              </div>
            </template>
          </div>
        </VForm>
      </div>
    </div>

    <div class="col-6">
      <div
        class="card mt-5"
        v-if="
          typeof payloads.utils === 'object' &&
          payloads.utils.weighbridge_out_form
        "
      >
        <VForm class="form" novalidate @submit="submitForm()">
          <div class="card-body p-9">
            <h1 class="mb-10">Weight Out Check</h1>

            <template
              v-if="!receivingTransactionWeighbridge.weight_out_approved_at"
            >
              <div class="row mb-6">
                <label class="col-3 fs-4">Weight Out</label>
                <div class="col-8 fv-row">
                  <Field
                    type="number"
                    name="weight_out"
                    class="form-control"
                    placeholder="0"
                    v-model="weightOut"
                  />
                  <div class="fv-plugins-message-container">
                    <div class="fv-help-block">
                      <ErrorMessage name="weight_in" />
                    </div>
                  </div>
                </div>
                <label class="col-1 fs-4 pt-3">kg</label>
              </div>

              <div class="row">
                <div class="col-12 text-end">
                  <button
                    :disabled="loading"
                    type="submit"
                    ref="submitBtn"
                    class="btn btn-primary"
                  >
                    {{ loading ? "Please wait..." : "Submit" }}
                    <div
                      v-if="loading"
                      class="spinner-border spinner-border-sm"
                    />
                  </button>
                </div>
              </div>
            </template>
            <template v-else>
              <div class="row mb-5">
                <label class="col-12 col-lg-4 fs-4">Weight Out</label>
                <div class="col-12 col-lg-8 fs-4 fw-bolder">
                  {{
                    $numberFormat(
                      receivingTransactionWeighbridge.weight_out ?? 0
                    )
                  }}
                  kg
                </div>
                <div class="col-12 separator separator-dashed mt-3"></div>
              </div>

              <div class="row mb-5">
                <label class="col-12 col-lg-4 fs-4">Submitted At</label>
                <div class="col-12 col-lg-8 fs-4 fw-bolder">
                  {{
                    $dateFormat(
                      receivingTransactionWeighbridge.date_out
                        ? receivingTransactionWeighbridge.date_out
                        : ""
                    )
                  }}

                  {{
                    $timeFormat(
                      receivingTransactionWeighbridge.date_out
                        ? receivingTransactionWeighbridge.date_out
                        : ""
                    )
                  }}
                </div>
                <div class="col-12 separator separator-dashed mt-3"></div>
              </div>

              <div class="row mb-5">
                <label class="col-12 col-lg-4 fs-4">Approved At</label>
                <div class="col-12 col-lg-8 fs-4 fw-bolder">
                  {{
                    $dateFormat(
                      receivingTransactionWeighbridge.weight_out_approved_at
                        ? receivingTransactionWeighbridge.weight_out_approved_at
                        : ""
                    )
                  }}

                  {{
                    $timeFormat(
                      receivingTransactionWeighbridge.weight_out_approved_at
                        ? receivingTransactionWeighbridge.weight_out_approved_at
                        : ""
                    )
                  }}
                </div>
                <div class="col-12 separator separator-dashed mt-3"></div>
              </div>

              <div class="row mb-5">
                <label class="col-12 col-lg-4 fs-4">Approved By</label>
                <div class="col-12 col-lg-8 fs-4 fw-bolder">
                  {{
                    receivingTransactionWeighbridge.weight_out_approved_by &&
                    typeof receivingTransactionWeighbridge.weight_out_approved_by ===
                      "object" &&
                    typeof receivingTransactionWeighbridge
                      .weight_out_approved_by.user_information === "object" &&
                    receivingTransactionWeighbridge.weight_out_approved_by
                      .user_information.full_name
                      ? receivingTransactionWeighbridge.weight_out_approved_by
                          .user_information.full_name
                      : "-"
                  }}
                </div>
                <div class="col-12 separator separator-dashed mt-3"></div>
              </div>
            </template>
          </div>
        </VForm>
      </div>
    </div>
  </div>
</template>
<script lang="ts">
import { defineComponent, ref, watch } from "vue";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";
import { ErrorMessage, Field, Form as VForm } from "vee-validate";
import * as Yup from "yup";
import errorHandler from "@/services/ErrorService";
import { useReceivingTransactionWeighbridgeStore } from "@/services/receiving-transaction-weighbridge/ReceivingTransactionWeighbridgeService";
import type { ReceivingTransactionWeighbridge } from "@/services/receiving-transaction-weighbridge/type";
import { push } from "notivue";

export default defineComponent({
  name: "receiving-input-weighbridge",
  components: {
    ErrorMessage,
    Field,
    VForm,
  },
  props: {
    payloads: {
      type: Object as () => ReceivingTransaction,
      required: true,
    },
  },
  setup(props, { emit }) {
    const loading = ref<boolean>(false);
    const weightIn = ref<number>(0);
    const weightOut = ref<number>(0);
    const receivingTransactionWeighbridgeStore =
      useReceivingTransactionWeighbridgeStore();
    const receivingTransactionWeighbridge =
      ref<ReceivingTransactionWeighbridge>({});

    function getWeighbridge() {
      if (props.payloads.uuid) {
        receivingTransactionWeighbridgeStore
          .getWeighbridge(props.payloads.uuid)
          .then((response) => {
            receivingTransactionWeighbridge.value = response.data.data;
            weightIn.value =
              receivingTransactionWeighbridge.value.weight_in ?? 0;

            weightOut.value =
              receivingTransactionWeighbridge.value.weight_out ?? 0;
          })
          .catch((error) => {
            errorHandler(error.response?.data?.message);
          });
      }
    }

    watch(
      () => props.payloads,
      () => {
        if (props.payloads && props.payloads.uuid) {
          getWeighbridge();
        }
      },
      { immediate: true }
    );

    const formValidator = Yup.object().shape({
      weight_in: Yup.string().required().label("Weight In Value"),
    });

    const submitForm = () => {
      loading.value = true;

      weightIn.value = weightIn.value
        ? Number(weightIn.value.toString().replace(",", ""))
        : weightIn.value;
      weightOut.value = weightOut.value
        ? Number(weightOut.value.toString().replace(",", ""))
        : weightOut.value;

      const submittedData = {
        weight_in: Number(weightIn.value),
        weight_out: Number(weightOut.value),
      };

      receivingTransactionWeighbridgeStore
        .storeWeighbridge(
          receivingTransactionWeighbridge.value.uuid ?? "",
          submittedData
        )
        .then(() => {
          push.success("Data has been saved");
          emit("update:payloads");
        })
        .catch((error) => {
          errorHandler(error.response?.data?.message);
        })
        .finally(() => {
          loading.value = false;
        });
    };

    return {
      weightIn,
      weightOut,
      receivingTransactionWeighbridge,
      formValidator,
      submitForm,
      loading,
    };
  },
});
</script>
