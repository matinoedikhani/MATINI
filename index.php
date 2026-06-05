<?php
session_start();

// بررسی اگر قبلاً وارد شده، نشون بده صفحه اصلی
if (isset($_SESSION['loggedin']) && $_SESSION['loggedin'] === true) {
    // اینجا میتونی محتوای اصلی اپلیکیشنت رو قرار بدی
    header('Content-Type: text/html; charset=utf-8');
    ?>
    <!DOCTYPE html>
    <html lang="fa" dir="rtl">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>ICYRAN - پنل کاربری</title>
        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }

            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
                min-height: 100vh;
                padding: 20px;
            }

            .logout-btn {
                position: fixed;
                top: 20px;
                left: 20px;
                background: rgba(239, 68, 68, 0.9);
                backdrop-filter: blur(10px);
                color: white;
                border: 1px solid rgba(239, 68, 68, 0.5);
                padding: 10px 20px;
                border-radius: 10px;
                cursor: pointer;
                font-weight: bold;
                transition: all 0.3s ease;
                z-index: 1000;
            }

            .logout-btn:hover {
                background: rgba(239, 68, 68, 1);
                transform: translateY(-2px);
                box-shadow: 0 5px 15px rgba(239, 68, 68, 0.3);
            }

            .welcome-card {
                background: rgba(15, 23, 42, 0.8);
                backdrop-filter: blur(10px);
                border: 1px solid rgba(6, 182, 212, 0.3);
                border-radius: 20px;
                padding: 40px;
                text-align: center;
                max-width: 600px;
                margin: 100px auto;
                animation: fadeIn 0.5s ease;
            }

            @keyframes fadeIn {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            h1 {
                background: linear-gradient(135deg, #06b6d4 0%, #84cc16 100%);
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
                font-size: 36px;
                margin-bottom: 20px;
            }

            p {
                color: #cbd5e1;
                font-size: 16px;
                margin-bottom: 15px;
            }

            .user-info {
                background: rgba(6, 182, 212, 0.1);
                border-radius: 10px;
                padding: 15px;
                margin: 20px 0;
            }

            .user-info strong {
                color: #06b6d4;
            }

            .btn {
                background: linear-gradient(90deg, #06b6d4 0%, #84cc16 100%);
                color: white;
                border: none;
                padding: 12px 30px;
                font-size: 14px;
                border-radius: 10px;
                cursor: pointer;
                font-weight: bold;
                transition: all 0.3s ease;
                text-decoration: none;
                display: inline-block;
                margin-top: 10px;
            }

            .btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 10px 20px rgba(6, 182, 212, 0.3);
            }
        </style>
    </head>
    <body>
        <button onclick="window.location.href='?logout=1'" class="logout-btn">
            🚪 خروج از حساب
        </button>

        <div class="welcome-card">
            <h1>✨ به ICYRAN خوش آمدید ✨</h1>
            <div class="user-info">
                <p>👋 سلام <strong><?php echo htmlspecialchars($_SESSION['username']); ?></strong> عزیز!</p>
                <p>📅 زمان ورود: <strong><?php echo date('Y/m/d H:i:s', $_SESSION['login_time']); ?></strong></p>
            </div>
            <p>به آکادمی برنامه‌نویسی و هوش مصنوعی ICYRAN خوش آمدید.</p>
            <p>🌐 شما با موفقیت وارد سیستم شدید.</p>
            <button onclick="window.location.href='http://localhost:3000'" class="btn">
                🚀 ورود به اپلیکیشن اصلی
            </button>
        </div>

        <script>
            // بررسی اگر از صفحه اصلی اومده باشه
            if (window.location.search.includes('from=app')) {
                alert('لطفاً ابتدا وارد حساب کاربری خود شوید!');
            }
        </script>
    </body>
    </html>
    <?php
    exit();
}

// پردازش خروج از حساب
if (isset($_GET['logout'])) {
    session_destroy();
    header('Location: ' . $_SERVER['PHP_SELF']);
    exit();
}

// پردازش فرم لاگین
$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = isset($_POST['username']) ? trim($_POST['username']) : '';
    $password = isset($_POST['password']) ? trim($_POST['password']) : '';
    
    // کاربران معتبر (میتونی بیشتر اضافه کنی)
    $valid_users = [
        'admin' => 'admin',
        'alireza' => '123456',
        'sara' => 'sara123',
        'reza' => 'reza456'
    ];
    
    if (isset($valid_users[$username]) && $valid_users[$username] === $password) {
        $_SESSION['loggedin'] = true;
        $_SESSION['username'] = $username;
        $_SESSION['login_time'] = time();
        
        // رفرش صفحه برای نمایش محتوای اصلی
        header('Location: ' . $_SERVER['PHP_SELF']);
        exit();
    } else {
        $error = '❌ نام کاربری یا رمز عبور اشتباه است!';
    }
}
?>

