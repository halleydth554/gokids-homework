// Thêm bài: [tên, "từ|nghĩa; ...", ["câu mẫu", ...]]. Lesson 5 (ôn tập) tự tạo từ 4 bài đầu.
const data = [
 ["Feelings", [
  ["Happy Day", "happy|vui vẻ;smile|cười;clap hands|vỗ tay;hello|xin chào", ["I am happy", "I clap my hands"]],
  ["Excited or Sad?", "excited|hào hứng;sad|buồn;jump up high|nhảy bật cao;ball|quả bóng", ["I feel excited", "I can jump up high"]],
  ["Cry or Stomp?", "cry|khóc;angry|tức giận;stomp feet|giậm chân;cat|con mèo", ["I cry when I am sad", "I stomp my feet"]],
  ["Sleepy Time", "tired|mệt;go to sleep|đi ngủ;duck|con vịt;dog|con chó", ["I feel tired", "I have a dog"]]]],
 ["Body", [
  ["My Body", "body|cơ thể;head|cái đầu;hair|tóc;egg|quả trứng", ["This is my head", "I have hair"]],
  ["My Face", "eyes|mắt;mouth|miệng;nose|mũi;fish|con cá", ["I have two eyes", "This is my face"]],
  ["Ears, Arms and Feet", "ears|tai;arms|cánh tay;feet|bàn chân;goat|con dê", ["These are my ears", "I have two arms"]],
  ["I Can Run", "legs|chân;run|chạy;jump|nhảy;hat|cái mũ", ["I can run", "I have long hair"]]]],
 ["My Family", [
  ["My Family", "family|gia đình;mother|mẹ;father|bố;parents|bố mẹ", ["This is my mother", "This is my father"]],
  ["Grandparents", "grandmother|bà;grandfather|ông;young|trẻ;jam|mứt", ["This is my grandmother", "She is old"]],
  ["Brother and Sister", "brother|anh em trai;sister|chị em gái;baby|em bé;key|chìa khóa", ["She is my sister", "He is my brother"]],
  ["Tall or Short?", "tall|cao;short|thấp;lion|sư tử;lemon|quả chanh", ["He is tall", "She is short"]]]],
 ["Colors and Shapes", [
  ["Colors and Shapes","red|màu đỏ;orange|màu cam;yellow|màu vàng;circle|hình tròn;square|hình vuông",["It is red","What color is it"]],
  ["More Colors","green|xanh lá;blue|xanh dương;purple|màu tím;pink|màu hồng",["It is green","Is it blue"]],
  ["Black, White and Circles","black|màu đen;white|màu trắng;circle|hình tròn;birthday cake|bánh sinh nhật",["It is a circle","What shape is it"]],
  ["Color and Shape","square|hình vuông;triangle|hình tam giác;rectangle|hình chữ nhật;star|ngôi sao",["It is a blue square","Is it a triangle"]]]],
 ["My Classroom", [
  ["Pen and Pencil","pen|bút mực;pencil|bút chì;classroom|lớp học;pick up|nhặt lên;put down|đặt xuống",["This is my pen","Is it a pencil"]],
  ["Desk and Chair","desk|bàn học;chair|cái ghế;computer|máy tính",["I have a desk","I sit on the chair"]],
  ["Eraser, Ruler and Scissors","eraser|cục tẩy;ruler|cây thước;scissors|cái kéo",["I have a ruler","Do you have scissors"]],
  ["Books and Crayons","book|quyển sách;paper|giấy;crayon|bút màu",["I have three books","Open your book"]]]],
 ["My Toys", [
  ["Ball and Kite","ball|quả bóng;toys|đồ chơi;kite|cánh diều",["I can fly a kite","It is a big ball"]],
  ["Bike, Truck, Car and Train","bike|xe đạp;truck|xe tải;car|xe ô tô;train|tàu hỏa",["I like to play with a car","It is a train"]],
  ["Robot, Doll and Teddy Bear","robot|người máy;doll|búp bê;teddy bear|gấu bông",["The doll is white","I like my robot"]],
  ["Puzzles and Tops","top|con quay;puzzle|xếp hình;toys|đồ chơi",["I like to do puzzles","I have six toys"]]]],
 ["Animals", [
  ["Farm Animals","cow|con bò;horse|con ngựa;chicken|con gà",["It is a cow","Horses run fast"]],
  ["Pig, Goat and Sheep","pig|con heo;goat|con dê;sheep|con cừu",["I like pigs","The pig is big"]],
  ["Monkey, Elephant and Bear","monkey|con khỉ;elephant|con voi;bear|con gấu;climb|leo trèo",["Monkeys can climb trees","It is a brown bear"]],
  ["Snake, Lion, Crocodile and Fish","snake|con rắn;lion|sư tử;crocodile|cá sấu;fish|con cá;swim|bơi",["Fish can swim","Lions run fast"]]]],
 ["Weather", [
  ["Sunny Day","sunny|có nắng;wear a hat|đội mũ;eat ice cream|ăn kem",["It is sunny","I wear a hat"]],
  ["Rainy Day","rainy|có mưa;wear a raincoat|mặc áo mưa;use an umbrella|dùng ô",["It is rainy","I like sunny weather"]],
  ["Windy and Snowy","windy|có gió;snowy|có tuyết;stay home|ở nhà",["It is windy","We stay home"]],
  ["Hot, Cold, Dry and Wet","hot|nóng;cold|lạnh;dry|khô;wet|ướt",["It is hot","It is wet outside"]]]],
 ["My Home", [
  ["My House","house|ngôi nhà;window|cửa sổ;door|cửa ra vào;garden|khu vườn;roof|mái nhà",["I live in a house","The roof is red"]],
  ["Living Room","sofa|ghế sofa;watch TV|xem tivi;living room|phòng khách",["The sofa is in the living room","I watch TV"]],
  ["Bedroom and Kitchen","bed|cái giường;lamp|cái đèn;bedroom|phòng ngủ;kitchen|phòng bếp",["I sleep in the bedroom","We cook in the kitchen"]],
  ["Bathroom and Dining Room","bathroom|phòng tắm;cook|nấu ăn;eat|ăn;dining room|phòng ăn",["Is there a lamp","I eat in the dining room"]]]],
 ["Cool Clothes", [
  ["Dress, Skirt and T-shirt","clothes|quần áo;dress|váy liền;skirt|chân váy;T-shirt|áo thun",["I wear a red T-shirt","My skirt is red"]],
  ["Shoes, Socks, Sandals and Boots","shoes|giày;socks|tất;sandals|dép quai hậu;boots|ủng",["These are my shoes","I wear a pair of boots"]],
  ["Sweater and Coat","sweater|áo len;coat|áo khoác;put on|mặc vào;take off|cởi ra",["I put on my coat","I take off my sweater"]],
  ["Hat, Trousers and Shorts","hat|cái mũ;trousers|quần dài;shorts|quần đùi",["I wear blue shorts","I wear white trousers"]]]],
];
export const units = data.map(([title, list], u) => {
  const ls = list.map(([t, v, sentences], l) => ({ id: `g1u${u + 1}l${l + 1}`, title: t, sentences,
    words: v.split(";").map((x) => { const [word, vi] = x.split("|"); return { word, vi }; }) }));
  ls.push({ id: `g1u${u + 1}l5`, title: "Review", words: ls.flatMap((l) => l.words), sentences: ls.flatMap((l) => l.sentences) });
  return { n: u + 1, title, lessons: ls };
});
