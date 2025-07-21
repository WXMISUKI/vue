<template>
    <!-- html结构 -->
    <div class="person">

        <h1>person PAGE</h1>
        <p>姓名：{{ name }}</p>
        <p>年龄：{{ age }}</p>
        <p>性别：{{ sex }}</p>
        <p>爱好：{{ hobby }}</p>
        <button @click="showContact">查看联系方式</button>
        <button @click="changeName">修改名字</button>
        <button @click="changeAge">修改年龄</button>
    </div>
</template>

<!-- <script lang="ts">
// 下载插件 npm i vite-plugin-vue-set-up-extend
// 实现组件名简写
// export default {
//     name: 'person',//组件名 

// }
</script> -->
<!-- setup语法糖,不用写setup函数，不用再return暴露 -->
<script setup lang="ts" name="Person">
import { ref } from 'vue'
    let age=ref(18)
    let name=ref('张三') // ref() 创建响应式数据
    let hobby=ref('football')
    let sex='男'
    function showContact() {
        alert('联系方式：123456789')
    }
    function changeAge() {
        age.value+=1 //ref变为对象后可以通过value属性访问数据
        // js里面访问对象属性的方式是.value，而html里面访问对象直接写，默认给你.value
    }
    function changeName() {
        name.value='王五'
    }


</script>

<style scoped>
/* css样式 */
.person {
    background-color: #f66;
    box-shadow: 0 0 10px;
    border-radius: 10px;
    padding: 20px;
}

button {
    margin: 0 15px;
}
</style>
