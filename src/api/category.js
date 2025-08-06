import request from '@/utils/request'

export const getCategoryData = () => request.get('/category/list')
