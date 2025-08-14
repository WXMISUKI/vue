<template>
    <main class="box">
        <header class="header">
            <span>头部-404</span>
        </header>

        <div class="content">
            <van-empty image-size="100" description="404没有找到页面" />
            <van-button @click="$router.replace('/')">返回首页</van-button>
        </div>
    </main>
</template>