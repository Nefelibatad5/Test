Page({
    data: {
      reminders: [
        {
          id: 1,
          type: 'feeding',
          title: '喂食提醒',
          content: '小宠物饿了，该喂食了！',
          time: '09:00',
          isEnabled: true,
          icon: '🍽️'
        },
        {
          id: 2,
          type: 'forum',
          title: '论坛消息',
          content: '有人回复了你的帖子',
          time: '14:30',
          isEnabled: true,
          icon: '💬'
        },
        {
          id: 3,
          type: 'exercise',
          title: '运动提醒',
          content: '该带宠物出去运动了',
          time: '18:00',
          isEnabled: false,
          icon: '🏃'
        },
        {
          id: 4,
          type: 'health',
          title: '健康检查',
          content: '定期健康检查提醒',
          time: '20:00',
          isEnabled: true,
          icon: '🏥'
        }
      ],
      newReminder: {
        title: '',
        content: '',
        time: '',
        type: 'feeding'
      },
      showAddForm: false
    },
  
    onLoad() {
      this.loadReminders()
    },
  
    // 加载提醒数据
    loadReminders() {
      const reminders = wx.getStorageSync('reminders')
      if (reminders) {
        this.setData({
          reminders: reminders
        })
      }
    },
  
    // 保存提醒数据
    saveReminders() {
      wx.setStorageSync('reminders', this.data.reminders)
    },
  
    // 切换提醒开关
    toggleReminder(e) {
      const id = e.currentTarget.dataset.id
      const reminders = this.data.reminders.map(item => {
        if (item.id === id) {
          item.isEnabled = !item.isEnabled
        }
        return item
      })
      this.setData({
        reminders: reminders
      })
      this.saveReminders()
      
      wx.showToast({
        title: reminders.find(item => item.id === id).isEnabled ? '提醒已开启' : '提醒已关闭',
        icon: 'success'
      })
    },
  
    // 删除提醒
    deleteReminder(e) {
      const id = e.currentTarget.dataset.id
      wx.showModal({
        title: '确认删除',
        content: '确定要删除这个提醒吗？',
        success: (res) => {
          if (res.confirm) {
            const reminders = this.data.reminders.filter(item => item.id !== id)
            this.setData({
              reminders: reminders
            })
            this.saveReminders()
            wx.showToast({
              title: '删除成功',
              icon: 'success'
            })
          }
        }
      })
    },
  
    // 显示添加提醒表单
    showAddReminder() {
      this.setData({
        showAddForm: true
      })
    },
  
    // 隐藏添加提醒表单
    hideAddReminder() {
      this.setData({
        showAddForm: false,
        newReminder: {
          title: '',
          content: '',
          time: '',
          type: 'feeding'
        }
      })
    },
  
    // 输入提醒标题
    inputTitle(e) {
      this.setData({
        'newReminder.title': e.detail.value
      })
    },
  
    // 输入提醒内容
    inputContent(e) {
      this.setData({
        'newReminder.content': e.detail.value
      })
    },
  
    // 选择提醒时间
    selectTime(e) {
      this.setData({
        'newReminder.time': e.detail.value
      })
    },
  
    // 选择提醒类型
    selectType(e) {
      this.setData({
        'newReminder.type': e.detail.value
      })
    },
  
    // 添加新提醒
    addReminder() {
      const { title, content, time, type } = this.data.newReminder
      
      if (!title || !content || !time) {
        wx.showToast({
          title: '请填写完整信息',
          icon: 'none'
        })
        return
      }
  
      const newId = Math.max(...this.data.reminders.map(item => item.id)) + 1
      const typeIcons = {
        feeding: '🍽️',
        forum: '💬',
        exercise: '🏃',
        health: '🏥',
        play: '🎮',
        sleep: '😴'
      }
  
      const newReminder = {
        id: newId,
        type: type,
        title: title,
        content: content,
        time: time,
        isEnabled: true,
        icon: typeIcons[type] || '⏰'
      }
  
      const reminders = [...this.data.reminders, newReminder]
      this.setData({
        reminders: reminders
      })
      this.saveReminders()
      this.hideAddReminder()
      
      wx.showToast({
        title: '添加成功',
        icon: 'success'
      })
    },
  
    // 编辑提醒
    editReminder(e) {
      const id = e.currentTarget.dataset.id
      const reminder = this.data.reminders.find(item => item.id === id)
      
      wx.showModal({
        title: '编辑提醒',
        editable: true,
        placeholderText: '请输入新的提醒内容',
        success: (res) => {
          if (res.confirm && res.content) {
            const reminders = this.data.reminders.map(item => {
              if (item.id === id) {
                item.content = res.content
              }
              return item
            })
            this.setData({
              reminders: reminders
            })
            this.saveReminders()
            wx.showToast({
              title: '修改成功',
              icon: 'success'
            })
          }
        }
      })
    }
  })