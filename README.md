# CyberNova – Scam and Phishing Detection

## About the Project

CyberNova is a frontend-based application designed to help users identify suspicious messages and potentially fraudulent links. It helps users recognize common warning signs in digital messages.

## Problem Statement

People receive suspicious SMS messages, WhatsApp messages and emails that may contain misleading offers, urgent requests or harmful links. Users may find it difficult to identify these messages.

CyberNova aims to make checking suspicious messages easier through a simple interface.

## Inspiration

Inspired by the problem-solving approach of cybersecurity and scam-detection products.

## Features

- Message checker to identify suspicious messages.
- Detection of suspicious words and phrases.
- Detection of requests for sensitive information.
- Detection of shortened and suspicious links.
- Displays results as Safe, Suspicious or Potentially Fraudulent.
- Clear message option.

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS
- React Context
- Dummy data and rule-based checking logic

## Project Structure

```text
src/
 └── app/
      ├── components/
      │    ├── MessageInput.tsx
      │    └── ResultCard.tsx
      ├── context/
      │    └── MessageContext.tsx
      ├── page.tsx
      ├── layout.tsx
      └── globals.css
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/SHRILATHA654/tech-week.git
```

2. Navigate to the project folder:

```bash
cd tech-week
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open http://localhost:3000 in your browser.

## Team Members and Contributions

1. Pooja – Message Checking

Developed the message-checking module.

Implemented React Context using createContext, useContext, and useState.

Added rule-based checks to identify suspicious words, sensitive information, and suspicious links.

Implemented the result display to show whether a message is safe, suspicious, or potentially fraudulent.

2. Ashwini – URL Checking

Developed the URL-checking module.

Worked on checking URLs for potentially suspicious or unsafe links.

Implemented URL-checking functionality in the CyberNova application.

3. Shrilatha – Login Page

Developed the login page for CyberNova.

Worked on the login page interface and its frontend design.

Implemented the login page as part of the application.

## Project Scope

Full-stack AI-enabled Next.js application with Firebase Authentication (Email/Password and Google Sign-In), Firebase Realtime Database per-user CRUD, public IP checker REST API integration, and a Gemini + LangChain chatbot via a Next.js API route.
