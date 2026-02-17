/**
 * Rating Leads Form – Frontend Logic
 */
(function () {
    "use strict";

    const form = document.getElementById("leadForm");
    const btnSubmit = document.getElementById("btnSubmit");
    const btnText = btnSubmit.querySelector(".btn-text");
    const btnLoading = btnSubmit.querySelector(".btn-loading");
    const successMessage = document.getElementById("successMessage");
    const globalErrors = document.getElementById("globalErrors");

    form.addEventListener("submit", async function (e) {
        e.preventDefault();
        clearErrors();

        const nombre = val("nombre");
        const telefono = val("telefono");
        const email = val("email");
        const notas = val("notas");

        // Validación cliente
        let valid = true;

        if (!nombre) {
            showFieldError("nombre", "El nombre es obligatorio.");
            valid = false;
        }
        if (!telefono) {
            showFieldError("telefono", "El teléfono es obligatorio.");
            valid = false;
        }
        if (!email) {
            showFieldError("email", "El correo electrónico es obligatorio.");
            valid = false;
        } else if (!isValidEmail(email)) {
            showFieldError("email", "Introduce un correo electrónico válido.");
            valid = false;
        }

        if (!valid) return;

        setLoading(true);

        try {
            const res = await fetch("/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nombre, telefono, email, notas }),
            });

            const data = await res.json();

            if (data.ok) {
                form.style.display = "none";
                successMessage.style.display = "block";
                if (data.message) {
                    document.getElementById("successText").textContent = data.message;
                }
            } else {
                showGlobalErrors(data.errors || ["Ocurrió un error inesperado."]);
            }
        } catch (err) {
            showGlobalErrors(["No se pudo conectar con el servidor. Inténtalo de nuevo."]);
        } finally {
            setLoading(false);
        }
    });

    /* Helpers */

    function val(id) {
        return document.getElementById(id).value.trim();
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function setLoading(loading) {
        btnSubmit.disabled = loading;
        btnText.style.display = loading ? "none" : "inline";
        btnLoading.style.display = loading ? "flex" : "none";
    }

    function showFieldError(field, msg) {
        const input = document.getElementById(field);
        const errorEl = document.getElementById(field + "-error");
        input.classList.add("has-error");
        errorEl.textContent = msg;
    }

    function showGlobalErrors(errors) {
        globalErrors.innerHTML = errors.join("<br>");
        globalErrors.style.display = "block";
    }

    function clearErrors() {
        globalErrors.style.display = "none";
        globalErrors.innerHTML = "";
        document.querySelectorAll(".has-error").forEach(function (el) { el.classList.remove("has-error"); });
        document.querySelectorAll(".field-error").forEach(function (el) { el.textContent = ""; });
    }
})();
