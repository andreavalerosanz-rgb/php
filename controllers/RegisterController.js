document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm_password');
    const forms = document.querySelectorAll('.needs-validation');

    const validatePasswordMatch = () => {
        if (passwordInput.value !== confirmPasswordInput.value) {
            confirmPasswordInput.setCustomValidity("Las contraseñas no coinciden.");
        } else {
            confirmPasswordInput.setCustomValidity(""); 
        }
        confirmPasswordInput.reportValidity(); 
    };

    if (passwordInput && confirmPasswordInput) {
        passwordInput.addEventListener('keyup', validatePasswordMatch);
        confirmPasswordInput.addEventListener('keyup', validatePasswordMatch);
        confirmPasswordInput.addEventListener('blur', validatePasswordMatch);
    }
    
    Array.prototype.slice.call(forms)
        .forEach(function (form) {
            form.addEventListener('submit', function (event) {
                
                if (confirmPasswordInput) {
                    validatePasswordMatch(); 
                }

                if (!form.checkValidity()) {
                    event.preventDefault();
                    event.stopPropagation();
                }
                form.classList.add('was-validated');

            }, false);
        });
});