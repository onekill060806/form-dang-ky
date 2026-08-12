document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registerForm');
  const username = document.getElementById('username');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const confirmPassword = document.getElementById('confirmPassword');

  function showError(input, errorId, message) {
    document.getElementById(errorId).textContent = message;
    input.classList.add('input-error');
  }

  function clearError(input, errorId) {
    document.getElementById(errorId).textContent = '';
    input.classList.remove('input-error');
  }

  // Clear lỗi khi gõ
  [username, email, password, confirmPassword].forEach(input => {
    input.addEventListener('input', () => clearError(input, `${input.id}Error`));
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let isValid = true;

    // Reset toàn bộ lỗi
    ['username', 'email', 'password', 'confirm'].forEach(id => {
      document.getElementById(`${id}Error`).textContent = '';
    });

    // Validations
    if (!username.value.trim()) {
      showError(username, 'usernameError', 'Vui lòng nhập tài khoản.');
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
      showError(email, 'emailError', 'Email không hợp lệ.');
      isValid = false;
    }

    if (password.value.length < 6) {
      showError(password, 'passwordError', 'Mật khẩu phải từ 6 ký tự trở lên.');
      isValid = false;
    }

    if (password.value !== confirmPassword.value) {
      showError(confirmPassword, 'confirmError', 'Mật khẩu xác nhận không khớp.');
      isValid = false;
    }

    if (!isValid) return;

    // Gửi dữ liệu tới Node.js Server
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: username.value.trim(),
          email: email.value.trim(),
          password: password.value
        })
      });

      const result = await response.json();

      if (response.ok) {
        alert('🎉 ' + result.message);
        form.reset();
      } else {
        alert('❌ ' + result.message);
      }
    } catch (error) {
      console.error('Lỗi kết nối:', error);
      alert('Không thể kết nối đến máy chủ!');
    }
  });
});