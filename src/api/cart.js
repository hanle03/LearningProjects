import request from '@/utils/request'

// 添加到购物车
export const addCart = (goodsId, goodsNum, goodsSkuId) => request.post('/cart/add', {
  goodsId,
  goodsNum,
  goodsSkuId
})

// 获取购物车列表
export const getCartList = () => request.get('/cart/list')

// 修改购物车商品数量
export const changeCount = (goodsId, goodsNum, goodsSkuId) => request.post('/cart/update', {
  goodsId,
  goodsNum,
  goodsSkuId
})

// 删除购物车商品
export const delSelect = (cartIds) => request.post('/cart/clear', {
  cartIds
})
