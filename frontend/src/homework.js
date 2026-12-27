import { units } from "./lessons";
import { has } from "./Pic";
// "câu hỏi~a/b~đáp án" = khoanh chọn; "câu hỏi~~đáp án" = tự viết; ">câu" = sắp xếp
const ex = (title, hint, items, extra = {}) => ({ title, hint, items, ...extra });
const fill = (box, ...items) => ex("Fill in the blanks", "Viết từ trong khung vào chỗ trống", items, { box });
const look = (box, ...items) => ex("Look and write", "Nhìn hình và viết từ phù hợp", items, { box });
const circle = (...items) => ex("Circle the correct answer", "Khoanh tròn đáp án đúng", items);
const read = (passage, ...items) => ex("Read and answer", "Đọc đoạn văn và chọn đáp án", items, { passage });
const order = (...s) => ex("Reorder and write", "Sắp xếp từ thành câu hoàn chỉnh", s.map((x) => ">" + x));

const hw = {
  g1u1l1: [fill("happy, smile, good, name", "My ___ is Anna.~~name", "I am ___ today.~~happy", "I ___ every day.~~smile", "I'm ___, thank you!~~good")],
  g1u1l2: [read("Hello! My name is Ben. I feel excited today. I can jump up high. I have a ball.",
      "What's his name?~Tom/Ben~Ben", "How does Ben feel?~Sad/Excited~Excited", "What can Ben do?~Jump up high/Clap hands~Jump up high", "What does Ben have?~A balloon/A ball~A ball"),
    ex("Writing – Complete the sentences", "Word box: excited – sad – happy – jump up high – Ball – Balloon", ["How do you feel? I feel ___.~~excited|sad|happy", "I can ___.~~jump up high", "B is for ___.~~Ball|Balloon", "b is for ___.~~ball|balloon"])],
  g1u1l3: [look("angry, cry, stomp feet, cup, cat", "[angry]~~angry", "[cry]~~cry", "[stomp feet]~~stomp feet", "[cup]~~cup", "[cat]~~cat"),
    order("I feel angry", "I cry when I am sad", "I stomp my feet when I am angry", "What do you do when you are sad")],
  g1u1l4: [ex("Look and complete", "Nhìn hình và hoàn thành các câu", ["[tired] I feel ___.~~tired", "[go to sleep] I go to ___.~~sleep", "[angry] I stomp my feet when I am ___.~~angry", "[excited] I feel ___.~~excited", "[cry] I cry when I am ___.~~sad", "[happy] I feel ___.~~happy"], { box: "tired – sleep – angry – excited – sad – happy" }),
    read("My Happy Day. Hello! My name is Tom. I have a dog. I feel happy when I play with my dog. I smile and clap my hands. Now, I feel tired. I go to sleep.",
      "What is his name?~Ben/Tom~Tom", "What does Tom have?~A dog/A duck~A dog", "How does Tom feel when he plays with his dog?~Happy/Angry~Happy", "What does Tom do when he is tired?~He jumps up high./He goes to sleep.~He goes to sleep.")],
  g1u1l5: [read("Hello! My name is Ben. I have a ball. I play with my friend, Lucy. I feel happy. Oh no! Lucy is hurt. She feels sad and cries. I say, “I am sorry.” I give Lucy a hug. Now, Lucy feels happy again!",
      "What is his name?~Ben/Tom~Ben", "What does Ben have?~A balloon/A ball~A ball", "How does Ben feel at first?~Happy/Angry~Happy", "How does Lucy feel when she is hurt?~Excited/Sad~Sad", "What does Ben say to Lucy?~Goodbye/I am sorry~I am sorry", "What does Ben do for Lucy?~He gives Lucy a hug/He stomps his feet~He gives Lucy a hug")],
  g1u2l1: [ex("Choose the correct picture", "Chọn hình đúng với từ", ["hair~[body]/[hair]/[clap hands]~[hair]", "body~[head]/[body]/[hair]~[body]", "head~[head]/[hair]/[body]~[head]", "wash my body~[face]/[wash my body]/[body]~[wash my body]", "wash my hair~[wash my body]/[wash my hair]/[hair]~[wash my hair]"]),
    ex("Look and complete", "Nhìn hình và điền từ còn thiếu", ["[head] What's this? It's a ___.~~head", "[hair] This is my ___.~~hair", "[body] What's this? It's a ___.~~body", "[wash my hair] Wash my ___.~~hair", "[wash my body] ___ my body.~~wash"])],
  g1u2l2: [ex("Look and match", "Nhìn hình và nối với từ phù hợp", ["eyes", "nose", "mouth", "face", "hair"].map((w) => `[${w}]~nose/face/hair/eyes/mouth~${w}`)),
    ex("Look and complete the words", "Nhìn hình và viết từ", ["eyes", "nose", "mouth", "face", "fish", "fan", "hair", "head", "body"].map((w) => `[${w}]~~${w}`)),
    circle("[eyes] I have ___ eyes. (to)~big/small~big", "The mouse is ___. (nhỏ)~big/small~small", "[eyes] ___ They are eyes.~What is this?/What are these?~What are these?", "[nose] ___ a nose.~It's/They are~It's")],
  g1u2l3: [ex("One or two?", "Viết dạng số ít hoặc số nhiều", ["[ears] (an ear)~~ears", "[foot] (two feet)~~a foot", "[arms] (an arm)~~arms", "[hands] (a hand)~~hands"]),
    circle("I have ___ nose.~a/an~a", "I have two ___.~ear/ears~ears", "These ___ my arms.~is/are~are", "This ___ my head.~is/are~is", "I have two ___.~foot/feet~feet", "It's ___ ear.~a/an~an", "I go on ___.~foot/feet~foot"),
    order("What are these", "They are ears", "I have two arms", "This is my head", "These are my feet")],
  g1u2l4: [look("legs, run, jump, long, short", "[legs]~~legs", "[run]~~run", "[jump]~~jump", "[long]~~long", "[short hair]~~short"),
    ex("Complete the sentences", "Điền từ: run – jump – legs – long – short", ["I have two ___.~~legs", "[run] I can ___.~~run", "[jump] I can ___.~~jump", "[long] I have ___ hair.~~long", "[short hair] I have ___ hair.~~short"], { box: "run – jump – legs – long – short" }),
    order("I can run", "I can jump", "I have two legs", "I have long hair")],
  g1u3l1: [look("family, mother, father", "[family]~~family", "[mother]~~mother", "[father]~~father"), order("This is my mother", "This is my father")],
  g1u3l2: [circle("[grandmother] This is my ___.~grandmother/grandfather~grandmother", "[grandfather] This is my ___.~grandmother/grandfather~grandfather"), order("This is my grandfather")],
  g1u3l3: [circle("[brother] ___ is my brother.~He/She~He", "[sister] ___ is my sister.~He/She~She"), order("She is my sister", "He is my brother")],
  g1u3l4: [read("This is Nam. He is tall. This is Lan. She is short.", "Who is tall?~Nam/Lan~Nam", "Who is short?~Nam/Lan~Lan"), order("He is a tall boy", "She is a short girl")],
};
for (const u of units.slice(1, 3)) hw[`g1u${u.n}l5`] = [1, 2, 3, 4].map((l) => hw[`g1u${u.n}l${l}`][0]);
// Bổ sung cho đủ 5 bài mỗi lesson, tạo từ từ vựng và mẫu câu
const opts = (list, i) => [0, 1, 2].map((k) => list[(i + k) % list.length]).sort().join("/");
for (const u of units) for (const l of u.lessons) {
  const names = l.words.map((w) => w.word), pics = names.filter(has), ss = l.sentences.slice(0, 5);
  const last = ss.map((s) => s.split(" ").pop());
  const made = [
    pics.length > 2 && ex("Look and circle", "Nhìn hình và khoanh từ đúng", pics.slice(0, 5).map((w, i) => `[${w}]~${opts(pics, i)}~${w}`)),
    ex("Listen and choose", "Bấm Nghe rồi chọn từ con nghe được", names.slice(0, 5).map((w, i) => `[say:${w}]~${opts(names, i)}~${w}`)),
    ex("Match the meaning", "Chọn từ đúng nghĩa", l.words.slice(0, 5).map((w, i) => `${w.vi}~${opts(names, i)}~${w.word}`)),
    fill(last.join(", "), ...ss.map((s) => `${s.split(" ").slice(0, -1).join(" ")} ___~~${s.split(" ").pop()}`)),
    order(...ss),
    look(names.join(", "), ...l.words.slice(0, 5).map((w) => (has(w.word) ? `[${w.word}]~~${w.word}` : `${w.vi}~~${w.word}`))),
  ].filter(Boolean);
  const own = hw[l.id] || [];
  hw[l.id] = [...own, ...made.filter((m) => !own.some((o) => o.title === m.title))].slice(0, 5);
}
export default hw;
