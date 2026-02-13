# Study Quiz Builder

A Next.js + Firebase app to build subjects, add questions with optional answers, and store guidance/material alongside each question.

## Setup

1. Create a Firebase project and enable Firestore.
2. Copy `.env.local.example` to `.env.local` and fill in your Firebase keys.
3. Install dependencies and run:

```bash
npm install
npm run dev
```

## Firestore Structure

- `subjects` (collection)
  - `name` (string)
  - `description` (string)
  - `createdAt` (timestamp)
  - `updatedAt` (timestamp)
  - `questions` (subcollection)
    - `prompt` (string)
    - `answer` (string, optional)
    - `guidance` (string)
    - `material` (string)
    - `createdAt` (timestamp)
    - `updatedAt` (timestamp)

## Suggested Firestore Rules (development)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /subjects/{subjectId} {
      allow read, write: if true;
      match /questions/{questionId} {
        allow read, write: if true;
      }
    }
  }
}
```

Lock rules down for production.
