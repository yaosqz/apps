/**
 * 配送地址数据
 * 
 * 修改此文件可以更改可选的配送地址列表
 * 每个地址需要包含: id, name, phone, sex, address, address_detail, st_geohash
 */
export default [
  {
    id: 1,
    name: '张三',
    phone: '13812345678',
    sex: 1,
    address: '北京市朝阳区',
    address_detail: '建国路88号SOHO现代城A座18层',
    st_geohash: '40.10038,116.36867',
    tag: '公司',
    tag_type: 2,
  },
  {
    id: 2,
    name: '张三',
    phone: '13812345678',
    sex: 1,
    address: '北京市海淀区',
    address_detail: '中关村大街1号海龙大厦5层',
    st_geohash: '39.98371,116.31181',
    tag: '家',
    tag_type: 1,
  },
  {
    id: 3,
    name: '李四',
    phone: '13987654321',
    sex: 1,
    address: '北京市西城区',
    address_detail: '金融街19号富凯大厦B1',
    st_geohash: '39.91290,116.36000',
    tag: '学校',
    tag_type: 3,
  },
]
