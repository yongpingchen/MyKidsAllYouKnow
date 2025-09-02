AI Kids Q&a
================

Overview
--------
- Simple web app for children to ask questions.
- Provides safe, child-friendly answers in Japanese.
- Frontend: responsive input field + magnifying glass button.
- Backend: Node.js + Express, `/ask` endpoint calls OpenAI GPT API.

Features
--------
- Responsive design for desktop and mobile.
- Japanese answers, safe for kids.
- Uses OpenAI GPT API for natural language responses.
- Frontend sends user input to `/ask`, displays AI response below input.

Local Development
-----------------
1. Clone repo
   git clone <your-repo-url>
   cd <your-repo-folder>

2. Install dependencies
   npm install

3. Set OpenAI API Key
   - Mac/Linux terminal:
     export OPENAI_API_KEY="your-openai-api-key"
   - Or create `.env` file:
     OPENAI_API_KEY=your-openai-api-key
   - Ensure `server.js` loads it:
     require('dotenv').config();
     const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

4. Start server
   node server.js
   Open http://localhost:3000 in browser.

Deploy to Heroku
----------------
1. Login
   heroku login

2. Create App (US region)
   heroku create

3. Set API Key on Heroku
   heroku config:set OPENAI_API_KEY="your-openai-api-key"

4. Deploy code
   git push heroku main
   # Or for a different branch
   git push heroku dev:main

5. Open App
   heroku open

Update OpenAI API Key
--------------------
Local:
- Temporary (current terminal):
  export OPENAI_API_KEY="new-api-key"
- Permanent (update shell config):
  export OPENAI_API_KEY="new-api-key"
  source ~/.zshrc
- Using `.env`:
  OPENAI_API_KEY=new-api-key

Heroku:
  heroku config:set OPENAI_API_KEY="new-api-key"

Notes
-----
- `/ask` endpoint must be accessible.
- Frontend uses relative path `/ask` to avoid CORS issues.
- Basic Dyno on Heroku requires linked billing method.
- The app responds only in Japanese to be child-friendly.

Project Structure
-----------------
ai-kids-qa/
│
├─ server.js          # Node.js + Express backend
├─ package.json
├─ public/
│   ├─ index.html     # Main page
│   ├─ scripts.js     # Frontend JS
│   └─ style.css      # CSS
├─ .env               # Local OpenAI API Key
└─ README.txt

Contact
-------
- Yongping Chen
