// 导入创建app实例
import { createApp } from 'vue'
// 导入app根组件
import App from './App.vue'
// 导入路由规则
import router from './router'

// 完整导入
// 所有的组件
// import ElementPlus from 'element-plus'
// 所有的样式
import 'element-plus/dist/index.css'

// 导入全局状态
import store from './store'

// 创建app实例
const app = createApp(App)

app.use(router)
// 注册所有组件
// app.use(ElementPlus)

// 将全局状态挂载到app实例上
app.use(store)

// 根组件挂载id为app的标签上
app.mount('#app')
