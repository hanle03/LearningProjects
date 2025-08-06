<template>
    <div class="address">
        <van-nav-bar fixed title="收获地址" left-arrow @click-left="$router.go(-1)" />
        <div class="noAddress" v-if="addressList.length===0">
            <van-empty description="亲，暂无收货地址" />
        </div>
        <div class="address-list" v-else>
          <AddressItem v-for="item in addressList" :key="item.address_id" :value="item" @input="setDefaultAddr" @delFn="delSelAddress" @editFn="editFn"></AddressItem>
        </div>
        <div class="footer-fixed">
            <div class="btn-item-main" @click="$router.push('/address/edit')">添加新地址</div>
        </div>
    </div>

</template>

<script>
import AddressItem from '@/components/AddressItem'
import { mapState, mapActions } from 'vuex'
export default {
  name: 'AddressIndex',
  computed: {
    ...mapState('address', ['addressList'])
  },
  async created () {
    // if (!this.addressList || this.addressList.length < 1) {

    // }
    await this.getAddressList()
  },
  methods: {
    ...mapActions('address', ['getAddressList', 'setDeafult', 'delAddress']),
    // 设置默认地址
    async setDefaultAddr (addressId) {
      await this.setDeafult(addressId)
      this.$router.push('/pay')
    },
    // 删除地址
    delSelAddress (addressId) {
      this.$dialog.confirm({
        title: '提示',
        message: '您确定要删除当前地址吗？'
      })
        .then(() => {
          // on confirm
          this.delAddress(addressId)
        })
        .catch(() => {
          // on cancel
        })
    },
    // 修改地址
    editFn (addresId) {
      this.$router.push(`/address/edit?addresId=${addresId}`)
    }

  },
  components: {
    AddressItem
  }
}
</script>

<style lang="less" scoped>
.address{
    padding-top: 46px;
    padding-bottom: 45px;
    ::v-deep {
        .van-nav-bar__arrow {
        color: #333;
        }
    }
}
::v-deep .van-empty {
  padding: 100px 0;
  font-size: 24px;
  min-height: 400px;      // 可选：设置最小高度确保垂直居中效果明显

  .van-empty__image {
    width: 260px;
    height: 260px;
  }
  .van-empty__description{
    font-size: 16px;
  }
}
.address-list{
  padding-bottom: 30px;
  overflow: auto;
}
.footer-fixed {
    position: fixed;
    display: flex;
    left: 0;
    bottom: 0;
    height: 79px;
    width: 100%;
    border-bottom: 1px solid #ccc;
    background-color: #fff;
    padding: 0 20px;
    box-shadow: 0 -2px 29px 0 hsla(0, 0%, 59.2%, .24);
    justify-content: center;
    align-items: center; // 垂直居中
  .btn-item-main {
        width: 100%;
        height: 49px;
        line-height: 49px;
        text-align: center;
        background: linear-gradient(90deg, #f9211c, #ff6335);
        color: #fff;
        border-radius: 32px;
        font-size: 15px;
        &.disabled {
            background-color: #ff9779;
        }
    }

}
</style>
