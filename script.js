// Get our HTML elements.
const notesInput = document.getElementById('notes-input');
const generateButton = document.getElementById('generate-button');
const flashcardContainer = document.getElementById('flashcard-container');

// A function to create and display a single flashcard.
function createFlashcard(question, answer) {
    const flashcard = document.createElement('div');
    flashcard.classList.add('flashcard');

    const cardInner = document.createElement('div');
    cardInner.classList.add('card-inner');

    const cardFront = document.createElement('div');
    cardFront.classList.add('card-front');
    cardFront.textContent = question;

    const cardBack = document.createElement('div');
    cardBack.classList.add('card-back');
    cardBack.textContent = answer;

    cardInner.appendChild(cardFront);
    cardInner.appendChild(cardBack);
    flashcard.appendChild(cardInner);

    flashcard.addEventListener('click', () => {
        flashcard.classList.toggle('flipped');
    });

    flashcardContainer.appendChild(flashcard);
}

// The main function that runs when you click the button.
generateButton.addEventListener('click', async () => {
    const notes = notesInput.value;

    if (!notes) {
        alert('Please paste some notes first!');
        return;
    }

    flashcardContainer.innerHTML = '';
    
    // This is the key part: we use 'fetch' to send the notes to our Python server.
    try {
        const response = await fetch('http://127.0.0.1:5000/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ notes: notes })
        });

        const data = await response.json();

        if (data.error) {
            alert('Error from server: ' + data.error);
            return;
        }

        data.flashcards.forEach(card => {
            createFlashcard(card.question, card.answer);
        });

    } catch (error) {
        console.error('Fetch error:', error);
        alert('Could not connect to the server. Make sure your Python server is running!');
    }
});