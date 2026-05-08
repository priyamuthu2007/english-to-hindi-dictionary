import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

const dictionary = {

  // Animals
  dog: "कुत्ता",
  cat: "बिल्ली",
  lion: "शेर",
  tiger: "बाघ",
  elephant: "हाथी",
  monkey: "बंदर",
  horse: "घोड़ा",
  cow: "गाय",
  goat: "बकरी",
  sheep: "भेड़",
  rabbit: "खरगोश",
  deer: "हिरण",
  bear: "भालू",
  fox: "लोमड़ी",
  wolf: "भेड़िया",
  camel: "ऊंट",
  donkey: "गधा",
  pig: "सूअर",
  rat: "चूहा",
  mouse: "चूहा",

  // Birds
  bird: "पक्षी",
  crow: "कौआ",
  pigeon: "कबूतर",
  peacock: "मोर",
  parrot: "तोता",
  sparrow: "गौरैया",
  eagle: "गरुड़",
  owl: "उल्लू",
  duck: "बतख",
  hen: "मुर्गी",

  // Fruits
  apple: "सेब",
  banana: "केला",
  mango: "आम",
  orange: "संतरा",
  grapes: "अंगूर",
  guava: "अमरूद",
  papaya: "पपीता",
  pineapple: "अनानास",
  watermelon: "तरबूज",
  lemon: "नींबू",

  // Vegetables
  potato: "आलू",
  tomato: "टमाटर",
  onion: "प्याज",
  carrot: "गाजर",
  cabbage: "पत्ता गोभी",
  spinach: "पालक",
  chili: "मिर्च",
  garlic: "लहसुन",
  ginger: "अदरक",
  cucumber: "खीरा",

  // Body Parts
  hand: "हाथ",
  leg: "पैर",
  head: "सिर",
  eye: "आंख",
  ear: "कान",
  nose: "नाक",
  mouth: "मुंह",
  finger: "उंगली",
  hair: "बाल",
  tooth: "दांत",

  // Family
  father: "पिता",
  mother: "माता",
  brother: "भाई",
  sister: "बहन",
  uncle: "चाचा",
  aunt: "चाची",
  grandfather: "दादा",
  grandmother: "दादी",
  son: "बेटा",
  daughter: "बेटी",

  // School
  school: "विद्यालय",
  teacher: "शिक्षक",
  student: "छात्र",
  book: "किताब",
  pen: "कलम",
  pencil: "पेंसिल",
  eraser: "रबड़",
  notebook: "कॉपी",
  bag: "बैग",
  desk: "मेज",

  // House
  house: "घर",
  room: "कमरा",
  door: "दरवाजा",
  window: "खिड़की",
  chair: "कुर्सी",
  table: "मेज",
  bed: "बिस्तर",
  fan: "पंखा",
  light: "रोशनी",
  kitchen: "रसोई",

  // Nature
  sun: "सूरज",
  moon: "चाँद",
  star: "तारा",
  sky: "आसमान",
  cloud: "बादल",
  rain: "बारिश",
  river: "नदी",
  mountain: "पहाड़",
  tree: "पेड़",
  flower: "फूल",

  // Food
  food: "भोजन",
  rice: "चावल",
  bread: "रोटी",
  milk: "दूध",
  tea: "चाय",
  coffee: "कॉफी",
  sugar: "चीनी",
  salt: "नमक",
  butter: "मक्खन",
  egg: "अंडा",

  // Colors
  red: "लाल",
  blue: "नीला",
  green: "हरा",
  yellow: "पीला",
  black: "काला",
  white: "सफेद",
  pink: "गुलाबी",
  orangeColor: "नारंगी",
  brown: "भूरा",
  purple: "बैंगनी",

  // Common Verbs
  eat: "खाना",
  drink: "पीना",
  sleep: "सोना",
  run: "दौड़ना",
  walk: "चलना",
  read: "पढ़ना",
  write: "लिखना",
  speak: "बोलना",
  listen: "सुनना",
  play: "खेलना",

  // Adjectives
  big: "बड़ा",
  small: "छोटा",
  hot: "गर्म",
  cold: "ठंडा",
  happy: "खुश",
  sad: "उदास",
  fast: "तेज़",
  slow: "धीमा",
  good: "अच्छा",
  bad: "बुरा",

  // Places
  city: "शहर",
  village: "गांव",
  market: "बाजार",
  hospital: "अस्पताल",
  temple: "मंदिर",
  park: "पार्क",
  station: "स्टेशन",
  airport: "हवाई अड्डा",
  road: "सड़क",
  bridge: "पुल"

};
export default dictionary ;


app.post("/translate", (req, res) => {

  const { word } = req.body;

  const hindi =
    dictionary[word.toLowerCase()];

  if (hindi) {

    res.json({ hindi });

  } else {

    res.json({
      hindi: "Meaning not found"
    });

  }

});

app.listen(5000, () => {

  console.log("Server running on port 5000");

});