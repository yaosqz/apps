/* eslint-disable */
// Mock data for the e-commerce demo application
// This file contains all the mock data to simulate backend responses

const mockData = {
  // Homepage banner images
  indexImgs: [
    {
      imgUrl: '/static/images/items2/unsplash-1441986300917-64674bd600d8.jpg',
      relation: '1',
      seq: 1
    },
    {
      imgUrl: '/static/images/items2/unsplash-1472851294608-062f824d29cc.jpg',
      relation: '2',
      seq: 2
    },
    {
      imgUrl: '/static/images/items2/unsplash-1534452203293-494d7ddbf7e0.jpg',
      relation: '3',
      seq: 3
    }
  ],

  // News/announcements
  notices: [
    {
      id: 1,
      title: '欢迎来到Mall4Uni商城演示版',
      content: '<p>这是一个演示版本的商城系统，所有数据均为模拟数据。您可以体验完整的购物流程，包括浏览商品、加入购物车、下单等功能。</p>',
      createTime: '2024-08-31 10:00:00'
    },
    {
      id: 2,
      title: '新用户注册立享优惠',
      content: '<p>新用户注册即可获得专属优惠券，更有精选商品等您来选购！</p>',
      createTime: '2024-08-30 15:30:00'
    }
  ],

  // Product tags/categories for homepage
  prodTags: [
    {
      id: 1,
      title: '热销商品',
      style: '1',
      prods: [
        {
          prodId: '1',
          prodName: '经典白色T恤',
          price: 89.00,
          oriPrice: 129.00,
          pic: '/static/images/items2/unsplash-1521572163474-6864f9cf17ab.jpg',
          soldNum: 356
        },
        {
          prodId: '2',
          prodName: 'iPhone 15 Pro',
          price: 8999.00,
          oriPrice: 9999.00,
          pic: '/static/images/items2/unsplash-1695048133142-1a20484d2569.jpg',
          soldNum: 128
        },
        {
          prodId: '3',
          prodName: '智能蓝牙耳机',
          price: 299.00,
          oriPrice: 399.00,
          pic: '/static/images/items2/unsplash-1505740420928-5e560c06d30e.jpg',
          soldNum: 567
        }
      ]
    },
    {
      id: 2,
      title: '每日上新',
      style: '2',
      prods: [
        {
          prodId: '4',
          prodName: '保湿面霜套装',
          price: 179.00,
          oriPrice: 258.00,
          pic: '/static/images/items2/unsplash-1596462502278-27bfdc403348.jpg',
          soldNum: 234
        },
        {
          prodId: '5',
          prodName: '运动休闲鞋',
          price: 199.00,
          oriPrice: 299.00,
          pic: '/static/images/items2/unsplash-1549298916-b41d501d3772.jpg',
          soldNum: 89
        },
        {
          prodId: '6',
          prodName: '时尚双肩包',
          price: 158.00,
          oriPrice: 228.00,
          pic: '/static/images/items2/unsplash-1553062407-98eeb64c6a62.jpg',
          soldNum: 145
        }
      ]
    },
    {
      id: 3,
      title: '限时特惠',
      style: '1',
      prods: [
        {
          prodId: '7',
          prodName: '咖啡机套装',
          price: 899.00,
          oriPrice: 1299.00,
          pic: '/static/images/items2/unsplash-1495474472287-4d71bcdd2085.jpg',
          soldNum: 67
        },
        {
          prodId: '8',
          prodName: '瑜伽垫套装',
          price: 68.00,
          oriPrice: 98.00,
          pic: '/static/images/items2/unsplash-1544367567-0f2fcb009e0b.jpg',
          soldNum: 345
        },
        // {
        //   prodId: '9',
        //   prodName: '护眼台灯',
        //   price: 189.00,
        //   oriPrice: 268.00,
        //   pic: '/static/images/items2/unsplash-1507003211169-0a1dd7228f2d.jpg',
        //   soldNum: 123
        // }
      ]
    }
  ],

  // Flash sale products
  flashSaleProducts: [
    {
      prodId: '2',
      prodName: 'iPhone 15 Pro',
      price: 8999.00,
      flashPrice: 7999.00,
      discount: 11,
      pic: '/static/images/items2/unsplash-1695048133142-1a20484d2569.jpg',
      sold: 128,
      soldPercent: 65,
      endTime: '2024-09-01 23:59:59'
    },
    {
      prodId: '1',
      prodName: '经典白色T恤',
      price: 89.00,
      flashPrice: 59.00,
      discount: 34,
      pic: '/static/images/items2/unsplash-1521572163474-6864f9cf17ab.jpg',
      sold: 356,
      soldPercent: 85,
      endTime: '2024-09-01 23:59:59'
    },
    {
      prodId: '5',
      prodName: '运动休闲鞋',
      price: 299.00,
      flashPrice: 199.00,
      discount: 33,
      pic: '/static/images/items2/unsplash-1549298916-b41d501d3772.jpg',
      sold: 89,
      soldPercent: 45,
      endTime: '2024-09-01 23:59:59'
    },
    {
      prodId: '4',
      prodName: '保湿面霜套装',
      price: 258.00,
      flashPrice: 179.00,
      discount: 31,
      pic: '/static/images/items2/unsplash-1596462502278-27bfdc403348.jpg',
      sold: 234,
      soldPercent: 78,
      endTime: '2024-09-01 23:59:59'
    }
  ],

  // Main categories
  categories: [
    {
      categoryId: 1,
      categoryName: '服装鞋包',
      pic: '/static/images/items2/unsplash-1445205170230-053b83016050.jpg',
      parentId: '',
      seq: 1
    },
    {
      categoryId: 2,
      categoryName: '数码家电',
      pic: '/static/images/items2/unsplash-1468495244123-6c6c332eeece.jpg',
      parentId: '',
      seq: 2
    },
    {
      categoryId: 3,
      categoryName: '家居生活',
      pic: '/static/images/items2/unsplash-1586023492125-27b2c045efd7.jpg',
      parentId: '',
      seq: 3
    },
    {
      categoryId: 4,
      categoryName: '美妆护肤',
      pic: '/static/images/items2/unsplash-1596462502278-27bfdc403348.jpg',
      parentId: '',
      seq: 4
    }
  ],

  // Sub-categories
  subCategories: [
    // 服装鞋包子分类
    { categoryId: 101, categoryName: '男装', parentId: 1, seq: 1, pic: '/static/images/items2/unsplash-1507003211169-0a1dd7228f2d.jpg' },
    { categoryId: 102, categoryName: '女装', parentId: 1, seq: 2, pic: '/static/images/items2/unsplash-1469334031218-e382a71b716b.jpg' },
    { categoryId: 103, categoryName: '鞋靴', parentId: 1, seq: 3, pic: '/static/images/items2/unsplash-1549298916-b41d501d3772.jpg' },
    { categoryId: 104, categoryName: '箱包', parentId: 1, seq: 4, pic: '/static/images/items2/unsplash-1553062407-98eeb64c6a62.jpg' },
    
    // 数码家电子分类
    { categoryId: 201, categoryName: '手机', parentId: 2, seq: 1, pic: '/static/images/items2/unsplash-1511707171634-5f897ff02aa9.jpg' },
    { categoryId: 202, categoryName: '电脑', parentId: 2, seq: 2, pic: '/static/images/items2/unsplash-1496181133206-80ce9b88a853.jpg' },
    { categoryId: 203, categoryName: '家电', parentId: 2, seq: 3, pic: '/static/images/items2/unsplash-1556909114-f6e7ad7d3136.jpg' },
    { categoryId: 204, categoryName: '相机', parentId: 2, seq: 4, pic: '/static/images/items2/unsplash-1502920917128-1aa500764cbd.jpg' },
    
    // 家居生活子分类
    { categoryId: 301, categoryName: '家具', parentId: 3, seq: 1, pic: '/static/images/items2/unsplash-1586023492125-27b2c045efd7.jpg' },
    { categoryId: 302, categoryName: '厨具', parentId: 3, seq: 2, pic: '/static/images/items2/unsplash-1556909114-f6e7ad7d3136.jpg' },
    { categoryId: 303, categoryName: '装饰', parentId: 3, seq: 3, pic: '/static/images/items2/unsplash-1513475382585-d06e58bcb0e0.jpg' },
    { categoryId: 304, categoryName: '收纳', parentId: 3, seq: 4, pic: '/static/images/items2/unsplash-1484154218962-a197022b5858.jpg' },
    
    // 美妆护肤子分类
    { categoryId: 401, categoryName: '护肤', parentId: 4, seq: 1, pic: '/static/images/items2/unsplash-1556228578-8c89e6adf883.jpg' },
    { categoryId: 402, categoryName: '彩妆', parentId: 4, seq: 2, pic: '/static/images/items2/unsplash-1522335789203-aabd1fc54bc9.jpg' },
    { categoryId: 403, categoryName: '香水', parentId: 4, seq: 3, pic: '/static/images/items2/unsplash-1541643600914-78b084683601.jpg' },
    { categoryId: 404, categoryName: '身体护理', parentId: 4, seq: 4, pic: '/static/images/items2/unsplash-1571019613454-1cb2f99b2d8b.jpg' }
  ],

  // Sample products - 100 products including 10 different T-shirts
  products: [
    // T-shirt products (prodId 1-10)
    {
      prodId: '1',
      prodName: '经典白色T恤',
      name_en: 'Classic White T-Shirt',
      price: 89.00,
      pic: '/static/images/items2/unsplash-1521572163474-6864f9cf17ab.jpg',
      imgs: '/static/images/items2/unsplash-1521572163474-6864f9cf17ab.jpg,/static/images/items2/unsplash-1503341504253-dff4815485f1.jpg',
      brief: '舒适透气，经典百搭',
      content: '<p>这款T恤采用优质纯棉面料，穿着舒适透气。经典的白色设计，百搭不挑人，是衣橱必备单品。</p><p>面料成分：100%纯棉<br>适用季节：春夏秋<br>版型：修身</p>',
      categoryId: 101,
      shopId: 1,
      praiseNumber: 128,
      positiveRating: 98,
      skuList: [
        { skuId: '1001', skuName: 'S码', price: 89.00, stocks: 100, properties: '尺码:S' },
        { skuId: '1002', skuName: 'M码', price: 89.00, stocks: 150, properties: '尺码:M' },
        { skuId: '1003', skuName: 'L码', price: 89.00, stocks: 120, properties: '尺码:L' }
      ]
    },
    {
      prodId: '2',
      prodName: '运动型透气T恤',
      name_en: 'Athletic Breathable T-Shirt',
      price: 129.00,
      pic: '/static/images/items2/unsplash-1503341504253-dff4815485f1.jpg',
      imgs: '/static/images/items2/unsplash-1503341504253-dff4815485f1.jpg',
      brief: '快干透气，运动首选',
      content: '<p>采用最新快干科技面料，透气性极佳，是运动健身的最佳选择。</p><p>面料成分：聚酯纤维<br>适用季节：春夏<br>版型：宽松</p>',
      categoryId: 101,
      shopId: 1,
      praiseNumber: 96,
      positiveRating: 95,
      skuList: [
        { skuId: '2001', skuName: 'S码', price: 129.00, stocks: 80, properties: '尺码:S' },
        { skuId: '2002', skuName: 'M码', price: 129.00, stocks: 120, properties: '尺码:M' },
        { skuId: '2003', skuName: 'L码', price: 129.00, stocks: 90, properties: '尺码:L' }
      ]
    },
    {
      prodId: '3',
      prodName: '黑色基础T恤',
      name_en: 'Black Basic T-Shirt',
      price: 79.00,
      pic: '/static/images/items2/unsplash-1554568218-0f1715e72254.jpg',
      imgs: '/static/images/items2/unsplash-1554568218-0f1715e72254.jpg',
      brief: '经典黑色，百搭必备',
      content: '<p>经典黑色T恤，简约设计，适合各种场合穿着。</p><p>面料成分：100%棉<br>适用季节：四季<br>版型：标准</p>',
      categoryId: 101,
      shopId: 1,
      praiseNumber: 234,
      positiveRating: 97,
      skuList: [
        { skuId: '3001', skuName: 'S码', price: 79.00, stocks: 200, properties: '尺码:S' },
        { skuId: '3002', skuName: 'M码', price: 79.00, stocks: 180, properties: '尺码:M' },
        { skuId: '3003', skuName: 'L码', price: 79.00, stocks: 160, properties: '尺码:L' }
      ]
    },
    {
      prodId: '11',
      prodName: 'iPhone 15 Pro',
      name_en: 'iPhone 15 Pro',
      price: 8999.00,
      pic: '/static/images/items2/unsplash-1695048133142-1a20484d2569.jpg',
      imgs: '/static/images/items2/unsplash-1695048133142-1a20484d2569.jpg,/static/images/items2/unsplash-1592750475338-74b7b21085ab.jpg',
      brief: '强悍A17 Pro芯片，钛金属机身',
      content: '<p>全新iPhone 15 Pro搭载强悍的A17 Pro芯片，采用钛金属机身设计，更轻更耐用。</p><p>主要特性：<br>• A17 Pro芯片<br>• 钛金属机身<br>• Pro级摄像头系统<br>• USB-C接口</p>',
      categoryId: 201,
      shopId: 1,
      praiseNumber: 2580,
      positiveRating: 96,
      skuList: [
        { skuId: '11001', skuName: '128GB 原色钛金属', price: 8999.00, stocks: 50, properties: '内存:128GB;颜色:原色钛金属' },
        { skuId: '11002', skuName: '256GB 原色钛金属', price: 9999.00, stocks: 30, properties: '内存:256GB;颜色:原色钛金属' }
      ]
    },
    {
      prodId: '12',
      prodName: '现代简约沙发',
      name_en: 'Modern Minimalist Sofa',
      price: 2888.00,
      pic: '/static/images/items2/unsplash-1586023492125-27b2c045efd7.jpg',
      imgs: '/static/images/items2/unsplash-1586023492125-27b2c045efd7.jpg',
      brief: '简约设计，舒适体验',
      content: '<p>现代简约风格沙发，采用高品质面料和高密度海绵填充。</p>',
      categoryId: 301,
      shopId: 1,
      praiseNumber: 356,
      positiveRating: 94,
      skuList: [
        { skuId: '12001', skuName: '三人位 灰色', price: 2888.00, stocks: 20, properties: '规格:三人位;颜色:灰色' }
      ]
    },
    {
      prodId: '13',
      prodName: '保湿面霜套装',
      name_en: 'Moisturizing Cream Set',
      price: 258.00,
      pic: '/static/images/items2/unsplash-1596462502278-27bfdc403348.jpg',
      imgs: '/static/images/items2/unsplash-1596462502278-27bfdc403348.jpg',
      brief: '深层滋润，持久保湿',
      content: '<p>精选天然植物精华，深层滋润肌肤。</p>',
      categoryId: 401,
      shopId: 1,
      praiseNumber: 892,
      positiveRating: 97,
      skuList: [
        { skuId: '13001', skuName: '保湿套装', price: 258.00, stocks: 80, properties: '规格:保湿套装' }
      ]
    },
    {
      prodId: '5',
      prodName: 'POLO领T恤',
      name_en: 'POLO Collar T-Shirt',
      price: 199.00,
      pic: '/static/images/items2/unsplash-1489987707025-afc232f7ea0f.jpg',
      imgs: '/static/images/items2/unsplash-1489987707025-afc232f7ea0f.jpg',
      brief: '商务休闲，优雅大方',
      content: '<p>POLO领设计，商务休闲两相宜，彰显优雅品味。</p><p>面料成分：棉质POLO<br>适用季节：春夏秋<br>版型：标准</p>',
      categoryId: 101,
      shopId: 1,
      praiseNumber: 89,
      positiveRating: 96,
      skuList: [
        { skuId: '5001', skuName: 'S码', price: 199.00, stocks: 50, properties: '尺码:S' },
        { skuId: '5002', skuName: 'M码', price: 199.00, stocks: 60, properties: '尺码:M' },
        { skuId: '5003', skuName: 'L码', price: 199.00, stocks: 45, properties: '尺码:L' }
      ]
    },
    // {
    //   prodId: '6',
    //   prodName: '印花图案T恤',
    //   price: 119.00,
    //   pic: '/static/images/items2/unsplash-1576566588028-4147f3842f27.jpg',
    //   imgs: '/static/images/items2/unsplash-1576566588028-4147f3842f27.jpg',
    //   brief: '个性印花，潮流时尚',
    //   content: '<p>独特印花设计，展现个性态度，潮流时尚的不二选择。</p><p>面料成分：100%棉<br>适用季节：春夏<br>版型：宽松</p>',
    //   categoryId: 101,
    //   shopId: 1,
    //   praiseNumber: 143,
    //   positiveRating: 93,
    //   skuList: [
    //     { skuId: '6001', skuName: 'S码', price: 119.00, stocks: 75, properties: 'S' },
    //     { skuId: '6002', skuName: 'M码', price: 119.00, stocks: 90, properties: 'M' },
    //     { skuId: '6003', skuName: 'L码', price: 119.00, stocks: 80, properties: 'L' }
    //   ]
    // },
    {
      prodId: '7',
      prodName: 'V领修身T恤',
      name_en: 'V-Neck Slim Fit T-Shirt',
      price: 109.00,
      pic: '/static/images/items2/unsplash-1562157873-818bc0726f68.jpg',
      imgs: '/static/images/items2/unsplash-1562157873-818bc0726f68.jpg',
      brief: 'V领设计，显瘦修身',
      content: '<p>V领设计拉长颈部线条，修身版型突出身材优势。</p><p>面料成分：莫代尔棉<br>适用季节：春夏秋<br>版型：修身</p>',
      categoryId: 101,
      shopId: 1,
      praiseNumber: 201,
      positiveRating: 98,
      skuList: [
        { skuId: '7001', skuName: 'S码', price: 109.00, stocks: 110, properties: '尺码:S' },
        { skuId: '7002', skuName: 'M码', price: 109.00, stocks: 125, properties: '尺码:M' },
        { skuId: '7003', skuName: 'L码', price: 109.00, stocks: 95, properties: '尺码:L' }
      ]
    },
    // {
    //   prodId: '8',
    //   prodName: '纯色圆领T恤',
    //   price: 69.00,
    //   pic: '/static/images/items2/unsplash-1555041469-a586c61ea9bc.jpg',
    //   imgs: '/static/images/items2/unsplash-1555041469-a586c61ea9bc.jpg',
    //   brief: '简约纯色，基础百搭',
    //   content: '<p>简约纯色设计，基础款式适合叠搭，是衣橱必备单品。</p><p>面料成分：精梳棉<br>适用季节：四季<br>版型：标准</p>',
    //   categoryId: 101,
    //   shopId: 1,
    //   praiseNumber: 312,
    //   positiveRating: 95,
    //   skuList: [
    //     { skuId: '8001', skuName: 'S码', price: 69.00, stocks: 250, properties: 'S' },
    //     { skuId: '8002', skuName: 'M码', price: 69.00, stocks: 280, properties: 'M' },
    //     { skuId: '8003', skuName: 'L码', price: 69.00, stocks: 220, properties: 'L' }
    //   ]
    // },
    {
      prodId: '9',
      prodName: '反光条运动T恤',
      name_en: 'Reflective Strip Athletic T-Shirt',
      price: 149.00,
      pic: '/static/images/items2/unsplash-1571945153237-4929e783af4a.jpg',
      imgs: '/static/images/items2/unsplash-1571945153237-4929e783af4a.jpg',
      brief: '夜跑安全，科技面料',
      content: '<p>配备反光条设计，夜间运动更安全，采用科技速干面料。</p><p>面料成分：功能纤维<br>适用季节：春夏<br>版型：运动版</p>',
      categoryId: 101,
      shopId: 1,
      praiseNumber: 78,
      positiveRating: 91,
      skuList: [
        { skuId: '9001', skuName: 'S码', price: 149.00, stocks: 40, properties: '尺码:S' },
        { skuId: '9002', skuName: 'M码', price: 149.00, stocks: 55, properties: '尺码:M' },
        { skuId: '9003', skuName: 'L码', price: 149.00, stocks: 35, properties: '尺码:L' }
      ]
    },

    // Other products (prodId 11-100)

    {
      prodId: '14',
      prodName: '运动休闲鞋',
      name_en: 'Athletic Casual Shoes',
      price: 299.00,
      pic: '/static/images/items2/unsplash-1549298916-b41d501d3772.jpg',
      imgs: '/static/images/items2/unsplash-1549298916-b41d501d3772.jpg',
      brief: '轻便舒适，透气防滑',
      content: '<p>采用透气网面设计，轻便舒适。</p>',
      categoryId: 103,
      shopId: 1,
      praiseNumber: 445,
      positiveRating: 95,
      skuList: [
        { skuId: '14001', skuName: '40码 黑色', price: 299.00, stocks: 60, properties: '尺码:40;颜色:黑色' }
      ]
    },
    {
      prodId: '4',
      prodName: '经典白色运动鞋',
      name_en: 'Classic White Sneakers',
      price: 399.00,
      pic: '/static/images/items2/photo-1460353581641-37baddab0fa2.jpg',
      imgs: '/static/images/items2/photo-1460353581641-37baddab0fa2.jpg',
      brief: '经典白色，百搭时尚',
      content: '<p>经典白色运动鞋，采用优质材料制作，舒适透气，适合日常运动和休闲穿着。</p><p>主要特性：<br>• 透气网面设计<br>• 防滑橡胶底<br>• 经典白色配色<br>• 多码数可选</p>',
      categoryId: 103,
      shopId: 1,
      praiseNumber: 320,
      positiveRating: 96,
      skuList: [
        { skuId: '4001', skuName: '35码 白色', price: 399.00, stocks: 50, properties: '尺码:35;颜色:白色' },
        { skuId: '4002', skuName: '36码 白色', price: 399.00, stocks: 60, properties: '尺码:36;颜色:白色' },
        // { skuId: '4003', skuName: '37码 白色', price: 399.00, stocks: 70, properties: '尺码:37;颜色:白色' },
        { skuId: '4004', skuName: '38码 白色', price: 399.00, stocks: 80, properties: '尺码:38;颜色:白色' },
        // { skuId: '4005', skuName: '39码 白色', price: 399.00, stocks: 90, properties: '尺码:39;颜色:白色' },
        // { skuId: '4006', skuName: '40码 白色', price: 399.00, stocks: 100, properties: '尺码:40;颜色:白色' },
        // { skuId: '4007', skuName: '41码 白色', price: 399.00, stocks: 85, properties: '尺码:41;颜色:白色' },
        { skuId: '4008', skuName: '42码 白色', price: 399.00, stocks: 75, properties: '尺码:42;颜色:白色' },
        { skuId: '4009', skuName: '43码 白色', price: 399.00, stocks: 65, properties: '尺码:43;颜色:白色' },
        { skuId: '4010', skuName: '44码 白色', price: 399.00, stocks: 55, properties: '尺码:44;颜色:白色' }
      ]
    },
    {
      prodId: '6',
      prodName: '白色休闲板鞋',
      name_en: 'White Casual Skate Shoes',
      price: 259.00,
      pic: '/static/images/items2/white_casual.jpeg',
      imgs: '/static/images/items2/white_casual.jpeg',
      brief: '简约设计，舒适百搭',
      content: '<p>白色休闲板鞋，简约时尚设计，采用轻质材料，穿着舒适，适合日常休闲搭配。</p><p>主要特性：<br>• 轻质鞋底<br>• 经典板鞋设计<br>• 纯白色配色<br>• 多码数可选</p>',
      categoryId: 103,
      shopId: 1,
      praiseNumber: 280,
      positiveRating: 94,
      skuList: [
        { skuId: '6001', skuName: '35码 白色', price: 259.00, stocks: 45, properties: '尺码:35;颜色:白色' },
        { skuId: '6002', skuName: '36码 白色', price: 259.00, stocks: 55, properties: '尺码:36;颜色:白色' },
        { skuId: '6003', skuName: '37码 白色', price: 259.00, stocks: 65, properties: '尺码:37;颜色:白色' },
        { skuId: '6004', skuName: '38码 白色', price: 259.00, stocks: 10, properties: '尺码:38;颜色:白色' },
        { skuId: '6005', skuName: '39码 白色', price: 259.00, stocks: 85, properties: '尺码:39;颜色:白色' },
        { skuId: '6006', skuName: '40码 白色', price: 259.00, stocks: 10, properties: '尺码:40;颜色:白色' },
        { skuId: '6007', skuName: '41码 白色', price: 259.00, stocks: 80, properties: '尺码:41;颜色:白色' },
        { skuId: '6008', skuName: '42码 白色', price: 259.00, stocks: 70, properties: '尺码:42;颜色:白色' },
        { skuId: '6009', skuName: '43码 白色', price: 259.00, stocks: 60, properties: '尺码:43;颜色:白色' },
        { skuId: '6010', skuName: '44码 白色', price: 259.00, stocks: 50, properties: '尺码:44;颜色:白色' }
      ]
    },
    {
      prodId: '10',
      prodName: '白色高帮运动鞋',
      name_en: 'White High-Top Sneakers',
      price: 459.00,
      pic: '/static/images/items2/white_high.jpeg',
      imgs: '/static/images/items2/white_high.jpeg',
      brief: '高帮设计，保护脚踝',
      content: '<p>白色高帮运动鞋，高帮设计提供更好的脚踝保护，适合运动健身和日常穿着。</p><p>主要特性：<br>• 高帮保护设计<br>• 缓震鞋底<br>• 纯白色配色<br>• 多码数可选</p>',
      categoryId: 103,
      shopId: 1,
      praiseNumber: 195,
      positiveRating: 93,
      skuList: [
        { skuId: '10001', skuName: '35码 白色', price: 459.00, stocks: 40, properties: '尺码:35;颜色:白色' },
        { skuId: '10002', skuName: '36码 白色', price: 459.00, stocks: 50, properties: '尺码:36;颜色:白色' },
        // { skuId: '10003', skuName: '37码 白色', price: 459.00, stocks: 60, properties: '尺码:37;颜色:白色' },
        { skuId: '10004', skuName: '38码 白色', price: 459.00, stocks: 70, properties: '尺码:38;颜色:白色' },
        { skuId: '10005', skuName: '39码 白色', price: 459.00, stocks: 80, properties: '尺码:39;颜色:白色' },
        // { skuId: '10006', skuName: '40码 白色', price: 459.00, stocks: 90, properties: '尺码:40;颜色:白色' },
        { skuId: '10007', skuName: '41码 白色', price: 459.00, stocks: 75, properties: '尺码:41;颜色:白色' },
        // { skuId: '10008', skuName: '42码 白色', price: 459.00, stocks: 65, properties: '尺码:42;颜色:白色' },
        // { skuId: '10009', skuName: '43码 白色', price: 459.00, stocks: 55, properties: '尺码:43;颜色:白色' },
        { skuId: '10010', skuName: '44码 白色', price: 459.00, stocks: 45, properties: '尺码:44;颜色:白色' }
      ]
    },
    {
      prodId: '15',
      prodName: '蓝牙无线耳机',
      name_en: 'Bluetooth Wireless Earphones',
      price: 199.00,
      pic: '/static/images/items2/unsplash-1505740420928-5e560c06d30e.jpg',
      imgs: '/static/images/items2/unsplash-1505740420928-5e560c06d30e.jpg',
      brief: '高音质，长续航',
      content: '<p>专业调音，卓越音质体验。</p>',
      categoryId: 201,
      shopId: 1,
      praiseNumber: 567,
      positiveRating: 93,
      skuList: [
        { skuId: '15001', skuName: '标准版', price: 199.00, stocks: 150, properties: '版本:标准版' }
      ]
    },
    {
      prodId: '16',
      prodName: '真皮钱包',
      name_en: 'Genuine Leather Wallet',
      price: 168.00,
      pic: '/static/images/items2/unsplash-1553062407-98eeb64c6a62.jpg',
      imgs: '/static/images/items2/unsplash-1553062407-98eeb64c6a62.jpg',
      brief: '真皮材质，精工制作',
      content: '<p>选用优质头层牛皮，手工精制。</p>',
      categoryId: 104,
      shopId: 1,
      praiseNumber: 234,
      positiveRating: 96,
      skuList: [
        { skuId: '16001', skuName: '经典黑', price: 168.00, stocks: 80, properties: '颜色:黑色' }
      ]
    },
    {
      prodId: '17',
      prodName: '智能手表',
      name_en: 'Smart Watch',
      price: 1299.00,
      pic: '/static/images/items2/unsplash-1523275335684-37898b6baf30.jpg',
      imgs: '/static/images/items2/unsplash-1523275335684-37898b6baf30.jpg',
      brief: '健康监测，智能助手',
      content: '<p>全天候健康监测，智能生活助手。</p>',
      categoryId: 201,
      shopId: 1,
      praiseNumber: 189,
      positiveRating: 94,
      skuList: [
        { skuId: '17001', skuName: '42mm 黑色', price: 1299.00, stocks: 45, properties: '尺寸:42mm;颜色:黑色' }
      ]
    },
    {
      prodId: '18',
      prodName: '咖啡机',
      name_en: 'Coffee Machine',
      price: 899.00,
      pic: '/static/images/items2/unsplash-1495474472287-4d71bcdd2085.jpg',
      imgs: '/static/images/items2/unsplash-1495474472287-4d71bcdd2085.jpg',
      brief: '意式浓缩，家用首选',
      content: '<p>专业级咖啡制作，在家享受咖啡馆品质。</p>',
      categoryId: 302,
      shopId: 1,
      praiseNumber: 156,
      positiveRating: 92,
      skuList: [
        { skuId: '18001', skuName: '标准版', price: 899.00, stocks: 30, properties: '版本:标准版' }
      ]
    },
    {
      prodId: '19',
      prodName: '瑜伽垫',
      name_en: 'Yoga Mat',
      price: 89.00,
      pic: '/static/images/items2/unsplash-1544367567-0f2fcb009e0b.jpg',
      imgs: '/static/images/items2/unsplash-1544367567-0f2fcb009e0b.jpg',
      brief: '防滑舒适，健身必备',
      content: '<p>天然橡胶材质，防滑性能优异。</p>',
      categoryId: 103,
      shopId: 1,
      praiseNumber: 423,
      positiveRating: 95,
      skuList: [
        { skuId: '19001', skuName: '紫色 10mm', price: 89.00, stocks: 200, properties: '颜色:紫色;厚度:10mm' }
      ]
    },
    // {
    //   prodId: '20',
    //   prodName: '护眼台灯',
    //   price: 189.00,
    //   pic: '/static/images/items2/unsplash-1507003211169-0a1dd7228f2d.jpg',
    //   imgs: '/static/images/items2/unsplash-1507003211169-0a1dd7228f2d.jpg',
    //   brief: '护眼光源，智能调节',
    //   content: '<p>专业护眼光源，智能亮度调节。</p>',
    //   categoryId: 301,
    //   shopId: 1,
    //   praiseNumber: 267,
    //   positiveRating: 97,
    //   skuList: [
    //     { skuId: '20001', skuName: '白色款', price: 189.00, stocks: 120, properties: '白色' }
    //   ]
    // }
  ].concat(
    // Use sampled products from CSV (prodId 21-100)
    [
      {
        prodId: '21',
        prodName: '女式复古做旧牛仔连体短裤',
        name_en: 'Women\'s Vintage Distressed Denim Romper',
        price: 42.99,
        pic: '/static/images/items/images/B0BYD6B3TL.jpg',
        imgs: '/static/images/items/images/B0BYD6B3TL.jpg',
        brief: '复古做旧设计，时尚百搭',
        content: '<p>女式复古做旧牛仔连体短裤，经典做旧工艺，时尚百搭。</p>',
        categoryId: 102,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 62,
        skuList: [{ skuId: '21001', skuName: '标准款', price: 42.99, stocks: 50, properties: '规格:标准款' }]
      },
      {
        prodId: '22',
        prodName: '男式纯棉短袖睡衣套装',
        name_en: 'Men\'s Cotton Short Sleeve Pajama Set',
        price: 24.93,
        pic: '/static/images/items/images/B09PB61V78.jpg',
        imgs: '/static/images/items/images/B09PB61V78.jpg',
        brief: '纯棉面料，舒适透气',
        content: '<p>男式纯棉短袖睡衣套装，优质纯棉面料，穿着舒适透气。</p>',
        categoryId: 101,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 92,
        skuList: [{ skuId: '22001', skuName: '标准款', price: 24.93, stocks: 80, properties: '规格:标准款' }]
      },
      {
        prodId: '23',
        prodName: '男式短袖战术军装T恤',
        name_en: 'Men\'s Short Sleeve Tactical Military T-Shirt',
        price: 25.98,
        pic: '/static/images/items/images/B07F36L7RB.jpg',
        imgs: '/static/images/items/images/B07F36L7RB.jpg',
        brief: '战术风格，户外专用',
        content: '<p>男式短袖战术军装T恤，战术风格设计，适合户外运动。</p>',
        categoryId: 101,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 86,
        skuList: [{ skuId: '23001', skuName: '标准款', price: 25.98, stocks: 60, properties: '规格:标准款' }]
      },
      {
        prodId: '24',
        prodName: '男式翻领豹纹短袖衬衫',
        name_en: 'Men\'s Lapel Leopard Print Short Sleeve Shirt',
        price: 27.99,
        pic: '/static/images/items/images/B0B8Z4VPSN.jpg',
        imgs: '/static/images/items/images/B0B8Z4VPSN.jpg',
        brief: '豹纹图案，个性时尚',
        content: '<p>男式翻领豹纹短袖衬衫，独特豹纹图案，彰显个性。</p>',
        categoryId: 101,
        shopId: 1,
        praiseNumber: 50,
        positiveRating: 76,
        skuList: [{ skuId: '24001', skuName: '标准款', price: 27.99, stocks: 45, properties: '规格:标准款' }]
      },
      {
        prodId: '25',
        prodName: '女式蕾丝花卉鸡尾酒连衣裙',
        name_en: 'Women\'s Lace Floral Cocktail Dress',
        price: 53.99,
        pic: '/static/images/items/images/B07Y1FVT34.jpg',
        imgs: '/static/images/items/images/B07Y1FVT34.jpg',
        brief: '蕾丝装饰，优雅大方',
        content: '<p>女式蕾丝花卉鸡尾酒连衣裙，精美蕾丝装饰，优雅大方。</p>',
        categoryId: 102,
        shopId: 1,
        praiseNumber: 100,
        positiveRating: 82,
        skuList: [{ skuId: '25001', skuName: '标准款', price: 53.99, stocks: 70, properties: '规格:标准款' }]
      },
      {
        prodId: '26',
        prodName: '男式夏威夷花卉提花短袖衬衫',
        name_en: 'Men\'s Hawaiian Floral Jacquard Short Sleeve Shirt',
        price: 25.99,
        pic: '/static/images/items/images/B0BWFC6ZDJ.jpg',
        imgs: '/static/images/items/images/B0BWFC6ZDJ.jpg',
        brief: '夏威夷风格，休闲度假',
        content: '<p>男式夏威夷花卉提花短袖衬衫，经典夏威夷风格，适合休闲度假。</p>',
        categoryId: 101,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 82,
        skuList: [{ skuId: '26001', skuName: '标准款', price: 25.99, stocks: 55, properties: '规格:标准款' }]
      },
      {
        prodId: '27',
        prodName: '男式蜂窝纹短袖马球衫',
        name_en: 'Men\'s Honeycomb Textured Short Sleeve Polo Shirt',
        price: 0.0,
        pic: '/static/images/items/images/B09QBLPW6D.jpg',
        imgs: '/static/images/items/images/B09QBLPW6D.jpg',
        brief: '蜂窝纹设计，商务休闲',
        content: '<p>男式蜂窝纹短袖马球衫，优雅蜂窝纹设计，商务休闲两相宜。</p>',
        categoryId: 101,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 90,
        skuList: [{ skuId: '27001', skuName: '标准款', price: 99.0, stocks: 40, properties: '规格:标准款' }]
      },
      {
        prodId: '28',
        prodName: '男式Project Rock短袖T恤',
        name_en: 'Men\'s Project Rock Short Sleeve T-Shirt',
        price: 35.0,
        pic: '/static/images/items/images/B0BLHFFZK6.jpg',
        imgs: '/static/images/items/images/B0BLHFFZK6.jpg',
        brief: '运动系列，高性能面料',
        content: '<p>男式Project Rock短袖T恤，运动系列设计，高性能面料。</p>',
        categoryId: 101,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 94,
        skuList: [{ skuId: '28001', skuName: '标准款', price: 35.0, stocks: 65, properties: '规格:标准款' }]
      },
      {
        prodId: '29',
        prodName: '男式古巴瓜亚维拉短袖衬衫',
        name_en: 'Men\'s Cuban Guayabera Short Sleeve Shirt',
        price: 30.99,
        pic: '/static/images/items/images/B0BX6VSX1N.jpg',
        imgs: '/static/images/items/images/B0BX6VSX1N.jpg',
        brief: '古巴风格，舒适透气',
        content: '<p>男式古巴瓜亚维拉短袖衬衫，经典古巴风格，舒适透气。</p>',
        categoryId: 101,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 88,
        skuList: [{ skuId: '29001', skuName: '标准款', price: 30.99, stocks: 50, properties: '规格:标准款' }]
      },
      {
        prodId: '30',
        prodName: '女式方领泡泡袖露背荷叶边连衣裙',
        name_en: 'Women\'s Square Neck Puff Sleeve Open Back Ruffle Dress',
        price: 38.99,
        pic: '/static/images/items/images/B0B45GNC82.jpg',
        imgs: '/static/images/items/images/B0B45GNC82.jpg',
        brief: '方领泡泡袖，优雅设计',
        content: '<p>女式方领泡泡袖露背荷叶边连衣裙，优雅方领泡泡袖设计。</p>',
        categoryId: 102,
        shopId: 1,
        praiseNumber: 100,
        positiveRating: 60,
        skuList: [{ skuId: '30001', skuName: '标准款', price: 38.99, stocks: 75, properties: '规格:标准款' }]
      },
      {
        prodId: '31',
        prodName: 'Kuumba Made 披卡奇花环香水',
        name_en: 'Kuumba Made Pikake Lei Perfume',
        price: 9.81,
        pic: '/static/images/items/images/B006GOCSSG.jpg',
        imgs: '/static/images/items/images/B006GOCSSG.jpg',
        brief: '天然花香，持久留香',
        content: '<p>Kuumba Made 披卡奇花环香水，天然花香调，持久留香。</p>',
        categoryId: 403,
        shopId: 1,
        praiseNumber: 200,
        positiveRating: 90,
        skuList: [{ skuId: '31001', skuName: '标准款', price: 9.81, stocks: 150, properties: '规格:标准款' }]
      },
      {
        prodId: '32',
        prodName: '工具收纳袋扳手套装',
        name_en: 'Tool Storage Bag Wrench Set',
        price: 6.36,
        pic: '/static/images/items/images/B08XVQY93Q.jpg',
        imgs: '/static/images/items/images/B08XVQY93Q.jpg',
        brief: '多层收纳，有序整理',
        content: '<p>工具收纳袋扳手套装，多层收纳设计，有序整理工具。</p>',
        categoryId: 304,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 60,
        skuList: [{ skuId: '32001', skuName: '标准款', price: 6.36, stocks: 200, properties: '规格:标准款' }]
      },
      {
        prodId: '33',
        prodName: '果蔬收纳篮4层堆叠金属丝篮',
        name_en: 'Fruit and Vegetable Storage Basket 4-Tier Stackable Wire Basket',
        price: 39.97,
        pic: '/static/images/items/images/B0936QF6C5.jpg',
        imgs: '/static/images/items/images/B0936QF6C5.jpg',
        brief: '堆叠设计，节省空间',
        content: '<p>果蔬收纳篮4层堆叠金属丝篮，堆叠设计，节省空间。</p>',
        categoryId: 304,
        shopId: 1,
        praiseNumber: 700,
        positiveRating: 90,
        skuList: [{ skuId: '33001', skuName: '标准款', price: 39.97, stocks: 100, properties: '规格:标准款' }]
      },
      {
        prodId: '34',
        prodName: '男式经典棉质正装袜5双装',
        name_en: 'Men\'s Classic Cotton Dress Socks 5-Pack',
        price: 13.99,
        pic: '/static/images/items/images/B0BGQFL5Y1.jpg',
        imgs: '/static/images/items/images/B0BGQFL5Y1.jpg',
        brief: '正装袜，舒适耐用',
        content: '<p>男式经典棉质正装袜5双装，优质棉质，舒适耐用。</p>',
        categoryId: 101,
        shopId: 1,
        praiseNumber: 50,
        positiveRating: 86,
        skuList: [{ skuId: '34001', skuName: '标准款', price: 13.99, stocks: 180, properties: '规格:标准款' }]
      },
      {
        prodId: '35',
        prodName: 'OIGAE可水洗地毯5x7',
        name_en: 'OIGAE Washable Area Rug 5x7',
        price: 59.99,
        pic: '/static/images/items/images/B0BPHLXSF7.jpg',
        imgs: '/static/images/items/images/B0BPHLXSF7.jpg',
        brief: '防滑背面，不脱毛',
        content: '<p>OIGAE可水洗地毯5x7，防滑背面设计，不脱毛。</p>',
        categoryId: 303,
        shopId: 1,
        praiseNumber: 261,
        positiveRating: 84,
        skuList: [{ skuId: '35001', skuName: '标准款', price: 59.99, stocks: 90, properties: '规格:标准款' }]
      },
      {
        prodId: '36',
        prodName: '女式动能冲击绑带鞋',
        name_en: 'Women\'s Kinetic Impact Lace-Up Shoes',
        price: 74.95,
        pic: '/static/images/items/images/B09MLW6WG9.jpg',
        imgs: '/static/images/items/images/B09MLW6WG9.jpg',
        brief: '动能设计，舒适支撑',
        content: '<p>女式动能冲击绑带鞋，动能设计，提供舒适支撑。</p>',
        categoryId: 103,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 84,
        skuList: [{ skuId: '36001', skuName: '标准款', price: 74.95, stocks: 120, properties: '规格:标准款' }]
      },
      {
        prodId: '37',
        prodName: '男式步行鞋防滑网球鞋',
        name_en: 'Men\'s Walking Shoes Non-Slip Tennis Shoes',
        price: 32.99,
        pic: '/static/images/items/images/B0BG4YQ9HN.jpg',
        imgs: '/static/images/items/images/B0BG4YQ9HN.jpg',
        brief: '轻便透气，防滑设计',
        content: '<p>男式步行鞋防滑网球鞋，轻便透气网面，防滑设计。</p>',
        categoryId: 103,
        shopId: 1,
        praiseNumber: 100,
        positiveRating: 80,
        skuList: [{ skuId: '37001', skuName: '标准款', price: 32.99, stocks: 85, properties: '规格:标准款' }]
      },
      {
        prodId: '38',
        prodName: '5件装透明手提袋整理袋',
        name_en: '5-Pack Clear Tote Bag Organizer',
        price: 31.8,
        pic: '/static/images/items/images/B08KSNZD15.jpg',
        imgs: '/static/images/items/images/B08KSNZD15.jpg',
        brief: '透明材质，防尘收纳',
        content: '<p>5件装透明手提袋整理袋，透明材质，防尘收纳。</p>',
        categoryId: 304,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 92,
        skuList: [{ skuId: '38001', skuName: '标准款', price: 31.8, stocks: 110, properties: '规格:标准款' }]
      },
      {
        prodId: '39',
        prodName: '卡影像清洁套件',
        name_en: 'Camera Cleaning Kit',
        price: 54.99,
        pic: '/static/images/items/images/B08GCXJWWN.jpg',
        imgs: '/static/images/items/images/B08GCXJWWN.jpg',
        brief: '专业清洁，多功能',
        content: '<p>卡影像清洁套件，专业清洁工具，多功能使用。</p>',
        categoryId: 204,
        shopId: 1,
        praiseNumber: 50,
        positiveRating: 86,
        skuList: [{ skuId: '39001', skuName: '标准款', price: 54.99, stocks: 60, properties: '规格:标准款' }]
      },
      {
        prodId: '40',
        prodName: 'Crystala过滤器替换装3包装',
        name_en: 'Crystala Filter Replacement 3-Pack',
        price: 29.99,
        pic: '/static/images/items/images/B087BQ8ZFQ.jpg',
        imgs: '/static/images/items/images/B087BQ8ZFQ.jpg',
        brief: 'NSF认证，高效过滤',
        content: '<p>Crystala过滤器替换装3包装，NSF认证，高效过滤。</p>',
        categoryId: 203,
        shopId: 1,
        praiseNumber: 5000,
        positiveRating: 92,
        skuList: [{ skuId: '40001', skuName: '标准款', price: 29.99, stocks: 200, properties: '规格:标准款' }]
      },
      {
        prodId: '41',
        prodName: 'Color Fusion眼影盘39色',
        name_en: 'Color Fusion Eyeshadow Palette 39 Shades',
        price: 9.88,
        pic: '/static/images/items/images/B08QMVR6R7.jpg',
        imgs: '/static/images/items/images/B08QMVR6R7.jpg',
        brief: '高显色度，持久不脱妆',
        content: '<p>Color Fusion眼影盘39色，高显色度眼影，持久不脱妆。</p>',
        categoryId: 402,
        shopId: 1,
        praiseNumber: 4051,
        positiveRating: 94,
        skuList: [{ skuId: '41001', skuName: '标准款', price: 9.88, stocks: 300, properties: '规格:标准款' }]
      },
      {
        prodId: '42',
        prodName: '女式圆领长袖星星套头毛衣',
        name_en: 'Women\'s Crew Neck Long Sleeve Star Pullover Sweater',
        price: 18.74,
        pic: '/static/images/items/images/B07WC1HSCR.jpg',
        imgs: '/static/images/items/images/B07WC1HSCR.jpg',
        brief: '星星图案，温柔可爱',
        content: '<p>女式圆领长袖星星套头毛衣，可爱星星图案，温柔甜美。</p>',
        categoryId: 102,
        shopId: 1,
        praiseNumber: 200,
        positiveRating: 82,
        skuList: [{ skuId: '42001', skuName: '标准款', price: 18.74, stocks: 95, properties: '规格:标准款' }]
      },
      {
        prodId: '43',
        prodName: '素颜粉底液',
        name_en: 'Natural Look Foundation',
        price: 60.0,
        pic: '/static/images/items/images/B07SYC5Q6J.jpg',
        imgs: '/static/images/items/images/B07SYC5Q6J.jpg',
        brief: '自然遮瑕，清爽不油腻',
        content: '<p>素颜粉底液，自然遮瑕效果，清爽不油腻。</p>',
        categoryId: 402,
        shopId: 1,
        praiseNumber: 50,
        positiveRating: 84,
        skuList: [{ skuId: '43001', skuName: '标准款', price: 60.0, stocks: 70, properties: '规格:标准款' }]
      },
      {
        prodId: '44',
        prodName: '女式羽绒背心',
        name_en: 'Women\'s Down Vest',
        price: 45.0,
        pic: '/static/images/items/images/B08BCSB43K.jpg',
        imgs: '/static/images/items/images/B08BCSB43K.jpg',
        brief: '保暖轻便，时尚百搭',
        content: '<p>女式羽绒背心，保暖轻便设计，时尚百搭。</p>',
        categoryId: 102,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 92,
        skuList: [{ skuId: '44001', skuName: '标准款', price: 45.0, stocks: 80, properties: '规格:标准款' }]
      },
      {
        prodId: '45',
        prodName: 'Zojirushi不锈钢马克杯16盎司',
        name_en: 'Zojirushi Stainless Steel Mug 16oz',
        price: 22.99,
        pic: '/static/images/items/images/B074L3SRMH.jpg',
        imgs: '/static/images/items/images/B074L3SRMH.jpg',
        brief: '保温设计，实用美观',
        content: '<p>Zojirushi不锈钢马克杯16盎司，保温设计，实用美观。</p>',
        categoryId: 304,
        shopId: 1,
        praiseNumber: 200,
        positiveRating: 96,
        skuList: [{ skuId: '45001', skuName: '标准款', price: 22.99, stocks: 150, properties: '规格:标准款' }]
      },
      {
        prodId: '46',
        prodName: '女式凉鞋',
        name_en: 'Women\'s Sandals',
        price: 99.95,
        pic: '/static/images/items/images/B0C3JYNTS3.jpg',
        imgs: '/static/images/items/images/B0C3JYNTS3.jpg',
        brief: '舒适透气，时尚设计',
        content: '<p>女式凉鞋，舒适透气设计，时尚百搭。</p>',
        categoryId: 103,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 0,
        skuList: [{ skuId: '46001', skuName: '标准款', price: 99.95, stocks: 55, properties: '规格:标准款' }]
      },
      {
        prodId: '47',
        prodName: 'Seratopical Revolution紧致眼部精华',
        name_en: 'Seratopical Revolution Firming Eye Serum',
        price: 39.99,
        pic: '/static/images/items/images/B09BDKGVPP.jpg',
        imgs: '/static/images/items/images/B09BDKGVPP.jpg',
        brief: '紧致眼部，减少细纹',
        content: '<p>Seratopical Revolution紧致眼部精华，紧致眼部肌肤，减少细纹。</p>',
        categoryId: 401,
        shopId: 1,
        praiseNumber: 80,
        positiveRating: 74,
        skuList: [{ skuId: '47001', skuName: '标准款', price: 39.99, stocks: 90, properties: '规格:标准款' }]
      },
      {
        prodId: '48',
        prodName: '120件万圣节蝙蝠墙贴',
        name_en: '120-Piece Halloween Bat Wall Decals',
        price: 4.99,
        pic: '/static/images/items/images/B0B5QFWGQH.jpg',
        imgs: '/static/images/items/images/B0B5QFWGQH.jpg',
        brief: '万圣节装饰，营造氛围',
        content: '<p>120件万圣节蝙蝠墙贴，万圣节装饰用品，营造节日氛围。</p>',
        categoryId: 303,
        shopId: 1,
        praiseNumber: 64,
        positiveRating: 88,
        skuList: [{ skuId: '48001', skuName: '标准款', price: 4.99, stocks: 180, properties: '规格:标准款' }]
      },
      {
        prodId: '49',
        prodName: '柔光箱摄影灯套装20x28英寸',
        name_en: 'Softbox Photography Light Kit 20x28 Inch',
        price: 30.99,
        pic: '/static/images/items/images/B0B76RG7LV.jpg',
        imgs: '/static/images/items/images/B0B76RG7LV.jpg',
        brief: '5500K色温，专业级',
        content: '<p>柔光箱摄影灯套装20x28英寸，5500K色温，专业级摄影灯。</p>',
        categoryId: 204,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 88,
        skuList: [{ skuId: '49001', skuName: '标准款', price: 30.99, stocks: 40, properties: '规格:标准款' }]
      },
      {
        prodId: '50',
        prodName: 'BUILT Gourmet午餐保温袋',
        name_en: 'BUILT Gourmet Insulated Lunch Bag',
        price: 19.99,
        pic: '/static/images/items/images/B000ECE5WS.jpg',
        imgs: '/static/images/items/images/B000ECE5WS.jpg',
        brief: '轻便保温，可重复使用',
        content: '<p>BUILT Gourmet午餐保温袋，轻便保温设计，可重复使用。</p>',
        categoryId: 304,
        shopId: 1,
        praiseNumber: 3000,
        positiveRating: 94,
        skuList: [{ skuId: '50001', skuName: '标准款', price: 19.99, stocks: 250, properties: '规格:标准款' }]
      },
      {
        prodId: '51',
        prodName: '男式GT-1000 11 LITE-Show跑步鞋',
        name_en: 'Men\'s GT-1000 11 LITE-Show Running Shoes',
        price: 59.95,
        pic: '/static/images/items/images/B0B47W3YWV.jpg',
        imgs: '/static/images/items/images/B0B47W3YWV.jpg',
        brief: 'LITE-Show技术，夜跑安全',
        content: '<p>男式GT-1000 11 LITE-Show跑步鞋，配备LITE-Show技术，夜跑更安全。</p>',
        categoryId: 103,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 94,
        skuList: [{ skuId: '51001', skuName: '标准款', price: 59.95, stocks: 120, properties: '规格:标准款' }]
      },
      {
        prodId: '52',
        prodName: 'FashionTats临时纹身万圣节套装',
        name_en: 'FashionTats Temporary Tattoos Halloween Set',
        price: 9.5,
        pic: '/static/images/items/images/B08HFNWG5Y.jpg',
        imgs: '/static/images/items/images/B08HFNWG5Y.jpg',
        brief: '皮肤安全，可移除',
        content: '<p>FashionTats临时纹身万圣节套装，皮肤安全配方，可轻松移除。</p>',
        categoryId: 402,
        shopId: 1,
        praiseNumber: 232,
        positiveRating: 92,
        skuList: [{ skuId: '52001', skuName: '标准款', price: 9.5, stocks: 500, properties: '规格:标准款' }]
      },
      {
        prodId: '53',
        prodName: 'Treocho农舍边桌床头柜',
        name_en: 'Treocho Farmhouse End Table Nightstand',
        price: 65.99,
        pic: '/static/images/items/images/B09NDD1HGC.jpg',
        imgs: '/static/images/items/images/B09NDD1HGC.jpg',
        brief: '乡村复古风格，带储物层',
        content: '<p>Treocho农舍边桌床头柜，乡村复古风格，带储物层设计。</p>',
        categoryId: 301,
        shopId: 1,
        praiseNumber: 218,
        positiveRating: 88,
        skuList: [{ skuId: '53001', skuName: '标准款', price: 65.99, stocks: 35, properties: '规格:标准款' }]
      },
      {
        prodId: '54',
        prodName: '男式专业舒适木屐',
        name_en: 'Men\'s Professional Comfort Clogs',
        price: 144.95,
        pic: '/static/images/items/images/B0BQJW57NZ.jpg',
        imgs: '/static/images/items/images/B0BQJW57NZ.jpg',
        brief: '全天支撑，舒适耐用',
        content: '<p>男式专业舒适木屐，全天支撑设计，舒适耐用。</p>',
        categoryId: 103,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 84,
        skuList: [{ skuId: '54001', skuName: '标准款', price: 144.95, stocks: 45, properties: '规格:标准款' }]
      },
      {
        prodId: '55',
        prodName: '女式Osito夹克复古白',
        name_en: 'Women\'s Osito Jacket Vintage White',
        price: 69.0,
        pic: '/static/images/items/images/B09V3G2212.jpg',
        imgs: '/static/images/items/images/B09V3G2212.jpg',
        brief: '复古设计，经典百搭',
        content: '<p>女式Osito夹克复古白，复古设计风格，经典百搭。</p>',
        categoryId: 102,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 0,
        skuList: [{ skuId: '55001', skuName: '标准款', price: 69.0, stocks: 60, properties: '规格:标准款' }]
      },
      {
        prodId: '56',
        prodName: '男式双囊内裤短腿平角内裤',
        name_en: 'Men\'s Dual Pouch Boxer Briefs',
        price: 47.01,
        pic: '/static/images/items/images/B0B2WQ4Y5C.jpg',
        imgs: '/static/images/items/images/B0B2WQ4Y5C.jpg',
        brief: '分隔囊袋，舒适透气',
        content: '<p>男式双囊内裤短腿平角内裤，分隔囊袋设计，舒适透气。</p>',
        categoryId: 101,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 84,
        skuList: [{ skuId: '56001', skuName: '标准款', price: 47.01, stocks: 85, properties: '规格:标准款' }]
      },
      {
        prodId: '57',
        prodName: 'Kate Aspen复古琥珀玻璃茶灯底座4件套',
        name_en: 'Kate Aspen Vintage Amber Glass Tea Light Holder 4-Piece Set',
        price: 12.0,
        pic: '/static/images/items/images/B09R5W71FG.jpg',
        imgs: '/static/images/items/images/B09R5W71FG.jpg',
        brief: '复古琥珀色，精致装饰',
        content: '<p>Kate Aspen复古琥珀玻璃茶灯底座4件套，复古琥珀色，精致装饰。</p>',
        categoryId: 303,
        shopId: 1,
        praiseNumber: 772,
        positiveRating: 90,
        skuList: [{ skuId: '57001', skuName: '标准款', price: 12.0, stocks: 200, properties: '规格:标准款' }]
      },
      {
        prodId: '58',
        prodName: 'Athlete Edition跑步训练袜',
        name_en: 'Athlete Edition Running Training Socks',
        price: 27.0,
        pic: '/static/images/items/images/B0BKWXVDPK.jpg',
        imgs: '/static/images/items/images/B0BKWXVDPK.jpg',
        brief: '专业设计，跑步专用',
        content: '<p>Athlete Edition跑步训练袜，专业设计，跑步专用袜。</p>',
        categoryId: 101,
        shopId: 1,
        praiseNumber: 50,
        positiveRating: 100,
        skuList: [{ skuId: '58001', skuName: '标准款', price: 27.0, stocks: 150, properties: '规格:标准款' }]
      },
      {
        prodId: '59',
        prodName: 'Mega-L万圣节派对装饰2件套',
        name_en: 'Mega-L Halloween Party Decorations 2-Piece Set',
        price: 14.99,
        pic: '/static/images/items/images/B0C5RHMP44.jpg',
        imgs: '/static/images/items/images/B0C5RHMP44.jpg',
        brief: '万圣节主题，氛围装饰',
        content: '<p>Mega-L万圣节派对装饰2件套，万圣节主题设计，营造节日氛围。</p>',
        categoryId: 204,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 100,
        skuList: [{ skuId: '59001', skuName: '标准款', price: 14.99, stocks: 100, properties: '规格:标准款' }]
      },
      {
        prodId: '60',
        prodName: 'Alp Trainer 2徒步鞋女式',
        name_en: 'Alp Trainer 2 Hiking Shoes Women\'s',
        price: 169.95,
        pic: '/static/images/items/images/B09JB928LX.jpg',
        imgs: '/static/images/items/images/B09JB928LX.jpg',
        brief: '徒步专用，防滑耐磨',
        content: '<p>Alp Trainer 2徒步鞋女式，徒步专用设计，防滑耐磨。</p>',
        categoryId: 103,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 78,
        skuList: [{ skuId: '60001', skuName: '标准款', price: 169.95, stocks: 50, properties: '规格:标准款' }]
      },
      {
        prodId: '61',
        prodName: '男式防水水鞋',
        name_en: 'Men\'s Waterproof Water Shoes',
        price: 14.84,
        pic: '/static/images/items/images/B06X17YNPT.jpg',
        imgs: '/static/images/items/images/B06X17YNPT.jpg',
        brief: '防水透气，轻便舒适',
        content: '<p>男式防水水鞋，防水透气设计，轻便舒适。</p>',
        categoryId: 103,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 86,
        skuList: [{ skuId: '61001', skuName: '标准款', price: 14.84, stocks: 90, properties: '规格:标准款' }]
      },
      {
        prodId: '62',
        prodName: 'Traditional Medicinals有机排毒茶3包装',
        name_en: 'Traditional Medicinals Organic Detox Tea 3-Pack',
        price: 15.87,
        pic: '/static/images/items/images/B09CG746X2.jpg',
        imgs: '/static/images/items/images/B09CG746X2.jpg',
        brief: '有机认证，自然排毒',
        content: '<p>Traditional Medicinals有机排毒茶3包装，有机认证，自然排毒。</p>',
        categoryId: 302,
        shopId: 1,
        praiseNumber: 2000,
        positiveRating: 94,
        skuList: [{ skuId: '62001', skuName: '标准款', price: 15.87, stocks: 300, properties: '规格:标准款' }]
      },
      {
        prodId: '63',
        prodName: 'Sigma 24-70mm f/2.8 DG DN Art镜头',
        name_en: 'Sigma 24-70mm f/2.8 DG DN Art Lens',
        price: 1099.0,
        pic: '/static/images/items/images/B082YJ5VSZ.jpg',
        imgs: '/static/images/items/images/B082YJ5VSZ.jpg',
        brief: '专业级镜头，高画质',
        content: '<p>Sigma 24-70mm f/2.8 DG DN Art镜头，专业级镜头，高画质表现。</p>',
        categoryId: 204,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 94,
        skuList: [{ skuId: '63001', skuName: '标准款', price: 1099.0, stocks: 15, properties: '规格:标准款' }]
      },
      {
        prodId: '64',
        prodName: 'Dove止汗露棒装4件装女式',
        name_en: 'Dove Antiperspirant Stick 4-Pack Women\'s',
        price: 21.45,
        pic: '/static/images/items/images/B08VY45NHQ.jpg',
        imgs: '/static/images/items/images/B08VY45NHQ.jpg',
        brief: '48小时保护，温和舒适',
        content: '<p>Dove止汗露棒装4件装女式，48小时保护，温和舒适。</p>',
        categoryId: 404,
        shopId: 1,
        praiseNumber: 1000,
        positiveRating: 96,
        skuList: [{ skuId: '64001', skuName: '标准款', price: 21.45, stocks: 250, properties: '规格:标准款' }]
      },
      {
        prodId: '65',
        prodName: '女式运动鞋',
        name_en: 'Women\'s Athletic Shoes',
        price: 98.98,
        pic: '/static/images/items/images/B08PFGTDQP.jpg',
        imgs: '/static/images/items/images/B08PFGTDQP.jpg',
        brief: '舒适透气，运动首选',
        content: '<p>女式运动鞋，舒适透气设计，运动首选。</p>',
        categoryId: 103,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 90,
        skuList: [{ skuId: '65001', skuName: '标准款', price: 98.98, stocks: 75, properties: '规格:标准款' }]
      },
      {
        prodId: '66',
        prodName: '男式橙色动漫拖鞋',
        name_en: 'Men\'s Orange Anime Slippers',
        price: 37.99,
        pic: '/static/images/items/images/B0BZLT9697.jpg',
        imgs: '/static/images/items/images/B0BZLT9697.jpg',
        brief: '动漫主题，休闲时尚',
        content: '<p>男式橙色动漫拖鞋，动漫主题设计，休闲时尚。</p>',
        categoryId: 103,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 0,
        skuList: [{ skuId: '66001', skuName: '标准款', price: 37.99, stocks: 65, properties: '规格:标准款' }]
      },
      {
        prodId: '67',
        prodName: 'Dell Inspiron 3020台式电脑',
        name_en: 'Dell Inspiron 3020 Desktop Computer',
        price: 1349.98,
        pic: '/static/images/items/images/B0BHMVN7VD.jpg',
        imgs: '/static/images/items/images/B0BHMVN7VD.jpg',
        brief: 'i7-13700处理器，32GB内存',
        content: '<p>Dell Inspiron 3020台式电脑，i7-13700处理器，32GB内存。</p>',
        categoryId: 202,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 80,
        skuList: [{ skuId: '67001', skuName: '标准款', price: 1349.98, stocks: 20, properties: '规格:标准款' }]
      },
      {
        prodId: '68',
        prodName: '女式运动文胸背心瑜伽上衣',
        name_en: 'Women\'s Sports Bra Tank Top Yoga Top',
        price: 26.99,
        pic: '/static/images/items/images/B09J4RQXQH.jpg',
        imgs: '/static/images/items/images/B09J4RQXQH.jpg',
        brief: '运动支撑，舒适透气',
        content: '<p>女式运动文胸背心瑜伽上衣，运动支撑设计，舒适透气。</p>',
        categoryId: 102,
        shopId: 1,
        praiseNumber: 300,
        positiveRating: 92,
        skuList: [{ skuId: '68001', skuName: '标准款', price: 26.99, stocks: 95, properties: '规格:标准款' }]
      },
      {
        prodId: '69',
        prodName: 'IVWOXO熏香底座方形',
        name_en: 'IVWOXO Incense Holder Square',
        price: 9.99,
        pic: '/static/images/items/images/B0C7P8DBYB.jpg',
        imgs: '/static/images/items/images/B0C7P8DBYB.jpg',
        brief: '防灰设计，实用美观',
        content: '<p>IVWOXO熏香底座方形，防灰设计，实用美观。</p>',
        categoryId: 303,
        shopId: 1,
        praiseNumber: 21,
        positiveRating: 96,
        skuList: [{ skuId: '69001', skuName: '标准款', price: 9.99, stocks: 120, properties: '规格:标准款' }]
      },
      {
        prodId: '70',
        prodName: '女式棉质迷你斜挎背包',
        name_en: 'Women\'s Cotton Mini Crossbody Backpack',
        price: 50.0,
        pic: '/static/images/items/images/B07TXG4R6G.jpg',
        imgs: '/static/images/items/images/B07TXG4R6G.jpg',
        brief: '小巧便携，时尚百搭',
        content: '<p>女式棉质迷你斜挎背包，小巧便携设计，时尚百搭。</p>',
        categoryId: 104,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 90,
        skuList: [{ skuId: '70001', skuName: '标准款', price: 50.0, stocks: 100, properties: '规格:标准款' }]
      },
      {
        prodId: '71',
        prodName: 'Advancer攀岩鞋',
        name_en: 'Advancer Climbing Shoes',
        price: 109.95,
        pic: '/static/images/items/images/B0BTN5WZ5T.jpg',
        imgs: '/static/images/items/images/B0BTN5WZ5T.jpg',
        brief: '专业级攀岩鞋，抓地力强',
        content: '<p>Advancer攀岩鞋，专业级攀岩鞋，抓地力强。</p>',
        categoryId: 103,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 80,
        skuList: [{ skuId: '71001', skuName: '标准款', price: 109.95, stocks: 30, properties: '规格:标准款' }]
      },
      {
        prodId: '72',
        prodName: 'Lenovo IdeaPad Slim 9i 14英寸4K触摸屏笔记本',
        name_en: 'Lenovo IdeaPad Slim 9i 14-Inch 4K Touchscreen Laptop',
        price: 859.0,
        pic: '/static/images/items/images/B09MNW21S6.jpg',
        imgs: '/static/images/items/images/B09MNW21S6.jpg',
        brief: '4K UHD触摸屏，i7处理器',
        content: '<p>Lenovo IdeaPad Slim 9i 14英寸4K触摸屏笔记本，4K UHD触摸屏，i7处理器。</p>',
        categoryId: 202,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 100,
        skuList: [{ skuId: '72001', skuName: '标准款', price: 859.0, stocks: 25, properties: '规格:标准款' }]
      },
      {
        prodId: '73',
        prodName: '女式Seager-STAT贝壳领便鞋',
        name_en: 'Women\'s Seager-STAT Scalloped Collar Loafers',
        price: 46.31,
        pic: '/static/images/items/images/B079JJXRNV.jpg',
        imgs: '/static/images/items/images/B079JJXRNV.jpg',
        brief: '贝壳领设计，经典百搭',
        content: '<p>女式Seager-STAT贝壳领便鞋，贝壳领设计，经典百搭。</p>',
        categoryId: 103,
        shopId: 1,
        praiseNumber: 50,
        positiveRating: 86,
        skuList: [{ skuId: '73001', skuName: '标准款', price: 46.31, stocks: 80, properties: '规格:标准款' }]
      },
      {
        prodId: '74',
        prodName: '男式260 Tech紧身裤',
        name_en: 'Men\'s 260 Tech Leggings',
        price: 105.0,
        pic: '/static/images/items/images/B078W6QCFC.jpg',
        imgs: '/static/images/items/images/B078W6QCFC.jpg',
        brief: '快干弹力，专业运动',
        content: '<p>男式260 Tech紧身裤，快干弹力面料，专业运动装备。</p>',
        categoryId: 101,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 88,
        skuList: [{ skuId: '74001', skuName: '标准款', price: 105.0, stocks: 70, properties: '规格:标准款' }]
      },
      {
        prodId: '75',
        prodName: '女式尖头细跟高跟鞋',
        name_en: 'Women\'s Pointed Toe Stiletto Heels',
        price: 42.98,
        pic: '/static/images/items/images/B0BHW3SDSM.jpg',
        imgs: '/static/images/items/images/B0BHW3SDSM.jpg',
        brief: '小猫跟设计，优雅大方',
        content: '<p>女式尖头细跟高跟鞋，小猫跟设计，优雅大方。</p>',
        categoryId: 103,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 72,
        skuList: [{ skuId: '75001', skuName: '标准款', price: 42.98, stocks: 90, properties: '规格:标准款' }]
      },
      {
        prodId: '76',
        prodName: 'Lofaris拉美传统月派对横幅背景',
        name_en: 'Lofaris Hispanic Heritage Month Party Banner Backdrop',
        price: 11.99,
        pic: '/static/images/items/images/B0CDX7LHST.jpg',
        imgs: '/static/images/items/images/B0CDX7LHST.jpg',
        brief: '5x3英尺摄影背景',
        content: '<p>Lofaris拉美传统月派对横幅背景，5x3英尺摄影背景。</p>',
        categoryId: 204,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 80,
        skuList: [{ skuId: '76001', skuName: '标准款', price: 11.99, stocks: 50, properties: '规格:标准款' }]
      },
      {
        prodId: '77',
        prodName: '女式Soft 7单色2.0运动鞋',
        name_en: 'Women\'s Soft 7 Monochrome 2.0 Sneakers',
        price: 169.95,
        pic: '/static/images/items/images/B09RQ55FPW.jpg',
        imgs: '/static/images/items/images/B09RQ55FPW.jpg',
        brief: '单色设计，舒适百搭',
        content: '<p>女式Soft 7单色2.0运动鞋，单色设计，舒适百搭。</p>',
        categoryId: 103,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 88,
        skuList: [{ skuId: '77001', skuName: '标准款', price: 169.95, stocks: 55, properties: '规格:标准款' }]
      },
      {
        prodId: '78',
        prodName: 'flyorigin超高清桌面折叠化妆镜',
        name_en: 'flyorigin Ultra HD Tabletop Folding Makeup Mirror',
        price: 6.89,
        pic: '/static/images/items/images/B0BJDC3VZG.jpg',
        imgs: '/static/images/items/images/B0BJDC3VZG.jpg',
        brief: '可折叠，免手持',
        content: '<p>flyorigin超高清桌面折叠化妆镜，可折叠设计，免手持。</p>',
        categoryId: 301,
        shopId: 1,
        praiseNumber: 265,
        positiveRating: 74,
        skuList: [{ skuId: '78001', skuName: '标准款', price: 6.89, stocks: 150, properties: '规格:标准款' }]
      },
      {
        prodId: '79',
        prodName: '男式FuelCell Rebel Tr V1跑步鞋',
        name_en: 'Men\'s FuelCell Rebel Tr V1 Running Shoes',
        price: 0.0,
        pic: '/static/images/items/images/B09YBSKZGL.jpg',
        imgs: '/static/images/items/images/B09YBSKZGL.jpg',
        brief: 'FuelCell技术，高性能',
        content: '<p>男式FuelCell Rebel Tr V1跑步鞋，FuelCell技术，高性能。</p>',
        categoryId: 103,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 86,
        skuList: [{ skuId: '79001', skuName: '标准款', price: 129.0, stocks: 60, properties: '规格:标准款' }]
      },
      {
        prodId: '80',
        prodName: 'Tovolo球形冰模2件套',
        name_en: 'Tovolo Sphere Ice Mold 2-Piece Set',
        price: 11.99,
        pic: '/static/images/items/images/B007ACTN54.jpg',
        imgs: '/static/images/items/images/B007ACTN54.jpg',
        brief: '球形设计，实用美观',
        content: '<p>Tovolo球形冰模2件套，球形设计，实用美观。</p>',
        categoryId: 302,
        shopId: 1,
        praiseNumber: 1000,
        positiveRating: 94,
        skuList: [{ skuId: '80001', skuName: '标准款', price: 11.99, stocks: 200, properties: '规格:标准款' }]
      },
      {
        prodId: '81',
        prodName: '女式Tucson拖鞋',
        name_en: 'Women\'s Tucson Slippers',
        price: 59.66,
        pic: '/static/images/items/images/B07P6M9491.jpg',
        imgs: '/static/images/items/images/B07P6M9491.jpg',
        brief: '室内拖鞋，舒适保暖',
        content: '<p>女式Tucson拖鞋，室内拖鞋设计，舒适保暖。</p>',
        categoryId: 103,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 88,
        skuList: [{ skuId: '81001', skuName: '标准款', price: 59.66, stocks: 85, properties: '规格:标准款' }]
      },
      {
        prodId: '82',
        prodName: '女式方头露趾细跟凉鞋',
        name_en: 'Women\'s Square Toe Open Toe Stiletto Sandals',
        price: 39.98,
        pic: '/static/images/items/images/B0BK11Q35J.jpg',
        imgs: '/static/images/items/images/B0BK11Q35J.jpg',
        brief: '细跟设计，优雅时尚',
        content: '<p>女式方头露趾细跟凉鞋，细跟设计，优雅时尚。</p>',
        categoryId: 103,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 86,
        skuList: [{ skuId: '82001', skuName: '标准款', price: 39.98, stocks: 70, properties: '规格:标准款' }]
      },
      {
        prodId: '83',
        prodName: 'Black People防晒霜SPF 30',
        name_en: 'Black People Sunscreen SPF 30',
        price: 15.99,
        pic: '/static/images/items/images/B0CGM4WGK1.jpg',
        imgs: '/static/images/items/images/B0CGM4WGK1.jpg',
        brief: '天然成分，适合深色肌肤',
        content: '<p>Black People防晒霜SPF 30，天然成分，适合深色肌肤。</p>',
        categoryId: 401,
        shopId: 1,
        praiseNumber: 100,
        positiveRating: 100,
        skuList: [{ skuId: '83001', skuName: '标准款', price: 15.99, stocks: 130, properties: '规格:标准款' }]
      },
      {
        prodId: '84',
        prodName: 'CYUREAY女式转换双肩包',
        name_en: 'CYUREAY Women\'s Convertible Backpack',
        price: 23.69,
        pic: '/static/images/items/images/B08MJPHB9R.jpg',
        imgs: '/static/images/items/images/B08MJPHB9R.jpg',
        brief: 'USB充电口，多功能',
        content: '<p>CYUREAY女式转换双肩包，USB充电口设计，多功能背包。</p>',
        categoryId: 202,
        shopId: 1,
        praiseNumber: 1000,
        positiveRating: 90,
        skuList: [{ skuId: '84001', skuName: '标准款', price: 23.69, stocks: 120, properties: '规格:标准款' }]
      },
      {
        prodId: '85',
        prodName: '男式四分之一拉链针织毛衣',
        name_en: 'Men\'s Quarter-Zip Knit Sweater',
        price: 36.99,
        pic: '/static/images/items/images/B09B7D6ZM6.jpg',
        imgs: '/static/images/items/images/B09B7D6ZM6.jpg',
        brief: '休闲针织，商务休闲',
        content: '<p>男式四分之一拉链针织毛衣，休闲针织设计，商务休闲两相宜。</p>',
        categoryId: 101,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 90,
        skuList: [{ skuId: '85001', skuName: '标准款', price: 36.99, stocks: 75, properties: '规格:标准款' }]
      },
      {
        prodId: '86',
        prodName: 'ONE WALL浮动相框11x14英寸',
        name_en: 'ONE WALL Floating Picture Frame 11x14 Inch',
        price: 18.99,
        pic: '/static/images/items/images/B07SKDMDYR.jpg',
        imgs: '/static/images/items/images/B07SKDMDYR.jpg',
        brief: '双层玻璃，精美装饰',
        content: '<p>ONE WALL浮动相框11x14英寸，双层玻璃设计，精美装饰。</p>',
        categoryId: 303,
        shopId: 1,
        praiseNumber: 1259,
        positiveRating: 88,
        skuList: [{ skuId: '86001', skuName: '标准款', price: 18.99, stocks: 180, properties: '规格:标准款' }]
      },
      {
        prodId: '87',
        prodName: '女式Songfish船鞋',
        name_en: 'Women\'s Songfish Boat Shoes',
        price: 53.87,
        pic: '/static/images/items/images/B00ZWBOS2I.jpg',
        imgs: '/static/images/items/images/B00ZWBOS2I.jpg',
        brief: '经典船鞋，舒适百搭',
        content: '<p>女式Songfish船鞋，经典船鞋设计，舒适百搭。</p>',
        categoryId: 103,
        shopId: 1,
        praiseNumber: 100,
        positiveRating: 88,
        skuList: [{ skuId: '87001', skuName: '标准款', price: 53.87, stocks: 65, properties: '规格:标准款' }]
      },
      {
        prodId: '88',
        prodName: '干眼眼罩热敷眼枕',
        name_en: 'Dry Eye Mask Heated Eye Compress',
        price: 14.99,
        pic: '/static/images/items/images/B0C4M8L9KL.jpg',
        imgs: '/static/images/items/images/B0C4M8L9KL.jpg',
        brief: '热敷按摩，舒缓眼部',
        content: '<p>干眼眼罩热敷眼枕，热敷按摩设计，舒缓眼部疲劳。</p>',
        categoryId: 401,
        shopId: 1,
        praiseNumber: 500,
        positiveRating: 92,
        skuList: [{ skuId: '88001', skuName: '标准款', price: 14.99, stocks: 160, properties: '规格:标准款' }]
      },
      {
        prodId: '89',
        prodName: '不锈钢网茶球2.1英寸2件装',
        name_en: 'Stainless Steel Mesh Tea Ball 2.1 Inch 2-Pack',
        price: 4.79,
        pic: '/static/images/items/images/B0793PKTP1.jpg',
        imgs: '/static/images/items/images/B0793PKTP1.jpg',
        brief: '过滤茶叶，实用方便',
        content: '<p>不锈钢网茶球2.1英寸2件装，过滤茶叶，实用方便。</p>',
        categoryId: 302,
        shopId: 1,
        praiseNumber: 900,
        positiveRating: 82,
        skuList: [{ skuId: '89001', skuName: '标准款', price: 4.79, stocks: 250, properties: '规格:标准款' }]
      },
      {
        prodId: '90',
        prodName: 'Shankara抗衰老维C精华',
        name_en: 'Shankara Anti-Aging Vitamin C Serum',
        price: 74.99,
        pic: '/static/images/items/images/B00175XOL4.jpg',
        imgs: '/static/images/items/images/B00175XOL4.jpg',
        brief: '草本配方，滋养肌肤',
        content: '<p>Shankara抗衰老维C精华，草本配方，滋养肌肤。</p>',
        categoryId: 401,
        shopId: 1,
        praiseNumber: 45,
        positiveRating: 88,
        skuList: [{ skuId: '90001', skuName: '标准款', price: 74.99, stocks: 60, properties: '规格:标准款' }]
      },
      {
        prodId: '91',
        prodName: 'Clinique Even Better粉底液SPF15',
        name_en: 'Clinique Even Better Foundation SPF 15',
        price: 29.87,
        pic: '/static/images/items/images/B018NWFVW8.jpg',
        imgs: '/static/images/items/images/B018NWFVW8.jpg',
        brief: '防晒遮瑕，自然妆感',
        content: '<p>Clinique Even Better粉底液SPF15，防晒遮瑕，自然妆感。</p>',
        categoryId: 402,
        shopId: 1,
        praiseNumber: 100,
        positiveRating: 92,
        skuList: [{ skuId: '91001', skuName: '标准款', price: 29.87, stocks: 90, properties: '规格:标准款' }]
      },
      {
        prodId: '92',
        prodName: 'Thermaltake AH-360水冷游戏台式机',
        name_en: 'Thermaltake AH-360 Liquid Cooled Gaming Desktop',
        price: 1607.39,
        pic: '/static/images/items/images/B09FYNSYBX.jpg',
        imgs: '/static/images/items/images/B09FYNSYBX.jpg',
        brief: 'AMD Ryzen 5 5600X，RTX 3060',
        content: '<p>Thermaltake AH-360水冷游戏台式机，AMD Ryzen 5 5600X，RTX 3060显卡。</p>',
        categoryId: 202,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 64,
        skuList: [{ skuId: '92001', skuName: '标准款', price: 1607.39, stocks: 10, properties: '规格:标准款' }]
      },
      {
        prodId: '93',
        prodName: 'Floating Projector投影仪壁挂DVD架',
        name_en: 'Floating Projector Wall Mount DVD Shelf',
        price: 25.99,
        pic: '/static/images/items/images/B0BQHG55N2.jpg',
        imgs: '/static/images/items/images/B0BQHG55N2.jpg',
        brief: '承重24磅，简洁美观',
        content: '<p>Floating Projector投影仪壁挂DVD架，承重24磅，简洁美观。</p>',
        categoryId: 301,
        shopId: 1,
        praiseNumber: 300,
        positiveRating: 86,
        skuList: [{ skuId: '93001', skuName: '标准款', price: 25.99, stocks: 95, properties: '规格:标准款' }]
      },
      {
        prodId: '94',
        prodName: 'Primode圣诞树收纳袋',
        name_en: 'Primode Christmas Tree Storage Bag',
        price: 29.95,
        pic: '/static/images/items/images/B07MLTD5G8.jpg',
        imgs: '/static/images/items/images/B07MLTD5G8.jpg',
        brief: '600D牛津布，耐用防尘',
        content: '<p>Primode圣诞树收纳袋，600D牛津布材质，耐用防尘。</p>',
        categoryId: 304,
        shopId: 1,
        praiseNumber: 200,
        positiveRating: 92,
        skuList: [{ skuId: '94001', skuName: '标准款', price: 29.95, stocks: 110, properties: '规格:标准款' }]
      },
      {
        prodId: '95',
        prodName: '男式ARV 2人字拖',
        name_en: 'Men\'s ARV 2 Flip Flops',
        price: 44.95,
        pic: '/static/images/items/images/B07GPRK42N.jpg',
        imgs: '/static/images/items/images/B07GPRK42N.jpg',
        brief: '海滩休闲，舒适防滑',
        content: '<p>男式ARV 2人字拖，海滩休闲设计，舒适防滑。</p>',
        categoryId: 103,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 94,
        skuList: [{ skuId: '95001', skuName: '标准款', price: 44.95, stocks: 105, properties: '规格:标准款' }]
      },
      {
        prodId: '96',
        prodName: 'Acer Aspire 5 A515-45-R8K1超薄笔记本',
        name_en: 'Acer Aspire 5 A515-45-R8K1 Slim Laptop',
        price: 564.0,
        pic: '/static/images/items/images/B09J1L84Q3.jpg',
        imgs: '/static/images/items/images/B09J1L84Q3.jpg',
        brief: 'AMD Ryzen 7 5700U，15.6英寸',
        content: '<p>Acer Aspire 5 A515-45-R8K1超薄笔记本，AMD Ryzen 7 5700U处理器，15.6英寸。</p>',
        categoryId: 202,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 82,
        skuList: [{ skuId: '96001', skuName: '标准款', price: 564.0, stocks: 30, properties: '规格:标准款' }]
      },
      {
        prodId: '97',
        prodName: 'IUNIK Beta-Glucan轻质无粘保湿乳液',
        name_en: 'IUNIK Beta-Glucan Lightweight Non-Sticky Moisturizing Lotion',
        price: 14.99,
        pic: '/static/images/items/images/B07NMFBQG5.jpg',
        imgs: '/static/images/items/images/B07NMFBQG5.jpg',
        brief: '快速吸收，深层保湿',
        content: '<p>IUNIK Beta-Glucan轻质无粘保湿乳液，快速吸收，深层保湿。</p>',
        categoryId: 401,
        shopId: 1,
        praiseNumber: 900,
        positiveRating: 90,
        skuList: [{ skuId: '97001', skuName: '标准款', price: 14.99, stocks: 200, properties: '规格:标准款' }]
      },
      {
        prodId: '98',
        prodName: 'Luggage Travel旅行杯架',
        name_en: 'Luggage Travel Cup Holder',
        price: 11.59,
        pic: '/static/images/items/images/B0C7GVD2MK.jpg',
        imgs: '/static/images/items/images/B0C7GVD2MK.jpg',
        brief: '通用设计，解放双手',
        content: '<p>Luggage Travel旅行杯架，通用设计，解放双手。</p>',
        categoryId: 104,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 0,
        skuList: [{ skuId: '98001', skuName: '标准款', price: 11.59, stocks: 140, properties: '规格:标准款' }]
      },
      {
        prodId: '99',
        prodName: 'Ball Secure-Grip罐子提升器',
        name_en: 'Ball Secure-Grip Jar Lifter',
        price: 13.97,
        pic: '/static/images/items/images/B004QEAQ4G.jpg',
        imgs: '/static/images/items/images/B004QEAQ4G.jpg',
        brief: '防滑设计，安全便捷',
        content: '<p>Ball Secure-Grip罐子提升器，防滑设计，安全便捷。</p>',
        categoryId: 302,
        shopId: 1,
        praiseNumber: 2000,
        positiveRating: 96,
        skuList: [{ skuId: '99001', skuName: '标准款', price: 13.97, stocks: 160, properties: '规格:标准款' }]
      },
      {
        prodId: '100',
        prodName: 'Camera Backpack相机背包防风雨',
        name_en: 'Camera Backpack Weatherproof',
        price: 94.99,
        pic: '/static/images/items/images/B093X4KNQW.jpg',
        imgs: '/static/images/items/images/B093X4KNQW.jpg',
        brief: '15.6英寸笔记本隔层，三脚架位',
        content: '<p>Camera Backpack相机背包防风雨，15.6英寸笔记本隔层，三脚架位。</p>',
        categoryId: 204,
        shopId: 1,
        praiseNumber: 0,
        positiveRating: 92,
        skuList: [{ skuId: '100001', skuName: '标准款', price: 94.99, stocks: 45, properties: '规格:标准款' }]
      },
      {
        prodId: '101',
        prodName: '无糖可乐（瓶装）',
        name_en: 'Sugar-Free Cola (Bottle)',
        price: 3.50,
        pic: '/static/images/items2/cola_no_sugar.jpeg',
        imgs: '/static/images/items2/cola_no_sugar.jpeg',
        brief: '0糖0卡，清爽无负担',
        content: '<p>经典无糖可乐，0糖0卡路里，保持经典可乐口感的同时，更加健康清爽。</p><p>规格：500ml/瓶<br>保质期：12个月<br>储存条件：阴凉干燥处</p>',
        categoryId: 302,
        shopId: 1,
        praiseNumber: 1250,
        positiveRating: 95,
        skuList: [
          { skuId: '101001', skuName: '单瓶', price: 3.50, stocks: 500, properties: '规格:单瓶' },
          { skuId: '101002', skuName: '1整箱（24瓶）', price: 78.00, stocks: 100, properties: '规格:1整箱' }
        ]
      },
      {
        prodId: '102',
        prodName: '无糖可乐（罐装）',
        name_en: 'Sugar-Free Cola (Can)',
        price: 3.00,
        pic: '/static/images/items2/cola_no_sugar_can.jpeg',
        imgs: '/static/images/items2/cola_no_sugar_can.jpeg',
        brief: '0糖0卡，便携罐装',
        content: '<p>无糖可乐罐装版，0糖0卡路里，铝罐包装，方便携带，随时随地享受清爽口感。</p><p>规格：330ml/罐<br>保质期：12个月<br>储存条件：阴凉干燥处</p>',
        categoryId: 302,
        shopId: 1,
        praiseNumber: 980,
        positiveRating: 94,
        skuList: [
          { skuId: '102001', skuName: '单罐', price: 3.00, stocks: 600, properties: '规格:单罐' },
          { skuId: '102002', skuName: '1整箱（24罐）', price: 68.00, stocks: 120, properties: '规格:1整箱' }
        ]
      },
      {
        prodId: '103',
        prodName: '经典可乐（瓶装）',
        name_en: 'Classic Cola (Bottle)',
        price: 3.50,
        pic: '/static/images/items2/cola_with_sugar1.jpeg',
        imgs: '/static/images/items2/cola_with_sugar1.jpeg,/static/images/items2/cola_with_sugar2.webp',
        brief: '经典配方，畅爽口感',
        content: '<p>经典可乐，传承百年经典配方，气泡丰富，口感畅爽，是您休闲时光的最佳选择。</p><p>规格：500ml/瓶<br>保质期：12个月<br>储存条件：阴凉干燥处</p>',
        categoryId: 302,
        shopId: 1,
        praiseNumber: 2560,
        positiveRating: 97,
        skuList: [
          { skuId: '103001', skuName: '单瓶', price: 3.50, stocks: 800, properties: '规格:单瓶' },
          { skuId: '103002', skuName: '1整箱（24瓶）', price: 78.00, stocks: 150, properties: '规格:1整箱' }
        ]
      },
      {
        prodId: '104',
        prodName: '经典可乐（罐装）',
        name_en: 'Classic Cola (Can)',
        price: 3.00,
        pic: '/static/images/items2/cola_with_sugar_can.jpeg',
        imgs: '/static/images/items2/cola_with_sugar_can.jpeg',
        brief: '经典配方，便携罐装',
        content: '<p>经典可乐罐装版，传承百年经典配方，铝罐包装，方便携带，随时随地享受畅爽口感。</p><p>规格：330ml/罐<br>保质期：12个月<br>储存条件：阴凉干燥处</p>',
        categoryId: 302,
        shopId: 1,
        praiseNumber: 1890,
        positiveRating: 96,
        skuList: [
          { skuId: '104001', skuName: '单罐', price: 3.00, stocks: 700, properties: '规格:单罐' },
          { skuId: '104002', skuName: '1整箱（24罐）', price: 68.00, stocks: 130, properties: '规格:1整箱' }
        ]
      },
      {
      prodId: '201',
      prodName: 'MacBook Pro',
      name_en: 'MacBook Pro',
      price: 12999.0,
      pic: '/static/images/items3/macbook_pro.jpg',
      imgs: '/static/images/items3/macbook_pro.jpg',
      brief: '强劲芯片，专业首选',
      content: '<p>搭载最新系列强劲芯片，为您提供卓越的性能体验。无论是视频剪辑、3D渲染还是日常办公，都能轻松应对。色彩更鲜艳，细节更丰富的视网膜显示屏让您的工作更加出色。</p>',
      categoryId: 202,
      shopId: 1,
      praiseNumber: 962,
      positiveRating: 88,
      skuList: [
        { skuId: '201001', skuName: '14英寸 M3 8G 512G', price: 12999.0, stocks: 674, properties: '规格:14英寸 M3 8G 512G' }
      ]
    },
    {
      prodId: '202',
      prodName: '超微2U服务器导轨',
      name_en: 'Supermicro 2U Server Rail Kit',
      price: 200.0,
      pic: '/static/images/items3/supermicro_2u_server_rail_kit.jpg',
      imgs: '/static/images/items3/supermicro_2u_server_rail_kit.jpg',
      brief: '稳固耐用，精准匹配',
      content: '<p>原装高品质服务器机架导轨，采用高强度钢材制造，承重力强，安装简便，完美适配标准机柜，确保您的设备安全稳定运行。</p>',
      categoryId: 202,
      shopId: 1,
      praiseNumber: 2303,
      positiveRating: 91,
      skuList: [
        { skuId: '202001', skuName: '2U', price: 200.0, stocks: 779, properties: '规格:2U' }
      ]
    },
    {
      prodId: '203',
      prodName: 'IPMI串口转USB调试线',
      name_en: 'IPMI Serial-to-USB Debug Cable',
      price: 49.0,
      pic: '/static/images/items3/ipmi_serial_to_usb_debug_cable.jpg',
      imgs: '/static/images/items3/ipmi_serial_to_usb_debug_cable.jpg',
      brief: '稳定传输，即插即用',
      content: '<p>高品质调试线，内置高性能芯片，支持多种操作系统，即插即用，是服务器维护、设备调试和工程作业的必备工具。</p>',
      categoryId: 202,
      shopId: 1,
      praiseNumber: 1193,
      positiveRating: 99,
      skuList: [
        { skuId: '203001', skuName: '标准线 1.5米', price: 49.0, stocks: 248, properties: '规格:标准线 1.5米' }
      ]
    },
    {
      prodId: '204',
      prodName: '心相印纸巾',
      name_en: 'Hearttex Facial Tissue',
      price: 39.0,
      pic: '/static/images/items3/hearttex_facial_tissue.jpg',
      imgs: '/static/images/items3/hearttex_facial_tissue.jpg',
      brief: '柔软亲肤，湿水不破',
      content: '<p>精选优质原生木浆，多层加厚设计，触感柔软细腻。湿水不易破，无添加荧光增白剂，给您和家人带来最安心的日常呵护。</p>',
      categoryId: 304,
      shopId: 1,
      praiseNumber: 4517,
      positiveRating: 89,
      skuList: [
        { skuId: '204001', skuName: '茶语丝享3层120抽x24包', price: 39.0, stocks: 124, properties: '规格:茶语丝享3层120抽x24包' }
      ]
    },
    {
      prodId: '205',
      prodName: '维达纸巾',
      name_en: 'Vinda Facial Tissue',
      price: 45.0,
      pic: '/static/images/items3/vinda_facial_tissue.jpg',
      imgs: '/static/images/items3/vinda_facial_tissue.jpg',
      brief: '柔软亲肤，湿水不破',
      content: '<p>精选优质原生木浆，多层加厚设计，触感柔软细腻。湿水不易破，无添加荧光增白剂，给您和家人带来最安心的日常呵护。</p>',
      categoryId: 304,
      shopId: 1,
      praiseNumber: 3506,
      positiveRating: 88,
      skuList: [
        { skuId: '205001', skuName: '立体美4层90抽x20包', price: 45.0, stocks: 624, properties: '规格:立体美4层90抽x20包' }
      ]
    },
    {
      prodId: '206',
      prodName: '得宝纸巾',
      name_en: 'Tempo Facial Tissue',
      price: 59.0,
      pic: '/static/images/items3/tempo_facial_tissue.jpg',
      imgs: '/static/images/items3/tempo_facial_tissue.jpg',
      brief: '柔软亲肤，湿水不破',
      content: '<p>精选优质原生木浆，多层加厚设计，触感柔软细腻。湿水不易破，无添加荧光增白剂，给您和家人带来最安心的日常呵护。</p>',
      categoryId: 304,
      shopId: 1,
      praiseNumber: 817,
      positiveRating: 91,
      skuList: [
        { skuId: '206001', skuName: '天然无香4层90抽x18包', price: 59.0, stocks: 50, properties: '规格:天然无香4层90抽x18包' }
      ]
    },
    {
      prodId: '207',
      prodName: '三只松鼠坚果零食套餐',
      name_en: 'Three Squirrels Nut Snack Pack',
      price: 88.0,
      pic: '/static/images/items3/three_squirrels_nut_snack_pack.jpg',
      imgs: '/static/images/items3/three_squirrels_nut_snack_pack.jpg',
      brief: '美味解馋，休闲必备',
      content: '<p>精选优质原料，精心制作而成。口感丰富，回味无穷。无论是熬夜追剧、好友聚会还是办公室下午茶，都是您的绝佳伴侣。</p>',
      categoryId: 302,
      shopId: 1,
      praiseNumber: 267,
      positiveRating: 96,
      skuList: [
        { skuId: '207001', skuName: '每日坚果30天量装', price: 88.0, stocks: 258, properties: '规格:每日坚果30天量装' },
        { skuId: '207002', skuName: '巨型零食大礼包', price: 128.0, stocks: 537, properties: '规格:巨型零食大礼包' }
      ]
    },
    {
      prodId: '208',
      prodName: '可乐饼干零食套餐',
      name_en: 'Cola and Cookie Snack Combo/Packs',
      price: 35.0,
      pic: '/static/images/items3/cola_and_cookie_snack_combo.jpg',
      imgs: '/static/images/items3/cola_and_cookie_snack_combo.jpg',
      brief: '美味解馋，休闲必备',
      content: '<p>精选优质原料，精心制作而成。口感丰富，回味无穷。无论是熬夜追剧、好友聚会还是办公室下午茶，都是您的绝佳伴侣。</p>',
      categoryId: 302,
      shopId: 1,
      praiseNumber: 4514,
      positiveRating: 94,
      skuList: [
        { skuId: '208001', skuName: '休闲组合装', price: 35.0, stocks: 223, properties: '规格:休闲组合装' }
      ]
    },
    {
      prodId: '209',
      prodName: '小包装可乐',
      name_en: 'Small cola pack',
      price: 18.0,
      pic: '/static/images/items3/mini_cola_cans.jpg',
      imgs: '/static/images/items3/mini_cola_cans.jpg',
      brief: '美味解馋，休闲必备',
      content: '<p>精选优质原料，精心制作而成。口感丰富，回味无穷。无论是熬夜追剧、好友聚会还是办公室下午茶，都是您的绝佳伴侣。</p>',
      categoryId: 302,
      shopId: 1,
      praiseNumber: 3729,
      positiveRating: 97,
      skuList: [
        { skuId: '209001', skuName: '迷你罐 200ml x 6瓶', price: 18.0, stocks: 245, properties: '规格:迷你罐 200ml x 6瓶' }
      ]
    },
    {
      prodId: '210',
      prodName: '家用清洁剂',
      name_en: 'Household Multi-Purpose Cleaner',
      price: 25.0,
      pic: '/static/images/items3/household_multi_purpose_cleaner.jpg',
      imgs: '/static/images/items3/household_multi_purpose_cleaner.jpg',
      brief: '强力去污，温和不伤手',
      content: '<p>采用全新环保配方，深层清洁，能有效去除各种顽固污渍，同时成分温和不伤手。散发清新自然香气，让您的家居环境焕然一新。</p>',
      categoryId: 304,
      shopId: 1,
      praiseNumber: 103,
      positiveRating: 100,
      skuList: [
        { skuId: '210001', skuName: '500ml装', price: 25.0, stocks: 304, properties: '规格:500ml装' }
      ]
    },
    {
      prodId: '211',
      prodName: '女士黑色软底鞋',
      name_en: 'Women\'s Black Soft-Soled Shoes',
      price: 89.0,
      pic: '/static/images/items3/women_s_black_soft_soled_shoes.jpg',
      imgs: '/static/images/items3/women_s_black_soft_soled_shoes.jpg',
      brief: '舒适软底，百搭时尚',
      content: '<p>精选优质透气材质，结合人体工学设计，柔软舒适不磨脚，久走不累。经典百搭款式，轻松搭配各种服饰，展现您的独特魅力。</p>',
      categoryId: 103,
      shopId: 1,
      praiseNumber: 3512,
      positiveRating: 93,
      skuList: [
        { skuId: '211001', skuName: '40码', price: 89.0, stocks: 183, properties: '规格:40码' }
      ]
    },
    {
      prodId: '212',
      prodName: '精品大米',
      name_en: 'Premium White Rice',
      price: 65.0,
      pic: '/static/images/items3/premium_white_rice.jpg',
      imgs: '/static/images/items3/premium_white_rice.jpg',
      brief: '颗粒饱满，米香浓郁',
      content: '<p>产自优质水稻核心种植区，日照充足，水源纯净。煮出的米饭晶莹剔透，软糯香甜，满口留香，让您和家人爱上每一顿饭。</p>',
      categoryId: 302,
      shopId: 1,
      praiseNumber: 1323,
      positiveRating: 91,
      skuList: [
        { skuId: '212001', skuName: '东北长粒香米 10kg装', price: 65.0, stocks: 304, properties: '规格:东北长粒香米 10kg装' }
      ]
    },
    {
      prodId: '213',
      prodName: '辣条零食套装',
      name_en: 'Spicy Gluten Snack Pack (Latiao)',
      price: 19.0,
      pic: '/static/images/items3/spicy_gluten_snack_pack_latiao.jpg',
      imgs: '/static/images/items3/spicy_gluten_snack_pack_latiao.jpg',
      brief: '美味解馋，休闲必备',
      content: '<p>精选优质原料，精心制作而成。口感丰富，回味无穷。无论是熬夜追剧、好友聚会还是办公室下午茶，都是您的绝佳伴侣。</p>',
      categoryId: 302,
      shopId: 1,
      praiseNumber: 887,
      positiveRating: 89,
      skuList: [
        { skuId: '213001', skuName: '经典辣条混合装 500g', price: 19.0, stocks: 364, properties: '规格:经典辣条混合装 500g' }
      ]
    },
    {
      prodId: '214',
      prodName: '方便面套装',
      name_en: 'Instant Noodles Variety Pack',
      price: 29.0,
      pic: '/static/images/items3/instant_noodles_variety_pack.jpg',
      imgs: '/static/images/items3/instant_noodles_variety_pack.jpg',
      brief: '美味解馋，休闲必备',
      content: '<p>精选优质原料，精心制作而成。口感丰富，回味无穷。无论是熬夜追剧、好友聚会还是办公室下午茶，都是您的绝佳伴侣。</p>',
      categoryId: 302,
      shopId: 1,
      praiseNumber: 842,
      positiveRating: 93,
      skuList: [
        { skuId: '214001', skuName: '康师傅红烧牛肉面 5连包x2', price: 29.0, stocks: 409, properties: '规格:康师傅红烧牛肉面 5连包x2' }
      ]
    },
    {
      prodId: '215',
      prodName: '薯片零食套餐',
      name_en: 'Potato Chips Snack Combo',
      price: 39.0,
      pic: '/static/images/items3/potato_chips_snack_combo.jpg',
      imgs: '/static/images/items3/potato_chips_snack_combo.jpg',
      brief: '美味解馋，休闲必备',
      content: '<p>精选优质原料，精心制作而成。口感丰富，回味无穷。无论是熬夜追剧、好友聚会还是办公室下午茶，都是您的绝佳伴侣。</p>',
      categoryId: 302,
      shopId: 1,
      praiseNumber: 2216,
      positiveRating: 100,
      skuList: [
        { skuId: '215001', skuName: '乐事多口味大礼包 10包', price: 39.0, stocks: 372, properties: '规格:乐事多口味大礼包 10包' }
      ]
    },
    {
      prodId: '216',
      prodName: '游戏键盘',
      name_en: 'Gaming Keyboard',
      price: 49.0,
      pic: '/static/images/items3/gaming_keyboard.jpg',
      imgs: '/static/images/items3/gaming_keyboard.jpg',
      brief: '电竞级体验，精准操控',
      content: '<p>专为极客与游戏玩家打造，提供极速响应和精准定位。人体工学设计，长时间使用不疲劳。炫酷外观与强悍性能，点燃您的数字激情。</p>',
      categoryId: 202,
      shopId: 1,
      praiseNumber: 3813,
      positiveRating: 96,
      skuList: [
        { skuId: '216001', skuName: '104键 混彩背光版', price: 49.0, stocks: 64, properties: '规格:104键 混彩背光版' }
      ]
    },
    {
      prodId: '217',
      prodName: '小米游戏本',
      name_en: 'Xiaomi Gaming Laptop',
      price: 7499.0,
      pic: '/static/images/items3/xiaomi_gaming_laptop.jpg',
      imgs: '/static/images/items3/xiaomi_gaming_laptop.jpg',
      brief: '电竞级体验，精准操控',
      content: '<p>专为极客与游戏玩家打造，提供极速响应和精准定位。人体工学设计，长时间使用不疲劳。炫酷外观与强悍性能，点燃您的数字激情。</p>',
      categoryId: 202,
      shopId: 1,
      praiseNumber: 3150,
      positiveRating: 89,
      skuList: [
        { skuId: '217001', skuName: 'i7 16G 512G RTX4060', price: 7499.0, stocks: 147, properties: '规格:i7 16G 512G RTX4060' }
      ]
    },
    {
      prodId: '218',
      prodName: '游戏鼠标垫',
      name_en: 'Gaming Mouse Pad',
      price: 9.9,
      pic: '/static/images/items3/gaming_mouse_pad.jpg',
      imgs: '/static/images/items3/gaming_mouse_pad.jpg',
      brief: '电竞级体验，精准操控',
      content: '<p>专为极客与游戏玩家打造，提供极速响应和精准定位。人体工学设计，长时间使用不疲劳。炫酷外观与强悍性能，点燃您的数字激情。</p>',
      categoryId: 202,
      shopId: 1,
      praiseNumber: 2451,
      positiveRating: 98,
      skuList: [
        { skuId: '218001', skuName: '黑色锁边款 30x80cm', price: 9.9, stocks: 585, properties: '规格:黑色锁边款 30x80cm' }
      ]
    },
    {
      prodId: '219',
      prodName: '罗技鼠标垫',
      name_en: 'Logitech Mouse Pad',
      price: 39.0,
      pic: '/static/images/items3/logitech_mouse_pad.jpg',
      imgs: '/static/images/items3/logitech_mouse_pad.jpg',
      brief: '电竞级体验，精准操控',
      content: '<p>专为极客与游戏玩家打造，提供极速响应和精准定位。人体工学设计，长时间使用不疲劳。炫酷外观与强悍性能，点燃您的数字激情。</p>',
      categoryId: 202,
      shopId: 1,
      praiseNumber: 3012,
      positiveRating: 97,
      skuList: [
        { skuId: '219001', skuName: 'G240 布面鼠标垫', price: 39.0, stocks: 653, properties: '规格:G240 布面鼠标垫' }
      ]
    },
    {
      prodId: '220',
      prodName: '罗技G102游戏鼠标',
      name_en: 'Logitech G102 Gaming Mouse',
      price: 89.0,
      pic: '/static/images/items3/logitech_g102_gaming_mouse.jpg',
      imgs: '/static/images/items3/logitech_g102_gaming_mouse.jpg',
      brief: '电竞级体验，精准操控',
      content: '<p>专为极客与游戏玩家打造，提供极速响应和精准定位。人体工学设计，长时间使用不疲劳。炫酷外观与强悍性能，点燃您的数字激情。</p>',
      categoryId: 202,
      shopId: 1,
      praiseNumber: 619,
      positiveRating: 88,
      skuList: [
        { skuId: '220001', skuName: '黑色 8000DPI', price: 89.0, stocks: 216, properties: '规格:黑色 8000DPI' }
      ]
    },
    {
      prodId: '221',
      prodName: '连帽衫',
      name_en: 'Hooded Sweatshirt / Hoodie',
      price: 99.0,
      pic: '/static/images/items3/hooded_sweatshirt_hoodie.jpg',
      imgs: '/static/images/items3/hooded_sweatshirt_hoodie.jpg',
      brief: '潮流设计，舒适保暖',
      content: '<p>采用优质面料，亲肤柔软且透气，穿着体验极佳。时尚版型设计，剪裁合体，做工精细，轻松为您打造街头潮流造型。</p>',
      categoryId: 101,
      shopId: 1,
      praiseNumber: 703,
      positiveRating: 91,
      skuList: [
        { skuId: '221001', skuName: '黑色 M码', price: 99.0, stocks: 697, properties: '规格:黑色 M码' },
        { skuId: '221002', skuName: '灰色 L码', price: 99.0, stocks: 253, properties: '规格:灰色 L码' },
        { skuId: '221003', skuName: '白色 XL码', price: 99.0, stocks: 316, properties: '规格:白色 XL码' }
      ]
    },
    {
      prodId: '222',
      prodName: '罗技C920s摄像头',
      name_en: 'Logitech C920s HD Pro Webcam',
      price: 329.0,
      pic: '/static/images/items3/logitech_c920s_hd_pro_webcam.jpg',
      imgs: '/static/images/items3/logitech_c920s_hd_pro_webcam.jpg',
      brief: '电竞级体验，精准操控',
      content: '<p>专为极客与游戏玩家打造，提供极速响应和精准定位。人体工学设计，长时间使用不疲劳。炫酷外观与强悍性能，点燃您的数字激情。</p>',
      categoryId: 202,
      shopId: 1,
      praiseNumber: 3163,
      positiveRating: 92,
      skuList: [
        { skuId: '222001', skuName: '高清1080P', price: 329.0, stocks: 123, properties: '规格:高清1080P' }
      ]
    },
    {
      prodId: '223',
      prodName: '轻薄春季外套',
      name_en: 'Lightweight Spring Jacket',
      price: 95.0,
      pic: '/static/images/items3/lightweight_spring_jacket.jpg',
      imgs: '/static/images/items3/lightweight_spring_jacket.jpg',
      brief: '潮流设计，舒适保暖',
      content: '<p>采用优质面料，亲肤柔软且透气，穿着体验极佳。时尚版型设计，剪裁合体，做工精细，轻松为您打造街头潮流造型。</p>',
      categoryId: 101,
      shopId: 1,
      praiseNumber: 1382,
      positiveRating: 93,
      skuList: [
        { skuId: '223001', skuName: '米色', price: 95.0, stocks: 484, properties: '规格:米色' },
        { skuId: '223002', skuName: '浅灰', price: 108.0, stocks: 670, properties: '规格:浅灰' },
        { skuId: '223003', skuName: '奶油色', price: 125.0, stocks: 393, properties: '规格:奶油色' }
      ]
    },
    {
      prodId: '224',
      prodName: 'USB-C转换器',
      name_en: 'USB-C Adapters',
      price: 20.0,
      pic: '/static/images/items3/usb_c_adapters.jpg',
      imgs: '/static/images/items3/usb_c_adapters.jpg',
      brief: '多口扩展，高效传输',
      content: '<p>提供丰富的接口扩展，支持高速数据稳定传输和快速充电。采用铝合金外壳，散热性能好，小巧便携，满足您的多样化办公需求。</p>',
      categoryId: 202,
      shopId: 1,
      praiseNumber: 2237,
      positiveRating: 99,
      skuList: [
        { skuId: '224001', skuName: '1件装', price: 20.0, stocks: 383, properties: '规格:1件装' },
        { skuId: '224002', skuName: '5件装', price: 89.0, stocks: 234, properties: '规格:5件装' }
      ]
    }
    ]
  ),

  // Demo user accounts
  users: [
    {
      userId: 'demo001',
      userName: 'demo',
      password: '123456', // This will be encrypted
      nickname: '演示用户',
      avatar: '/static/images/items2/unsplash-1472099645785-5658abf4ff4e.jpg',
      phone: '13800138000',
      email: 'demo@mall4uni.com'
    },
    {
      userId: 'test001',
      userName: 'test',
      password: '123456',
      nickname: '测试用户',
      avatar: '/static/images/items2/unsplash-1507003211169-0a1dd7228f2d.jpg',
      phone: '13900139000',
      email: 'test@mall4uni.com'
    },
    {
      userId: 'mashu001',
      userName: 'mashu',
      password: 'password',
      nickname: 'mashu',
      avatar: '/static/images/items2/unsplash-1472099645785-5658abf4ff4e.jpg',
      phone: '13800138888',
      email: 'mashu@mall4uni.com'
    }
  ],

  // Shopping cart data structure - will be managed via local storage
  shopCart: {
    shopCartItemDiscounts: [
      {
        shopId: 1,
        shopName: 'Mall4Uni官方店',
        shopCartItems: [] // This will be dynamically populated from localStorage
      }
    ]
  },

  // Shopping cart management functions
  cartManager: {
    // Get cart items from localStorage
    getCartItems: () => {
      try {
        const cartData = uni.getStorageSync('mall4uni_cart')
        return cartData ? JSON.parse(cartData) : []
      } catch (error) {
        console.error('Error reading cart from localStorage:', error)
        return []
      }
    },

    // Save cart items to localStorage
    saveCartItems: (items) => {
      try {
        uni.setStorageSync('mall4uni_cart', JSON.stringify(items))
        return true
      } catch (error) {
        console.error('Error saving cart to localStorage:', error)
        return false
      }
    },

    // Add item to cart
    addToCart: (product, sku, count = 1) => {
      const cartItems = mockData.cartManager.getCartItems()
      const existingIndex = cartItems.findIndex(item =>
        item.prodId === product.prodId && item.skuId === sku.skuId
      )

      if (existingIndex > -1) {
        // Update existing item and move to front
        const existingItem = cartItems[existingIndex]
        existingItem.prodCount += count
        // Remove from current position
        cartItems.splice(existingIndex, 1)
        // Add to front
        cartItems.unshift(existingItem)
      } else {
        // Add new item to front
        const newItem = {
          basketId: Date.now() + Math.random(), // Unique ID
          prodId: product.prodId,
          prodName: product.prodName,
          skuId: sku.skuId,
          skuName: sku.skuName || sku.properties || 'Default',
          price: sku.price,
          pic: product.pic,
          prodCount: count,
          checked: false
        }
        cartItems.unshift(newItem)
      }

      mockData.cartManager.saveCartItems(cartItems)
      return true
    },

    // Remove item from cart
    removeFromCart: (basketIds) => {
      const cartItems = mockData.cartManager.getCartItems()
      const idsToRemove = Array.isArray(basketIds) ? basketIds : [basketIds]
      const filteredItems = cartItems.filter(item =>
        !idsToRemove.includes(item.basketId)
      )
      mockData.cartManager.saveCartItems(filteredItems)
      return true
    },

    // Update item count
    updateItemCount: (basketId, countChange) => {
      const cartItems = mockData.cartManager.getCartItems()
      const item = cartItems.find(item => item.basketId == basketId)
      if (item) {
        item.prodCount = Math.max(1, item.prodCount + countChange)
        mockData.cartManager.saveCartItems(cartItems)
        return true
      }
      return false
    },

    // Get total count
    getTotalCount: () => {
      const cartItems = mockData.cartManager.getCartItems()
      return cartItems.reduce((total, item) => total + item.prodCount, 0)
    },

    // Calculate total price for selected items
    calculateTotal: (selectedBasketIds = []) => {
      const cartItems = mockData.cartManager.getCartItems()
      let selectedItems

      if (selectedBasketIds.length > 0) {
        selectedItems = cartItems.filter(item => selectedBasketIds.includes(item.basketId))
      } else {
        selectedItems = cartItems.filter(item => item.checked)
      }

      const totalMoney = selectedItems.reduce((sum, item) => sum + (item.price * item.prodCount), 0)

      return {
        totalMoney: totalMoney,
        finalMoney: totalMoney, // No discounts in demo
        subtractMoney: 0
      }
    },

    // Clear cart
    clearCart: () => {
      mockData.cartManager.saveCartItems([])
      return true
    },

    // Initialize sample cart if empty
    initializeSampleCart: () => {
      return initializeSampleCart()
    },

    // Get sample cart items
    getSampleCartItems: () => {
      return getSampleCartItems()
    },

    // Add all mock products to cart after login
    addAllProductsToCart: () => {
      console.log('Adding all mock products to cart...')
      let addedCount = 0

      // Clear existing cart first
      mockData.cartManager.clearCart()

      // Add all products to cart
      mockData.products.slice(0, 20).forEach(product => {
        if (product.skuList && product.skuList.length > 0) {
          // Use the first SKU for each product
          const firstSku = product.skuList[0]
          const added = mockData.cartManager.addToCart(product, firstSku, 1)
          if (added) {
            addedCount++
          }
        }
      })

      console.log(`Successfully added ${addedCount} products to cart`)
      return addedCount
    }
  },

  // User addresses
  addresses: [
    {
      addrId: 1,
      userId: 'demo001',
      receiver: '张三',
      mobile: '13800138000',
      province: '广东省',
      city: '深圳市',
      area: '南山区',
      provinceId: 440000,
      cityId: 440300,
      areaId: 440305,
      addr: '科技园南区某某大厦A座1001室',
      isDefault: 1,
      createTime: '2024-08-30 10:00:00'
    },
    {
      addrId: 2,
      userId: 'test001',
      receiver: '李四',
      mobile: '13900139000',
      province: '北京市',
      city: '北京市',
      area: '朝阳区',
      provinceId: 110000,
      cityId: 110100,
      areaId: 110105,
      addr: '望京SOHO T3 B座1888室',
      isDefault: 1,
      createTime: '2024-08-30 10:00:00'
    },
    {
      addrId: 3,
      userId: 'mashu001',
      receiver: 'Mashu',
      mobile: '13800138888',
      province: '浙江省',
      city: '杭州市',
      area: '西湖区',
      provinceId: 330000,
      cityId: 330100,
      areaId: 330106,
      addr: '文三路555号西溪国际商务中心2号楼8楼',
      isDefault: 1,
      createTime: '2024-08-30 10:00:00'
    }
  ],

  // Area data (省市区)
  areas: [
    // Provinces (level 1)
    { areaId: 110000, areaName: '北京市', pid: 0, level: 1 },
    { areaId: 120000, areaName: '天津市', pid: 0, level: 1 },
    { areaId: 440000, areaName: '广东省', pid: 0, level: 1 },
    { areaId: 320000, areaName: '江苏省', pid: 0, level: 1 },
    { areaId: 330000, areaName: '浙江省', pid: 0, level: 1 },
    { areaId: 370000, areaName: '山东省', pid: 0, level: 1 },
    
    // Cities (level 2)
    { areaId: 110100, areaName: '北京市', pid: 110000, level: 2 },
    { areaId: 120100, areaName: '天津市', pid: 120000, level: 2 },
    { areaId: 440300, areaName: '深圳市', pid: 440000, level: 2 },
    { areaId: 440100, areaName: '广州市', pid: 440000, level: 2 },
    { areaId: 320100, areaName: '南京市', pid: 320000, level: 2 },
    { areaId: 320500, areaName: '苏州市', pid: 320000, level: 2 },
    { areaId: 330100, areaName: '杭州市', pid: 330000, level: 2 },
    { areaId: 330200, areaName: '宁波市', pid: 330000, level: 2 },
    { areaId: 370100, areaName: '济南市', pid: 370000, level: 2 },
    { areaId: 370200, areaName: '青岛市', pid: 370000, level: 2 },
    
    // Districts (level 3)
    { areaId: 110101, areaName: '东城区', pid: 110100, level: 3 },
    { areaId: 110102, areaName: '西城区', pid: 110100, level: 3 },
    { areaId: 110105, areaName: '朝阳区', pid: 110100, level: 3 },
    { areaId: 110106, areaName: '丰台区', pid: 110100, level: 3 },
    { areaId: 110107, areaName: '石景山区', pid: 110100, level: 3 },
    { areaId: 110108, areaName: '海淀区', pid: 110100, level: 3 },
    
    { areaId: 120101, areaName: '和平区', pid: 120100, level: 3 },
    { areaId: 120102, areaName: '河东区', pid: 120100, level: 3 },
    { areaId: 120103, areaName: '河西区', pid: 120100, level: 3 },
    { areaId: 120104, areaName: '南开区', pid: 120100, level: 3 },
    { areaId: 120105, areaName: '河北区', pid: 120100, level: 3 },
    
    { areaId: 440305, areaName: '南山区', pid: 440300, level: 3 },
    { areaId: 440304, areaName: '福田区', pid: 440300, level: 3 },
    { areaId: 440306, areaName: '宝安区', pid: 440300, level: 3 },
    { areaId: 440307, areaName: '龙岗区', pid: 440300, level: 3 },
    { areaId: 440308, areaName: '盐田区', pid: 440300, level: 3 },
    
    { areaId: 440103, areaName: '荔湾区', pid: 440100, level: 3 },
    { areaId: 440104, areaName: '越秀区', pid: 440100, level: 3 },
    { areaId: 440105, areaName: '海珠区', pid: 440100, level: 3 },
    { areaId: 440106, areaName: '天河区', pid: 440100, level: 3 },
    { areaId: 440111, areaName: '白云区', pid: 440100, level: 3 },
    
    { areaId: 320102, areaName: '玄武区', pid: 320100, level: 3 },
    { areaId: 320104, areaName: '秦淮区', pid: 320100, level: 3 },
    { areaId: 320105, areaName: '建邺区', pid: 320100, level: 3 },
    { areaId: 320106, areaName: '鼓楼区', pid: 320100, level: 3 },
    
    { areaId: 320505, areaName: '虎丘区', pid: 320500, level: 3 },
    { areaId: 320506, areaName: '吴中区', pid: 320500, level: 3 },
    { areaId: 320507, areaName: '相城区', pid: 320500, level: 3 },
    
    { areaId: 330102, areaName: '上城区', pid: 330100, level: 3 },
    { areaId: 330105, areaName: '拱墅区', pid: 330100, level: 3 },
    { areaId: 330106, areaName: '西湖区', pid: 330100, level: 3 },
    { areaId: 330108, areaName: '滨江区', pid: 330100, level: 3 },
    { areaId: 330110, areaName: '余杭区', pid: 330100, level: 3 },
    
    { areaId: 330203, areaName: '海曙区', pid: 330200, level: 3 },
    { areaId: 330205, areaName: '江北区', pid: 330200, level: 3 },
    { areaId: 330206, areaName: '北仑区', pid: 330200, level: 3 },
    
    { areaId: 370102, areaName: '历下区', pid: 370100, level: 3 },
    { areaId: 370103, areaName: '市中区', pid: 370100, level: 3 },
    { areaId: 370104, areaName: '槐荫区', pid: 370100, level: 3 },
    
    { areaId: 370202, areaName: '市南区', pid: 370200, level: 3 },
    { areaId: 370203, areaName: '市北区', pid: 370200, level: 3 },
    { areaId: 370211, areaName: '黄岛区', pid: 370200, level: 3 }
  ],

  // Orders
  orders: [],

  // Red packet data for popup modal
  redPackets: [
    {
      id: 1,
      title: "外卖红包可使用",
      subtitle: "点外卖可得淘金币哦~",
      amount: 13,
      unit: "元起",
      condition: "满25元可用",
      restriction: "仅限于美食外卖",
      isNew: true,
      bgColor: "linear-gradient(135deg, #ff6600, #ff4500)"
    },
    {
      id: 2,
      title: "外卖红包",
      subtitle: "可爆减",
      amount: 11,
      unit: "元起",
      condition: "满15元可用",
      restriction: "限部分商家可用",
      isNew: true,
      bgColor: "linear-gradient(135deg, #ff4500, #dc143c)"
    },
    {
      id: 3,
      title: "外卖红包",
      subtitle: "",
      amount: 7,
      unit: "元起",
      condition: "无门槛",
      restriction: "限部分商家可用",
      isNew: true,
      bgColor: "linear-gradient(135deg, #ff6347, #ff4500)"
    }
  ],

  // Big red packet promotion data
  bigRedPackets: [
    {
      title: "送你大额红包 原价好好吃饭",
      packets: [
        { amount: 15, condition: "满35元可用" },
        { amount: 18, condition: "满45元可用" },
        { amount: 21, condition: "满50元可用" }
      ]
    }
  ],

  // Enhanced restaurant data for flash sale
  flashSaleRestaurants: [
    {
      id: 1,
      name: "蛋饼王·秘制鸡蛋煲饼（阿里...",
      rating: "5.0",
      reviews: "56",
      deliveryTime: "20分钟",
      monthlySales: "5000",
      minOrder: "15",
      deliveryFee: "免配送费",
      promotion: "蛋饼王内部优惠券 夹袭不停使用中 仅剩 06:08:26 去使用",
      foods: [
        {
          image: "/static/images/items2/unsplash-1506084868230-bb9d95c24759.jpg",
          tag: "爆品团"
        },
        {
          image: "/static/images/items2/unsplash-1551782450-17144efb9c50.jpg",
          tag: "爆品团"
        },
        {
          image: "/static/images/items2/unsplash-1540189549336-e6e99c3679fe.jpg"
        }
      ]
    },
    {
      id: 2,
      name: "麦当劳（西溪印象城店）",
      rating: "4.8",
      reviews: "1200",
      deliveryTime: "25分钟",
      monthlySales: "15000",
      minOrder: "0",
      deliveryFee: "配送费¥3",
      promotion: "限时优惠 满30减15 仅限今日",
      foods: [
        {
          image: "/static/images/items2/unsplash-1568901346375-23c9450c58cd.jpg",
          tag: "热销"
        },
        {
          image: "/static/images/items2/unsplash-1571091718767-18b5b1457add.jpg",
          tag: "新品"
        },
        {
          image: "/static/images/items2/unsplash-1594212699903-ec8a3eca50f5.jpg"
        },
        {
          image: "/static/images/items2/unsplash-1568901346375-23c9450c58cd.jpg"
        }
      ]
    },
    {
      id: 3,
      name: "星巴克（阿里巴巴园区店）",
      rating: "4.9",
      reviews: "856",
      deliveryTime: "15分钟",
      monthlySales: "8800",
      minOrder: "0",
      deliveryFee: "免配送费",
      promotion: "买二送一活动进行中",
      foods: [
        {
          image: "/static/images/items2/unsplash-1495474472287-4d71bcdd2085.jpg",
          tag: "限时"
        },
        {
          image: "/static/images/items2/unsplash-1509042239860-f550ce710b93.jpg",
          tag: "热销"
        },
        {
          image: "/static/images/items2/unsplash-1461023058943-07fcbe16d735.jpg"
        }
      ]
    },
    {
      id: 4,
      name: "海底捞火锅（西溪银泰店）",
      rating: "4.7",
      reviews: "2100",
      deliveryTime: "35分钟",
      monthlySales: "12000",
      minOrder: "68",
      deliveryFee: "配送费¥6",
      promotion: "新用户立减20元",
      foods: [
        {
          image: "/static/images/items2/unsplash-1569718212165-3a8278d5f624.jpg",
          tag: "招牌"
        },
        {
          image: "/static/images/items2/unsplash-1582878826629-29b7ad1cdc43.jpg",
          tag: "爆品团"
        },
        {
          image: "/static/images/items2/unsplash-1551326844-4df70f78d0e9.jpg"
        },
        {
          image: "/static/images/items2/unsplash-1551326844-4df70f78d0e9.jpg"
        }
      ]
    },
    {
      id: 5,
      name: "KFC肯德基（西溪湿地店）",
      rating: "4.6",
      reviews: "980",
      deliveryTime: "22分钟",
      monthlySales: "18500",
      minOrder: "0",
      deliveryFee: "配送费¥2",
      promotion: "全家桶优惠 买一送一",
      foods: [
        {
          image: "/static/images/items2/unsplash-1626645738196-c2a7c87a8f58.jpg",
          tag: "全家桶"
        },
        {
          image: "/static/images/items2/unsplash-1598515214211-89d3c73ae83b.jpg",
          tag: "热销"
        },
        {
          image: "/static/images/items2/unsplash-1513185158878-8d8c2a2a3da3.jpg"
        }
      ]
    },
    {
      id: 6,
      name: "喜茶（西溪首座店）",
      rating: "4.8",
      reviews: "1500",
      deliveryTime: "18分钟",
      monthlySales: "22000",
      minOrder: "0",
      deliveryFee: "配送费¥4",
      promotion: "新品上市 第二杯半价",
      foods: [
        {
          image: "/static/images/items2/unsplash-1544145945-f90425340c7e.jpg",
          tag: "新品"
        },
        {
          image: "/static/images/items2/unsplash-1556679343-c7306c1976bc.jpg",
          tag: "人气"
        },
        {
          image: "/static/images/items2/unsplash-1571934811356-5cc061b6821f.jpg"
        },
        {
          image: "/static/images/items2/unsplash-1570197788417-0e82375c9371.jpg"
        }
      ]
    },
    {
      id: 7,
      name: "张亮麻辣烫（阿里园区店）",
      rating: "4.5",
      reviews: "680",
      deliveryTime: "28分钟",
      monthlySales: "6800",
      minOrder: "15",
      deliveryFee: "免配送费",
      promotion: "满28减8 多重优惠",
      foods: [
        {
          image: "/static/images/items2/unsplash-1582878826629-29b7ad1cdc43.jpg",
          tag: "招牌"
        },
        {
          image: "/static/images/items2/unsplash-1569718212165-3a8278d5f624.jpg",
          tag: "爆品团"
        },
        {
          image: "/static/images/items2/unsplash-1551326844-4df70f78d0e9.jpg"
        }
      ]
    },
    {
      id: 8,
      name: "沪上阿姨（西溪银泰店）",
      rating: "4.7",
      reviews: "1200",
      deliveryTime: "20分钟",
      monthlySales: "9500",
      minOrder: "0",
      deliveryFee: "配送费¥3",
      promotion: "新用户专享 满15减5",
      foods: [
        {
          image: "/static/images/items2/unsplash-1544145945-f90425340c7e.jpg",
          tag: "招牌"
        },
        {
          image: "/static/images/items2/unsplash-1570197788417-0e82375c9371.jpg",
          tag: "人气"
        },
        {
          image: "/static/images/items2/unsplash-1556679343-c7306c1976bc.jpg"
        }
      ]
    }
  ]
}

