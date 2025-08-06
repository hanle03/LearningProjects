<template>
<div class="count-box">
    <button @click="handleSub" class="minus">-</button>
    <input :value="value" @change="handleChange" class="inp" type="text">
    <button @click="handleAdd" class="add">+</button>
</div>
</template>

<script>
export default {
  name: 'CountBox',
  props: {
    value: {
      type: Number,
      default: 1
    }
  },
  methods: {
    handleSub () {
      if (this.value <= 1) {
        return
      }
      this.$emit('input', this.value - 1)
    },
    handleAdd () {
      this.$emit('input', this.value + 1)
    },
    handleChange (e) {
      const val = +e.target.value
      // 如果输入的值是字符串或者小于0，则还原输入框数据
      if (isNaN(val) || val < 1) {
        e.target.value = this.value
        return
      }
      this.$emit('input', val)
    }
  }

}
</script>

<style lang="less" scoped>
.count-box{
    width: 110px;
    display: flex;
        .minus, .add{
            width: 30px;
            height: 30px;
            outline: none;
            border: 0px;
            background-color: #efefef;
        }
        .inp{
            width: 40px;
            height: 30px;
            margin: 0 5px;
            text-align: center;
            outline: none;
            border: 0px;
            background-color: #efefef;
        }
}
</style>
