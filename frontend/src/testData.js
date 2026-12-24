// Danh sách bài test. Muốn thêm bài: chép một khối { ... } rồi sửa. Cú pháp câu hỏi giống homework.js
//  id:     mã riêng, không trùng, chỉ gồm chữ thường, số, dấu _  (đã có học sinh làm thì đừng đổi)
//  lesson: test nằm trong Homework của bài này; lớp được mở tới bài này thì mới làm được
export default [
  {
    id: "u1_u2",
    title: "Test Unit 1 & 2",
    lesson: "g1u2l5",
    hint: "Câu 1–10: Unit 1. Câu 11–30: Unit 2. Làm hết 30 câu rồi bấm Nộp bài.",
    items: [
      // Unit 1
      "[happy] I feel ___.~sad/happy/angry~happy",
      "[sad] I feel ___.~sad/excited/tired~sad",
      "[angry] I feel ___.~happy/tired/angry~angry",
      "[tired] I feel ___.~tired/excited/happy~tired",
      "[say:excited]~sad/angry/excited~excited",
      "[jump up high] ___~clap hands/jump up high/stomp feet~jump up high",
      "What do you do when you are sad?~I smile./I cry./I go to sleep.~I cry.",
      "What do you do when you are angry?~I stomp my feet./I clap my hands./I smile.~I stomp my feet.",
      "[hug] Viết từ tiếng Anh~~hug",
      ">How do you feel",
      // Unit 2
      "[hair] This is my ___.~head/hair/body~hair",
      "[head] What's this? It's a ___.~head/body/nose~head",
      "[nose] What's this?~It's a mouth./It's a face./It's a nose.~It's a nose.",
      "[eyes] What are these?~They are eyes./They are ears./It's a nose.~They are eyes.",
      "[mouth] Viết từ tiếng Anh~~mouth",
      "[ears] Chọn từ đúng~eyes/ears/arms~ears",
      "[arms] I have two ___.~legs/feet/arms~arms",
      "[say:feet]~feet/face/fish~feet",
      "One foot, two ___.~foots/feet/feets~feet",
      "I have ___ nose.~a/an~a",
      "These ___ my arms.~is/are~are",
      "[wash my face] ___~wash my hair/wash my body/wash my face~wash my face",
      "[go on foot] I ___.~go on foot/go to sleep/clap hands~go on foot",
      "[run] I can ___.~~run",
      "[jump] I can ___.~~jump",
      "[long] I have ___ hair.~short/long/small~long",
      "[big] Chọn từ đúng~big/small/short~big",
      "[say:legs]~ears/eyes/legs~legs",
      ">This is my head",
      ">I have two legs",
    ],
  },
];
