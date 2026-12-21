const { selectState } = require('xinhao')
const { counterStore } = require('../../stores/counter')

// data 中显式声明要订阅的字段；action 直接引用 store 上的函数。
Page({
  data: {
    title: '计数器',
    count: selectState(() => counterStore.count),
    double: selectState(() => counterStore.double),
    canUndo: selectState(() => counterStore.canUndo),
    historyText: selectState(() => counterStore.historyText),
  },
  increment: counterStore.increment,
  decrement: counterStore.decrement,
  undo: counterStore.undo,
  reset: counterStore.reset,
  onLoad() {
    console.log('[counter] onLoad, count =', this.data.count)
  },
  onIncrement() {
    this.increment(1)
  },
  onDecrement() {
    this.decrement(1)
  },
  onIncrementFive() {
    this.increment(5)
  },
  onUndo() {
    this.undo()
  },
  onReset() {
    this.reset()
  },
})
