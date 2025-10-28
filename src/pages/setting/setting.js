// 用药设置页面逻辑
const app = getApp();

Page({
  data: {
    medications: [],
    newMedication: {
      name: '',
      dose: '',
      time: '',
      repeatDays: ['1', '2', '3', '4', '5', '6', '7'] // 默认每周七天
    },
    weekdays: [
      {label: '一', value: '1'},
      {label: '二', value: '2'},
      {label: '三', value: '3'},
      {label: '四', value: '4'},
      {label: '五', value: '5'},
      {label: '六', value: '6'},
      {label: '日', value: '7'}
    ],
    editingIndex: -1 // -1表示添加新提醒，其他值表示编辑已有提醒的索引
  },

  onLoad: function() {
    // 加载已保存的用药提醒
    this.loadMedications();
  },

  // 加载用药提醒
  loadMedications: function() {
    const medications = wx.getStorageSync('medications') || [];
    this.setData({
      medications: medications
    });
  },

  // 输入药品名称
  onNameInput: function(e) {
    this.setData({
      'newMedication.name': e.detail.value
    });
  },

  // 输入用药剂量
  onDoseInput: function(e) {
    this.setData({
      'newMedication.dose': e.detail.value
    });
  },

  // 选择提醒时间
  onTimeChange: function(e) {
    this.setData({
      'newMedication.time': e.detail.value
    });
  },

  // 切换重复日期
  toggleDay: function(e) {
    const day = e.currentTarget.dataset.day;
    const repeatDays = this.data.newMedication.repeatDays;
    const index = repeatDays.indexOf(day);
    
    if (index > -1) {
      // 如果已经选中，则取消选中
      repeatDays.splice(index, 1);
    } else {
      // 如果未选中，则添加选中
      repeatDays.push(day);
      // 排序
      repeatDays.sort();
    }
    
    this.setData({
      'newMedication.repeatDays': repeatDays
    });
  },

  // 添加用药提醒
  addMedication: function() {
    const { name, dose, time, repeatDays } = this.data.newMedication;
    
    // 验证输入
    if (!name || !dose || !time) {
      wx.showToast({
        title: '请填写完整信息',
        icon: 'none'
      });
      return;
    }
    
    if (repeatDays.length === 0) {
      wx.showToast({
        title: '请至少选择一天重复',
        icon: 'none'
      });
      return;
    }
    
    let medications = this.data.medications;
    
    if (this.data.editingIndex >= 0) {
      // 编辑模式
      medications[this.data.editingIndex] = {
        name,
        dose,
        time,
        repeatDays
      };
      wx.showToast({
        title: '修改成功',
        icon: 'success'
      });
    } else {
      // 添加模式
      medications.push({
        name,
        dose,
        time,
        repeatDays
      });
      wx.showToast({
        title: '添加成功',
        icon: 'success'
      });
    }
    
    // 保存到本地存储
    wx.setStorageSync('medications', medications);
    
    // 更新页面数据
    this.setData({
      medications: medications,
      // 重置表单
      newMedication: {
        name: '',
        dose: '',
        time: '',
        repeatDays: ['1', '2', '3', '4', '5', '6', '7']
      },
      editingIndex: -1
    });
    
    // 初始化提醒功能
    this.initReminders();
  },

  // 编辑用药提醒
  editMedication: function(e) {
    const index = e.currentTarget.dataset.index;
    const medication = this.data.medications[index];
    
    this.setData({
      newMedication: { ...medication },
      editingIndex: index
    });
    
    // 滚动到页面顶部
    wx.pageScrollTo({
      scrollTop: 0,
      duration: 300
    });
  },

  // 删除用药提醒
  deleteMedication: function(e) {
    const index = e.currentTarget.dataset.index;
    
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这个用药提醒吗？',
      success: (res) => {
        if (res.confirm) {
          let medications = this.data.medications;
          medications.splice(index, 1);
          
          // 保存到本地存储
          wx.setStorageSync('medications', medications);
          
          // 更新页面数据
          this.setData({
            medications: medications
          });
          
          wx.showToast({
            title: '删除成功',
            icon: 'success'
          });
        }
      }
    });
  },

  // 获取重复天数的文本表示
  getRepeatText: function(repeatDays) {
    if (repeatDays.length === 7) {
      return '每天';
    } else if (repeatDays.length === 5 && 
               repeatDays.includes('1') && 
               repeatDays.includes('2') && 
               repeatDays.includes('3') && 
               repeatDays.includes('4') && 
               repeatDays.includes('5')) {
      return '工作日';
    } else if (repeatDays.length === 2 && 
               repeatDays.includes('6') && 
               repeatDays.includes('7')) {
      return '周末';
    } else {
      const dayMap = {
        '1': '周一',
        '2': '周二',
        '3': '周三',
        '4': '周四',
        '5': '周五',
        '6': '周六',
        '7': '周日'
      };
      return repeatDays.map(day => dayMap[day]).join('、');
    }
  },

  // 初始化提醒功能
  initReminders: function() {
    // 在实际应用中，这里会调用微信的提醒API
    // 为了演示，我们只显示一个提示
    wx.showModal({
      title: '提醒设置',
      content: '用药提醒已设置，将在指定时间提醒您。',
      showCancel: false
    });
  }
});