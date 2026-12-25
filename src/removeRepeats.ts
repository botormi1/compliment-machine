// Cleans up words that were saved twice, from before the app checked for that.
// New repeats can't be added any more, so once this has run on every device, it can be deleted.

/**
 * Gives back the list with only the first of each text. Capital and small letters count as the same.
 * Texts that are also in alreadyThere are left out too.
 */
export function removeRepeats(list: string[], alreadyThere: string[] = []): string[] {
  const kept: string[] = [];

  for (const text of list) {
    // some answers the question: is there at least one that is the same?
    const isRepeat = [...alreadyThere, ...kept].some((item) => item.toLowerCase() === text.toLowerCase());
    if (!isRepeat) kept.push(text);
  }

  return kept;
}
