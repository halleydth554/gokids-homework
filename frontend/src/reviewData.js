import { units } from "./lessons";
// v: từ|IPA|nghĩa|ví dụ|dịch   g: [công thức, giải thích, "ví dụ (dịch)|..."]   p: chữ|từ|từ
const L = (p, v, ...g) => ({ p, v: v.trim().split("\n").map((x) => x.split("|")), g });
const data = {
g1u1l1: L("Aa|Apple|Ant", `
feelings|ˈfiː.lɪŋz|cảm xúc|I have many feelings.|Tôi có nhiều cảm xúc.
happy|ˈhæp.i|vui vẻ|She is happy.|Cô ấy hạnh phúc.
smile|smaɪl|cười|I smile.|Tôi cười.
clap hands|klæp hændz|vỗ tay|I clap my hands.|Tôi vỗ tay.`,
["How are you? → I'm good.", "Dùng để chào và hỏi thăm sức khỏe.", "Hello, my name is John. (Xin chào, mình tên John.)|What is your name? (Bạn tên gì?)|I'm good, too. (Mình cũng khỏe.)"]),
g1u1l2: L("Bb|Balloon|Ball", `
excited|ɪkˈsaɪ.tɪd|hào hứng|He is excited.|Anh ấy hào hứng.
sad|sæd|buồn|She is sad.|Cô ấy buồn.
jump up high|dʒʌmp ʌp haɪ|nhảy bật cao|I can jump up high.|Tôi có thể nhảy bật cao.
many|ˈmen.i|nhiều|I have many feelings.|Tôi có nhiều cảm xúc.
have|hæv|có|I have a ball.|Tôi có một quả bóng.`,
["How do you feel? → I feel ___.", "Hỏi bạn cảm thấy thế nào.", "I feel excited. (Tôi thấy hào hứng.)|I feel sad. (Tôi thấy buồn.)"]),
g1u1l3: L("Cc|Cup|Cat", `
cry|kraɪ|khóc|I cry when I am sad.|Tôi khóc khi buồn.
angry|ˈæŋ.ɡri|tức giận|I am angry.|Tôi tức giận.
stomp feet|stɒmp fiːt|giậm chân|I stomp my feet.|Tôi giậm chân.`,
["What do you do when you are ___? → I ___ when I am ___.", "Hỏi bạn làm gì khi có một cảm xúc. Điền hành động trước, cảm xúc sau.", "I cry when I am sad. (Tôi khóc khi buồn.)|I stomp my feet when I am angry. (Tôi giậm chân khi giận.)"]),
g1u1l4: L("Dd|Duck|Dog", `
tired|ˈtaɪ.əd|mệt mỏi|She is tired.|Cô ấy mệt.
feelings|ˈfiː.lɪŋz|cảm xúc|I have many feelings.|Tôi có nhiều cảm xúc.
go to sleep|ɡəʊ tə sliːp|đi ngủ|I go to sleep.|Tôi đi ngủ.`,
["How do you feel? → I feel ___.", "Hỏi và nói về cảm xúc.", "I feel tired. (Tôi thấy mệt.)"],
["What do you do when you are ___? → I ___ when I am ___.", "Cảm xúc trong câu trả lời giống trong câu hỏi.", "I smile when I am happy. (Tôi cười khi vui.)"]),
g1u2l1: L("Ee|Egg|Elephant", `
body|ˈbɒd.i|cơ thể|This is my body.|Đây là cơ thể tôi.
head|hed|cái đầu|I have a head.|Tôi có một cái đầu.
hair|heə|tóc|I have hair.|Tôi có tóc.
wash my hair|wɒʃ maɪ heə|gội đầu|I can wash my hair.|Tôi có thể gội đầu.
wash my body|wɒʃ maɪ ˈbɒd.i|tắm rửa|I can wash my body.|Tôi có thể tắm rửa.`,
["What's this? → It's a ___. / It's ___.", "Danh từ đếm được số ít thêm a; không đếm được (hair) thì không thêm.", "It's a head. (Đó là cái đầu.)|It's hair. (Đó là tóc.)"],
["This is my ___.", "Giới thiệu bộ phận cơ thể của mình.", "This is my head. (Đây là đầu của tôi.)"]),
g1u2l2: L("Ff|Fan|Fish", `
eyes|aɪz|mắt|I have two eyes.|Tôi có hai mắt.
mouth|maʊθ|miệng|I have a mouth.|Tôi có một cái miệng.
wash my face|wɒʃ maɪ feɪs|rửa mặt|I can wash my face.|Tôi có thể rửa mặt.
nose|nəʊz|mũi|I have a nose.|Tôi có một cái mũi.
face|feɪs|gương mặt|I have a face.|Tôi có một gương mặt.
great|ɡreɪt|tuyệt vời|My great body.|Cơ thể tuyệt vời của tôi.
small|smɔːl|nhỏ|I have a small nose.|Tôi có cái mũi nhỏ.
big|bɪɡ|to|I have big eyes.|Tôi có đôi mắt to.`,
["What are these? → They are ___.", "Hỏi về từ 2 vật trở lên. They are = They're.", "They are my eyes. (Đó là đôi mắt của tôi.)"],
["I have a ___. / I have ___s.", "1 cái dùng a; từ 2 cái trở lên dùng số nhiều.", "I have a nose. (Tôi có một cái mũi.)|I have two hands. (Tôi có hai bàn tay.)"]),
g1u2l3: L("Gg|Goat|Goose", `
ears|ɪəz|tai|They are ears.|Đó là đôi tai.
feet|fiːt|bàn chân|They are feet.|Đó là đôi bàn chân.
go on foot|ɡəʊ ɒn fʊt|đi bộ|I go on foot.|Tôi đi bộ.
arms|ɑːmz|cánh tay|I have two arms.|Tôi có hai cánh tay.`,
["What's this? → It's a/an ___. | What are these? → They're ___.", "Số ít hỏi this, số nhiều hỏi these.", "It's an ear. (Đó là một cái tai.)|They're ears. (Đó là đôi tai.)"],
["This is my ___. / These are my ___.", "This is cho số ít, These are cho số nhiều. Chú ý: foot → feet.", "This is my nose. (Đây là mũi tôi.)|These are my feet. (Đây là đôi chân tôi.)"]),
g1u2l4: L("Hh|Hen|Hat", `
legs|leɡz|cẳng chân|I have two legs.|Tôi có hai cẳng chân.
run|rʌn|chạy|I can run.|Tôi có thể chạy.
long|lɒŋ|dài|I have long hair.|Tôi có tóc dài.
jump|dʒʌmp|nhảy bật lên|He can jump.|Anh ấy có thể nhảy.
short|ʃɔːt|ngắn, thấp|I have short hair.|Tôi có tóc ngắn.`,
["I can + V", "Nói việc mình làm được. V là động từ nguyên mẫu.", "I can jump. (Tôi có thể nhảy.)|I can run. (Tôi có thể chạy.)"]),
g1u3l1: L("Ii|Igloo|Ink", `
family|ˈfæm.əl.i|gia đình|This is a family.|Đây là một gia đình.
parents|ˈpeə.rənts|bố mẹ|They are parents.|Họ là bố mẹ.
mother|ˈmʌð.ər|mẹ|She is a mother.|Cô ấy là một người mẹ.
father|ˈfɑː.ðər|bố|He is a father.|Chú ấy là một người bố.`,
["Who's this? → This is my ___.", "Hỏi và giới thiệu người trong nhà.", "This is my mother. (Đây là mẹ tôi.)"]),
g1u3l2: L("Jj|Jam|Jump", `
old|əʊld|già|She is old.|Bà ấy già.
young|jʌŋ|trẻ|He is young.|Cậu ấy trẻ.
grandmother|ˈɡræn.mʌð.ər|bà|She is a grandmother.|Bà ấy là bà.
grandfather|ˈɡræn.fɑː.ðər|ông|He is a grandfather.|Ông ấy là ông.`,
["Who's this? → This is my ___.", "Giới thiệu ông bà.", "This is my grandfather. (Đây là ông tôi.)"]),
g1u3l3: L("Kk|Kite|Key", `
brother|ˈbrʌð.ər|anh, em trai|He is a brother.|Cậu ấy là anh/em trai.
sister|ˈsɪs.tər|chị, em gái|She is a sister.|Cô ấy là chị/em gái.
baby|ˈbeɪ.bi|em bé|This is a baby.|Đây là em bé.
play with toys|pleɪ wɪð tɔɪz|chơi đồ chơi|I like to play with toys.|Tôi thích chơi đồ chơi.`,
["Who's this? → She / He is my ___.", "She cho nữ, He cho nam.", "She is my sister. (Đó là chị/em gái tôi.)|He is my brother. (Đó là anh/em trai tôi.)"]),
g1u3l4: L("Ll|Lion|Lemon", `
tall|tɔːl|cao|He is tall.|Anh ấy cao.
short|ʃɔːt|thấp|She is short.|Cô ấy thấp.
boy|bɔɪ|cậu bé|The boy is short.|Cậu bé thấp.
girl|ɡɜːl|cô bé|The girl is tall.|Cô bé cao.
a tall boy|ə tɔːl bɔɪ|một cậu bé cao|He is a tall boy.|Cậu ấy là một cậu bé cao.
a short girl|ə ʃɔːt ɡɜːl|một cô bé thấp|She is a short girl.|Cô ấy là một cô bé thấp.`,
["He / She is + tính từ", "Tả một người cao hay thấp.", "He is tall. (Anh ấy cao.)|She is short. (Cô ấy thấp.)"]),
};
const PH = "Mm Monkey Moon,Nn Net Nose,Oo Octopus Otter,Pp Panda Pie,Qq Queen Quiet,Rr Rabbit Ring,Ss Sun Snake,Tt Ten Taxi,Uu Umbrella Under,Van Violin,Ww Watermelon Water,Uu Umbrella Under,Xx X-ray Xylophone,Yy Yacht Yoyo,Xx X-ray Xylophone,Zz Zoo Zebra,am ram jam,an man fan,an pan can,am dam ham,ad dad pad,ap map tap,ag bag rag,at bat rat,e web vet,et jet net,en hen pen,ed bed red".split(",");
let n = 0;
for (const u of units.slice(3)) for (const l of u.lessons.slice(0, 4)) {
  let [a, b, c] = PH[n++].split(" ");
  if (!c) [a, b, c] = ["Vv", a, b];
  data[l.id] = { v: l.words.map((w) => [w.word, "", w.vi]), g: [["Mẫu câu", "", l.sentences.join("|")]], p: `${a}|${b}|${c}` };
}
for (const u of units) {
  const four = [1, 2, 3, 4].map((l) => data[`g1u${u.n}l${l}`]);
  data[`g1u${u.n}l5`] = { v: [...new Map(four.flatMap((x) => x.v).map((w) => [w[0], w])).values()], g: four.flatMap((x) => x.g), p: four.map((x) => x.p).join(";") };
}
export default data;

