<template>
  <view class="choose_address_page">
    <view class="address_list" v-if="addressList.length > 0">
      <view class="address_item" v-for="addr in addressList" :key="addr.id" @tap="selectAddress(addr)">
        <view class="addr_info">
          <view class="addr_top">
            <text class="addr_name">{{addr.name}}</text>
            <text class="addr_phone">{{addr.phone}}</text>
            <text class="addr_tag" v-if="addr.tag">{{addr.tag}}</text>
          </view>
          <text class="addr_detail">{{addr.address}}</text>
        </view>
        <text class="addr_check" v-if="choosedId === addr.id">✓</text>
      </view>
    </view>

    <view class="no_address" v-else>
      <text class="no_address_text">暂无收货地址</text>
    </view>

    <!-- 新增地址 -->
    <view class="add_address_section">
      <text class="section_title">新增收货地址</text>
      <view class="form_row">
        <text class="form_label">联系人</text>
        <input class="form_input" v-model="newAddress.name" placeholder="姓名" />
      </view>
      <view class="form_row">
        <text class="form_label">手机号</text>
        <input class="form_input" v-model="newAddress.phone" placeholder="11位手机号" type="number" />
      </view>
      <view class="form_row">
        <text class="form_label">地址</text>
        <input class="form_input" v-model="newAddress.address" placeholder="详细地址" />
      </view>
      <view class="form_row">
        <text class="form_label">标签</text>
        <view class="tag_list">
          <text class="tag_option" :class="{'active': newAddress.tag === t}"
                v-for="t in tags" :key="t" @tap="newAddress.tag = t">{{t}}</text>
        </view>
      </view>
      <view class="save_btn" @tap="saveNewAddress">
        <text class="save_btn_text">保存并使用</text>
      </view>
    </view>
  </view>
</template>

<script>
import { mapState, mapMutations } from 'vuex'
import { getAddressList } from '@/service/getData'
import { CHOOSE_ADDRESS, SAVE_ADDRESS } from '@/store/mutation-types'

export default {
  data() {
    return {
      addressList: [],
      choosedId: null,
      tags: ['家', '公司', '学校'],
      newAddress: {
        name: '',
        phone: '',
        address: '',
        tag: '家',
      },
    }
  },
  computed: {
    ...mapState(['choosedAddress']),
  },
  async onLoad() {
    const list = await getAddressList()
    this.addressList = list
    if (this.choosedAddress) {
      this.choosedId = this.choosedAddress.id
    }
  },
  methods: {
    ...mapMutations([CHOOSE_ADDRESS, SAVE_ADDRESS]),
    selectAddress(addr) {
      this.choosedId = addr.id
      this[CHOOSE_ADDRESS](addr)
      uni.navigateBack()
    },
    saveNewAddress() {
      if (!this.newAddress.name) {
        return uni.showToast({ title: '请输入联系人', icon: 'none' })
      }
      if (!this.newAddress.phone || this.newAddress.phone.length !== 11) {
        return uni.showToast({ title: '请输入正确手机号', icon: 'none' })
      }
      if (!this.newAddress.address) {
        return uni.showToast({ title: '请输入详细地址', icon: 'none' })
      }
      const addr = {
        id: Date.now(),
        ...this.newAddress,
      }
      this.addressList.push(addr)
      this[SAVE_ADDRESS](addr)
      this.selectAddress(addr)
    }
  }
}
</script>

<style lang="scss" scoped>
@import '@/style/mixin.scss';

.choose_address_page { background: #f5f5f5; min-height: 100vh; }

.address_item { background: #fff; padding: 24rpx; margin-bottom: 2rpx; display: flex; align-items: center;
  .addr_info { flex: 1; }
  .addr_top { margin-bottom: 8rpx;
    .addr_name { font-size: 30rpx; color: #333; font-weight: bold; margin-right: 14rpx; }
    .addr_phone { font-size: 24rpx; color: #666; margin-right: 10rpx; }
    .addr_tag { font-size: 20rpx; color: $blue; border: 1rpx solid $blue; padding: 2rpx 8rpx; border-radius: 6rpx; }
  }
  .addr_detail { font-size: 24rpx; color: #999; }
  .addr_check { font-size: 36rpx; color: $blue; }
}

.no_address { padding: 60rpx; text-align: center;
  .no_address_text { font-size: 28rpx; color: #999; }
}

.add_address_section { background: #fff; margin-top: 20rpx; padding: 24rpx;
  .section_title { display: block; font-size: 30rpx; color: #333; font-weight: bold; margin-bottom: 24rpx; }
}
.form_row { @include fj; align-items: center; padding: 18rpx 0; border-bottom: 1rpx solid #f1f1f1;
  .form_label { font-size: 28rpx; color: #333; width: 130rpx; min-width: 130rpx; }
  .form_input { flex: 1; font-size: 28rpx; color: #333; }
}
.tag_list { display: flex; flex: 1; gap: 14rpx;
  .tag_option { font-size: 24rpx; color: #666; padding: 8rpx 24rpx; border: 1rpx solid #ddd; border-radius: 8rpx;
    &.active { color: $blue; border-color: $blue; background: #f0f7ff; }
  }
}
.save_btn { background: $blue; text-align: center; padding: 22rpx; border-radius: 10rpx; margin-top: 30rpx;
  .save_btn_text { font-size: 30rpx; color: #fff; }
}
</style>
