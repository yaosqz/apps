<template>
  <view class="find_page">
    <view class="find_content">
      <text class="find_title">发现好食</text>
      <text class="find_desc">更多精彩功能即将上线，敬请期待...</text>
      <view class="feature_list">
        <view class="feature_item" v-for="(item, idx) in features" :key="idx">
          <text class="feature_icon">{{item.icon}}</text>
          <text class="feature_name">{{item.name}}</text>
          <text class="feature_desc">{{item.desc}}</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      features: [
        { icon: '🎁', name: '限时优惠', desc: '每日精选优惠餐品' },
        { icon: '🏆', name: '排行榜', desc: '本地热门商家排行' },
        { icon: '📝', name: '美食攻略', desc: '达人推荐必吃清单' },
        { icon: '🎯', name: '新店特惠', desc: '新开业商家特价活动' },
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/style/mixin.scss';

.find_page { background: #f5f5f5; min-height: 100vh; }
.find_content { padding: 40rpx 24rpx; }
.find_title { display: block; font-size: 40rpx; color: #333; font-weight: bold; margin-bottom: 14rpx; }
.find_desc { display: block; font-size: 26rpx; color: #999; margin-bottom: 40rpx; }

.feature_list { display: flex; flex-wrap: wrap; gap: 20rpx; }
.feature_item {
  width: calc(50% - 10rpx); background: #fff; border-radius: 16rpx; padding: 30rpx 20rpx; display: flex; flex-direction: column;
  .feature_icon { font-size: 50rpx; margin-bottom: 14rpx; }
  .feature_name { font-size: 30rpx; color: #333; font-weight: bold; margin-bottom: 8rpx; }
  .feature_desc { font-size: 22rpx; color: #999; }
}
</style>
