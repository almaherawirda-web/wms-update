import { createApp } from "vue";
import { createPinia } from "pinia";
import { Tooltip } from "bootstrap";
import { createNotivue } from "notivue";
import PrimeVue from "primevue/config";
import App from "./App.vue";

/*
TIP: To get started with clean router change path to @/router/clean.ts.
 */
import router from "./router";
import ElementPlus from "element-plus";
import i18n from "@/core/plugins/i18n";

//imports for app initialization
import ApiService from "@/core/services/ApiService";
import { initApexCharts } from "@/core/plugins/apexcharts";
import { initInlineSvg } from "@/core/plugins/inline-svg";
import { initVeeValidate } from "@/core/plugins/vee-validate";
import { initKtIcon } from "@/core/plugins/keenthemes";
import { vMaska } from "maska/vue";

import "@/core/plugins/prismjs";

import "notivue/notification.css";
import "notivue/animations.css";
import {
  dateFormat,
  timeFormat,
  numberFormat,
  locationFormat,
} from "@/utils/FormatHelper";
import { isDueDate, overdueDays } from "@/utils/TimeHelper";

const notivue = createNotivue({
  position: "top-right",
});
const app = createApp(App);

app.use(createPinia());
app.use(router);
app.use(ElementPlus);
app.use(notivue);
app.use(PrimeVue, {
  unstyled: true,
});

ApiService.init(app);
initApexCharts(app);
initInlineSvg(app);
initKtIcon(app);
initVeeValidate();

app.use(i18n);

app.directive("tooltip", (el) => {
  new Tooltip(el);
});
app.directive("maska", vMaska);

app.config.globalProperties.$dateFormat = dateFormat;
app.config.globalProperties.$timeFormat = timeFormat;
app.config.globalProperties.$numberFormat = numberFormat;
app.config.globalProperties.$locationFormat = locationFormat;
app.config.globalProperties.$isDueDate = isDueDate;
app.config.globalProperties.$overdueDays = overdueDays;

app.mount("#app");