<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ICYRAN - ورود به حساب کاربری</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            position: relative;
            overflow: hidden;
        }

        /* افکت پس‌زمینه متحرک */
        body::before {
            content: '';
            position: absolute;
            width: 200%;
            height: 200%;
            background: radial-gradient(circle, rgba(6, 182, 212, 0.1) 1px, transparent 1px);
            background-size: 50px 50px;
            animation: moveBackground 20s linear infinite;
            pointer-events: none;
        }

        @keyframes moveBackground {
            0% {
                transform: translate(0, 0);
            }
            100% {
                transform: translate(50px, 50px);
            }
        }

        .container {
            text-align: center;
            background: rgba(15, 23, 42, 0.8);
            backdrop-filter: blur(10px);
            padding: 50px 40px;
            border-radius: 20px;
            border: 1px solid rgba(6, 182, 212, 0.3);
            max-width: 450px;
            width: 100%;
            box-shadow: 0 25px 45px rgba(0, 0, 0, 0.3), 0 0 20px rgba(6, 182, 212, 0.1);
            position: relative;
            z-index: 1;
            animation: fadeIn 0.5s ease;
        }

        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .logo {
            margin-bottom: 30px;
        }

        h1 {
            background: linear-gradient(135deg, #06b6d4 0%, #84cc16 100%);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            font-size: 42px;
            margin-bottom: 10px;
            font-weight: 900;
            letter-spacing: -1px;
        }

        .subtitle {
            color: #94a3b8;
            font-size: 14px;
            margin-bottom: 40px;
        }

        .input-group {
            margin-bottom: 25px;
            text-align: right;
        }

        .input-group label {
            display: block;
            color: #cbd5e1;
            font-size: 14px;
            margin-bottom: 8px;
            font-weight: 500;
        }

        .input-group input {
            width: 100%;
            padding: 14px 16px;
            background: rgba(30, 41, 59, 0.8);
            border: 1px solid rgba(6, 182, 212, 0.3);
            border-radius: 10px;
            color: white;
            font-size: 16px;
            transition: all 0.3s ease;
            outline: none;
            direction: ltr;
            text-align: left;
        }

        .input-group input:focus {
            border-color: #06b6d4;
            box-shadow: 0 0 15px rgba(6, 182, 212, 0.3);
            background: rgba(30, 41, 59, 1);
        }

        .input-group input::placeholder {
            color: #64748b;
            font-size: 14px;
        }

        .btn {
            background: linear-gradient(90deg, #06b6d4 0%, #84cc16 100%);
            color: white;
            border: none;
            padding: 14px 40px;
            font-size: 16px;
            border-radius: 10px;
            cursor: pointer;
            font-weight: bold;
            transition: all 0.3s ease;
            width: 100%;
            margin-top: 10px;
        }

        .btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 25px rgba(6, 182, 212, 0.3);
        }

        .btn:active {
            transform: translateY(0);
        }

        .error-message {
            background: rgba(239, 68, 68, 0.2);
            border: 1px solid rgba(239, 68, 68, 0.5);
            color: #fca5a5;
            padding: 12px;
            border-radius: 8px;
            font-size: 13px;
            margin-bottom: 20px;
            text-align: center;
            animation: shake 0.5s ease;
        }

        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }

        .info-text {
            margin-top: 25px;
            padding-top: 20px;
            border-top: 1px solid rgba(6, 182, 212, 0.2);
            color: #64748b;
            font-size: 12px;
        }

        .info-text strong {
            color: #06b6d4;
            font-family: monospace;
            font-size: 13px;
            display: inline-block;
            background: rgba(6, 182, 212, 0.1);
            padding: 2px 8px;
            border-radius: 5px;
            margin: 3px;
        }

        /* استایل برای مرورگرهای قدیمی */
        input:-webkit-autofill,
        input:-webkit-autofill:hover,
        input:-webkit-autofill:focus,
        input:-webkit-autofill:active {
            -webkit-box-shadow: 0 0 0 30px #1e293b inset !important;
            -webkit-text-fill-color: white !important;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="logo">
            <h1>ICYRAN</h1>
            <p class="subtitle">آکادمی برنامه‌نویسی و هوش مصنوعی</p>
        </div>

        <?php if ($error): ?>
            <div class="error-message">
                <?php echo $error; ?>
            </div>
        <?php endif; ?>

        <form method="POST" action="">
            <div class="input-group">
                <label>👤 نام کاربری</label>
                <input 
                    type="text" 
                    name="username" 
                    placeholder="نام کاربری خود را وارد کنید"
                    required
                    autocomplete="off"
                    value="<?php echo isset($_POST['username']) ? htmlspecialchars($_POST['username']) : ''; ?>"
                >
            </div>

            <div class="input-group">
                <label>🔒 رمز عبور</label>
                <input 
                    type="password" 
                    name="password" 
                    placeholder="رمز عبور خود را وارد کنید"
                    required
                >
            </div>

            <button type="submit" class="btn">
                ✨ ورود به حساب کاربری ✨
            </button>
        </form>

        <div class="info-text">
            🔑 اطلاعات پیش‌فرض برای ورود:<br>
            <strong>admin</strong> ← رمز: <strong>admin</strong> |
            <strong>alireza</strong> ← رمز: <strong>123456</strong> |
            <strong>sara</strong> ← رمز: <strong>sara123</strong>
        </div>
    </div>

    <script>
        // جلوگیری از سابمیت مجدد فرم
        const form = document.querySelector('form');
        if (form) {
            form.addEventListener('submit', function(e) {
                const btn = this.querySelector('.btn');
                if (btn) {
                    btn.disabled = true;
                    btn.textContent = '⏳ در حال ورود...';
                    
                    // فعال کردن مجدد دکمه بعد از 3 ثانیه اگر خطایی رخ دهد
                    setTimeout(() => {
                        if (btn.disabled && !document.querySelector('.error-message')) {
                            btn.disabled = false;
                            btn.textContent = '✨ ورود به حساب کاربری ✨';
                        }
                    }, 3000);
                }
            });
        }
        
        // پاک کردن خطا هنگام تایپ مجدد
        const inputs = document.querySelectorAll('input');
        inputs.forEach(input => {
            input.addEventListener('input', function() {
                const errorDiv = document.querySelector('.error-message');
                if (errorDiv) {
                    errorDiv.style.display = 'none';
                }
            });
        });
    </script>
</body>
</html>