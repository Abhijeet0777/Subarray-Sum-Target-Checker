/* Prefix sums support positive, negative, and zero values in O(n) time. */
function findSubarray(values, target) {
  let total = 0n;
  const seen = new Map([[0n, 0]]);
  for (let i = 0; i < values.length; i++) {
    total += values[i];
    if (seen.has(total - target)) return [seen.get(total - target), i];
    if (!seen.has(total)) seen.set(total, i + 1);
  }
  return null;
}
function parseIntegers(raw) {
  const tokens = raw.trim().split(/\s+/);
  if (!raw.trim() || tokens.some(t => !/^[+-]?\d+$/.test(t))) throw new Error('Enter valid space-separated integers.');
  return tokens.map(t => BigInt(t));
}
if (typeof module !== 'undefined') module.exports = {findSubarray, parseIntegers};
if (typeof document !== 'undefined') document.querySelector('#checker').addEventListener('submit', event => {
  event.preventDefault();
  const result = document.querySelector('#result');
  try {
    const values = parseIntegers(document.querySelector('#arrayInput').value);
    const targetRaw = document.querySelector('#targetInput').value.trim();
    if (!/^[+-]?\d+$/.test(targetRaw)) throw new Error('Enter a valid integer target.');
    const match = findSubarray(values, BigInt(targetRaw));
    result.textContent = match ? `Match found at positions ${match[0]+1}–${match[1]+1}: ${values.slice(match[0],match[1]+1).join(', ')}` : 'No matching subarray exists.';
  } catch (error) { result.textContent = error.message; }
});
