import request from '@/utils/request'

// 获取图形验证码
export const getPicCode = () => request.get('/captcha/image')

// 获取短信验证码
export const getMsgCode = (captchaCode, captchaKey, mobile) => request.post('/captcha/sendSmsCaptcha', {
  form: {
    captchaCode,
    captchaKey,
    mobile
  }
})

// 短信验证码登录
export const codeLogin = (mobile, smsCode) => request.post('/passport/login', {
  form: {
    isParty: false,
    partyData: {},
    mobile,
    smsCode
  }
})
