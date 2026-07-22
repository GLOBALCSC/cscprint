// CSC Print Portal - Main JavaScript

document.addEventListener('DOMContentLoaded', () => {
    console.log("CSC Print Portal Loaded Successfully!");

    // Button Click Handling for Tool Cards
    const buttons = document.querySelectorAll('.card-btn');

    buttons.forEach((button) => {
        button.addEventListener('click', (event) => {
            event.preventDefault();
            const cardTitle = button.parentElement.querySelector('h3').innerText;
            alert(`आपने '${cardTitle}' टूल चुना है। यह टूल जल्द ही काम करना शुरू करेगा!`);
        });
    });
});
