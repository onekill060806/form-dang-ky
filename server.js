const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'users.json');

app.use(express.json());
app.use(express.static('public'));

// Hàm bổ trợ đọc file JSON
function getUsers() {
  if (!fs.existsSync(DATA_FILE)) return [];
  const data = fs.readFileSync(DATA_FILE, 'utf8');
  return JSON.parse(data || '[]');
}

// API Tiếp nhận & Thu thập dữ liệu Đăng ký
app.post('/api/register', (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: 'Thiếu thông tin đăng ký!' });
  }

  const users = getUsers();

  // Kiểm tra trùng lặp tài khoản hoặc email
  const isExist = users.some(u => u.username === username || u.email === email);
  if (isExist) {
    return res.status(400).json({ message: 'Tài khoản hoặc Email đã tồn tại!' });
  }

  // Thu thập thông tin và tạo bản ghi mới
  const newUser = {
    id: Date.now(),
    username,
    email,
    password, // Thực tế cần dùng bcrypt mã hóa trước khi lưu
    createdAt: new Date().toISOString()
  };

  users.push(newUser);

  // Ghi vào file users.json trên máy chủ
  fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2));

  console.log(' -> Đã thu thập người dùng mới:', newUser);

  return res.status(201).json({
    message: 'Đăng ký tài khoản thành công! Dữ liệu đã được lưu trữ.'
  });
});

app.listen(PORT, () => {
  console.log(`Server đăng ký đang chạy tại http://localhost:${PORT}`);
});