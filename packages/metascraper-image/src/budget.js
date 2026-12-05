'use strict'

const createCallBudget = (fn, maxCalls) => {
  let remaining = maxCalls
  return (...args) => {
    if (remaining === 0) return undefined
    remaining--
    return fn(...args)
  }
}

const createBudgetPerExtraction = (fn, maxCalls) => {
  const budgets = new WeakMap()
  return extraction => {
    let budget = budgets.get(extraction)
    if (budget === undefined) {
      budget = createCallBudget(fn, maxCalls)
      budgets.set(extraction, budget)
    }
    return budget
  }
}

module.exports = { createBudgetPerExtraction }
