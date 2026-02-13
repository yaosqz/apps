/**
 * 商铺评价数据
 *
 * 修改此文件可以更改商铺评价数据
 * 结构: { shopId: { scores, tags, list } }
 */
const ratings = {
  // 为每个店铺生成通用评价数据
  default: {
    scores: {
      overall_score: 4.7,
      compare_rating: 5.3,
      food_score: 4.6,
      order_score: 4.8,
      deliver_score: 4.7,
    },
    tags: [
      { name: '全部', count: 128, unsatisfied: false },
      { name: '满意', count: 98, unsatisfied: false },
      { name: '一般', count: 22, unsatisfied: false },
      { name: '不满意', count: 8, unsatisfied: true },
    ],
    list: [
      {
        username: '匿***用户',
        avatar: '',
        rated_at: '2026-02-10',
        time_spent_desc: '30分钟',
        rating: 5,
        rating_star: 5,
        rating_text: '味道很好，分量也足，送餐也很快，下次还会再点！',
        item_ratings: [{ food_name: '宫保鸡丁', image_hash: '' }],
      },
      {
        username: '美***家',
        avatar: '',
        rated_at: '2026-02-09',
        time_spent_desc: '35分钟',
        rating: 4,
        rating_star: 4,
        rating_text: '整体不错，就是等了稍微有点久。菜品味道很好！',
        item_ratings: [{ food_name: '红烧肉套餐', image_hash: '' }],
      },
      {
        username: '吃***饱',
        avatar: '',
        rated_at: '2026-02-08',
        time_spent_desc: '25分钟',
        rating: 5,
        rating_star: 5,
        rating_text: '包装很好，食物完全没有洒出来。味道正宗！',
        item_ratings: [],
      },
      {
        username: '小***同学',
        avatar: '',
        rated_at: '2026-02-07',
        time_spent_desc: '28分钟',
        rating: 5,
        rating_star: 5,
        rating_text: '性价比很高，量大味美，推荐！',
        item_ratings: [],
      },
      {
        username: '外***控',
        avatar: '',
        rated_at: '2026-02-06',
        time_spent_desc: '40分钟',
        rating: 3,
        rating_star: 3,
        rating_text: '味道一般般吧，可能是口味偏好不同。',
        item_ratings: [],
      },
    ],
  },
};

export default ratings;
