<template>
  <div class="card mt-5">
    <div class="card-body p-9">
      <h1 class="mb-10">Security Check</h1>

      <div class="row mb-5">
        <label class="col-3 fs-4">Date</label>
        <div class="col-9 fs-4 fw-bolder">
          {{
            $dateFormat(
              typeof payloads.incoming_transaction === "object" &&
                payloads.incoming_transaction.actual_arrival_time
                ? payloads.incoming_transaction.actual_arrival_time
                : ""
            )
          }}
        </div>
      </div>

      <div class="row mb-5">
        <label class="col-3 fs-4">Gate time</label>
        <div class="col-9 fs-4 fw-bolder">
          {{
            $timeFormat(
              typeof payloads.incoming_transaction === "object" &&
                payloads.incoming_transaction.actual_arrival_time
                ? payloads.incoming_transaction.actual_arrival_time
                : ""
            )
          }}
        </div>
      </div>

      <div class="row mb-5">
        <label class="col-3 fs-4">Approved At</label>
        <div class="col-9 fs-4 fw-bolder">
          {{
            $dateFormat(
              payloads.security_approved_at ? payloads.security_approved_at : ""
            )
          }}

          {{
            $timeFormat(
              payloads.security_approved_at ? payloads.security_approved_at : ""
            )
          }}
        </div>
      </div>

      <div class="row">
        <label class="col-3 fs-4">Approved By</label>
        <div class="col-9 fs-4 fw-bolder">
          {{
            payloads.security_approved_by &&
            typeof payloads.security_approved_by === "object" &&
            typeof payloads.security_approved_by.user_information ===
              "object" &&
            payloads.security_approved_by.user_information.full_name
              ? payloads.security_approved_by.user_information.full_name
              : "-"
          }}
        </div>
      </div>
    </div>
  </div>

  <template
    v-if="typeof payloads.utils === 'object' && payloads.utils.summary_gap"
  >
    <div class="card mt-5">
      <div class="card-body p-9">
        <h1 class="mb-10">Summary</h1>

        <div class="row mb-5">
          <label class="col-3 fs-4">Weight In</label>
          <div class="col-9 fs-4 fw-bolder">
            {{
              $numberFormat(
                Number(
                  typeof payloads.utils === "object" &&
                    typeof payloads.utils.summary_gap &&
                    payloads.utils.summary_gap.weight_in
                    ? payloads.utils.summary_gap.weight_in
                    : 0
                )
              )
            }}
            kg
          </div>
        </div>

        <div class="row mb-5">
          <label class="col-3 fs-4">Weight Out (Vehicle)</label>
          <div class="col-9 fs-4 fw-bolder">
            {{
              $numberFormat(
                Number(
                  typeof payloads.utils === "object" &&
                    typeof payloads.utils.summary_gap === "object" &&
                    payloads.utils.summary_gap.weight_out
                    ? payloads.utils.summary_gap.weight_out
                    : 0
                )
              )
            }}
            kg
          </div>
        </div>

        <div class="row mb-5">
          <label class="col-3 fs-4">Reception Station</label>
          <div class="col-9 fs-4 fw-bolder">
            {{
              $numberFormat(
                Number(
                  typeof payloads.utils === "object" &&
                    typeof payloads.utils.summary_gap === "object" &&
                    payloads.utils.summary_gap.reception_station
                    ? payloads.utils.summary_gap.reception_station
                    : 0
                )
              )
            }}
            kg
          </div>
        </div>

        <div class="row mb-5">
          <label class="col-3 fs-4">Gap Tolerance (system)</label>
          <div class="col-9 fs-4 fw-bolder">
            {{
              $numberFormat(
                Number(
                  typeof payloads.utils === "object" &&
                    typeof payloads.utils.summary_gap === "object" &&
                    payloads.utils.summary_gap.gap_tolerance
                    ? payloads.utils.summary_gap.gap_tolerance
                    : 0
                )
              )
            }}
            %
          </div>
        </div>

        <div class="row mb-5">
          <label class="col-3 fs-4">Status</label>
          <div class="col-9 fs-4 fw-bolder">
            <span v-if="gapDifference <= maxAllowedGap" class="text-success">
              ✅ Receiving is working good
            </span>
            <span v-else class="text-danger">
              ❌ Something wrong with the input value (Gap Exceeded)
            </span>
          </div>
        </div>
      </div>
    </div>
  </template>
</template>
<script lang="ts">
import { computed, defineComponent } from "vue";
import type { ReceivingTransaction } from "@/services/receiving-transaction/type";

export default defineComponent({
  name: "receiving-input-security",
  components: {},
  props: {
    payloads: {
      type: Object as () => ReceivingTransaction,
      required: true,
    },
  },
  setup(props) {
    const gapDifference = computed(() => {
      if (
        typeof props.payloads === "object" &&
        typeof props.payloads.utils === "object" &&
        typeof props.payloads.utils.summary_gap === "object"
      ) {
        const { weight_in, weight_out, reception_station }: any =
          props.payloads.utils.summary_gap;
        return Math.abs(weight_in - weight_out - reception_station);
      }

      return 0;
    });

    const maxAllowedGap = computed(() => {
      if (
        typeof props.payloads === "object" &&
        typeof props.payloads.utils === "object" &&
        typeof props.payloads.utils.summary_gap === "object"
      ) {
        const { weight_in, gap_tolerance }: any =
          props.payloads.utils.summary_gap;
        return weight_in * (gap_tolerance / 100);
      }

      return 0;
    });

    return {
      gapDifference,
      maxAllowedGap,
    };
  },
});
</script>
