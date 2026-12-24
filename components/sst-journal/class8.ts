/* Class 8 Science chapter titles (NCERT), used when the backend has no proper title. */
export const class8Titles: Record<number, string> = {
  1: "Crop Production and Management",
  2: "Microorganisms: Friend and Foe",
  3: "Synthetic Fibres and Plastics",
  4: "Materials: Metals and Non-Metals",
  5: "Coal and Petroleum",
  6: "Combustion and Flame",
  7: "Conservation of Plants and Animals",
  8: "Cell - Structure and Functions",
  9: "Reproduction in Animals",
  10: "Reaching the Age of Adolescence",
  11: "Force and Pressure",
  12: "Friction",
  13: "Sound",
  14: "Chemical Effects of Electric Current",
  15: "Some Natural Phenomena",
  16: "Light",
  17: "Stars and the Solar System",
  18: "Pollution of Air and Water",
};

// The backend sends "Chapter 11" for chapter 11; show the real title instead.
export function class8Title(chapterNumber: number, fromBackend?: string) {
  if (fromBackend && !/^chapter\s*\d+$/i.test(fromBackend.trim())) return fromBackend;
  return class8Titles[chapterNumber] ?? fromBackend ?? `Chapter ${chapterNumber}`;
}
