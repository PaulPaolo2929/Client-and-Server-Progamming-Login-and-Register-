<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Registration & Login</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="page">
    <section class="card" aria-labelledby="form-title">

      <!-- HEADER -->
      <div class="brand">
        <svg width="40" height="40" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.2"/>
          <path d="M6 12c2-4 10-4 12 0" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
        </svg>
        <div>
          <h1 id="form-title">Create account</h1>
          <p class="muted">Simple • Secure • Fast</p>
        </div>
      </div>

      <!-- REGISTER FORM -->
      <form id="registrationForm" class="form-panel" novalidate>
        <label class="field">
          <span class="label-text">Full name</span>
          <input id="fullname" name="fullname" type="text" placeholder="Juan Dela Cruz" required />
          <div class="msg" id="name-msg" aria-live="polite"></div>
        </label>

        <label class="field">
          <span class="label-text">Email</span>
          <input id="email" name="email" type="email" placeholder="juan@example.com" required />
          <div class="msg" id="email-msg" aria-live="polite"></div>
        </label>

        <label class="field">
          <span class="label-text">Password</span>
          <div class="password-row">
            <input id="password" name="password" type="password" placeholder="At least 8 characters" required />
            <button type="button" id="togglePwd" class="icon-btn" aria-label="Show password">Show</button>
          </div>
          <div class="strength" id="pwd-strength" aria-hidden="true">
            <div class="bar" id="strength-bar"></div>
          </div>
          <div class="msg" id="pwd-msg" aria-live="polite"></div>
        </label>

        <div class="actions">
          <button id="submitBtn" type="submit" class="primary">Register</button>
          <button id="resetBtn" type="reset" class="ghost">Reset</button>
        </div>

        <p class="switch-link">Already have an account? <a href="#" id="showLogin">Login here</a></p>
        <p id="success-msg" class="success" aria-live="polite"></p>
      </form>

      <!-- LOGIN FORM -->
      <form id="loginForm" class="form-panel hidden" novalidate>
        <label class="field">
          <span class="label-text">Email</span>
          <input id="loginEmail" name="loginEmail" type="email" placeholder="juan@example.com" required />
        </label>

        <label class="field">
          <span class="label-text">Password</span>
          <div class="password-row">
            <input id="loginPassword" name="loginPassword" type="password" placeholder="Enter your password" required />
            <button type="button" id="toggleLoginPwd" class="icon-btn">Show</button>
          </div>
        </label>

        <div class="actions">
          <button id="loginBtn" type="submit" class="primary">Login</button>
        </div>

        <p class="switch-link">Don’t have an account? <a href="#" id="showRegister">Create one</a></p>
        <p id="login-msg" class="success" aria-live="polite"></p>
      </form>

      <!-- JSON PREVIEW -->
      <div class="preview">
        <h3>Prepared JSON</h3>
        <pre id="json-preview">{ }</pre>
      </div>

      <footer class="card-foot">
        <p class="muted small">By using this app you agree to our terms and privacy.</p>
      </footer>
    </section>
  </main>

  <!-- Popup Message -->
  <div id="popup" class="popup hidden">
    <div class="popup-content" id="popup-content"></div>
  </div>

  <script src="script.js"></script>
</body>
</html>
