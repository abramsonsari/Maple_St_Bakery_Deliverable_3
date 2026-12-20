

const form = document.querySelector('form');
if (form){
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        const nameInput = document.querySelector('#name').value.trim();
        const emailInput = document.querySelector('#email').value.trim();
        const phoneInput = document.querySelector('#phone').value.trim();
        const message = document.querySelector('#form-message')
        if (nameInput === '' || emailInput === ''|| phoneInput === '') {
            message.textContent = 'Please fill out your name, email, and phone number.';

        } else if (!emailInput.includes('@')) {
            message.textContent = 'Please enter a valid email address.';

        }else if (!/^[0-9\s()-]+$/.test(phoneInput)) {
        message.textContent = 'Please enter a valid phone number.';

        } else {
            message.textContent = 'Thank you! We have received your catering request.';
        }


    });
}







const container = document.querySelector('#chefs-list')
async function loadChefs() {
    container.textContent = "Loading our guest pastry chefs..."
    try{
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok){
            throw new Error("Couldn't get chefs list.");

        }

        const chefs = await response.json();
        container.innerHTML = chefs.map(chef => `<div class="card"><h4>${chef.name}</h4></div>`).join('');


    } catch (error){
        container.textContent= "We're having trouble loading our chef list, come back soon. "
    }


}
if (container){
    loadChefs();
}
const chefButton = document.querySelector('#show-chefs');
if (chefButton && container) {
    chefButton.addEventListener('click', function() {
        container.hidden = !container.hidden;
    });
}
