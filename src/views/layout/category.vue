<template>
  <div class="category">
    <!-- 分类 -->
    <van-nav-bar title="全部分类" fixed />

    <!-- 搜索框 -->
    <van-search
      readonly
      shape="round"
      background="#f1f1f2"
      placeholder="请输入搜索关键词"
      @click="$router.push('/search')"
    />

    <!-- 分类列表 -->
    <div class="list-box">
      <div class="left" >
        <ul @touchstart="startTouch" @touchmove="moveEl" @touchend="endTouch" :style="`transform: translateY(${diffY}px);`">
          <li v-for="(item, index) in list" :key="item.category_id">
            <a :class="{ active: index === activeIndex }" @click="activeIndex = index" href="javascript:;">{{ item.name }}</a>
          </li>
        </ul>
      </div>
      <div class="right">
        <div @click="$router.push(`/searchlist?categoryId=${item.category_id}`)" v-for="item in list[activeIndex]?.children" :key="item.category_id" class="cate-goods">
          <img :src="item.image?.external_url" alt="">
          <p>{{ item.name }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getCategoryData } from '@/api/category'
export default {
  name: 'CategoryPage',
  created () {
    this.getCategoryList()
  },
  data () {
    return {
      list: [],
      activeIndex: 0,
      startY: 0,
      diffY: 0

    }
  },
  methods: {
    async getCategoryList () {
      const { data: { list } } = await getCategoryData()
      this.list = list
    },
    startTouch (e) {
      // e.preventDefault()
      // console.log('开始拖动', e.currentTarget, e.target)
      this.startY = e.touches[0].pageY
    },
    moveEl (e) {
      const currentY = e.touches[0].pageY
      const thisDiffY = currentY - this.startY
      if (thisDiffY > 100) {
        return
      }
      this.diffY = thisDiffY
      // e.currentTarget.style.transform = `translateY(${this.diffY}px)`
    },
    endTouch (e) {
      const threshold = 100
      if (this.diffY > threshold) {
        // 执行下拉刷新逻辑，这里可添加数据请求等代码
        // console.log('执行下拉刷新')
      }
      e.currentTarget.style.transform = 'transform 0.3s ease - in - out'
      // e.currentTarget.style.transform = 'translateY(0px)'
      this.startY = 0
      this.diffY = 0
    }
  }
}
</script>

<style lang="less" scoped>
// 主题 padding
.category {
  padding-top: 100px;
  padding-bottom: 50px;
  height: 100vh;
  .list-box {
    height: 100%;
    display: flex;
    .left {
      width: 85px;
      height: 100%;
      background-color: #f3f3f3;
      overflow: auto;
      a {
        display: block;
        height: 45px;
        line-height: 45px;
        text-align: center;
        color: #444444;
        font-size: 12px;
        &.active {
          color: #fb442f;
          background-color: #fff;
        }
      }
      ul {
        overflow-y: auto;
        -webkit-overflow-scrolling: touch;
      }
    }
    .right {
      flex: 1;
      height: 100%;
      background-color: #ffffff;
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-start;
      align-content: flex-start;
      padding: 10px 0;
      overflow: auto;

      .cate-goods {
        width: 33.3%;
        margin-bottom: 10px;
        img {
          width: 70px;
          height: 70px;
          display: block;
          margin: 5px auto;
        }
        p {
          text-align: center;
          font-size: 12px;
        }
      }
    }
  }
}

// 导航条样式定制
.van-nav-bar {
  z-index: 999;
}

// 搜索框样式定制
.van-search {
  position: fixed;
  width: 100%;
  top: 46px;
  z-index: 999;
}
</style>
