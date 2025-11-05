<template>
  <div class="register-page">
    <!-- 标题 -->
    <van-nav-bar title="注册账号" />
    <!-- 表单 -->
    <van-form @submit="onSubmit">
      <van-field
        v-model="username"
        name="username"
        label="用户名"
        :rules="userRule"
      />
      <van-field
        v-model="password"
        type="password"
        name="password"
        label="密码"
        :rules="pwdRule"
      />
      <div style="margin: 16px">
        <van-button block type="info" native-type="submit">注册</van-button>
      </div>
    </van-form>
    <!-- 超链接 -->
    <router-link class="login-link" to="/login">已有账号，立即登录</router-link>
  </div>
</template>

<script>
// 导入配置好的axios
import request from '@/untils/request'

export default {
  name: 'register-page',
  data () {
    return {
      username: '',
      password: '',
      userRule: [
        { required: true, message: '请填写用户名' },
        {
          // 用户名至少六位，至多10位，只能由数字组成
          pattern: /^[0-9]{6,10}$/,
          message: '用户名只能由数字组成，且长度为6-10位'
        }
      ],
      pwdRule: [
        {
          required: true,
          message: '请填写密码'
        },
        {
          pattern: /^(?![0-9]+$)(?![a-zA-Z]+$)[0-9A-Za-z]{6,16}$/,
          message: '密码至少6位，最多16位，必须包含数字和字母'
        }
      ]
    }
  },
  methods: {
    // 注册时触发
    async onSubmit (values) {
      console.log(this.username, this.password)
      const { data: res } = await request({
        url: '/h5/user/register',
        method: 'post',
        data: values
      })
      console.log(res)
    }
  }
}
</script>

<style lang="less" scoped>
.register-page {
  margin-top: 100px;
}
.login-link {
  float: right;
  margin-right: 20px;
  color: #3a97c2;
}
</style>
