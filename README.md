# Virtual Classroom

An AI-powered virtual classroom application designed for university students. It helps students manage assignments, schedules, study notes, and classroom activities while providing an AI Quiz Generator for personalized exam practice.

## Features

* Student dashboard
* Assignments
* Schedule
* Study notes
* Online classroom
* AI quiz generator
* Custom subjects and topics
* Adjustable question count and difficulty
* Loading and error states
* Keyboard navigation
* Responsive design

## AI Integration

The application uses **Google Gemini (Gemini 3.6 Flash)** to generate personalized quiz questions.

```text
Student
   ↓
React Frontend
   ↓
Node.js + Express
   ↓
Google Gemini
   ↓
Generated Quiz
```

Students provide a subject, topic, question count, and difficulty. The backend sends this information to Gemini and returns the generated quiz to the frontend.

## Tech Stack

* React
* JavaScript
* CSS
* Node.js
* Express.js
* Google Gemini API
* Git & GitHub

## Project Structure

```text
capstone-project/
├── public/
├── src/
│   ├── components/
│   │   ├── Assignments.js
│   │   ├── Dashboard.js
│   │   ├── Header.js
│   │   ├── Navbar.js
│   │   ├── Notes.js
│   │   ├── OnlineClassroom.js
│   │   ├── QuizGenerator.js
│   │   └── Schedule.js
│   ├── App.js
│   ├── App.css
│   └── index.css
├── server.js
├── package.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/Laiba-Zainab/Capstone.git
cd Capstone
npm install
```

Create a `.env` file:

```env
GEMINI_API_KEY=your_api_key
```

Never share or commit your API key.

## Run Locally

Start the frontend:

```bash
npm start
```

Frontend:

```text
http://localhost:3000
```

Start the backend in another terminal:

```bash
node server.js
```

Backend:

```text
http://localhost:5000
```

## Accessibility

The application supports keyboard navigation, Tab navigation, focusable controls, readable content, loading feedback, and user-friendly error messages.

## Testing

The application is tested for:

* AI quiz generation
* User interactions
* Keyboard navigation
* Responsive design
* Error handling

Run tests with:

```bash
npm test
```

## Deployment

The final application will be deployed as a production web application. The production deployment will be tested for functionality, AI generation, responsiveness, accessibility, and performance.

## Known Limitations

* AI-generated questions may require verification.
* Authentication is not currently implemented.
* Persistent database storage is not currently implemented.
* Real-time video classroom functionality can be added in future versions.

## Future Improvements

* Student and teacher authentication
* Database integration
* Quiz history
* Progress tracking
* AI explanations
* Personalized study plans
* Real-time online classes

## Reflection

The most challenging part was integrating Google Gemini with the React application through a Node.js backend. I learned that a production-ready application requires more than a working interface; it also needs secure API handling, error states, accessibility, testing, responsiveness, and deployment planning.

## Repository

GitHub: https://github.com/Laiba-Zainab/Capstone

## Author

**Laiba Zainab**
