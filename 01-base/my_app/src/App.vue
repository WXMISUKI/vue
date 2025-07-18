<template>
    <!-- html结构 -->
     <div class="app">

        <h1>hello Vue</h1>
        <Person />
     </div>
</template>

<script lang="ts">
    // JS或TS 交互逻辑
    import Person from './components/Person.vue';
    export default{
        name:'App',//组件名
        components:{Person} ,//注册组件
    }
</script>

<style>
/* css样式 */
.app{
    background-color: #6cf;
    box-shadow:0 0 10px;
    border-radius: 10px;
    padding: 20px;
}
</style>

