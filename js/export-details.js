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

// ===== CHECKBOX SUMMARY UPDATE =====
(function() {
    const checkboxes = document.querySelectorAll('.component-checkbox');
    const selectedCount = document.getElementById('selected-count');

    function updateCount() {
        const checked = document.querySelectorAll('.component-checkbox:checked').length;
        const total = checkboxes.length;
        if (selectedCount) {
            selectedCount.textContent = `${checked} / ${total}`;
        }
    }

    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            // Update count
            updateCount();

            // Toggle disabled/grayscale state for the component card
            const card = this.closest('.component-card');
            const content = card.querySelector('.flex-1');
            if (this.checked) {
                content.classList.remove('opacity-60', 'grayscale');
            } else {
                content.classList.add('opacity-60', 'grayscale');
            }
        });
    });

    // Initial count
    updateCount();
})();

// ===== FORMAT SELECTION TOGGLE (within format groups) =====
(function() {
    document.querySelectorAll('.format-group').forEach(group => {
        const buttons = group.querySelectorAll('.format-btn');
        buttons.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove active class from all buttons in the same group
                buttons.forEach(b => {
                    b.classList.remove('active', 'border-2', 'border-primary', 'bg-primary-fixed', 'text-primary');
                    b.classList.add('border', 'border-outline-variant', 'text-on-surface-variant');
                });
                // Activate the clicked one
                this.classList.remove('border', 'border-outline-variant', 'text-on-surface-variant');
                this.classList.add('active', 'border-2', 'border-primary', 'bg-primary-fixed', 'text-primary');
                console.log('Format selected:', this.textContent.trim());
            });
        });
    });
})();

// ===== MASTER FORMAT SELECTION =====
(function() {
    const masterButtons = document.querySelectorAll('.master-format-btn');
    masterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            masterButtons.forEach(b => {
                b.classList.remove('active', 'border-2', 'border-primary', 'bg-primary-fixed');
                b.classList.add('border', 'border-outline-variant', 'bg-surface');
                // Reset icon/text colors
                const icon = b.querySelector('.material-symbols-outlined');
                const text = b.querySelector('span:last-child');
                if (icon) icon.className = 'material-symbols-outlined text-[32px] text-on-surface-variant';
                if (text) text.className = 'font-bold text-on-surface-variant';
            });
            this.classList.remove('border', 'border-outline-variant', 'bg-surface');
            this.classList.add('active', 'border-2', 'border-primary', 'bg-primary-fixed');
            const icon = this.querySelector('.material-symbols-outlined');
            const text = this.querySelector('span:last-child');
            if (icon) icon.className = 'material-symbols-outlined text-[32px] text-primary';
            if (text) text.className = 'font-bold text-primary';
            console.log('Master format selected:', this.textContent.trim());
        });
    });
})();

// ===== CLOSE MODAL =====
(function() {
    const closeBtn = document.getElementById('closeModalBtn');
    const cancelBtn = document.getElementById('cancelBtn');
    const modalContainer = document.querySelector('.fixed.inset-0.z-\\[100\\]');

    function closeModal() {
        if (modalContainer) {
            modalContainer.style.display = 'none';
            console.log('Modal closed');
        }
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (cancelBtn) cancelBtn.addEventListener('click', closeModal);

    // Click outside the modal to close (on backdrop)
    if (modalContainer) {
        modalContainer.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });
    }
})();

// ===== PREVIEW REPORT =====
(function() {
    const previewBtn = document.getElementById('previewBtn');
    if (previewBtn) {
        previewBtn.addEventListener('click', function() {
            console.log('Preview Report clicked');
            alert('Opening report preview... (mock)');
        });
    }
})();

// ===== GENERATE REPORT =====
(function() {
    const generateBtn = document.getElementById('generateBtn');
    if (generateBtn) {
        generateBtn.addEventListener('click', function() {
            console.log('Generate Report clicked');
            const original = this.innerHTML;
            this.innerHTML = '<span class="material-symbols-outlined text-[18px]">sync</span> Generating...';
            this.disabled = true;
            setTimeout(() => {
                this.innerHTML = '<span class="material-symbols-outlined text-[18px]">check</span> Done!';
                setTimeout(() => {
                    this.innerHTML = original;
                    this.disabled = false;
                    alert('Report generated successfully! (mock)');
                }, 1500);
            }, 2000);
        });
    }
})();

// ===== SIDE NAV BUTTON CLICKS =====
(function() {
    document.querySelectorAll('aside .space-y-xs > div, aside .space-y-xs > a').forEach(item => {
        item.addEventListener('click', function() {
            console.log('Side nav item clicked:', this.textContent.trim());
            // Simulate navigation feedback
            this.classList.add('scale-95');
            setTimeout(() => this.classList.remove('scale-95'), 100);
        });
    });
})();

// ===== NEW INVESTIGATION BUTTON =====
(function() {
    const newInvestBtn = document.querySelector('aside button.bg-primary');
    if (newInvestBtn) {
        newInvestBtn.addEventListener('click', function() {
            console.log('New Investigation clicked');
            alert('Starting new investigation... (mock)');
        });
    }
})();

// ===== STOP SESSION BUTTON (top bar) =====
(function() {
    const stopBtn = document.querySelector('header button.bg-primary');
    if (stopBtn) {
        stopBtn.addEventListener('click', function(e) {
            console.log('Stop Session clicked');
            // The page will reload due to onclick="location.reload()" in HTML
        });
    }
})();

// ===== VERIFY INTEGRITY BUTTON =====
(function() {
    const verifyBtn = document.querySelector('header button.bg-surface-container');
    if (verifyBtn) {
        verifyBtn.addEventListener('click', function() {
            console.log('Verify Integrity clicked');
            alert('Verifying integrity... (mock)');
        });
    }
})();

console.log('WireSploit Export Details modal loaded.');
console.log('Theme synced with report.html via localStorage.');