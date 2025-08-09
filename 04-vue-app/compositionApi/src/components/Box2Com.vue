<script setup>
import { inject } from 'vue'

// 接收祖先组件传递的数据
const user = inject('user')

// 也可以接收到祖先组件传递过来的函数
const setData = inject('fn')

function btnClick() {
    // 给祖先组件传递数据
    setData('你好 App')
}
</script>
<template>
    <div>
        <h2>box2 孙子组件 - {{ user.name }} - {{ user.age }} </h2>
        <button @click="btnClick">给祖先传递</button>
    </div>
</template>