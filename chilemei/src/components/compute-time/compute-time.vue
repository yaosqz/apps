<template>
  <text class="compute_time">{{timerText}}</text>
</template>

<script>
export default {
  data() {
    return {
      timerText: '',
      timer: null,
      totalSeconds: 900,
    }
  },
  emits: ['timeout'],
  mounted() {
    this.startCountdown()
  },
  beforeUnmount() {
    if (this.timer) clearInterval(this.timer)
  },
  methods: {
    startCountdown() {
      this.updateText()
      this.timer = setInterval(() => {
        this.totalSeconds--
        if (this.totalSeconds <= 0) {
          clearInterval(this.timer)
          this.timerText = '已超时'
          this.$emit('timeout')
          return
        }
        this.updateText()
      }, 1000)
    },
    updateText() {
      const min = Math.floor(this.totalSeconds / 60)
      const sec = this.totalSeconds % 60
      this.timerText = `${min}分${sec < 10 ? '0' + sec : sec}秒`
    }
  }
}
</script>

<style lang="scss" scoped>
.compute_time {
  color: #ff6000;
  font-size: 28rpx;
}
</style>
