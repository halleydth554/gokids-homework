// Giọng đọc dùng chung: ưu tiên Microsoft Zira (có sẵn trên Windows).
// Máy không có Zira sẽ dùng giọng tiếng Anh (Mỹ) mặc định.
speechSynthesis.getVoices(); // gọi sớm để trình duyệt tải danh sách giọng

export const speak = (lines, rate = 0.8) => {
  speechSynthesis.cancel();
  const zira = speechSynthesis.getVoices().find((v) => /zira/i.test(v.name));
  [].concat(lines).forEach((t) => {
    const u = new SpeechSynthesisUtterance(t.replace(/_+/g, "…"));
    u.lang = "en-US";
    if (zira) u.voice = zira;
    u.rate = rate;
    speechSynthesis.speak(u);
  });
};
