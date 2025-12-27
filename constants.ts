
import { BookPage } from './types';

export const BOOK_TITLE = "我在 CPE 的一天";
export const SUBTITLE = "Multilingual CPE Daily Life Book (Ages 2–4)";
export const LANGUAGES_HEADER = "中文 · 拼音 · Français · English";

export const PAGES: BookPage[] = [
  // PART 1
  { pageNumber: 1, partTitle: "早上到达 & 分离", chinese: "我 来了", pinyin: "Wǒ lái le", french: "Je suis là.", english: "I’m here.", prompt: "A toddler child happily arriving at a bright Quebec daycare (CPE) entrance with a backpack." },
  { pageNumber: 2, partTitle: "早上到达 & 分离", chinese: "我 看 老师", pinyin: "Wǒ kàn lǎo shī", french: "Je vois l’éducatrice.", english: "I see my teacher.", prompt: "A friendly daycare educator smiling and waving to a child in a colorful classroom." },
  { pageNumber: 3, partTitle: "早上到达 & 分离", chinese: "妈 妈 再见", pinyin: "Mā ma zài jiàn", french: "Au revoir maman.", english: "Bye mommy.", prompt: "A child waving goodbye to their mother at the daycare door, feeling brave." },
  // PART 2
  { pageNumber: 4, partTitle: "早上活动", chinese: "我 洗 手", pinyin: "Wǒ xǐ shǒu", french: "Je me lave les mains.", english: "I wash my hands.", prompt: "A toddler washing hands at a low daycare sink with bubbles." },
  { pageNumber: 5, partTitle: "早上活动", chinese: "我 玩", pinyin: "Wǒ wán", french: "Je joue.", english: "I play.", prompt: "A child playing with wooden blocks on a soft colorful rug in daycare." },
  { pageNumber: 6, partTitle: "早上活动", chinese: "我 找 玩具", pinyin: "Wǒ zhǎo wán jù", french: "Je cherche un jouet.", english: "I look for a toy.", prompt: "A child looking at a shelf full of toys in a Quebec daycare." },
  // PART 3
  { pageNumber: 7, partTitle: "和小朋友一起", chinese: "我 可以 跟你 玩 吗？", pinyin: "Wǒ kě yǐ gēn nǐ wán ma", french: "Je peux jouer avec toi ?", english: "Can I play with you?", prompt: "Two toddlers interacting kindly, one offering a toy to another." },
  { pageNumber: 8, partTitle: "和小朋友一起", chinese: "轮 到 我", pinyin: "Lún dào wǒ", french: "C’est mon tour.", english: "My turn.", prompt: "Children waiting in line for a small indoor slide, showing patience." },
  { pageNumber: 9, partTitle: "和小朋友一起", chinese: "等 一 下", pinyin: "Děng yí xià", french: "Attends.", english: "Wait.", prompt: "A toddler holding up a hand gently to ask another child to wait." },
  // PART 4
  { pageNumber: 10, partTitle: "我会说（CPE 生存语言）", chinese: "帮 助 我", pinyin: "Bāng zhù wǒ", french: "Aide-moi.", english: "Help me.", prompt: "A child asking an educator for help putting on a shoe." },
  { pageNumber: 11, partTitle: "我会说（CPE 生存语言）", chinese: "停 下 来", pinyin: "Tíng xià lái", french: "Arrête.", english: "Stop.", prompt: "A child confidently saying stop to a situation they don't like, in a playful daycare setting." },
  // PART 5
  { pageNumber: 12, partTitle: "身体需要", chinese: "我 饿 了", pinyin: "Wǒ è le", french: "J’ai faim.", english: "I’m hungry.", prompt: "A toddler pointing to their tummy near a snack table." },
  { pageNumber: 13, partTitle: "身体需要", chinese: "我 渴 了", pinyin: "Wǒ kě le", french: "J’ai soif.", english: "I’m thirsty.", prompt: "A child looking at their water bottle." },
  { pageNumber: 14, partTitle: "身体需要", chinese: "我 还要 水", pinyin: "Wǒ hái yào shuǐ", french: "Encore de l’eau.", english: "More water.", prompt: "An educator pouring water into a child's cup." },
  { pageNumber: 15, partTitle: "身体需要", chinese: "我 想 尿尿", pinyin: "Wǒ xiǎng niào niào", french: "J’ai envie de faire pipi.", english: "I need to pee.", prompt: "A child standing near the daycare bathroom door." },
  // PART 6
  { pageNumber: 16, partTitle: "情绪 & 安抚", chinese: "我 害怕", pinyin: "Wǒ hài pà", french: "J’ai peur.", english: "I’m scared.", prompt: "A child looking slightly worried, holding a comfort toy." },
  { pageNumber: 17, partTitle: "情绪 & 安抚", chinese: "我 哭", pinyin: "Wǒ kū", french: "Je pleure.", english: "I cry.", prompt: "A child shedding a few tears, being comforted." },
  { pageNumber: 18, partTitle: "情绪 & 安抚", chinese: "老 师 帮 我", pinyin: "Lǎo shī bāng wǒ", french: "L’éducatrice m’aide.", english: "My teacher helps me.", prompt: "A daycare educator hugging a sad child warmly." },
  { pageNumber: 19, partTitle: "情绪 & 安抚", chinese: "我 好 了", pinyin: "Wǒ hǎo le", french: "Ça va.", english: "I’m okay.", prompt: "A child smiling again, wiping eyes, feeling better." },
  // PART 7
  { pageNumber: 20, partTitle: "吃加餐 · 吃午饭 · 午睡", chinese: "我 吃 加餐", pinyin: "Wǒ chī jiā cān", french: "Je mange la collation.", english: "I eat snack.", prompt: "Toddlers sitting at a table eating apple slices and crackers." },
  { pageNumber: 21, partTitle: "吃加餐 · 吃午饭 · 午睡", chinese: "我 吃 午饭", pinyin: "Wǒ chī wǔ fàn", french: "Je mange le dîner.", english: "I eat lunch.", prompt: "A child eating a healthy lunch bowl at daycare." },
  { pageNumber: 22, partTitle: "吃加餐 · 吃午饭 · 午睡", chinese: "我 喝 水", pinyin: "Wǒ hē shuǐ", french: "Je bois de l’eau.", english: "I drink water.", prompt: "A child drinking from a colorful cup." },
  { pageNumber: 23, partTitle: "吃加餐 · 吃午饭 · 午睡", chinese: "我 睡 觉", pinyin: "Wǒ shuì jiào", french: "Je dors.", english: "I sleep.", prompt: "A toddler sleeping peacefully on a small daycare cot with a blanket." },
  { pageNumber: 24, partTitle: "吃加餐 · 吃午饭 · 午睡", chinese: "我 醒 了", pinyin: "Wǒ xǐng le", french: "Je me réveille.", english: "I wake up.", prompt: "A child stretching and smiling after a nap on their cot." },
  // PART 8
  { pageNumber: 25, partTitle: "下午活动 & 整理", chinese: "我 听 故事", pinyin: "Wǒ tīng gù shì", french: "J’écoute une histoire.", english: "I listen to a story.", prompt: "Children sitting in a circle listening to an educator read a big picture book." },
  { pageNumber: 26, partTitle: "下午活动 & 整理", chinese: "我 画 画", pinyin: "Wǒ huà huà", french: "Je dessine.", english: "I draw.", prompt: "A child using crayons to make a colorful drawing on paper." },
  { pageNumber: 27, partTitle: "下午活动 & 整理", chinese: "我 收 玩具", pinyin: "Wǒ shōu wán jù", french: "Je range les jouets.", english: "I put away toys.", prompt: "A child putting blocks back into a bin." },
  // PART 9
  { pageNumber: 28, partTitle: "等待 & 回家", chinese: "我 等 妈妈", pinyin: "Wǒ děng mā ma", french: "J’attend maman.", english: "I wait for mommy.", prompt: "A child looking out the window of the daycare expectantly." },
  { pageNumber: 29, partTitle: "等待 & 回家", chinese: "妈 妈 来了", pinyin: "Mā ma lái le", french: "Maman est là.", english: "Mommy is here.", prompt: "A child running to hug their mother who just arrived at the daycare door." },
  { pageNumber: 30, partTitle: "等待 & 回家", chinese: "我 回家", pinyin: "Wǒ huí jiā", french: "Je rentre à la maison.", english: "I go home.", prompt: "A child walking hand-in-hand with their parent outside the daycare." },
  // PART 10
  { pageNumber: 31, partTitle: "互动表达", chinese: "今天 在 CPE 做了 什么？", pinyin: "Jīn tiān zài CPE zuò le shén me", french: "Qu’as-tu fait au CPE aujourd’hui ?", english: "What did you do at CPE today?", prompt: "A parent and child talking warmly on the couch at home." },
  { pageNumber: 32, partTitle: "互动表达", chinese: "你 喜欢 吗？", pinyin: "Nǐ xǐ huān ma", french: "Tu aimes ça ?", english: "Did you like it?", prompt: "A child nodding happily to their parent." },
  { pageNumber: 33, partTitle: "互动表达", chinese: "你 跟 谁 玩 了？", pinyin: "Nǐ gēn shéi wán le", french: "Avec qui as-tu joué ?", english: "Who did you play with?", prompt: "A child showing a photo or drawing of a friend from daycare." },
  // PART 11
  { pageNumber: 34, partTitle: "开放句", chinese: "我 在 ……", pinyin: "Wǒ zài ……", french: "Je suis en train de …", english: "I am …", prompt: "A blank space or a child engaged in various daycare activities like sandbox or art." },
  { pageNumber: 35, partTitle: "开放句", chinese: "我 喜欢 ……", pinyin: "Wǒ xǐ huān ……", french: "J’aime …", english: "I like …", prompt: "A child pointing to several toys or daycare items they enjoy." },
  // PART 12
  { pageNumber: 36, partTitle: "情感收束", chinese: "我 学会 了", pinyin: "Wǒ xué huì le", french: "J’ai appris.", english: "I learned.", prompt: "A proud toddler standing tall with a small paper crown or artwork, looking happy." },
];
