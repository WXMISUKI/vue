<script setup>
// 在组合式 API 中，组件导入即注册，不需要手动去components注册
import CellCom from './components/CellCom.vue';

// 1.父组件定义接收的方法
function getData(val) {
    console.log('父组件接收：' + val);
}

</script>

<template>
    <div>
        <h1>组合式 API</h1>

<!-- 2. 将方法传递到子组件 -->
<CellCom name="张三" :age="18" :fn="getData" @fun="getData"></CellCom>

    </div>
</template>
