<template>
  <div class="login">
    <van-nav-bar
      title="会员登录"
      left-arrow
      @click-left="$router.go(-1)"
    />
    <div class="container">
      <div class="title">
        <h3>手机号登录</h3>
        <p>未注册的手机号登录后将自动注册</p>
      </div>

      <div class="form">
        <div class="form-item">
          <input v-model="mobile" class="inp" maxlength="11" placeholder="请输入手机号码" type="text">
        </div>
        <div class="form-item">
          <input v-model="picCode" class="inp" maxlength="5" placeholder="请输入图形验证码" type="text">
          <!-- <img src="@/assets/code.png" alt=""> -->
          <img :src="picUrl" alt="" @click="getPicCode" v-if="picUrl">
        </div>
        <div class="form-item">
          <input class="inp" v-model="msgCode" placeholder="请输入短信验证码" type="text">
          <button @click="getCode">{{totalSecond == second && timer === null ? '获取验证码':'重新发送('+  second + ')秒'}}</button>
        </div>
      </div>

      <div class="login-btn" @click="login">登录</div>
    </div>
  </div>
</template>

<script>
import { getPicCode, getMsgCode, codeLogin } from '@/api/login'
export default {
  name: 'LoginIndex',
  created () {
    this.getPicCode()
  },
  data () {
    return {
      picCode: '',
      picUrl: '',
      picKey: '',
      totalSecond: 60, // 总倒计时秒数
      second: 60, // 倒计时的秒数
      timer: null, // 倒计时定时器
      mobile: '',
      msgCode: ''
    }
  },
  methods: {
    // 获取图形验证码
    async getPicCode () {
      const res = await getPicCode()
      // console.log(res)
      // this.$toast('获取验证码成功')

      const { data: { base64, key } } = res
      this.picUrl = base64
      this.picKey = key
    },
    // 验证手机号和图片验证码是否有效
    validFn () {
      if (!/^1[3-9]\d{9}$/.test(this.mobile)) {
        this.$toast('请输入正确的手机号')
        return false
      }
      if (!/^\w{4}$/.test(this.picCode)) {
        this.$toast('请输入正确的图形验证码')
        return false
      }
      return true
    },
    // 获取短信验证码
    async getCode () {
      if (!this.validFn()) {
        return
      }
      if (this.second < this.totalSecond || this.timer != null) {
        return
      }
      await getMsgCode(this.picCode, this.picKey, this.mobile)
      this.timer = setInterval(() => {
        this.second--
        if (this.second < 1) {
          clearInterval(this.timer)
          this.timer = null
          this.second = this.totalSecond
        }
      }, 1000)

      this.$toast('发送成功，请注意查收')
    },
    // 短信验证码登录
    async login () {
      if (!this.validFn()) {
        return
      }
      if (!/^\d{6}$/.test(this.msgCode)) {
        this.$toast('请输入正确的短信验证码')
        return false
      }
      const res = await codeLogin(this.mobile, this.msgCode)
      // console.log(res)
      this.$store.commit('user/setUserInfo', res.data)
      this.$toast('登录成功')
      const url = this.$route.query.backUrl
      if (url) {
        this.$router.replace(url)
      } else {
        this.$router.push('/')
      }
    }
  },
  // vue 生命周期钩子 - 页面销毁时触发
  beforeDestroy () {
    clearInterval(this.timer)
  }
}
</script>

<style lang='less' scoped>
.container {
  padding: 49px 29px;

  .title {
    margin-bottom: 20px;
    h3 {
      font-size: 26px;
      font-weight: normal;
    }
    p {
      line-height: 40px;
      font-size: 14px;
      color: #b8b8b8;
    }
  }

  .form-item {
    border-bottom: 1px solid #f3f1f2;
    padding: 8px;
    margin-bottom: 14px;
    display: flex;
    align-items: center;
    .inp {
      display: block;
      border: none;
      outline: none;
      height: 32px;
      font-size: 14px;
      flex: 1;
    }
    img {
      width: 94px;
      height: 31px;
    }
    button {
      height: 31px;
      border: none;
      font-size: 13px;
      color: #cea26a;
      background-color: transparent;
      padding-right: 9px;
    }
  }

  .login-btn {
    width: 100%;
    height: 42px;
    margin-top: 39px;
    background: linear-gradient(90deg,#ecb53c,#ff9211);
    color: #fff;
    border-radius: 39px;
    box-shadow: 0 10px 20px 0 rgba(0,0,0,.1);
    letter-spacing: 2px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
