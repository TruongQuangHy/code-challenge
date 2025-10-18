# 🚀 Code Challenge Solutions

This repository contains solutions for three programming challenges, demonstrating different aspects of software development from algorithms to UI implementation and code optimization.

## 📋 Table of Contents

- [Problem 1: Sum Calculation Methods](#-problem-1-sum-calculation-methods)
- [Problem 2: Fancy Form - Currency Swap](#-problem-2-fancy-form---currency-swap)
- [Problem 3: Code Optimization & Anti-patterns](#-problem-3-code-optimization--anti-patterns)

---

## 🧮 Problem 1: Sum Calculation Methods

### Description

Implement 3 unique functions, each calculating the sum of integers from 1 to n.

### Methods

1. **Loop** using `for`
2. **Formula** using `(n * (n + 1)) / 2`
3. **Recursion**

### How to Run

```bash
cd src/problem1
node script.js
```

---

## 💱 Problem 2: Fancy Form — Currency Swap

This project is an **interactive and visually appealing currency swap form** where users can exchange assets between different currencies/tokens.

### 🚀 Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/)
- **Language:** TypeScript
- **Styling:** CSS Modules / Global CSS
- **Data:** Static rates mock (`src/data/rates.ts`)
- **UI Components:** React functional components

### 🧩 Features

- Currency swap form (From → To)
- Input validation (amount, currency type)
- Dynamic rate calculation (from mock data)
- Interactive design with clean layout
- Loading indicator simulation for submission
- Responsive and accessible interface
- Bonus: Developed using **Next.js App Router** and modern React hooks

### 📁 Project Structure

```
fancy-form/
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Main page with form
│   │   └── globals.css      # Global styles
│   ├── components/
│   │   └── SwapForm.tsx     # Main form component
│   └── data/
│       └── rates.ts         # Mock currency rates
├── public/                  # Static assets
├── package.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

### 🏃‍♂️ How to Run

```bash
cd src/problem2/fancy-form
npm install
npm run dev
```

---

## 🧩 Problem 3: Code Optimization & Anti-patterns

### ⏰ Duration

> You should not spend more than **6 hours** on this problem.  
> _Time estimation is for internship roles; if you are a software professional, you should spend significantly less time._

### 🧠 Task

This problem focuses on:

1. Identifying **computational inefficiencies** and **anti-patterns** in React + TypeScript code
2. Providing a **refactored version** that improves performance, readability, and maintainability

The provided code uses:

- ReactJS with TypeScript
- Functional Components
- React Hooks

### 🚫 Issues Found & Solutions

#### 1️⃣ Wrong variable usage / obvious bug

```ts
// Problem: lhsPriority is undefined in scope
if (lhsPriority > -99) { ... }

// Fix: Use correctly scoped variable
if (balancePriority > -99) { ... }
```

#### 2️⃣ Incorrect filter logic

```ts
// Problem: Keeps zero/negative balances
if (balance.amount <= 0) {
  return true;
}

// Fix: Filter to keep valid balances
getPriority(balance.blockchain) > -99 && balance.amount > 0;
```

#### 3️⃣ Repeated computations

**Problem:** `getPriority` called multiple times for same items in filter and sort.

**Fix:** Precompute priorities once, then filter/sort using cached values.

#### 4️⃣ useMemo dependency mistake

```ts
// Problem: Unnecessary dependency
useMemo(..., [balances, prices])

// Fix: Only depend on used variables
useMemo(..., [balances])
```

#### 5️⃣ Unused intermediate mapping

**Problem:** `formattedBalances` created but not used in final render.

**Fix:** Single pass formatting during render or use formatted values.

#### 6️⃣ Array index as React key

```ts
// Problem: Unstable keys cause render issues
key={index}

// Fix: Use stable unique identifier
key={balance.currency}
```

#### 7️⃣ Unsafe toFixed usage

```ts
// Problem: No decimal argument specified
balance.amount.toFixed();

// Fix: Explicit decimal places
balance.amount.toFixed(2);
```

#### 8️⃣ Incomplete type definitions

```ts
// Problem: Missing blockchain property
interface WalletBalance {
  currency: string;
  amount: number;
}

// Fix: Complete interface
interface WalletBalance {
  currency: string;
  amount: number;
  blockchain: string;
}
```

#### 9️⃣ Function recreation on every render

**Problem:** `getPriority` redefined each render.

**Fix:** Move outside component or memoize properly.

### 💡 Key Improvements

1. **Performance:** Reduced O(n) calls to `getPriority`, eliminated redundant operations
2. **Stability:** Proper React keys and optimized memoization
3. **Type Safety:** Complete TypeScript interfaces
4. **Maintainability:** Cleaner separation of concerns and better code structure

### 🔍 How to Test

1. Check console for runtime errors
2. Test with zero/negative amounts
3. Verify key stability when list order changes
4. Monitor performance with React DevTools Profiler

---

## 🛠️ Getting Started

Each problem is contained in its respective directory under `src/`. Follow the individual setup instructions for each problem:

1. **Problem 1:** Simple Node.js execution
2. **Problem 2:** Next.js application with npm setup
3. **Problem 3:** Code analysis and refactoring exercise

## 📝 Notes

- All solutions demonstrate different programming paradigms and best practices
- Focus on performance, maintainability, and code quality
- Each problem includes detailed explanations and rationale for implementation choices
