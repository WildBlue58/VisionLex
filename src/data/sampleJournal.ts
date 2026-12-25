import type { SampleJournalEntry } from "../types";

/**
 * Bundled photo notes. These are explicitly labelled examples, not API results.
 * Photos are cropped Unsplash images served locally from /samples.
 */
export const SAMPLE_JOURNAL: SampleJournalEntry[] = [
  {
    id: "coffee",
    name: "清晨的咖啡",
    image: "/samples/coffee.webp",
    imageAlt: "一只手托着白色咖啡杯，热牛奶正倒进杯中的咖啡里",
    creditUrl: "https://images.unsplash.com/photo-1541167760496-1628856ab772",
    representative_word: "coffee",
    example_sentence: "She pours warm milk into a cup of coffee.",
    image_discription: "A hand holds a white cup while warm milk is poured into the coffee.",
    explanations: [
      "Look at the white cup in the photo. Milk is being poured into the coffee.",
      "Coffee is a warm drink we often have in the morning. What do you usually drink in the morning?",
    ],
    explanation_replys: [
      "I usually drink tea in the morning.",
      "I like to drink water with breakfast.",
    ],
  },
  {
    id: "lake",
    name: "山谷里的湖",
    image: "/samples/lake.webp",
    imageAlt: "云层下的山谷与松林，一座木屋立在平静的湖边",
    creditUrl: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
    representative_word: "lake",
    example_sentence: "The little house sits beside a calm lake.",
    image_discription: "A wooden house stands on the edge of a calm mountain lake.",
    explanations: [
      "Look at the water in the photo. It is calm enough to show the mountains and the house.",
      "A lake is a large area of water with land around it. What would you like to do beside a lake?",
    ],
    explanation_replys: [
      "I would like to read beside the lake.",
      "I would like to take photos of the mountains.",
    ],
  },
  {
    id: "cat",
    name: "窗边的橘猫",
    image: "/samples/cat.webp",
    imageAlt: "一只长毛橘猫抬头望向斜上方，白色的胡须很醒目",
    creditUrl: "https://images.unsplash.com/photo-1573865526739-10659fec78a5",
    representative_word: "cat",
    example_sentence: "The orange cat looks up at something above.",
    image_discription: "A fluffy orange cat with long white whiskers looks upward.",
    explanations: [
      "Look at the animal in the photo. It has soft orange fur and long whiskers.",
      "A cat is a small animal that many people keep as a pet. What do you notice about this cat?",
    ],
    explanation_replys: [
      "It has a pink nose.",
      "It looks curious about something.",
    ],
  },
  {
    id: "bicycle",
    name: "墙边的单车",
    image: "/samples/bicycle.webp",
    imageAlt: "一辆白色与橙色的自行车靠在深色墙壁前",
    creditUrl: "https://images.unsplash.com/photo-1485965120184-e220f721d03e",
    representative_word: "bicycle",
    example_sentence: "A white bicycle rests against the dark wall.",
    image_discription: "A white bicycle with two large wheels is parked against a dark wall.",
    explanations: [
      "Look at the two wheels in the photo. They are joined by a simple white frame.",
      "A bicycle has two wheels and you move it by pushing the pedals. When do you use a bicycle?",
    ],
    explanation_replys: [
      "I ride a bicycle to the park.",
      "I use a bicycle on sunny days.",
    ],
  },
];

export const SAMPLE_IDS: string[] = SAMPLE_JOURNAL.map((sample) => sample.id);
