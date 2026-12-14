
# KeySprint ⌨️

A simple typing speed and accuracy test built to help you practise, find your rhythm, and become a more confident typist.

KeySprint provides a clean, distraction-free space to practise typing and track your speed and accuracy as you type.

## ✨ Features

- Live typing speed (WPM), accuracy, and character count
- Timed tests with 30-, 60-, and 120-second durations
- Timer starts when you begin typing
- Correct and incorrect characters highlighted as you type
- Random passages selected according to the chosen test duration
- Options to load another passage or restart the test
- Responsive interface
- Simple and distraction-free experience

## 🛠️ Tech Stack

**Frontend**
- HTML5
- CSS3
- JavaScript (Vanilla)

**Backend**
- Python
- Flask

**Tools**
- Git & GitHub

## 📁 Project Structure

```text
keysprint/
├── app.py
├── passage_data.py
├── requirements.txt
├── README.md
├── templates/
│   ├── base.html
│   ├── index.html
│   ├── test.html
│   ├── about.html
│   ├── contact.html
│   └── 404.html
└── static/
    ├── images/
    │   └── keysprint-logo.png
    ├── css/
    │   ├── styles.css
    │   ├── test.css
    │   ├── about.css
    │   └── 404.css
    └── js/
        └── test.js
```

`styles.css` provides the shared styles and homepage design. The test, about, and 404 pages load their own CSS files for page-specific styles. `test.js` handles the typing test, timer, live results, and passage highlighting.

## 🔌 Passage API

The typing test fetches passages from the Flask endpoint:

`GET /api/passages/random?duration=<seconds>`

The `duration` query parameter selects the passage pool for the requested test length:

- `30` — 30-second test
- `60` — 60-second test
- `120` — 120-second test

For example, `GET /api/passages/random?duration=60` returns a randomly selected passage from the 60-second pool as JSON.

If the `duration` parameter is omitted, the endpoint defaults to 30 seconds. Unsupported duration values return a `400 Bad Request` response.

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/lakshaykhanna16/keysprint.git
cd keysprint
```

### 2. Create a virtual environment

```bash
python -m venv .venv
```

Activate it:

**Windows**
```bash
.venv\Scripts\activate
```

**Linux / macOS**
```bash
source .venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the application

```bash
python app.py
```

Open [http://127.0.0.1:5000](http://127.0.0.1:5000) in your browser.

## 🎯 Project Goal

KeySprint is a hands-on project focused on strengthening practical JavaScript and backend development skills while building a useful web application.

## 📌 Status

🚧 Currently under development.

---

Made with curiosity and a lot of keystrokes.

Author: [Lakshay Khanna](https://github.com/lakshaykhanna16)
