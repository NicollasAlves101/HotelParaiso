document.addEventListener('DOMContentLoaded', function() {
    
    const cpfInput = document.querySelector('input[name="cpf"]');
    const telefoneInput = document.querySelector('input[name="telefone"]');
    const rgInput = document.querySelector('input[name="rg"]');
    const form = document.querySelector('form');
   

    
    if (cpfInput) {
        IMask(cpfInput, {
            mask: '000.000.000-00'
        });
    }

    
    if (telefoneInput) {
        IMask(telefoneInput, {
            mask: '(00) 00000-0000'
        });
    }

    if (rgInput) {
        Imask(rgInput,{
            mask:'00.000.000-0'
        });
    }

    
    if (form) {
        form.addEventListener('submit', function(event) {
            
            event.preventDefault(); 
            
            
            alert('Cadastro do hóspede confirmado com sucesso!');
            
            
            form.reset();
        });
    }
});

document.addEventListener('DOMContentLoaded', function() {
    
    const telefoneInput = document.querySelector('input[name="reserva-tel"]');
    if (telefoneInput && window.IMask) {
        IMask(telefoneInput, {
            mask: '(00) 00000-0000'
        });
    }

    
    const checkinInput = document.querySelector('input[name="check-in"]');
    const checkoutInput = document.querySelector('input[name="check-out"]');

    if (checkinInput && checkoutInput) {
        
        const hoje = new Date().toISOString().split('T')[0];
        checkinInput.min = hoje;

        
        checkinInput.addEventListener('change', function() {
            checkoutInput.min = this.value;
            
            
            if (checkoutInput.value && checkoutInput.value < this.value) {
                checkoutInput.value = '';
            }
        });
    }

    
    const form = document.querySelector('.reserva-form');
    const btnEnviar = document.querySelector('.btn-enviar');
    const btnLimpar = document.querySelector('.btn-limpar');

    if (form && btnEnviar) {
        btnEnviar.addEventListener('click', function(event) {
            
            event.preventDefault(); 
            
            
            if (!form.checkValidity()) {
                form.reportValidity(); 
                return;
            }

            
            alert('Solicitação de reserva enviada com sucesso! Em breve entraremos em contato.');
            form.reset();
        });
    }

    
    if (form && btnLimpar) {
        btnLimpar.addEventListener('click', function() {
            form.reset();
        });
    }
});