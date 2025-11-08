document.addEventListener('DOMContentLoaded', () => {
    const checkResultBtn = document.getElementById('checkResultBtn');
    const playAgainBtn = document.getElementById('playAgainBtn');
    const resultDisplay = document.getElementById('resultDisplay');
    const checkboxes = document.querySelectorAll('.card-checkbox');

    checkResultBtn.addEventListener('click', checkResult);
    playAgainBtn.addEventListener('click', playAgain);

    function checkResult() {
        let sum = 0;
        let selectedCardsNames = [];

        checkboxes.forEach(checkbox => {
            if (checkbox.checked) {
                const cardElement = checkbox.closest('.card'); // Get the parent card element
                if (cardElement) {
                    const cardName = cardElement.querySelector('h2').textContent;
                    selectedCardsNames.push(cardName);

                    // Get the first number from the card's table
                    const firstNumberElement = cardElement.querySelector('table tr:first-child td:first-child');
                    if (firstNumberElement) {
                        const firstNumber = parseInt(firstNumberElement.textContent);
                        if (!isNaN(firstNumber)) {
                            sum += firstNumber;
                        }
                    }
                }
            }
        });

        if (selectedCardsNames.length === 0) {
            resultDisplay.textContent = 'Nenhum card selecionado. Por favor, selecione os cards que contêm o seu número.';
            resultDisplay.style.color = 'orange';
        } else {
            resultDisplay.textContent = `O número que você pensou é: ${sum}!`;
            resultDisplay.style.color = 'green';
        }
    }

    function playAgain() {
        checkboxes.forEach(checkbox => {
            checkbox.checked = false;
        });
        resultDisplay.textContent = '';
        resultDisplay.style.color = '#333';
    }
});