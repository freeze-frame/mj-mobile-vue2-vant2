<template>
  <div class="layout-page">
    <p>主页</p>
    <!-- 二级路由的出口 -->
    <router-view></router-view>
    <!-- 底部标签 -->
    <van-tabbar route>
      <van-tabbar-item icon="label-o" to="/article">面经列表</van-tabbar-item>
      <van-tabbar-item icon="star-o" to="/collect">收藏</van-tabbar-item>
      <van-tabbar-item icon="like-o" to="/like">喜欢</van-tabbar-item>
      <van-tabbar-item icon="wap-home-o" to="/user">我的</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script>
export default {
  name: 'layout-page',
  data () {
    return {}
  }
}
</script>

<style lang="less" scoped></style>
