Page({
    data: {
      petName: '小可爱',
      petLevel: 5,
      petExp: 75,
      petMood: 'happy',
      lastFeeding: '2小时前',
      nextFeeding: '6小时后'
    },
  
    onLoad() {
      this.loadPetData()
    },
  
    loadPetData() {
      const petData = wx.getStorageSync('petData')
      if (petData) {
        this.setData(petData)
      }
    },
  
    feedPet() {
      wx.showToast({
        title: '喂食成功！',
        icon: 'success'
      })
      
      // 更新喂食时间
      const now = new Date()
      const nextFeeding = new Date(now.getTime() + 8 * 60 * 60 * 1000) // 8小时后
      
      this.setData({
        lastFeeding: '刚刚',
        nextFeeding: nextFeeding.toLocaleTimeString()
      })
      
      // 保存数据
      wx.setStorageSync('petData', this.data)
    },
  
    playWithPet() {
      wx.showToast({
        title: '玩耍成功！',
        icon: 'success'
      })
    },
  
    goToReminder() {
      wx.switchTab({
        url: '/pages/reminder/reminder'
      })
    }
  })