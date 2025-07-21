<template>
    <!-- html结构 -->
    <div class="person">
        <h1>中国</h1>
        <h2 ref="title2">北京</h2>
        <h3>尚硅谷</h3>
        <button @click="showLog">点击输出h2标签</button>
    </div>
</template>
<script setup lang="ts" name="Person">
import { ref } from 'vue'
let title2 = ref()
function showLog() {
    // 如果前面组件也有id="title2"，则返回第一个，别人先用了，故要用ref
    // console.log(document.getElementById('title2'))
    // 创建一个title2，用于存储ref标记的内容
    
    console.log(title2.value);
    
// <h2 data-v-4cadc14e>北京</h2> data-v-4cadc14e是局部样式，因为style里面有scoped（局部样式必加）,将样式绑定在当前vue文件里，否则会影响其他vue文件
    
}
</script>

<style scoped>
.person {
    background-color: #6cf;
    box-shadow: 0 0 10px #000;
    border-radius: 10px;
    padding: 10px;
}
</style>