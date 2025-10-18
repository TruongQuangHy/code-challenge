# 💱 Fancy Form — Currency Swap

This project is my solution for **Problem 2: Fancy Form** from [99techteam/code-challenge](https://github.com/99techteam/code-challenge).

The goal is to build an **interactive and visually appealing currency swap form** where users can exchange assets between different currencies/tokens.

---

## 🚀 Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/)
- **Language:** TypeScript
- **Styling:** CSS Modules / Global CSS
- **Data:** Static rates mock (`src/data/rates.ts`)
- **UI Components:** React functional components

---

## 🧩 Features

- Currency swap form (From → To)
- Input validation (amount, currency type)
- Dynamic rate calculation (from mock data)
- Interactive design with clean layout
- Loading indicator simulation for submission
- Responsive and accessible interface
- Bonus: Developed using **Next.js App Router** and modern React hooks

---

## 📁 Project Structure

fancy-form/
├── src/
│ ├── app/
│ │ ├── layout.tsx # Root layout
│ │ ├── page.tsx # Main page with form
│ │ └── globals.css # Global styles
│ ├── components/
│ │ └── SwapForm.tsx # Main form component
│ └── data/
│ └── rates.ts # Mock currency rates
├── public/ # Static assets
├── package.json
├── next.config.ts
├── tsconfig.json
└── README.md
