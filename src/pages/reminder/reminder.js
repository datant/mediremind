// 用药提醒页面逻辑
const app = getApp();

Page({
  data: {
    medication: null,
    reminderId: ''
  },

  onLoad: function(options) {
    // 从参数中获取提醒信息
    if (options.medicationId) {
      this.loadMedicationInfo(options.medicationId);
      this.setData({
        reminderId: options.reminderId || ''
      });
    } else {
      // 如果没有指定药物，默认显示第一个药物
      this.loadDefaultMedication();
    }
  },

  // 加载指定的药物信息
  loadMedicationInfo: function(medicationId) {
    const medications = wx.getStorageSync('medications') || [];
    // 简单实现：通过索引查找药物
    const medication = medications[parseInt(medicationId)] || null;
    
    this.setData({
      medication: medication
    });
  },

  // 加载默认药物信息
  loadDefaultMedication: function() {
    const medications = wx.getStorageSync('medications') || [];
    if (medications.length > 0) {
      this.setData({
        medication: medications[0]
      });
    }
  },

  // 标记为已服用
  takeMedicine: function() {
    wx.showModal({
      title: '确认服用',
      content: '确定已经服用了药物吗？',
      success: (res) => {
        if (res.confirm) {
          // 记录服药历史
          this.recordMedicineTaken();
          
          wx.showToast({
            title: '已记录服药',
            icon: 'success',
            duration: 2000,
            success: () => {
              // 延迟返回首页
              setTimeout(() => {
                wx.navigateBack();
              }, 2000);
            }
          });
        }
      }
    });
  },

  // 稍后提醒
  remindLater: function() {
    wx.showModal({
      title: '稍后提醒',
      content: '选择提醒时间',
      showCancel: true,
      confirmText: '10分钟后',
      cancelText: '30分钟后',
      success: (res) => {
        const minutes = res.confirm ? 10 : 30;
        
        // 在实际应用中，这里会设置新的提醒
        // 为了演示，我们只显示一个提示
        wx.showToast({
          title: `${minutes}分钟后提醒`,
          icon: 'success',
          duration: 2000,
          success: () => {
            // 延迟返回
            setTimeout(() => {
              wx.navigateBack();
            }, 2000);
          }
        });
      }
    });
  },

  // 记录服药历史
  recordMedicineTaken: function() {
    if (!this.data.medication) return;
    
    // 获取当前服药历史
    let history = wx.getStorageSync('medicineHistory') || [];
    
    // 添加新的服药记录
    history.push({
      medicationId: this.data.medication.name,
      medicationName: this.data.medication.name,
      takenTime: new Date().toISOString(),
      reminderId: this.data.reminderId
    });
    
    // 保存历史记录
    wx.setStorageSync('medicineHistory', history);
  }
});