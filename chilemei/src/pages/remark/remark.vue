<template>
  <view class="remark_page">
    <view class="section">
      <text class="section_title">备注内容</text>
      <textarea class="remark_input" v-model="remarkInput" placeholder="请输入备注信息，如口味偏好、过敏信息等"
                :maxlength="200" auto-height />
      <text class="char_count">{{remarkInput.length}}/200</text>
    </view>

    <view class="section">
      <text class="section_title">常用备注</text>
      <view class="tag_wrap">
        <text class="tag_item" v-for="(tag, idx) in quickTags" :key="idx"
              :class="{'active': remarkInput.includes(tag)}"
              @tap="toggleTag(tag)">{{tag}}</text>
      </view>
    </view>

    <view class="save_btn" @tap="saveRemark">
      <text class="save_btn_text">确定</text>
    </view>
  </view>
</template>

<script>
import { SAVE_REMARK } from '@/store/mutation-types'

export default {
  data() {
    return {
      remarkInput: '',
      quickTags: ['不要辣', '少辣', '多辣', '不要香菜', '不要醋', '不要葱', '少油少盐', '多加饭', '米饭加热']
    }
  },
  onLoad() {
    this.remarkInput = this.$store.state.remarkText || ''
  },
  methods: {
    toggleTag(tag) {
      if (this.remarkInput.includes(tag)) {
        this.remarkInput = this.remarkInput.replace(tag, '').replace(/[,，\s]+/g, ' ').trim()
      } else {
        this.remarkInput = this.remarkInput ? this.remarkInput + ' ' + tag : tag
      }
    },
    saveRemark() {
      this.$store.commit(SAVE_REMARK, this.remarkInput)
      uni.navigateBack()
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/style/mixin.scss';

.remark_page { background: #f5f5f5; min-height: 100vh; }

.section { background: #fff; padding: 24rpx; margin-bottom: 20rpx;
  .section_title { display: block; font-size: 30rpx; color: #333; font-weight: bold; margin-bottom: 18rpx; }
}

.remark_input { width: 100%; min-height: 160rpx; font-size: 28rpx; color: #333; background: #f8f8f8; border-radius: 10rpx; padding: 20rpx; box-sizing: border-box; }
.char_count { display: block; text-align: right; font-size: 22rpx; color: #ccc; margin-top: 8rpx; }

.tag_wrap { display: flex; flex-wrap: wrap; gap: 14rpx; }
.tag_item { font-size: 24rpx; color: #666; padding: 10rpx 24rpx; border: 1rpx solid #ddd; border-radius: 30rpx;
  &.active { color: $blue; border-color: $blue; background: #f0f7ff; }
}

.save_btn { margin: 40rpx 24rpx; background: $blue; text-align: center; padding: 24rpx; border-radius: 10rpx;
  .save_btn_text { font-size: 32rpx; color: #fff; }
}
</style>
