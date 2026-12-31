import { units } from "./lessons";
// Chép theo docs. Unit 1–2: lesson không có ở đây thì không có Speaking.
const S = (title, hint, text) => ({ title, hint, lines: text.trim().split("\n") });
const speaking = {
g1u1l1: S("My Self-introduction", "Quay 1 video giới thiệu về bản thân với bài mẫu ở dưới. Lưu ý: học thuộc, không nhìn tài liệu.", `
Hello, everyone!
My name is Anna.
I am 7 years old.
I am happy today!
I smile and clap my hands.
Nice to meet you!
Goodbye!`),
g1u1l2: S("Excited or Sad? – Video", "Quay một video ngắn 30–60 giây. Nói các câu bên dưới, làm mặt hào hứng, mặt buồn và nhảy bật cao. Cố gắng không nhìn tài liệu.", `
Hello, everyone!
My name is ______.
I have many feelings.
I feel excited.
I can jump up high.
I feel sad.
I have a ball.
B is for Ball and Balloon.
Goodbye!`),
g1u1l3: S("Listen and speak – My feelings video", "Quay một video ngắn trả lời các câu hỏi bên dưới. Học sinh tự đọc câu hỏi và trả lời.", `
What is your name?
My name is __________.
How do you feel today?
I feel __________.
What do you do when you are sad?
______________________________.
What do you do when you are angry?
______________________________.`),
g1u1l4: S("My Feelings Challenge – Video", "Quay một video ngắn khoảng 1–2 phút. Học sinh nói các câu bên dưới, đồng thời thực hiện biểu cảm và hành động tương ứng. Cố gắng không nhìn tài liệu.", `
I feel happy. I smile when I am happy.
I feel excited. I jump up high when I am excited.
I feel sad. I cry when I am sad.
I feel angry. I stomp my feet when I am angry.
I feel tired. I go to sleep when I am tired.`),
g1u1l5: S("Quay video theo nội dung trong ảnh", "Ví dụ:", `
Hello everyone, my name is _____.
I’m ______ years old.
I feel _____ today.
I have many feelings.
I go to sleep when I am tired.
I stomp my feet when I am angry.
I cry when I am sad.
I smile and clap my hands when I am happy.
I jump up high when I am excited.`),
g1u2l2: S("Speaking – My Great Face", "Video homework · 30–60 giây. Phụ huynh có thể hỏi thêm: What's this? (chỉ vào mũi) → It's a nose. What are these? (chỉ vào mắt) → They are eyes.", `
Hello, everyone!
My name is Cherry.
This is my face.
I have two eyes.
I have a nose.
I have a mouth.
This is my hair.
I love my face!
Thank you. Goodbye!`),
g1u2l4: S("My Superpowers – Speaking Challenge", "Quay video 20–30 giây và giới thiệu:", `
Hello! My name is ______.
I have two legs.
I can run.
I can jump.
I have ______ hair.
Goodbye!`),
g1u2l5: S("Quay video theo tranh", "Mẫu:", `
I have one head. I can wear a hat.
I have two eyes. I can see my friends.
I have two ears. I can hear the birds.
I have one nose. I can smell the flowers.
I have one mouth. I can taste the ice cream.
I have two hands. I can clap to music.
I have ten fingers. I can feel my teddy bear.
I have two legs. I can run and jump.
I have ten toes. I can wiggle them.`),
};
for (const u of units.slice(2)) for (const l of u.lessons) speaking[l.id] = S("Speaking", "Đọc to các câu này, cố gắng không nhìn:", l.sentences.slice(0, 4).join("\n"));
// Tranh minh họa cho phần Speaking (tên trùng với hình trong src/images)
speaking.g1u1l1.pics = "happy,smile,clap hands".split(",");
speaking.g1u1l2.pics = "excited,jump up high,sad,ball,balloon".split(",");
speaking.g1u1l3.pics = "happy,sad,cry,angry".split(",");
speaking.g1u1l4.pics = "happy,excited,sad,angry,tired".split(",");
speaking.g1u1l5.pics = "happy,clap hands,excited,jump up high,sad,cry,angry,stomp feet,tired,go to sleep".split(",");
speaking.g1u2l2.pics = "face,eyes,nose,mouth,hair".split(",");
speaking.g1u2l4.pics = "legs,run,jump,long,short hair".split(",");
// Unit 3 – Lesson 1: bài nói dài hơn
speaking.g1u3l1 = S("My Family – Video", "Quay một video ngắn giới thiệu bản thân và gia đình, đọc theo bài mẫu bên dưới. Cố gắng không nhìn tài liệu.", `
Hello, everyone!
My name is ______.
I am ______ years old.
I feel happy today.
I smile when I am happy.
This is my family.
This is my father.
This is my mother.
They are my parents.
I love my family.
Thank you. Goodbye!`);
speaking.g1u3l1.pics = "happy,smile,family,father,mother,parents".split(",");
// Unit 3 – Lesson 2: bài nói dài hơn
speaking.g1u3l2 = S("My Grandparents – Video", "Quay một video ngắn giới thiệu ông bà, đọc theo bài mẫu bên dưới. Con có thể cầm ảnh ông bà và chỉ vào khi nói. Cố gắng không nhìn tài liệu.", `
Hello, everyone!
My name is ______.
This is my grandmother.
She is old.
This is my grandfather.
He is old, too.
I am young.
We like jam.
Yummy, yummy!
I love my grandparents.
Thank you. Goodbye!`);
speaking.g1u3l2.pics = "grandmother,grandfather".split(",");
export default speaking;
