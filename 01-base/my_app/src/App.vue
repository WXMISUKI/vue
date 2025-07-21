<template>
    <!-- html结构 -->
     <h1 class="person" ref="title2">你好vue</h1>
     <button @click="showLog">点击打印title2</button>
    <Person />
</template>

<script lang="ts" setup name= 'App'>
// JS或TS 交互逻辑
import { ref } from 'vue';
import Person from './components/Person.vue';// 引入组件会自动return，因为有setup语法糖了
let title2=ref();
 function showLog(){
    console.log(title2.value)
 }
</script>


<style>
/* css样式 */
.app {
    background-color: #6cf;
    box-shadow: 0 0 10px;
    border-radius: 10px;
    padding: 20px;
}
</style>
