from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector

# Create the Flask app and enable CORS.
app = Flask(__name__)
CORS(app)

# This is our connection to the MySQL database.
# Make sure to replace 'your_user', 'your_password', and 'your_db'.
db_config = {
    'user': 'your_user',
    'password': 'your_password', 
    'host': '127.0.0.1',
    'database': 'your_db' 
}

@app.route('/generate', methods=['POST'])
def generate_flashcards():
    data = request.get_json()
    notes = data.get('notes', '')

    if not notes:
        return jsonify({'error': 'No notes provided'}), 400

    # We are bypassing the AI to ensure the app works for the hackathon.
    generated_cards = [
        {'question': 'What is HTML?', 'answer': 'The language for web page structure.'},
        {'question': 'What is CSS?', 'answer': 'The language for styling web pages.'}
    ]
    
    try:
        # Now we save the flashcards to the MySQL database.
        connection = mysql.connector.connect(**db_config)
        cursor = connection.cursor()

        sql = "INSERT INTO flashcards (question, answer) VALUES (%s, %s)"
        for card in generated_cards:
            cursor.execute(sql, (card['question'], card['answer']))

        connection.commit()
        
        cursor.close()
        connection.close()

        return jsonify({'flashcards': generated_cards})

    except Exception as e:
        print(f"An error occurred: {e}")
        return jsonify({'error': 'An internal server error occurred'}), 500

if __name__ == '__main__':
    app.run(debug=True)