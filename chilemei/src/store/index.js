import { createStore } from 'vuex'
import mutations from './mutations'
import actions from './action'
import getters from './getters'
import { mockUser } from '../mock-data'

const state = {
  latitude: '40.10038',
  longitude: '116.36867',
  cartList: {},
  shopDetail: null,
  userInfo: { ...mockUser },
  shopid: null,
  remarkText: null,
  inputText: '',
  invoice: false,
  newAddress: [],
  searchAddress: null,
  geohash: '40.10038,116.36867',
  choosedAddress: null,
  addressIndex: null,
  needValidation: null,
  cartId: null,
  sig: null,
  orderParam: null,
  orderMessage: null,
  orderDetail: null,
  orderData: null,
  login: true,
  imgPath: null,
  removeAddress: [],
  addAddress: '',
  question: null,
  cartPrice: null,
  invoiceText: '',
}

export default createStore({
  state,
  getters,
  actions,
  mutations,
})
