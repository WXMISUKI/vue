<script>
// 手动导入，麻烦
import { ElButton } from 'element-plus'
export default {
    data(){
        return{

        }
    },
    created(){},
    methods:{},
    components:{
        // ElButton
    }
}
</script>
<template>
    <div class='Home'>
        <main>
            <h1>Home Page</h1>
            <div class="mb-4">
                <el-button plain>Plain</el-button>
                <el-button type="primary" plain>Primary</el-button>
                <el-button type="success" plain>Success</el-button>
                <el-button type="info" plain>Info</el-button>
                <el-button type="warning" plain>Warning</el-button>
                <el-button type="danger" plain>Danger</el-button>
            </div>
        </main>
    </div>
</template>


<style lang='scss' scoped></style>