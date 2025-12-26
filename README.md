# Ma Shangkai's Terminal Portfolio

This is a Next.js project that simulates a hacker terminal interface for your personal portfolio.
It includes AI integration via DeepSeek.

## Getting Started

1.  **Install Dependencies** (if you haven't):
    ```bash
    npm install
    ```

2.  **Set up Environment Variables**:
    *   Rename `.env.example` to `.env.local`.
    *   Add your DeepSeek API Key:
        ```env
        DEEPSEEK_API_KEY=sk-xxxxxxxxxxxxxxxxxxxxxxxx
        ```

3.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

*   **Commands**: `about`, `projects`, `skills`, `contact`, `ask`.
*   **AI Integration**: The `ask` command sends your query to DeepSeek, which answers based on your resume data in `data/resume.ts`.
*   **Typing Effect**: Responses appear character-by-character like a retro terminal.

## Deployment

This project is ready to be deployed on Vercel.
1.  Push to GitHub.
2.  Import project in Vercel.
3.  Add `DEEPSEEK_API_KEY` in Vercel Project Settings > Environment Variables.
