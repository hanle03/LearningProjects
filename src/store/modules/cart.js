import { getCartList, changeCount, delSelect } from '@/api/cart'
import { Toast } from 'vant'

export default {
  namespaced: true,
  state () {
    return {
      cartList: []
    }
  },
  mutations: {
    // 更新购物车数据
    setCartList (state, obj) {
      state.cartList = obj
    },
    // 更新购物车商品列表的选择状态
    toggleCheck (state, goodsId) {
      const goods = state.cartList.find(item => item.goods.goods_id === goodsId)
      goods.isChecked = !goods.isChecked
    },
    // 更新全选状态
    toggleAllCheck: (state, isChecked) => state.cartList.forEach(item => { item.isChecked = isChecked }),
    // 更新购物车中商品数量
    changeCount (state, obj) {
      const { goodsId, goodsNum } = obj
      const goods = state.cartList.find(item => item.goods.goods_id === goodsId)
      if (goods) {
        goods.goods_num = goodsNum
      }
    }
  },
  actions: {
    // 查询并更新购物车列表
    async getCartAction (context) {
      const { data: { list } } = await getCartList()
      list.forEach(item => {
        item.isChecked = true
      })
      context.commit('setCartList', list)
    },
    // 更新购物车中的商品数量
    async changeCount (context, obj) {
      const { goodsId, goodsNum, goodsSkuId } = obj
      // 提交后台更新数据库
      await changeCount(goodsId, goodsNum, goodsSkuId)
      // 刷新前端页面数据
      context.commit('changeCount', {
        goodsId, goodsNum
      })
    },
    // 删除购物车商品
    async delSelect (context) {
      const selCartList = context.getters.selCartList
      const cartIds = selCartList.map(item => item.id)
      if (cartIds && cartIds.length > 0) {
        await delSelect(cartIds)
        Toast('删除成功')
        context.dispatch('getCartAction')
      }
    }
  },
  getters: {
    // 商品总数：种类 * 每种选中的数量
    cartTotal: state => state.cartList.reduce((sum, item) => sum + item.goods_num, 0),
    // 选中商品的列表
    selCartList: state => state.cartList.filter(item => item.isChecked),
    // 选中商品的总数
    selCount (state, getters) {
      return getters.selCartList.reduce((sum, item) => sum + item.goods_num, 0)
    },
    // 选中商品的总价
    selPrice (state, getters) {
      return getters.selCartList.reduce((sum, item) => sum + item.goods_num * item.goods.goods_price_min, 0).toFixed(2)
    },
    // 获取商品列表全选状态
    isAllChecked: state => state.cartList.every(item => item.isChecked)
  }
}
