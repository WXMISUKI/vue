<template>
    <main class="box">
        <header class="header">
            <span>头部-我的</span>
        </header>

        <div class="content">
            我的-内容-部分
            <van-button @click="$router.push('/order/1234')">我的订单</van-button>
            <van-button @click="$router.push('/live')">直播列表</van-button>
        </div>
    </main>
</template>