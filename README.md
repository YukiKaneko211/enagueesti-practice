# 🇪🇪 Enagu Eesti Practice

<img height="400" alt="image" src="https://github.com/user-attachments/assets/30997de5-be49-48e4-ad14-f203db8870b5" />

## 📖 Overview
**Enagu Eesti Practice** is a web-based vocabulary practice application based on *"E nagu Eesti"*, a textbook for learning Estonian.

I developed this application to solve real challenges I faced while studying Estonian, featuring interactive fill-in-the-blank quizzes and instant text-to-speech (TTS) audio playback.

The app is currently deployed as **[a live-beta version on Netlify](https://enagu-eesti-practice.netlify.app/)** and has been introduced to my side project, **[JPEE+](https://jpee-plus.com/)**, an Estonia-based Japan-Europe community.

## ✨ Key Highlights & Technical Implementations

### Maintainable Content Management via Google Spreadsheets

- Quiz datasets are managed in [Google Spreadsheets](https://docs.google.com/spreadsheets/d/1-P9bCR6tnbnMdmUhlzL_zxk5GGf5BFbGnfoziJpxh1o/edit?usp=sharing) using a standardized format rather than being hardcoded into the app's codebase.
- CSV data is dynamically extracted from the spreadsheets and parsed by React components (e.g., `QuizLayout.tsx`), with questions randomized on every page load.
- This separation of content and code allows me to maintain quiz content without modifying the code or redeploying the app. It also enables non-engineers to easily join the project as quiz creators in the future.

### Audio-Assisted Learning via External TTS API Integration

- Addressed a crucial language-learning pain point: *"Audio pronunciation is essential for long-term memory retention."*
- By using the Estonian Text-to-Speech API provided by **[Neurokõne](https://neurokone.ee/)** (`https://api.tartunlp.ai/text-to-speech/v2`), learners can listen to the answer sentence spoken in Estonian after ansering the quiz (`InlineQuiz.tsx`).

### Rapid Agile Development Powered by Generative AI

- To focus on fast feature validation and agile execution, I avoided writing PRD documentation or creating precise UI designs upfront. Instead, feature specifications and a minimal UI were implemented quickly through collaboration with AIs.
- This repository contains some experimental components that are not used in the live deployment. Prioritizing the rapid release of a live-beta app, code cleanup and refactoring were intentionally deferred. *(No sensitive data, API keys, or secrets are included.)*

### Architectural Choice of Next.js for Scalability

- Although the current public release functions as a lightweight client-side app, **Next.js** was deliberately chosen to prepare for future **backend integration with Supabase (BaaS)** and personalized learning features:
    - **User Authentication**: Secure login and personal profile management.
    - **Personalized Wordbook**: Saving quizzes to personalized lists and tracking individual learning progress in a database.

> [!NOTE]
> **Local Progress Note:** Supabase authentication and Wordbook database features have been tested in the local development environment but were omitted from the V1 public release to prioritize immediate delivery.
