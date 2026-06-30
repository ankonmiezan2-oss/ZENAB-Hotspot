"use strict";

/* ==========================================================
   ZENAB Hotspot Premium
   script.js
========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ==========================================
       Éléments
    ========================================== */

    const tabCode = document.getElementById("tab-code");
    const tabAccount = document.getElementById("tab-account");

    const codeLogin = document.getElementById("code-login");
    const accountLogin = document.getElementById("account-login");

    const voucherCode = document.getElementById("voucher-code");
    const voucherPassword = document.getElementById("voucher-password");

    const password = document.getElementById("password");
    const togglePassword = document.getElementById("togglePassword");

    const voucherForm = document.forms["voucherLogin"];
    const accountForm = document.forms["login"];

    /* ==========================================
       Onglets
    ========================================== */

    if (tabCode && tabAccount && codeLogin && accountLogin) {

        tabCode.addEventListener("click", function () {

            tabCode.classList.add("active");
            tabAccount.classList.remove("active");

            codeLogin.style.display = "block";
            accountLogin.style.display = "none";

        });

        tabAccount.addEventListener("click", function () {

            tabAccount.classList.add("active");
            tabCode.classList.remove("active");

            accountLogin.style.display = "block";
            codeLogin.style.display = "none";

        });

    }

    /* ==========================================
       Voucher = Username + Password
    ========================================== */

    if (voucherCode && voucherPassword) {

        voucherCode.addEventListener("input", function () {

            voucherPassword.value = voucherCode.value;

        });

    }

    /* ==========================================
       Afficher / Masquer mot de passe
    ========================================== */

    if (password && togglePassword) {

        togglePassword.addEventListener("click", function () {

            if (password.type === "password") {

                password.type = "text";
                togglePassword.textContent = "🙈";

            } else {

                password.type = "password";
                togglePassword.textContent = "👁";

            }

        });

    }

    /* ==========================================
       Validation Voucher
    ========================================== */

    if (voucherForm && voucherCode) {

        voucherForm.addEventListener("submit", function (e) {

            if (voucherCode.value.trim() === "") {

                alert("Veuillez saisir votre code d'accès.");

                voucherCode.focus();

                e.preventDefault();

            }

        });

    }

    /* ==========================================
       Validation Compte
    ========================================== */

    if (accountForm) {

        accountForm.addEventListener("submit", function (e) {

            const username = accountForm.username;
            const passwordInput = accountForm.password;

            if (username.value.trim() === "") {

                alert("Veuillez saisir votre nom d'utilisateur.");

                username.focus();

                e.preventDefault();

                return;

            }

            if (passwordInput.value.trim() === "") {

                alert("Veuillez saisir votre mot de passe.");

                passwordInput.focus();

                e.preventDefault();

            }

        });

    }

});