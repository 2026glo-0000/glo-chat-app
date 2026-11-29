// ===== 画面の文字（言語ごと）=====
// このファイル（script.js）は担当者を決めて、その人だけが変更します。
// note: は画面の一番下の注意書きです。変えるときは5つの言語すべてを変えます。
const ui = {
  ja:   { title: "くらしの相談チャット", hello: "こんにちは。下のボタンを押すか、知りたいことを入力してください。", placeholder: "例：ごみ", send: "送信", notFound: "ごめんなさい、その質問の答えはまだありません。下のボタンから選んでください。", more: "くわしく見る", note: "このアプリは高校生が授業で作成しました（2026年12月時点の情報）。正確な情報は、必ず公式の窓口で確認してください。", pick: "知りたい分野を選んでください", back: "← 分野にもどる", found: "近い質問が見つかりました。下から選んでください。" },
  easy: { title: "くらしの そうだん チャット", hello: "こんにちは。したの ボタンを おすか、しりたい ことを かいて ください。", placeholder: "れい：ごみ", send: "おくる", notFound: "ごめんなさい。その こたえは まだ ありません。したの ボタンから えらんで ください。", more: "くわしく みる", note: "この アプリは こうこうせいが じゅぎょうで つくりました（2026ねん 12がつの じょうほうです）。ただしい じょうほうは、かならず やくしょなどで たしかめて ください。", pick: "しりたい ことを えらんで ください", back: "← もどる", found: "ちかい しつもんが あります。したから えらんで ください。" },
  en:   { title: "Daily Life Help Chat", hello: "Hello! Tap a button below or type your question.", placeholder: "e.g. garbage", send: "Send", notFound: "Sorry, we don't have an answer for that yet. Please choose a button below.", more: "Learn more", note: "This app was made by high school students in class (information as of December 2026). Always check with official offices for accurate information.", pick: "Choose a topic", back: "← Back to topics", found: "We found some related questions. Please choose one below." },
  zh:   { title: "生活咨询聊天", hello: "您好！请点击下面的按钮，或输入您想了解的内容。", placeholder: "例：垃圾", send: "发送", notFound: "抱歉，暂时没有这个问题的答案。请从下面的按钮中选择。", more: "了解更多", note: "本应用由高中生在课堂上制作（信息截至2026年12月）。准确信息请务必向官方窗口确认。", pick: "请选择想了解的类别", back: "← 返回类别", found: "找到了相关的问题，请从下面选择。" },
  vi:   { title: "Trò chuyện hỗ trợ đời sống", hello: "Xin chào! Hãy chọn nút bên dưới hoặc nhập câu hỏi.", placeholder: "VD: rác", send: "Gửi", notFound: "Xin lỗi, chưa có câu trả lời cho câu hỏi này. Hãy chọn nút bên dưới.", more: "Xem thêm", note: "Ứng dụng này do học sinh trung học làm trong giờ học (thông tin tính đến tháng 12/2026). Hãy luôn xác nhận thông tin chính xác tại cơ quan chính thức.", pick: "Hãy chọn chủ đề", back: "← Quay lại chủ đề", found: "Đã tìm thấy câu hỏi liên quan. Hãy chọn bên dưới." }
};


// ===== 分野（カテゴリ）=====
// 質問データの cat: に、下の名前（life など）を書くと、その分野のボタンの中に入ります。
// 分野を増やしたいときは、script.js の担当の人に頼んで、ここに1行足してもらいます。
const categories = {
  life:      { ja: "くらし（ごみ・住まい）", easy: "くらし（ごみ・すまい）", en: "Daily life", zh: "生活（垃圾・住房）", vi: "Đời sống" },
  health:    { ja: "病院・健康", easy: "びょういん・けんこう", en: "Health & hospitals", zh: "医院・健康", vi: "Y tế & sức khỏe" },
  disaster:  { ja: "防災", easy: "さいがいの とき", en: "Disasters", zh: "防灾", vi: "Thiên tai" },
  transport: { ja: "交通", easy: "でんしゃ・バス", en: "Transportation", zh: "交通", vi: "Giao thông" },
  office:    { ja: "役所の手続き", easy: "やくしょの てつづき", en: "City office procedures", zh: "政府手续", vi: "Thủ tục hành chính" },
  other:     { ja: "その他", easy: "そのほか", en: "Other", zh: "其他", vi: "Khác" }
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

function catOf(item) {
  return categories[item.cat] ? item.cat : "other";
}

// 分野のボタンを並べる（1段目）
function showCategories() {
  const box = document.getElementById("faq");
  box.innerHTML = "";
  const label = document.createElement("p");
  label.className = "faq-label";
  label.textContent = ui[lang].pick;
  box.appendChild(label);
  Object.keys(categories).forEach(key => {
    const items = faq.filter(item => catOf(item) === key);
    if (items.length === 0) return;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "cat";
    b.textContent = categories[key][lang] + "（" + items.length + "）";
    b.onclick = () => showQuestions(categories[key][lang], items);
    box.appendChild(b);
  });
}

// 質問のボタンを並べる（2段目）
function showQuestions(title, items) {
  const box = document.getElementById("faq");
  box.innerHTML = "";
  const label = document.createElement("p");
  label.className = "faq-label";
  label.textContent = title;
  box.appendChild(label);
  items.forEach(item => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = item.q[lang];
    b.onclick = () => answer(item);
    box.appendChild(b);
  });
  const back = document.createElement("button");
  back.type = "button";
  back.className = "back";
  back.textContent = ui[lang].back;
  back.onclick = showCategories;
  box.appendChild(back);
}

function render() {
  const t = ui[lang];
  document.documentElement.lang = lang === "easy" ? "ja" : lang;
  document.getElementById("title").textContent = t.title;
  document.title = t.title;
  document.getElementById("q").placeholder = t.placeholder;
  document.getElementById("send").textContent = t.send;
  document.getElementById("note").textContent = t.note;
  chat.innerHTML = "";
  say(t.hello, "bot");
  showCategories();
}

document.getElementById("lang").onchange = e => { lang = e.target.value; render(); };

// 入力して探す：1つ見つかれば答える／いくつも見つかれば、ボタンで選んでもらう
document.getElementById("ask").onsubmit = e => {
  e.preventDefault();
  const input = document.getElementById("q");
  const text = input.value.trim().toLowerCase();
  if (!text) return;
  const hits = faq.filter(item =>
    item.keys.some(k => text.includes(k.toLowerCase())) ||
    Object.values(item.q).some(q => q.toLowerCase().includes(text))
  );
  say(input.value, "user");
  if (hits.length === 1) say(hits[0].a[lang], "bot", hits[0].link);
  else if (hits.length > 1) { say(ui[lang].found, "bot"); showQuestions(input.value, hits); }
  else say(ui[lang].notFound, "bot");
  input.value = "";
};

render();
