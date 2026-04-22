// 获取页面上的按钮元素
const testBtn = document.getElementById('testBtn');

// 给按钮添加点击事件
testBtn.addEventListener('click', function() {
  // 弹出提示，验证交互正常
  alert('✅ 环境验证通过！H5页面、样式、交互全部正常运行');
  // 点击后修改按钮文字，直观展示效果
  testBtn.textContent = '交互生效啦！';
});