import request from '@/utils/request'

// 商品搜索
export const getGoods = (obj) => {
  const { sortType, sortPrice, categoryId, goodsName, page } = obj
  //   console.log(obj, goodsName)
  return request.get('/goods/list', {
    params: {
      sortType,
      sortPrice,
      categoryId,
      goodsName,
      page
    }

  })
}
// 商品详情
export const getGoodsDetail = (goodsId) => request.get('/goods/detail', {
  params: {
    goodsId
  }
})

// 商品评价列表
export const listRows = (goodsId, limit) => request.get('/comment/listRows', {
  params: {
    goodsId,
    limit
  }
})
