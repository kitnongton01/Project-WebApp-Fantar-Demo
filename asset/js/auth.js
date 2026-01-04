
// Auth Logic using LocalStorage

document.addEventListener('DOMContentLoaded', () => {

    // LOGIN FORM HANDLING
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            const users = JSON.parse(localStorage.getItem('fantar_users')) || [];
            const user = users.find(u => u.email === email && u.password === password);

            if (user) {
                // Set current session
                localStorage.setItem('fantar_current_user', JSON.stringify(user));
                alert('Login Successful!');
                window.location.href = 'index.html';
            } else {
                alert('Invalid email or password.');
            }
        });
    }

    // REGISTER FORM HANDLING
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('fullname').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            const users = JSON.parse(localStorage.getItem('fantar_users')) || [];

            // Check if user exists
            if (users.some(u => u.email === email)) {
                alert('User with this email already exists.');
                return;
            }

            const newUser = { name, email, password };
            users.push(newUser);
            localStorage.setItem('fantar_users', JSON.stringify(users));

            // Auto login after register
            localStorage.setItem('fantar_current_user', JSON.stringify(newUser));

            alert('Registration Successful! Redirecting...');
            window.location.href = 'index.html';
        });
    }

    // CHECK AUTH STATE & LOGOUT (For other pages)
    checkAuthState();
    setupLogout();
});

function checkAuthState() {
    const user = JSON.parse(localStorage.getItem('fantar_current_user'));

    // If we are NOT on login/register pages
    if (!document.querySelector('.auth-body')) {
        const userInfoDisplay = document.querySelector('.user-info .user-name');
        const loginBtnDisplay = document.querySelector('.logout-btn span');
        const loginBtnIcon = document.querySelector('.logout-btn i');

        if (user) {
            // User is logged in
            if (userInfoDisplay) userInfoDisplay.textContent = user.name;
        } else {
            // User is GUEST
            if (userInfoDisplay) userInfoDisplay.textContent = "Guest";
            if (loginBtnDisplay) loginBtnDisplay.textContent = "Log In";
            if (loginBtnIcon) loginBtnIcon.className = "fa-solid fa-arrow-right-to-bracket";
        }
    }
}

function setupLogout() {
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            const user = JSON.parse(localStorage.getItem('fantar_current_user'));
            if (user) {
                // Perform Logout
                localStorage.removeItem('fantar_current_user');
                window.location.href = 'login.html';
            } else {
                // Perform Login
                window.location.href = 'login.html';
            }
        });
    }
}
