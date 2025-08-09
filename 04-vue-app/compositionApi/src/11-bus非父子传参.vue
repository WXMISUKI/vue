<!-- 
    非父子组件传参：
    1. 安装 mitt 安装命令： npm install mitt
    2. 创建一个 src/utils/bus.js
    3. 在 bus.js 中创建一个 bus 然后将其导出
        import mitt from "mitt";
        export default mitt()
    4. 接收的组件中导入 bus 并通过 bus.on 监听事件
    5. 发送的页面导入 bus 并通过  bus.emit 触发事件
-->
<script setup>
import Com1a from './components/Com1a.vue';
import Com2a from './components/Com2a.vue';

</script>

<template>
    <div>
        <h1>组合式 API</h1>
        <hr>
        <Com1a></Com1a>
        <hr>
        <Com2a></Com2a>

    </div>
</template>
