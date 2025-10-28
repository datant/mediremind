// 登录页面逻辑
const app = getApp();

Page({
  data: {
    userInfo: null
  },

  onLoad: function() {
    // 检查是否已有用户信息
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo) {
      this.setData({
        userInfo: userInfo
      });
    }
  },

  // 获取用户信息
  onGetUserInfo: function(e) {
    if (e.detail.userInfo) {
      // 用户同意授权
      const userInfo = e.detail.userInfo;
      this.setData({
        userInfo: userInfo
      });
      
      // 显示授权成功提示
      wx.showToast({
        title: '授权成功',
        icon: 'success'
      });
    } else {
      // 用户拒绝授权
      wx.showToast({
        title: '授权失败',
        icon: 'none'
      });
    }
  },

  // 确认登录
  confirmLogin: function() {
    if (this.data.userInfo) {
      // 保存用户信息到全局和本地存储
      app.globalData.userInfo = this.data.userInfo;
      wx.setStorageSync('userInfo', this.data.userInfo);
      
      // 显示登录成功提示
      wx.showToast({
        title: '登录成功',
        icon: 'success'
      });
      
      // 延迟返回首页
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    }
  },

  // 显示隐私政策
  showPrivacy: function() {
    wx.showModal({
      title: '隐私政策',
      content: '我们重视您的隐私，您的个人信息仅用于提供更好的服务。',
      showCancel: false
    });
  },

  // 显示用户协议
  showTerms: function() {
    wx.showModal({
      title: '用户协议',
      content: '感谢使用我们的服务，请遵守相关规定。',
      showCancel: false
    });
  }
});