'use strict'

const createBudget = size => {
  let remaining = size
  return {
    spend: () => {
      if (remaining === 0) return false
      remaining--
      return true
    },
    isSpent: () => remaining === 0
  }
}

const createBudgetPerExtraction = size => {
  const budgets = new WeakMap()
  return extraction => {
    let budget = budgets.get(extraction)
    if (budget === undefined) {
      budget = createBudget(size)
      budgets.set(extraction, budget)
    }
    return budget
  }
}

module.exports = { createBudgetPerExtraction }
