# Simple Chatbot

A simple chatbot application integrated with ChatGPT using OpenAI API.

## Features
- Web-based chat interface
- Integration with OpenAI's GPT-3.5-turbo model
- Real-time conversation

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd simple-chatbot
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Run the application:
   ```
   npm start
   ```

4. Open your browser and navigate to `http://localhost:3000`

## Usage

- Type your message in the input field and press Enter or click Send.
- The chatbot will respond using ChatGPT.

## Files
- `server.js`: Express server handling API requests to OpenAI
- `public/index.html`: Main HTML page for the chat interface
- `public/script.js`: Frontend JavaScript for handling user interactions
- `public/style.css`: CSS styling for the chat interface
- `package.json`: Project dependencies and scripts

## Note
Make sure to have a valid OpenAI API key configured in `server.js` before running the application.
