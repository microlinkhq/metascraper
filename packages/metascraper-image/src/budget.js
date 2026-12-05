'use strict'

const createBudget = size => {
  let remaining = size
  return {
    spend: () => {
      if (remaining === 0) return false
      remaining--
      return true
    },
    isSpent: () => remaining === 0,
    topUp: minimum => {
      remaining = Math.max(remaining, minimum)
    }
  }
}

const perExtraction = create => {
  const states = new WeakMap()
  return extraction => {
    let state = states.get(extraction)
    if (state === undefined) {
      state = create()
      states.set(extraction, state)
    }
    return state
  }
}

module.exports = { createBudget, perExtraction }
