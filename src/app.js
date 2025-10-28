//app.js
App({
  globalData: {
    userInfo: null,
    isLogin: false,
    medications: []
  },

  onLaunch: function () {
    // 检查登录状态
    this.checkLoginStatus();
    // 初始化云开发环境（如果需要）
    // wx.cloud.init({
    //   env: 'your-env-id',
    //   traceUser: true
    // });
  },

  // 检查登录状态
  checkLoginStatus: function() {
    const userInfo = wx.getStorageSync('userInfo');
    const token = wx.getStorageSync('token');
    if (userInfo && token) {
      this.globalData.userInfo = userInfo;
      this.globalData.isLogin = true;
      // 加载用户用药数据
      this.loadMedicationData();
    }
  },

  // 加载用户用药数据
  loadMedicationData: function() {
    const medications = wx.getStorageSync('medications');
    if (medications) {
      this.globalData.medications = medications;
    }
  },

  // 登录方法
  login: function() {
    return new Promise((resolve, reject) => {
      wx.getUserProfile({
        desc: '用于完善用户资料',
        success: (res) => {
          const userInfo = res.userInfo;
          // 模拟登录成功，实际应该调用后端API
          const token = 'mock_token_' + new Date().getTime();
          
          // 保存用户信息
          wx.setStorageSync('userInfo', userInfo);
          wx.setStorageSync('token', token);
          
          this.globalData.userInfo = userInfo;
          this.globalData.isLogin = true;
          
          resolve(userInfo);
        },
        fail: (err) => {
          reject(err);
        }
      });
    });
  },

  // 登出方法
  logout: function() {
    wx.removeStorageSync('userInfo');
    wx.removeStorageSync('token');
    wx.removeStorageSync('medications');
    wx.removeStorageSync('medicineHistory');
    this.globalData.userInfo = null;
    this.globalData.isLogin = false;
    this.globalData.medications = [];
  }
})