<template>
    <Person />
</template>

<script lang="ts" setup name= 'App'>

import Person from './components/Person.vue';// 引入组件会自动return，因为有setup语法糖了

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
