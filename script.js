// ===== 画面の文字（言語ごと）=====
// このファイル（script.js）は担当者を決めて、その人だけが変更します。
const ui = {
  ja:   { title: "くらしの相談チャット", hello: "こんにちは。下のボタンを押すか、知りたいことを入力してください。", placeholder: "例：ごみ", send: "送信", notFound: "ごめんなさい、その質問の答えはまだありません。下のボタンから選んでください。", more: "くわしく見る", note: "このアプリは学生の作品です。正確な情報は公式窓口で確認してください。" },
  easy: { title: "くらしの そうだん チャット", hello: "こんにちは。したの ボタンを おすか、しりたい ことを かいて ください。", placeholder: "れい：ごみ", send: "おくる", notFound: "ごめんなさい。その こたえは まだ ありません。したの ボタンから えらんで ください。", more: "くわしく みる", note: "この アプリは がくせいが つくりました。ただしい じょうほうは やくしょなどで たしかめて ください。" },
  en:   { title: "Daily Life Help Chat", hello: "Hello! Tap a button below or type your question.", placeholder: "e.g. garbage", send: "Send", notFound: "Sorry, we don't have an answer for that yet. Please choose a button below.", more: "Learn more", note: "This app was made by students. Please check official offices for accurate information." },
  zh:   { title: "生活咨询聊天", hello: "您好！请点击下面的按钮，或输入您想了解的内容。", placeholder: "例：垃圾", send: "发送", notFound: "抱歉，暂时没有这个问题的答案。请从下面的按钮中选择。", more: "了解更多", note: "本应用由学生制作。准确信息请向官方窗口确认。" },
  vi:   { title: "Trò chuyện hỗ trợ đời sống", hello: "Xin chào! Hãy chọn nút bên dưới hoặc nhập câu hỏi.", placeholder: "VD: rác", send: "Gửi", notFound: "Xin lỗi, chưa có câu trả lời cho câu hỏi này. Hãy chọn nút bên dưới.", more: "Xem thêm", note: "Ứng dụng do học sinh làm. Hãy xác nhận thông tin chính xác tại cơ quan chính thức." }
};

// ===== 質問と答えのデータは data フォルダの各ファイル（1人1ファイル）にあります =====
const faq = FAQ;

// ===== 動き =====
let lang = "ja";
const chat = document.getElementById("chat");

function say(text, who, link) {
  const div = document.createElement("div");
  div.className = "msg " + who;
  div.textContent = text;
  if (link) {
    const a = document.createElement("a");
    a.href = link; a.target = "_blank"; a.rel = "noopener";
    a.textContent = "▶ " + ui[lang].more;
    div.appendChild(document.createElement("br"));
    div.appendChild(a);
  }
  chat.appendChild(div);
  div.scrollIntoView({ behavior: "smooth", block: "end" });
}

function answer(item) {
  say(item.q[lang], "user");
  say(item.a[lang], "bot", item.link);
}

function render() {
  const t = ui[lang];
  document.documentElement.lang = lang === "easy" ? "ja" : lang;
  document.getElementById("title").textContent = t.title;
  document.title = t.title;
  document.getElementById("q").placeholder = t.placeholder;
  document.getElementById("send").textContent = t.send;
  document.getElementById("note").textContent = t.note;
  const box = document.getElementById("faq");
  box.innerHTML = "";
  faq.forEach(item => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = item.q[lang];
    b.onclick = () => answer(item);
    box.appendChild(b);
  });
  chat.innerHTML = "";
  say(t.hello, "bot");
}

document.getElementById("lang").onchange = e => { lang = e.target.value; render(); };

document.getElementById("ask").onsubmit = e => {
  e.preventDefault();
  const input = document.getElementById("q");
  const text = input.value.trim().toLowerCase();
  if (!text) return;
  const hit = faq.find(item =>
    item.keys.some(k => text.includes(k.toLowerCase())) ||
    Object.values(item.q).some(q => q.toLowerCase().includes(text))
  );
  say(input.value, "user");
  if (hit) say(hit.a[lang], "bot", hit.link);
  else say(ui[lang].notFound, "bot");
  input.value = "";
};

render();
