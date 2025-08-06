<template>
    <div class="address-item">
        <div class="info-content">
            <span class="name">{{value.name}}</span>
            <span class="mobile">{{value.phone}}</span>
        </div>
        <div class="info-address">
            {{value.detail}}
        </div>
        <div class="line"></div>
        <div class="info-edit">
          <van-checkbox icon-size="15px" checked-color="#ee0a24" :value="value.isChecked" @click="setDefaultAddr">选择</van-checkbox>
            <div class="right">
              <div class="edit-btn" @click="$emit('editFn',value.address_id)">
                <van-icon name="edit" size="15px" /><span class="edit">编辑</span>
              </div>
              <div class="del-btn" @click="$emit('delFn',value.address_id)">
                <van-icon name="delete-o" size="15px" /><span class="del">删除</span>
              </div>
            </div>
        </div>

    </div>
</template>

<script>
export default {
  name: 'AddressItem',
  data () {
    return {
    }
  },
  computed: {

  },
  props: {
    value: {
      type: Object,
      default: () => {}
    }
  },
  methods: {
    setDefaultAddr () {
      this.$emit('input', this.value.address_id)
    }
  }
}
</script>

<style lang="less" scoped>
.address-item{
  height: 130px;
  margin-bottom: 6px;
  background-color: #fff;
  margin: 10px;
  padding: 13px 19px;
  font-size: 14px;
  color: #666;
  border: 1px solid #f3f3f3;
  border-radius: 8px;
  box-shadow: 0 -2px 20px 0 hsla(0, 0%, 59.2%, .14);
  .info-content{
    width: 100%;
    font-size: 15px;
    line-height: 30px;
    margin-bottom: 5px;
    color: #303133;
    .name{
      padding-right: 10px;
    }
  }
  .info-address{
    width: 100%;
    font-size: 14px;
  }
  .line{
    margin: 15px 0;
    width: 100%;
    border-bottom: 1px solid #f3f3f3;
  }
  .info-edit{
    display: flex;
    .van-checkbox{
      line-height: 15px;
    }
    .right{
      flex: 1;
      display: flex;
      justify-content: end;
      line-height: 15px;
      .edit-btn{
        padding-right: 15px;
      }
    }
  }
}
</style>