// Generate sample orders for all test users
const generateSampleOrders = () => {
  // 为每个测试用户生成订单
  const userIds = ['demo001', 'test001', 'mashu001']
  const orders = []
  
  // 为每个用户生成固定的订单编号（15位纯数字）
  const orderNumbersMap = {
    'demo001': [
      '724856391047235',
      '891237456028914',
      '536789124503672',
      '982341567890234',
      '347825619048756',
      '615892347560128',
      '289467351028394',
      '753194826570438',
      '468925731402857'
    ],
    'test001': [
      '582937164805291',
      '396815247609384',
      '147293856701482',
      '825476193028567',
      '604328159637041',
      '371598426083519',
      '928651374029164',
      '513847206951738',
      '796218453067892'
    ],
    'mashu001': [
      '639281475036294',
      '274958163074928',
      '851037296482015',
      '426391758093461',
      '908714325069817',
      '163825749018362',
      '547639821057436',
      '391462758092134',
      '682513047925861'
    ]
  }
  
  userIds.forEach(userId => {
    const orderNumbers = orderNumbersMap[userId]
    
    // 待发货订单
    orders.push({
      orderNumber: orderNumbers[0],
      userId: userId,
      status: 2, // 0:待付款 1:待付款 2:待发货 3:待收货 5:已完成 6:已取消
      totalMoney: 387.00,
      actualTotal: 367.00,
      transfee: 10.00,
      reduceAmount: 30.00,
      createTime: '2025-10-08 09:30:00',
      remarks: '请在工作日配送，谢谢！',
      orderItemDtos: [
        {
          prodId: '1',
          prodName: '经典白色T恤',
          pic: '/static/images/items2/unsplash-1521572163474-6864f9cf17ab.jpg',
          skuName: 'M码',
          price: 89.00,
          prodCount: 1
        },
        {
          prodId: '13',
          prodName: '保湿面霜套装',
          pic: '/static/images/items2/unsplash-1596462502278-27bfdc403348.jpg',
          skuName: '保湿套装',
          price: 258.00,
          prodCount: 1
        }
      ]
    })
    
    // 待收货订单1
    // orders.push({
    //   orderNumber: orderNumbers[1],
    //   userId: userId,
    //   status: 3,
    //   totalMoney: 299.00,
    //   actualTotal: 299.00,
    //   transfee: 0,
    //   reduceAmount: 0,
    //   createTime: '2024-08-30 14:20:00',
    //   remarks: '',
    //   orderItemDtos: [
    //     {
    //       prodId: '14',
    //       prodName: '运动休闲鞋',
    //       pic: '/static/images/items2/unsplash-1549298916-b41d501d3772.jpg',
    //       skuName: '40码 黑色',
    //       price: 299.00,
    //       prodCount: 1
    //     }
    //   ]
    // })
    
    // 待收货订单2
    // orders.push({
    //   orderNumber: orderNumbers[2],
    //   userId: userId,
    //   status: 3,
    //   totalMoney: 8999.00,
    //   actualTotal: 8899.00,
    //   transfee: 0,
    //   reduceAmount: 100.00,
    //   createTime: '2024-08-29 10:15:00',
    //   remarks: '新品首发，期待已久的手机！请轻拿轻放。',
    //   orderItemDtos: [
    //     {
    //       prodId: '11',
    //       prodName: 'iPhone 15 Pro',
    //       pic: '/static/images/items2/unsplash-1695048133142-1a20484d2569.jpg',
    //       skuName: '128GB 原色钛金属',
    //       price: 8999.00,
    //       prodCount: 1
    //     }
    //   ]
    // })
    
    // 待收货订单3
    orders.push({
      orderNumber: orderNumbers[3],
      userId: userId,
      status: 3,
      totalMoney: 199.00,
      actualTotal: 184.00,
      transfee: 5.00,
      reduceAmount: 20.00,
      createTime: '2025-08-28 16:45:00',
      remarks: '送给朋友的礼物',
      orderItemDtos: [
        {
          prodId: '15',
          prodName: '蓝牙无线耳机',
          pic: '/static/images/items2/unsplash-1505740420928-5e560c06d30e.jpg',
          skuName: '标准版',
          price: 199.00,
          prodCount: 1
        }
      ]
    })
    
    // 已完成订单1
    // orders.push({
    //   orderNumber: orderNumbers[4],
    //   userId: userId,
    //   status: 5,
    //   totalMoney: 516.00,
    //   actualTotal: 516.00,
    //   transfee: 0,
    //   reduceAmount: 0,
    //   createTime: '2024-08-27 11:20:00',
    //   remarks: '质量很好，非常满意！',
    //   orderItemDtos: [
    //     {
    //       prodId: '7',
    //       prodName: 'V领修身T恤',
    //       pic: '/static/images/items2/unsplash-1562157873-818bc0726f68.jpg',
    //       skuName: 'M码',
    //       price: 109.00,
    //       prodCount: 2
    //     },
    //     {
    //       prodId: '14',
    //       prodName: '运动休闲鞋',
    //       pic: '/static/images/items2/unsplash-1549298916-b41d501d3772.jpg',
    //       skuName: '40码 黑色',
    //       price: 299.00,
    //       prodCount: 1
    //     }
    //   ]
    // })
    
    // 已完成订单2
    orders.push({
      orderNumber: orderNumbers[5],
      userId: userId,
      status: 5,
      totalMoney: 899.00,
      actualTotal: 829.00,
      transfee: 0,
      reduceAmount: 70.00,
      createTime: '2025-09-26 09:10:00',
      remarks: '家用咖啡机，使用优惠券购买',
      orderItemDtos: [
        {
          prodId: '18',
          prodName: '咖啡机',
          pic: '/static/images/items2/unsplash-1495474472287-4d71bcdd2085.jpg',
          skuName: '标准版',
          price: 899.00,
          prodCount: 1
        }
      ]
    })
    
    // 已完成订单3
    orders.push({
      orderNumber: orderNumbers[6],
      userId: userId,
      status: 5,
      totalMoney: 2888.00,
      actualTotal: 2888.00,
      transfee: 50.00,
      reduceAmount: 50.00,
      createTime: '2025-08-25 15:30:00',
      remarks: '大件商品，请提前联系送货时间',
      orderItemDtos: [
        {
          prodId: '12',
          prodName: '现代简约沙发',
          pic: '/static/images/items2/unsplash-1586023492125-27b2c045efd7.jpg',
          skuName: '三人位 灰色',
          price: 2888.00,
          prodCount: 1
        }
      ]
    })
    
    // 已完成订单4
    orders.push({
      orderNumber: orderNumbers[7],
      userId: userId,
      status: 5,
      totalMoney: 247.00,
      actualTotal: 237.00,
      transfee: 0,
      reduceAmount: 10.00,
      createTime: '2025-08-24 13:00:00',
      remarks: '',
      orderItemDtos: [
        {
          prodId: '3',
          prodName: '黑色基础T恤',
          pic: '/static/images/items2/unsplash-1554568218-0f1715e72254.jpg',
          skuName: 'M码',
          price: 79.00,
          prodCount: 2
        },
        {
          prodId: '19',
          prodName: '瑜伽垫',
          pic: '/static/images/items2/unsplash-1544367567-0f2fcb009e0b.jpg',
          skuName: '紫色 10mm',
          price: 89.00,
          prodCount: 1
        }
      ]
    })
    
    // 已完成订单5
    orders.push({
      orderNumber: orderNumbers[8],
      userId: userId,
      status: 5,
      totalMoney: 1299.00,
      actualTotal: 1199.00,
      transfee: 0,
      reduceAmount: 100.00,
      createTime: '2025-08-23 10:45:00',
      remarks: '智能手表运动版，健身必备',
      orderItemDtos: [
        {
          prodId: '17',
          prodName: '智能手表',
          pic: '/static/images/items2/unsplash-1523275335684-37898b6baf30.jpg',
          skuName: '42mm 黑色',
          price: 1299.00,
          prodCount: 1
        }
      ]
    })
  })

  mockData.orders = orders
  console.log('✅ Mock订单已生成，总数:', orders.length)
  orders.forEach((order, index) => {
    console.log(`订单${index + 1}: ${order.orderNumber}, 用户: ${order.userId}, 状态: ${order.status}`)
  })
}

