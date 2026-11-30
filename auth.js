const SUPABASE_URL = "https://jifhnjidqmdpnqvvebzb.supabase.co";
const SUPABASE_KEY = "sb_publishable_6TUX3oCLXmzIty5BpswMsg_TRMaA2IL";

const client = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const form = document.getElementById("authForm");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");

const message = document.getElementById("message");
const submitBtn = document.getElementById("submitBtn");
const switchMode = document.getElementById("switchMode");
const title = document.getElementById("title");

let isRegister = false;

// Переключение входа и регистрации

switchMode.addEventListener("click", () => {

    isRegister = !isRegister;

    username.hidden = !isRegister;

    title.textContent = isRegister
        ? "Создание аккаунта"
        : "Вход в аккаунт";

    submitBtn.textContent = isRegister
        ? "Зарегистрироваться"
        : "Войти";

    switchMode.textContent = isRegister
        ? "Уже есть аккаунт? Войти"
        : "Нет аккаунта? Зарегистрироваться";

    message.textContent = "";
});

// Отправка формы

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    submitBtn.disabled = true;
    message.textContent = "Подождите...";

    try {

        let result;

        if (isRegister) {

            const name = username.value.trim();

            if (!name) {
                throw new Error("Введите имя пользователя");
            }

            result = await client.auth.signUp({
                email: email.value.trim(),
                password: password.value,

                options: {
                    data: {
                        username: name
                    }
                }
            });

        } else {

            result = await client.auth.signInWithPassword({
                email: email.value.trim(),
                password: password.value
            });

        }

        if (result.error) {
            throw result.error;
        }

        if (isRegister && !result.data.session) {

            message.textContent =
                "Проверьте почту и подтвердите регистрацию!";

        } else {

            message.textContent = "Успешный вход!";

            setTimeout(() => {
                window.location.href = "index.html";
            }, 1000);

        }

    } catch (error) {

        message.textContent = error.message;

    } finally {

        submitBtn.disabled = false;

    }

});