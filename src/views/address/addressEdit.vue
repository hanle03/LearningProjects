<template>
    <div class="address-edit">
        <van-nav-bar fixed :title="!isEdit?'新增收获地址':'修改收获地址'" left-arrow @click-left="$router.go(-1)" />
        <div class="address-form">
            <div class="form-title">
                收获地址
            </div>
            <van-form @submit="onSubmit" v-if="!isEdit || (isEdit && this.region.length>0) ">
                <div class="form-content">
                    <van-field
                        v-model="name"
                        name="name"
                        label="姓名"
                        placeholder="姓名"
                        :rules="[{ required: true, message: '请输入姓名' }]"
                    />
                    <van-field
                        v-model="phone"
                        name="phone"
                        label="手机号"
                        placeholder="手机号"
                        :rules="[{ validator, message: '请输入手机号' }]"
                    />
                    <van-field
                        readonly
                        clickable
                        name="area"
                        :value="value"
                        label="地区"
                        placeholder="请选择省市区"
                        :rules="[{ required: true, message: '请选择省市区' }]"
                        @click="showArea = true"
                        />
                    <van-popup v-model="showArea" position="bottom">
                    <van-picker
                        ref = "picker"
                        show-toolbar
                        :columns="areaList"
                        @confirm="onConfirm"
                        @cancel="showArea = false"

                    />
                    </van-popup>
                    <van-field
                        v-model="detail"
                        name="detail"
                        label="详细地址"
                        placeholder="详细地址"
                        :rules="[{ required: true, message: '请输入详细地址' }]"
                    />
                </div>
                <div style="margin: 20px 5px;">
                    <van-button round block type="info" native-type="submit" color="linear-gradient(90deg, #f9211c, #ff6335)">提交</van-button>
                </div>
            </van-form>
            <van-skeleton v-else title :row="5" />
        </div>
    </div>
</template>

<script>
import { getRegion, addAddress, getAddrDetail, updataAddress } from '@/api/address'
import { getRegionTree, setRegionTree } from '@/utils/storage'
export default {
  name: 'AddressEdit',
  data () {
    return {
      isEdit: false,
      addressId: '',
      name: '',
      phone: '',
      value: '', // 地区输入框内容
      detail: '',
      showArea: false, // 是否显示地区下拉框列表的标识
      areaList: [], // 地区下拉框列表数据
      region: [], // 表单提交内容
      baseRegion: {} // 查询地址详细信息的结果
    }
  },
  watch: {
    showArea: {
      handler (newValue) {
        if (newValue && this.isEdit && this.baseRegion.province) {
          this.setRegionTreeDefult(this.baseRegion.province, this.baseRegion.city, this.baseRegion.region)
        }
      }
    }
  },
  methods: {
    // 表单校验手机号
    validator (val) {
      return /^1[3-9]\d{9}$/.test(val)
    },
    // 区域选择器拼装结果
    onConfirm (values) {
      //   this.value = values
      //     .filter((item) => !!item)
      //     .map((item) => item.name)
      //     .join('/')
      this.value = values.join('/')
      const regionTree = getRegionTree()
      let list; let city = {}
      const regionVal = []
      values.forEach((item, index) => {
        if (index === 0) {
          list = Object.values(regionTree.list).find(val => val.name === item)
          regionVal.push({
            value: list.id,
            label: item
          })
        } else if (index === 1) {
          city = Object.values(list.city).find(val => val.name === item)
          regionVal.push({
            value: city.id,
            label: item
          })
        } else if (index === 2) {
          const region = Object.values(city.region).find(val => val.name === item)
          regionVal.push({
            value: region.id,
            label: item
          })
        }
      })
      this.region = regionVal
      this.showArea = false
    },
    // 提交表单数据
    async onSubmit (values) {
      const { name, phone, detail } = values
      const region = this.region
      if (this.isEdit) {
        await updataAddress(this.addressId, {
          name,
          phone,
          region,
          detail
        })
      } else {
        await addAddress({
          name,
          phone,
          region,
          detail
        })
      }

      this.$router.push('/address')
    },
    // 获取区域下拉列表
    async getRegionTree () {
      let regionTree = getRegionTree()
      if (regionTree.length < 1) {
        const { data } = await getRegion()
        regionTree = data
        setRegionTree(regionTree)
      }
      this.areaList = this.reorganizeTres(regionTree.list, 'list')
    },
    // 递归组装下拉列表树
    reorganizeTres (regionTree, searchKey) {
      const res = []
      let nextKey = ''
      if (searchKey === 'list') {
        nextKey = 'city'
      } else if (searchKey === 'city') {
        nextKey = 'region'
      }
      Object.keys(regionTree).forEach((key) => {
        const value = regionTree[key]
        const columns = {
          text: value.name
        }
        if (nextKey !== '' && value[nextKey]) {
          columns.children = this.reorganizeTres(value[nextKey], nextKey)
        }
        res.push(columns)
      })
      return res
    },
    // 设置区域树默认值
    setRegionTreeDefult (province, city, region) {
      this.$nextTick(() => {
        // console.log(this.$refs)
        this.$refs.picker.setValues([province, city, region])
        this.baseRegion = {}
      })
    }
  },
  async created () {
    this.getRegionTree()
    this.addressId = this.$route.query.addresId
    if (this.addressId && this.addressId !== '') {
      this.isEdit = true
      const { data: { detail } } = await getAddrDetail(this.addressId)
      this.name = detail.name
      this.phone = detail.phone
      this.detail = detail.detail
      this.value = Object.values(detail.region).join('/')
      this.baseRegion = detail.region
      this.region.push({
        label: detail.region.province,
        value: detail.province_id
      })
      this.region.push({
        label: detail.region.city,
        value: detail.city_id
      })
      this.region.push({
        label: detail.region.region,
        value: detail.region_id
      })
    } else {
      this.isEdit = false
    }
  }
}
</script>

<style lang="less" scoped>
.address-edit{
    padding-top: 46px;
    padding-bottom: 46px;
    ::v-deep {
        .van-nav-bar__arrow {
        color: #333;
        }
    }
    .form-title{
        padding-top: 20px;
        padding-bottom: 5px;
        padding-left: 15px;
        color: #455a6499;
        font-size: 13px;
    }
    .van-form{
        padding: 0 10px;

    }
    .form-content{
        border: 1px solid #f3f3f3;
        border-radius: 10px;
        box-shadow: 0 -2px 20px 0 hsla(0, 0%, 59.2%, .10);
        // .van-field{
        //     height: 50px;
        // }
    }
}
</style>
