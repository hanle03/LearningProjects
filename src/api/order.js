import request from '@/utils/request'

// 订单结算
export const checkOrder = (mode, obj) => request.get('/checkout/order', {
  params: {
    mode, // 购买方式，buyNow：立即购买， cart: 购物车购买
    delivery: 10, // 配送方式（10快递配送 20上门自提）
    // shopId: 0, // 自提门店ID
    couponId: 0, // 优惠券ID
    isUsePoints: 0, // 是否使用积分抵扣（1使用 0不使用）
    ...obj
  }
})

// 提交订单
export const submitOrder = (mode, obj) => request.post('/checkout/submit', {
  mode, // 购买方式，buyNow：立即购买， cart: 购物车购买
  delivery: 10, // 配送方式（10快递配送 20上门自提）
  couponId: 0, // 优惠券ID
  isUsePoints: 0, // 是否使用积分抵扣（1使用 0不使用）
  payType: 10, // 支付方式，10：余额支付
  ...obj
})

// 订单列表
export const getMyOrderList = (dataType, page) => request.get('/order/list', {
  params: {
    dataType,
    page
  }
})
