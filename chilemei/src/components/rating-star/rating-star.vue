<template>
  <view class="rating_star_container">
    <view class="star_row">
      <text v-for="i in 5" :key="i" class="star_char" :class="{'star_full': i <= fullStars, 'star_half': i === fullStars + 1 && hasHalf}">★</text>
    </view>
  </view>
</template>

<script>
export default {
  props: {
    rating: {
      type: Number,
      default: 0
    }
  },
  computed: {
    fullStars() {
      return Math.floor(this.rating)
    },
    hasHalf() {
      return this.rating - this.fullStars >= 0.5
    }
  }
}
</script>

<style lang="scss" scoped>
.rating_star_container {
  display: inline-flex;
}
.star_row {
  display: flex;
}
.star_char {
  font-size: 24rpx;
  color: #d1d1d1;
  margin-right: 2rpx;
  &.star_full {
    color: #ff6000;
  }
  &.star_half {
    color: #ffaa00;
  }
}
</style>
