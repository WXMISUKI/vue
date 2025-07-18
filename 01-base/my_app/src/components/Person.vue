<template>
    <!-- html结构 -->
     <div class="person">

        <h1>person PAGE</h1>
        <p>姓名：{{name}}</p>
        <p>年龄：{{age}}</p>
        <p>性别：{{sex}}</p>
        <p>爱好：{{hobby}}</p>
        <button @click="showContact">查看联系方式</button>
        <button @click="changeName">修改名字</button>
        <button @click="changeAge">修改年龄</button>
     </div>
</template>

<script lang="ts">
    // JS或TS 交互逻辑
    export default{
        name:'person',//组件名 
        data(){
            return{
                name:'老罗',
                age:18,
                sex:'男',
                hobby:['吃饭','睡觉','打豆豆'],
                tel:'12345678901'
            }
        },
        methods:{
            showContact(){
                alert(this.tel)
            },
            changeName(){
                this.name='小王'
            },
            changeAge(){
                this.age+=1
            }
        }
    }
</script>

<style>
/* css样式 */
.person{
    background-color: #f66;
    box-shadow:0 0 10px;
    border-radius: 10px;
    padding: 20px;
}
button{
    margin: 0 15px;
}
</style>

