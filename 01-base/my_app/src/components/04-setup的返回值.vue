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

<script lang="ts">
// JS或TS 交互逻辑
export default {
    // 生命周期
    beforeCreate() {
        console.log('beforeCreate');
    },


    name: 'person',//组件名 
    // vue2选项式api写法
    // data(){ },
    // methods:{},
    // vue3组合式api写法
    setup() {
        // console.log('setup');
        //vue3弱化this，原来写在data中的数据，setup函数中定义的数据，都不是响应式数据
        // this为当前实例对象，setup函数取不到this，是undefined
        // console.log('setup',this);
        // 数据
        let name = '张三';//此时变量不是响应式
        let age = 18;
        let sex = '男';
        let hobby = ['吃饭', '睡觉', '打豆豆'];
        // 方法
        function changeName() {
            name = '王五';
        }
        function changeAge() {
            age += 1;
        }
        function showContact() {
            alert('123456789');
        }
        // 暴露给模板的数据是kv类型
        // 即name:name,前面的形参随意
        // 返回值也可以是渲染函数
        // return () => 'hhhh'//直接返回hhh，html里面的内容不渲染了
        return {//返回的是对象
            name,
            age,
            sex,
            hobby,
            changeName,
            changeAge,
            showContact
        }
    }
}
</script>

<style>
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
