// ===== THEME TOGGLE (inherited from report.html) =====
(function() {
    const root = document.documentElement;
    const themeBtn = document.getElementById('themeToggle');

    if (!themeBtn) return;

    function applyTheme(mode) {
        if (mode === 'light') {
            root.classList.add('light');
            root.classList.remove('dark');
            const icon = themeBtn.querySelector('.material-symbols-outlined');
            if (icon) icon.textContent = 'dark_mode';
        } else {
            root.classList.remove('light');
            root.classList.add('dark');
            const icon = themeBtn.querySelector('.material-symbols-outlined');
            if (icon) icon.textContent = 'light_mode';
        }
        localStorage.setItem('wiresploit-theme', mode);
    }

    // Load saved theme
    const saved = localStorage.getItem('wiresploit-theme') || 'light';
    applyTheme(saved);

    // Toggle on click
    themeBtn.addEventListener('click', function() {
        const isLight = root.classList.contains('light');
        applyTheme(isLight ? 'dark' : 'light');
    });
})();

// ===== PASSWORD TOGGLE VISIBILITY =====
(function() {
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.getElementById('passwordToggle');
    const toggleIcon = document.getElementById('passwordToggleIcon');

    if (!passwordInput || !toggleBtn) return;

    toggleBtn.addEventListener('click', function() {
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            toggleIcon.textContent = 'visibility_off';
        } else {
            passwordInput.type = 'password';
            toggleIcon.textContent = 'visibility';
        }
    });
})();

// ===== INPUT FOCUS INTERACTION =====
(function() {
    document.querySelectorAll('input').forEach(input => {
        const icon = input.parentElement.querySelector('.material-symbols-outlined');
        if (!icon) return;

        input.addEventListener('focus', () => {
            icon.style.color = '#0050cb';
        });
        input.addEventListener('blur', () => {
            icon.style.color = '';
        });
    });
})();

// ===== SIGN IN BUTTON =====
(function() {
    const signInBtn = document.querySelector('button.bg-primary-container');
    if (!signInBtn) return;

    signInBtn.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Sign In clicked');
        // Here you would perform authentication
        // For demo, just show an alert
        alert('Signing in... (mock)');
        // Redirect to dashboard after successful login (mock)
        // window.location.href = 'index.html';
    });
})();

// ===== FORGOT PASSWORD LINK =====
(function() {
    const forgotLink = document.querySelector('a[href="#"]');
    if (forgotLink && forgotLink.textContent.trim() === 'Forgot Password?') {
        forgotLink.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Forgot Password clicked');
            alert('Reset password link sent (mock)');
        });
    }
})();

// ===== MICROSOFT CONTINUE BUTTON =====
(function() {
    const msBtn = document.querySelector('button .w-5.h-5')?.closest('button');
    if (msBtn) {
        msBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Continue with Microsoft clicked');
            alert('Microsoft SSO flow initiated (mock)');
        });
    }
})();

// ===== REMEMBER ME CHECKBOX =====
(function() {
    const rememberCheckbox = document.querySelector('input[type="checkbox"]');
    if (rememberCheckbox) {
        rememberCheckbox.addEventListener('change', function() {
            console.log('Remember me:', this.checked ? 'enabled' : 'disabled');
        });
    }
})();

console.log('WireSploit Login page loaded.');
console.log('Theme synced with report.html via localStorage.');