// Từ vựng riêng của bài Review và phần bổ sung theo docs
const rows = (t) => t.trim().split("\n").map((x) => x.split("|"));
data.g1u1l5.v = [...rows(`
hurt|hɜːt|bị đau; làm đau|My arm hurts.|Tay tôi bị đau.
hug|hʌɡ|ôm|I hug my friend.|Tôi ôm bạn.
sorry|ˈsɒr.i|xin lỗi|I am sorry.|Tôi xin lỗi.`), ...data.g1u1l5.v];
data.g1u2l5.v = [...rows(`
hurt|hɜːt|bị đau; làm đau|My arm hurts.|Tay tôi bị đau.
hear the birds|hɪər ðə bɜːdz|nghe tiếng chim|I hear the birds.|Tôi nghe tiếng chim.
smell|smel|ngửi|I smell with my nose.|Tôi ngửi bằng mũi.
flower|ˈflaʊ.ər|bông hoa|It is a flower.|Đó là bông hoa.
taste ice cream|teɪst aɪs kriːm|nếm kem|I taste ice cream.|Tôi nếm kem.
clap to music|klæp tə ˈmjuː.zɪk|vỗ tay theo nhạc|I clap to music.|Tôi vỗ tay theo nhạc.
toe / toes|təʊz|ngón chân|I have ten toes.|Tôi có mười ngón chân.
wiggle|ˈwɪɡ.əl|ngó ngoáy|I wiggle my toes.|Tôi ngó ngoáy ngón chân.
finger / fingers|ˈfɪŋ.ɡər|ngón tay|I have ten fingers.|Tôi có mười ngón tay.`), ...data.g1u2l5.v];
data.g1u2l4.v.push(...rows(`
he|hiː|anh ấy|He can jump.|Anh ấy có thể nhảy.
can|kæn|có thể|I can run.|Tôi có thể chạy.
see|siː|nhìn thấy|I can see.|Tôi có thể nhìn thấy.`));
data.g1u2l4.g.push(["Verb (động từ)", "Các động từ đi sau I can.", "I can wash my hair.|I can wash my body.|I can walk. (đi bộ)|I can go on foot.|I can wash my face."]);
