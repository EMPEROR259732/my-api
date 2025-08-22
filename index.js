// 引入 Express 套件，建立伺服器框架
const express = require('express');

// 引入 CORS 套件，讓前端可以跨域呼叫 API（例如 Quasar）
const cors = require('cors');

// 建立 Express 應用程式實例
const app = express();

// 設定伺服器埠號，優先使用環境變數，否則預設為 3000
const PORT = process.env.PORT || 3000;

// 啟用 CORS 中介層，允許所有來源的前端存取 API
app.use(cors());

// 定義一個 GET 路由，當使用者訪問 /api/projects 時，回傳作品集資料（JSON 格式）
app.get('/api/projects', (req, res) => {
  res.status(200).json([
    { id: 1, title: 'StatsCard 元件', tech: 'Vue3 + Quasar' },
    { id: 2, title: 'ChartPanel 圖表', tech: 'Vue3 + ECharts' }
  ]);
});

// 啟動伺服器，監聽指定的埠號，並在終端機顯示啟動成功訊息
app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});