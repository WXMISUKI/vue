// 引入createApp创建应用
import { createApp } from "vue";
// 引入App根组件
import App from "./App.vue";
// 创建vue应用实例，挂载到id为app的组件里，让模板和实例产生联系
createApp(App).mount("#app");
