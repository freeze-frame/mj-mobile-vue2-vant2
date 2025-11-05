<template>
  <div class="login-page">
    <!-- 标题 -->
    <van-nav-bar title="面经登录" />
    <!-- 表单 -->
    <van-form @submit="onSubmit">
      <van-field
        v-model="username"
        name="username"
        label="用户名"
        placeholder="用户名"
        :rules="[{ required: true, message: '请填写用户名' }]"
      />
      <van-field
        v-model="password"
        type="password"
        name="password"
        label="密码"
        placeholder="密码"
        :rules="[{ required: true, message: '请填写密码' }]"
      />
      <div style="margin: 16px">
        <van-button
          block
          type="info"
          native-type="submit"
          style="background-color: #ff7519"
          >登录</van-button
        >
      </div>
    </van-form>
    <!-- 超链接 -->
    <router-link class="register-link" to="/register">注册账号</router-link>
  </div>
</template>

<script>
import request from '@/untils/request.js'
export default {
  name: 'login-page',
  data () {
    return {
      username: '',
      password: ''
    }
  },
  methods: {
    // 点击登录时执行
    async onSubmit (values) {
      console.log(this.username, this.password)
      // 登录逻辑
      const { data: res } = await request({
        url: '/h5/user/login',
        method: 'post',
        data: values
      })
      console.log(res)
      if (res.code === 10000) {
        this.$toast('登录成功')
        // 存储token
        localStorage.setItem('token', res.data.token)
        this.$router.push('/home')
      } else {
        this.$toast('登录失败，账号或密码错误！')
      }
    }
  }
}
</script>

<style lang="less" scoped>
.login-page {
  margin-top: 100px;
}
.register-link {
  float: right;
  margin-right: 20px;
  color: #3a97c2;
}
</style>
