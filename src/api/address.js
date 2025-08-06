import request from '@/utils/request'

// 获取当前帐号的收获地址
export const getAddressList = () => request.get('/address/list')

// 获取省市区列表
export const getRegion = () => request.get('/region/tree')

// 获取默认收货地址
export const getDefaultAddr = () => request.get('/address/defaultId')

// 获取收获地址详细信息
export const getAddrDetail = (addressId) => request.get('/address/detail', { params: { addressId } })

// 添加收获地址
export const addAddress = (form) => {
  const { name, phone, region, detail } = form
  return request.post('/address/add', {
    form: { name, phone, region, detail }
  })
}

// 删除收获地址
export const delAddress = (addressId) => request.post('/address/remove', { addressId })

// 设置默认收货地址
export const setDefaultAddr = (addressId) => request.post('/address/setDefault', { addressId })

// 编辑收获地址
export const updataAddress = (addressId, form) => {
  const { name, phone, region, detail } = form
  return request.post('/address/edit', {
    addressId,
    form: { name, phone, region, detail }
  })
}
