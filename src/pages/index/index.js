// 首页逻辑
const app = getApp();

Page({
  data: {
    isLogin: false,
    currentDate: '',
    weekday: '',
    todayMedications: []
  },

  onLoad: function() {
    this.updateDateDisplay();
  },

  onShow: function() {
    // 每次显示页面时检查登录状态和更新用药数据
    this.checkLoginStatus();
  },

  // 检查登录状态
  checkLoginStatus: function() {
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo) {
      this.setData({
        isLogin: true
      });
      this.loadTodayMedications();
    } else {
      this.setData({
        isLogin: false
      });
    }
  },

  // 更新日期显示
  updateDateDisplay: function() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    const weekday = weekdays[now.getDay()];
    
    this.setData({
      currentDate: `${year}年${month}月${day}日`,
      weekday: weekday
    });
  },

  // 加载今日用药提醒
  loadTodayMedications: function() {
    const medications = wx.getStorageSync('medications') || [];
    const todayMedications = medications.filter(med => {
      // 简单实现：假设所有已设置的用药都在今天提醒
      return true;
    }).map(med => {
      // 添加是否已服用的状态
      return {
        ...med,
        taken: false
      };
    });
    
    this.setData({
      todayMedications: todayMedications
    });
  },

  // 标记为已服用
  markAsTaken: function(e) {
    const index = e.currentTarget.dataset.index;
    const todayMedications = this.data.todayMedications;
    todayMedications[index].taken = true;
    
    this.setData({
      todayMedications: todayMedications
    });
    
    wx.showToast({
      title: '已标记为已服用',
      icon: 'success'
    });
  },

  // 跳转到登录页
  goLogin: function() {
    wx.navigateTo({
      url: '../login/login'
    });
  },

  // 跳转到设置页面
  goSetting: function() {
    wx.navigateTo({
      url: '../setting/setting'
    });
  }
});