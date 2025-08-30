let count = 0;
const countElement = document.getElementById('count');
const decrementButton = document.getElementById('decrement-btn');
const incrementButton = document.getElementById('increment-btn');
const clearButton = document.getElementById('clear-btn');
const errorElement = document.getElementById('error');

decrementButton.addEventListener('click', () => {
    if (count > 0) {
        count--;
        countElement.innerText = count;
        errorElement.style.display = 'none';
        if (count === 0) {
            clearButton.style.display = 'none';
        }
    } else {
        errorElement.style.display = 'block';
    }
});

incrementButton.addEventListener('click', () => {
    count++;
    countElement.innerText = count;
    clearButton.style.display = 'block';
    errorElement.style.display = 'none';
});

clearButton.addEventListener('click', () => {
    count = 0;
    countElement.innerText = count;
    clearButton.style.display = 'none';
});
