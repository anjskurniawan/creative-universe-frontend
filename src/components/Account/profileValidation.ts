function normalizeName(name: string) {
  return Array.from(name.toLowerCase().normalize("NFD").replace(/[^\p{L}]/gu, ""));
}

export function isNameCorrection(value: string, reference: string) {
  if (!/^[\p{L}\p{M}][\p{L}\p{M} .’'\-]*$/u.test(value) || value.length > 120) return false;

  const candidate = normalizeName(value);
  const original = normalizeName(reference);
  const limit = original.length >= 12 ? 2 : 1;
  const distances = Array.from({ length: candidate.length + 1 }, (_, i) =>
    Array.from({ length: original.length + 1 }, (_, j) => i === 0 ? j : i)
  );

  for (let i = 1; i <= candidate.length; i++) {
    for (let j = 1; j <= original.length; j++) {
      distances[i][j] = Math.min(
        distances[i - 1][j] + 1,
        distances[i][j - 1] + 1,
        distances[i - 1][j - 1] + Number(candidate[i - 1] !== original[j - 1]),
      );
      if (i > 1 && j > 1 && candidate[i - 1] === original[j - 2] && candidate[i - 2] === original[j - 1]) {
        distances[i][j] = Math.min(distances[i][j], distances[i - 2][j - 2] + 1);
      }
    }
  }

  return distances[candidate.length][original.length] <= limit;
}

export function normalizeWhatsApp(value: string) {
  const compact = value.trim().replace(/[\s().-]/g, "");
  const international = compact.replace(/^0/, "+62").replace(/^62/, "+62");
  return /^\+[1-9]\d{7,14}$/.test(international) ? international : null;
}
