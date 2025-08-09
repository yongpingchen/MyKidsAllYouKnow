// 获取 DOM 元素
const submitButton = document.getElementById('submitButton');
const userInput = document.getElementById('userInput');
const outputContainer = document.getElementById('outputContainer');
const answerText = document.getElementById('answerText');

// 添加按钮点击事件
submitButton.addEventListener('click', async function() {
  const inputText = userInput.value.trim();

  if (inputText !== "") {
    // 显示加载中状态
    answerText.textContent = "読み込み中...";

    try {
      // 发送请求到后端 API
      const response = await fetch('/ask', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: inputText }),
      });

      // 解析返回的 JSON 数据
      const data = await response.json();

      // 显示 AI 回答
      answerText.textContent = `答え：${data.answer}`;
      outputContainer.style.display = "block";  // 显示答案区域

    } catch (error) {
      console.error('Error:', error);
      answerText.textContent = '申し訳ありません。エラーが発生しました。';
    }
  } else {
    outputContainer.style.display = "none";  // 如果没有输入，隐藏输出区域
  }
});
