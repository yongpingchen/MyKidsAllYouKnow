const express = require('express');
const { OpenAI } = require('openai');  // 引入 OpenAI 官方库
const path = require('path'); // 引入 path 模块，方便处理文件路径
const cors = require('cors');  // 引入 CORS 中间件

const app = express();
const port = process.env.PORT || 3000;

// 初始化 OpenAI 客户端
const openai = new OpenAI({
  apiKey: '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',  // 替换为你的 OpenAI API 密钥
});

// 启用 CORS，允许所有来源访问
app.use(cors());
app.use(express.json());  // 使得我们可以解析 JSON 格式的请求体

app.use(express.static(path.join(__dirname, 'public')));

// 请求 OpenAI 的函数
async function getAnswerFromOpenAI(question) {
  try {
    // 使用 OpenAI 官方库发起聊天请求
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',  // 使用有效的模型
      messages: [
        { role: 'system', content: 'You are a kind and friendly assistant for children. Answer the following question in a simple and fun way:' },
        { role: 'user', content: question },
      ],
    });

    // 获取并返回 AI 的回答
    return response.choices[0].message.content.trim();
  } catch (error) {
    console.error('Error while fetching answer from OpenAI:', error);
    return 'Sorry, I could not find an answer to your question.';
  }
}

// 设置路由，接收问题并返回答案
app.post('/ask', async (req, res) => {
  const { question } = req.body;

  if (!question) {
    return res.status(400).send('Please provide a question.');
  }

  const answer = await getAnswerFromOpenAI(question);
  res.send({ answer });
});

// 启动服务器
app.listen(port, '0.0.0.0', () => {
  console.log(`Server running at http://localhost:${port}`);
});