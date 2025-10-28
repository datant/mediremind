// 我的页面逻辑
const app = getApp();

Page({
  data: {
    userInfo: null,
    userId: ''
  },

  onShow: function() {
    // 每次显示页面时检查用户信息
    this.checkUserInfo();
  },

  // 检查用户信息
  checkUserInfo: function() {
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo) {
      // 生成一个简单的用户ID（实际应用中可能从服务器获取）
      const userId = 'user_' + new Date().getTime().toString().slice(-8);
      
      this.setData({
        userInfo: userInfo,
        userId: userId
      });
    } else {
      this.setData({
        userInfo: null,
        userId: ''
      });
    }
  },

  // 跳转到登录页面
  goLogin: function() {
    wx.navigateTo({
      url: '../login/login'
    });
  },

  // 跳转到设置页面
  goSetting: function() {
    if (this.data.userInfo) {
      wx.navigateTo({
        url: '../setting/setting'
      });
    } else {
      wx.showToast({
        title: '请先登录',
        icon: 'none'
      });
    }
  },

  // 显示用药历史
  showHistory: function() {
    if (this.data.userInfo) {
      wx.showModal({
        title: '用药历史',
        content: '用药历史功能开发中，敬请期待！',
        showCancel: false
      });
    } else {
      wx.showToast({
        title: '请先登录',
        icon: 'none'
      });
    }
  },

  // 显示关于我们
  showAbout: function() {
    wx.showModal({
      title: '关于我们',
      content: '用药提醒助手 v1.0.0\n\n我们致力于为用户提供便捷的用药提醒服务，帮助用户养成良好的用药习惯。\n\n© 2024 用药提醒助手',
      showCancel: false
    });
  },

  // 显示帮助中心
  showHelp: function() {
    wx.showModal({
      title: '帮助中心',
      content: '常见问题：\n1. 如何设置用药提醒？\n   在首页点击"设置用药提醒"按钮，添加您的用药信息。\n\n2. 如何修改或删除用药提醒？\n   在"我的"页面点击"用药设置"进行管理。\n\n如有其他问题，请联系客服。',
      showCancel: false
    });
  },

  // 退出登录
  logout: function() {
    wx.showModal({
      title: '退出登录',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          // 清除用户信息
          wx.removeStorageSync('userInfo');
          app.globalData.userInfo = null;
          
          // 更新页面状态
          this.setData({
            userInfo: null,
            userId: ''
          });
          
          wx.showToast({
            title: '已退出登录',
            icon: 'success'
          });
        }
      }
    });
  }
});