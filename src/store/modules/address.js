import { getAddressList, getDefaultAddr, setDefaultAddr, delAddress } from '@/api/address'

export default {
  namespaced: true,
  state () {
    return {
      addressList: []
    }
  },
  mutations: {
    setAddressList (state, obj) {
      state.addressList = obj
    }
  },
  actions: {
    async getAddressList (context) {
      const { data: { list } } = await getAddressList()
      const { data: { defaultId } } = await getDefaultAddr()

      list.forEach(item => {
        if (item.address_id === defaultId) {
          item.isChecked = true
        } else {
          item.isChecked = false
        }
      })
      context.commit('setAddressList', list)
    },
    async setDeafult (context, addressId) {
      await setDefaultAddr(addressId)
      const list = context.state.addressList
      list.forEach(item => {
        if (item.address_id === addressId) {
          item.isChecked = true
        } else {
          item.isChecked = false
        }
      })
      context.commit('setAddressList', list)
    },
    async delAddress (context, addressId) {
      await delAddress(addressId)
      const newList = context.state.addressList.filter(item => item.address_id !== addressId)
      context.commit('setAddressList', newList)
    }
  },
  getters: {

  }
}