generateSampleOrders()

// Sample cart items for demo, including T-shirts for testing
const getSampleCartItems = () => {
  return [
    // T-shirt items for testing deletion
    {
      basketId: 'cart_001',
      prodId: '1',
      prodName: '经典白色T恤',
      skuId: '1002',
      skuName: 'M码',
      price: 89.00,
      pic: '/static/images/items2/unsplash-1521572163474-6864f9cf17ab.jpg',
      prodCount: 1,
      checked: false
    },
    {
      basketId: 'cart_002',
      prodId: '3',
      prodName: '黑色基础T恤',
      skuId: '3002',
      skuName: 'M码',
      price: 79.00,
      pic: '/static/images/items2/unsplash-1554568218-0f1715e72254.jpg',
      prodCount: 2,
      checked: false
    },
    {
      basketId: 'cart_003',
      prodId: '6',
      prodName: '印花图案T恤',
      skuId: '6002',
      skuName: 'M码',
      price: 119.00,
      pic: '/static/images/items2/unsplash-1576566588028-4147f3842f27.jpg',
      prodCount: 1,
      checked: false
    },
    // {
    //   basketId: 'cart_004',
    //   prodId: '8',
    //   prodName: '纯色圆领T恤',
    //   skuId: '8002',
    //   skuName: 'M码',
    //   price: 69.00,
    //   pic: '/static/images/items2/unsplash-1555041469-a586c61ea9bc.jpg',
    //   prodCount: 3,
    //   checked: false
    // },
    // {
    //   basketId: 'cart_005',
    //   prodId: '10',
    //   prodName: '复古字母T恤',
    //   skuId: '10002',
    //   skuName: 'M码',
    //   price: 139.00,
    //   pic: '/static/images/items2/unsplash-1572804013309-59a88b7e92f1.jpg',
    //   prodCount: 1,
    //   checked: false
    // },
    // Non-T-shirt items
    {
      basketId: 'cart_006',
      prodId: '11',
      prodName: 'iPhone 15 Pro',
      skuId: '11001',
      skuName: '128GB 原色钛金属',
      price: 8999.00,
      pic: '/static/images/items2/unsplash-1695048133142-1a20484d2569.jpg',
      prodCount: 1,
      checked: false
    },
    {
      basketId: 'cart_007',
      prodId: '13',
      prodName: '保湿面霜套装',
      skuId: '13001',
      skuName: '保湿套装',
      price: 258.00,
      pic: '/static/images/items2/unsplash-1596462502278-27bfdc403348.jpg',
      prodCount: 2,
      checked: false
    },
    {
      basketId: 'cart_008',
      prodId: '14',
      prodName: '运动休闲鞋',
      skuId: '14001',
      skuName: '40码 黑色',
      price: 299.00,
      pic: '/static/images/items2/unsplash-1549298916-b41d501d3772.jpg',
      prodCount: 1,
      checked: false
    }
  ]
}

// Initialize some sample cart items for demo, including T-shirts for testing
const initializeSampleCart = () => {
  const sampleCartItems = getSampleCartItems()

  // Only initialize if cart is empty
  try {
    const existingCart = uni.getStorageSync('mall4uni_cart')
    if (!existingCart) {
      console.log('Initializing sample cart items...')
      uni.setStorageSync('mall4uni_cart', JSON.stringify(sampleCartItems))
      console.log('Sample cart items initialized:', sampleCartItems.length, 'items')
    } else {
      console.log('Cart already exists, skipping initialization')
    }
  } catch (error) {
    console.log('localStorage not available, using memory storage:', error)
  }
}

// Initialize product lists for tags
mockData.prodTags[0].prods = [mockData.products[0], mockData.products[1], mockData.products[4]]
mockData.prodTags[1].prods = [mockData.products[2], mockData.products[3]]
mockData.prodTags[2].prods = [mockData.products[0], mockData.products[4]]

export default mockData