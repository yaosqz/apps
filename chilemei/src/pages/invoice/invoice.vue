<template>
  <view class="invoice_page">
    <view class="section">
      <text class="section_title">发票类型</text>
      <view class="option_list">
        <view class="option_item" v-for="(opt, idx) in options" :key="idx"
              :class="{'active': selected === idx}" @tap="selected = idx">
          <text class="option_text">{{opt}}</text>
          <text class="check_mark" v-if="selected === idx">✓</text>
        </view>
      </view>
    </view>

    <view class="section" v-if="selected === 1">
      <text class="section_title">发票抬头</text>
      <input class="form_input" v-model="invoiceTitle" placeholder="请输入发票抬头" />
    </view>

    <view class="section" v-if="selected === 2">
      <text class="section_title">发票信息</text>
      <view class="form_row">
        <text class="form_label">抬头</text>
        <input class="form_input" v-model="invoiceTitle" placeholder="公司名称" />
      </view>
      <view class="form_row">
        <text class="form_label">税号</text>
        <input class="form_input" v-model="taxNumber" placeholder="纳税人识别号" />
      </view>
    </view>

    <view class="save_btn" @tap="saveInvoice">
      <text class="save_btn_text">确定</text>
    </view>
  </view>
</template>

<script>
import { SAVE_INVOICE } from '@/store/mutation-types'

export default {
  data() {
    return {
      options: ['不开发票', '个人发票', '公司发票'],
      selected: 0,
      invoiceTitle: '',
      taxNumber: '',
    }
  },
  onLoad() {
    const invoice = this.$store.state.invoiceText || ''
    if (invoice && invoice !== '不开发票') {
      if (invoice.includes('公司')) {
        this.selected = 2
      } else {
        this.selected = 1
      }
      this.invoiceTitle = invoice.replace(/个人发票[：:]?/, '').replace(/公司发票[：:]?/, '').trim()
    }
  },
  methods: {
    saveInvoice() {
      let text = ''
      if (this.selected === 0) {
        text = '不开发票'
      } else if (this.selected === 1) {
        text = this.invoiceTitle ? `个人发票：${this.invoiceTitle}` : '个人发票'
      } else {
        if (!this.invoiceTitle) {
          return uni.showToast({ title: '请输入公司名称', icon: 'none' })
        }
        text = `公司发票：${this.invoiceTitle}`
      }
      this.$store.commit(SAVE_INVOICE, text)
      uni.navigateBack()
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/style/mixin.scss';

.invoice_page { background: #f5f5f5; min-height: 100vh; }

.section { background: #fff; padding: 24rpx; margin-bottom: 20rpx;
  .section_title { display: block; font-size: 30rpx; color: #333; font-weight: bold; margin-bottom: 18rpx; }
}

.option_item { @include fj; align-items: center; padding: 22rpx 0; border-bottom: 1rpx solid #f1f1f1;
  .option_text { font-size: 28rpx; color: #333; }
  .check_mark { font-size: 32rpx; color: $blue; }
  &.active .option_text { color: $blue; font-weight: bold; }
}

.form_row { @include fj; align-items: center; padding: 18rpx 0; border-bottom: 1rpx solid #f1f1f1;
  .form_label { font-size: 28rpx; color: #333; width: 100rpx; }
}
.form_input { flex: 1; font-size: 28rpx; color: #333; background: #f8f8f8; border-radius: 8rpx; padding: 14rpx 18rpx; margin-top: 4rpx; }

.save_btn { margin: 40rpx 24rpx; background: $blue; text-align: center; padding: 24rpx; border-radius: 10rpx;
  .save_btn_text { font-size: 32rpx; color: #fff; }
}
</style>
