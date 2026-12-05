'use strict'

const createCallBudget = (fn, maxCalls) => {
  let remaining = maxCalls
  return (...args) => {
    if (remaining === 0) return undefined
    remaining--
    return fn(...args)
  }
}

const createBudgetPerDocument = (fn, maxCalls) => {
  const budgets = new WeakMap()
  return $ => {
    let budget = budgets.get($)
    if (budget === undefined) {
      budget = createCallBudget(fn, maxCalls)
      budgets.set($, budget)
    }
    return budget
  }
}

module.exports = { createBudgetPerDocument }
