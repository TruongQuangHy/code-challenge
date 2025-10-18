# 🧩 Problem 3: Computational Inefficiencies & Anti-patterns

## ⏰ Duration

> You should not spend more than **6 hours** on this problem.  
> _Time estimation is for internship roles; if you are a software professional, you should spend significantly less time._

---

## 🧠 Task

You are required to:

1. Identify **computational inefficiencies** and **anti-patterns** in the given React + TypeScript code.
2. Provide a **refactored version** of the code that improves performance, readability, and maintainability.

The provided code uses:

- ReactJS with TypeScript
- Functional Components
- React Hooks

---

## 🚫 Issues Found (detailed)

### 1️⃣ Wrong variable usage / obvious bug

```ts
// In the original filter callback:
if (lhsPriority > -99) { ... }
```

**Problem:** `lhsPriority` is undefined in that scope → runtime error.

**Fix:** Use the correctly scoped variable, e.g. `balancePriority` (the result of `getPriority(balance.blockchain)`).

### 2️⃣ Incorrect filter logic (keeps invalid balances)

```ts
if (balance.amount <= 0) {
  return true;
}
```

**Problem:** Keeps zero/negative balances; likely the opposite of intended behavior.

**Fix:** Filter to keep amount > 0 and priority above threshold:

```ts
getPriority(balance.blockchain) > -99 && balance.amount > 0;
```

### 3️⃣ Repeated/heavy computations (inefficient calls)

**Problem:** `getPriority` is invoked repeatedly inside `filter()` and again inside `.sort()` for the same items.

**Impact:** Unnecessary CPU work on every render or memo recompute.

**Fixes:**

- Precompute priorities once (map to include priority), then filter/sort using that cached value.
- Or compute once inside useMemo scope.

### 4️⃣ useMemo dependency mistake

```ts
useMemo(..., [balances, prices])
```

**Problem:** `prices` is included in dependency array although not used when building `sortedBalances`, causing extra recomputations.

**Fix:** Only depend on variables actually used; e.g. `[balances]`.

### 5️⃣ Unused / redundant intermediate mapping

```ts
const formattedBalances = sortedBalances.map(...)
// but then rows uses sortedBalances again
```

**Problem:** Unused variable wastes cycles and confuses readers.

**Fix:** Do the formatting where you build rows (single pass), or use `formattedBalances` in rows.

### 6️⃣ Using array index as React key

```ts
key = { index };
```

**Problem:** Index keys lead to incorrect reconciliation when list order changes → UI bugs/inefficient re-renders.

**Fix:** Use a stable unique key (e.g. `balance.currency` or `balance.id` if available).

### 7️⃣ Incorrect/unsafe use of toFixed

```ts
balance.amount.toFixed();
```

**Problem:** `toFixed()` called without explicit decimal argument — ambiguous formatting. Also, `toFixed` returns string; may want numeric control.

**Fix:** Use `toFixed(2)` (or chosen decimals) and keep types consistent.

### 8️⃣ Type definitions missing/incomplete

**Problem:** `WalletBalance` interface lacks `blockchain` property, but code references `balance.blockchain`.

**Fix:** Extend interface:

```ts
interface WalletBalance {
  currency: string;
  amount: number;
  blockchain: string;
}
```

### 9️⃣ getPriority recreated every render

**Problem:** `getPriority` is declared inside component body (recreated each render). Usually ok but combined with repeated calls can be wasteful.

**Fix:** Move `getPriority` outside component or memoize (if it captures props/state).

---

### Why this is better

1. **`getPriority` uses a constant map** and is outside the component → not redefined each render.
2. **We compute priority once** per balance, filter and sort on precomputed values.
3. **`useMemo` depends only on `balances`.**
4. **Single pass to render rows**; formatting done close to render.
5. **Stable keys** `id` or constructed composite key used instead of array index.
6. **Types include `blockchain`**, removing TypeScript errors and making intent explicit.

---

## 💡 Further improvements (optional / nice-to-have)

1. **Performance for large datasets:** If `balances` is large, avoid copying arrays; consider streaming/pagination.

2. **Add unit tests** for sorting & filtering logic.

3. **Use `Intl.NumberFormat`** for locale-aware formatting:

   ```ts
   const nf = new Intl.NumberFormat("en-US", {
     style: "decimal",
     minimumFractionDigits: 2,
   });
   nf.format(balance.amount);
   ```

4. **Optimize USD calculations:** If `prices` updates should affect displayed USD values, memoize USD calculations per balance with `useMemo` keyed by `[prices, balance.amount]`, or compute on render if cheap.

5. **Add loading / empty states** for `balances` and `prices`.

6. **Error boundaries:** Add error handling for potential runtime errors.

7. **Accessibility:** Add proper ARIA labels and keyboard navigation support.

---

## 🔍 How to test/reproduce

1. **Test scenarios:**

   - Check console for runtime errors (should see `lhsPriority` undefined error in original)
   - Add balances with zero/negative amounts
   - Change the order of balances and verify keys work correctly
   - Monitor performance with React DevTools Profiler

## 🏁 Summary

**Main issues discovered:** undefined variables, inverted filter logic, duplicated computations, incorrect memo deps, redundant maps, index keys, and incomplete types.

**The refactor addresses these by:** precomputing priorities, tightening types, reducing recomputation, and improving rendering stability.

**Performance improvements:** Reduced O(n) calls to `getPriority`, eliminated redundant operations, and optimized React rendering with proper keys and memoization.

**Code quality improvements:** Better TypeScript support, cleaner separation of concerns, and more maintainable code structure.
