const API_URL = 'http://localhost:8080/feedback';

const form = document.getElementById('roflForm');
const statusEl = document.getElementById('status');

const nickInput = document.getElementById('nick');
const emailInput = document.getElementById('email');
const textInput = document.getElementById('text');
const agreeInput = document.getElementById('agree');

const nickHint = document.getElementById('nickHint');
const emailHint = document.getElementById('emailHint');
const textHint = document.getElementById('textHint');
const agreeHint = document.getElementById('agreeHint');

function setFieldState(input, hintEl, isValid, message) {
    hintEl.textContent = message;
    hintEl.className = `form-hint ${isValid ? 'ok' : 'error'}`;
    if (input.type !== 'checkbox') {
        input.classList.toggle('valid', isValid);
        input.classList.toggle('invalid', !isValid);
    }
}

function validateNick() {
    const value = nickInput.value.trim();
    if (value.length < 2) {
        setFieldState(nickInput, nickHint, false, 'Ник должен быть не короче 2 символов.');
        return false;
    }
    setFieldState(nickInput, nickHint, true, 'Отличный ник.');
    return true;
}

function validateEmail() {
    const value = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(value)) {
        setFieldState(emailInput, emailHint, false, 'Введите корректную почту (например, rofl@example.com).');
        return false;
    }
    setFieldState(emailInput, emailHint, true, 'Почта подходит.');
    return true;
}

function validateText() {
    const value = textInput.value.trim();
    if (value.length < 5) {
        setFieldState(textInput, textHint, false, 'Рофл слишком короткий — минимум 5 символов.');
        return false;
    }
    setFieldState(textInput, textHint, true, 'Нормальный рофл.');
    return true;
}

function validateAgree() {
    if (!agreeInput.checked) {
        setFieldState(agreeInput, agreeHint, false, 'Нужно подтвердить согласие.');
        return false;
    }
    setFieldState(agreeInput, agreeHint, true, 'Согласие получено.');
    return true;
}

nickInput.addEventListener('input', validateNick);
emailInput.addEventListener('input', validateEmail);
textInput.addEventListener('input', validateText);
agreeInput.addEventListener('change', validateAgree);

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const isNickOk = validateNick();
    const isEmailOk = validateEmail();
    const isTextOk = validateText();
    const isAgreeOk = validateAgree();

    if (!isNickOk || !isEmailOk || !isTextOk || !isAgreeOk) {
        statusEl.textContent = 'Исправьте ошибки в форме перед отправкой.';
        statusEl.className = 'form-status error';
        return;
    }

    const submission = new Submission({
        nick: nickInput.value.trim(),
        email: emailInput.value.trim(),
        text: textInput.value.trim(),
        agree: agreeInput.checked,
    });
    submission.print();

    statusEl.textContent = 'Отправка на сервер';
    statusEl.className = 'form-status';

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(submission),
        });

        if (!response.ok) {
            throw new Error(`HTTP ошибка: ${response.status}`);
        }

        statusEl.textContent = 'Рофл успешно отправлен на сервер!';
        statusEl.className = 'form-status';
        form.reset();

        [nickHint, emailHint, textHint, agreeHint].forEach((el) => {
            el.textContent = '';
            el.className = 'form-hint';
        });
        [nickInput, emailInput, textInput].forEach((el) => {
            el.classList.remove('valid', 'invalid');
        });
    } catch (error) {
        statusEl.textContent = `Не удалось отправить форму: ${error.message}`;
        statusEl.className = 'form-status error';
    }
});