import { createApp } from "vue";
import { MotionPlugin } from "@vueuse/motion";
import { createHead } from "@vueuse/head";
import App from "./App.vue";
import router from "./router";
import "./assets/index.css";

const app = createApp(App);
const head = createHead();

app.use(router);
app.use(MotionPlugin);
app.use(head);

app.mount("#app");
