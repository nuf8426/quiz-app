// src/utils/helpers.js

/**
 * Shuffle an array randomly
 * @param {Array} arr - The array to shuffle
 * @returns {Array} - Shuffled array
 */
export function shuffleArray(arr) {
  return arr
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);
}
