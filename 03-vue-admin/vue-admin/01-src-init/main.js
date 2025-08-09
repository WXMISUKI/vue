// 导入创建app实例
import { createApp } from 'vue'
// 导入app根组件
import App from './App.vue'
// 导入路由规则
import router from './router'
// 创建app实例
const app = createApp(App)

app.use(router)
// 根组件挂载id为app的标签上
app.mount('#app')
