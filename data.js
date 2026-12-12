/* =========================================================
   DỮ LIỆU BÀI HỌC – App "Tiếng Anh của tôi"
   Cô muốn thêm từ mới: chép một dòng { en: ..., vi: ... } trong
   chủ đề, sửa nội dung rồi lưu lại. Nhớ giữ dấu phẩy cuối dòng.
   Cấp độ: A0 (mới bắt đầu) – A1 – A2 – B1
   ========================================================= */

const LEVELS = {
  A0: { name: "Mới bắt đầu", color: "#22a06b" },
  A1: { name: "Sơ cấp",      color: "#1d7afc" },
  A2: { name: "Tiền trung cấp", color: "#8f5be8" },
  B1: { name: "Trung cấp",   color: "#e2711d" }
};

/* ---------- 1. TỪ VỰNG THEO CHỦ ĐỀ ----------
   en: từ tiếng Anh | vi: nghĩa | ex: câu ví dụ | exVi: dịch câu | e: biểu tượng */
const TOPICS = [
  /* ===== A0 ===== */
  { id: "a0-greet", level: "A0", title: "Chào hỏi & giới thiệu", e: "👋", words: [
    { en: "hello", ipa: "/hɛˈloʊ/", vi: "xin chào", e: "👋", ex: "Hello, my name is Diep.", exVi: "Xin chào, tên tôi là Điệp." },
    { en: "goodbye", ipa: "/ɡʊdˈbaɪ/", vi: "tạm biệt", e: "🙋", ex: "Goodbye, see you tomorrow.", exVi: "Tạm biệt, hẹn gặp ngày mai." },
    { en: "name", ipa: "/neɪm/", vi: "tên", e: "🏷️", ex: "What is your name?", exVi: "Bạn tên là gì?" },
    { en: "teacher", ipa: "/ˈtiːtʃər/", vi: "giáo viên", e: "👩‍🏫", ex: "I am a teacher.", exVi: "Tôi là giáo viên." },
    { en: "student", ipa: "/ˈstuːdənt/", vi: "học sinh", e: "🧑‍🎓", ex: "She is a student.", exVi: "Cô ấy là học sinh." },
    { en: "friend", ipa: "/frɛnd/", vi: "bạn bè", e: "🤝", ex: "He is my friend.", exVi: "Anh ấy là bạn tôi." },
    { en: "thank you", ipa: "/θæŋk juː/", vi: "cảm ơn", e: "🙏", ex: "Thank you very much.", exVi: "Cảm ơn rất nhiều." },
    { en: "nice to meet you", ipa: "/naɪs tə miːt juː/", vi: "rất vui được gặp bạn", e: "😊", ex: "Nice to meet you, Mr. Brown.", exVi: "Rất vui được gặp ông, ông Brown." },
    { en: "good morning", ipa: "/ɡʊd ˈmɔːrnɪŋ/", vi: "chào buổi sáng", e: "🌅", ex: "Good morning, class!", exVi: "Chào cả lớp buổi sáng!" },
    { en: "good night", ipa: "/ɡʊd naɪt/", vi: "chúc ngủ ngon", e: "🌙", ex: "Good night, Mom.", exVi: "Chúc mẹ ngủ ngon." },
    { en: "please", ipa: "/pliːz/", vi: "làm ơn, xin mời", e: "🙏", ex: "Please sit down.", exVi: "Mời ngồi." },
    { en: "sorry", ipa: "/ˈsɑːri/", vi: "xin lỗi", e: "😔", ex: "Sorry, I am late.", exVi: "Xin lỗi, tôi đến muộn." },
    { en: "yes", ipa: "/jɛs/", vi: "vâng, có", e: "👍", ex: "Yes, I am a teacher.", exVi: "Vâng, tôi là giáo viên." },
    { en: "no", ipa: "/noʊ/", vi: "không", e: "👎", ex: "No, I am not tired.", exVi: "Không, tôi không mệt." },
    { en: "fine", ipa: "/faɪn/", vi: "khỏe, ổn", e: "🙂", ex: "I am fine, thank you.", exVi: "Tôi khỏe, cảm ơn." }
  ]},
  { id: "a0-family", level: "A0", title: "Gia đình", e: "👨‍👩‍👧", words: [
    { en: "family", ipa: "/ˈfæməli/", vi: "gia đình", e: "👨‍👩‍👧", ex: "I love my family.", exVi: "Tôi yêu gia đình tôi." },
    { en: "mother", ipa: "/ˈmʌðər/", vi: "mẹ", e: "👩", ex: "My mother is kind.", exVi: "Mẹ tôi rất hiền." },
    { en: "father", ipa: "/ˈfɑːðər/", vi: "bố", e: "👨", ex: "My father is a farmer.", exVi: "Bố tôi là nông dân." },
    { en: "son", ipa: "/sʌn/", vi: "con trai", e: "👦", ex: "My son is ten years old.", exVi: "Con trai tôi mười tuổi." },
    { en: "daughter", ipa: "/ˈdɔːtər/", vi: "con gái", e: "👧", ex: "Her daughter likes music.", exVi: "Con gái chị ấy thích âm nhạc." },
    { en: "husband", ipa: "/ˈhʌzbənd/", vi: "chồng", e: "🤵", ex: "My husband cooks dinner.", exVi: "Chồng tôi nấu bữa tối." },
    { en: "sister", ipa: "/ˈsɪstər/", vi: "chị/em gái", e: "👩‍🦰", ex: "I have one sister.", exVi: "Tôi có một chị gái." },
    { en: "brother", ipa: "/ˈbrʌðər/", vi: "anh/em trai", e: "🧑", ex: "My brother lives in Ho Chi Minh City.", exVi: "Anh trai tôi sống ở TP Hồ Chí Minh." },
    { en: "grandmother", ipa: "/ˈɡrænmʌðər/", vi: "bà", e: "👵", ex: "My grandmother is eighty.", exVi: "Bà tôi tám mươi tuổi." },
    { en: "grandfather", ipa: "/ˈɡrænfɑːðər/", vi: "ông", e: "👴", ex: "My grandfather reads the newspaper.", exVi: "Ông tôi đọc báo." },
    { en: "wife", ipa: "/waɪf/", vi: "vợ", e: "👰", ex: "His wife is a nurse.", exVi: "Vợ anh ấy là y tá." },
    { en: "child", ipa: "/tʃaɪld/", vi: "đứa trẻ, con", e: "🧒", ex: "They have one child.", exVi: "Họ có một đứa con." },
    { en: "baby", ipa: "/ˈbeɪbi/", vi: "em bé", e: "👶", ex: "The baby is sleeping.", exVi: "Em bé đang ngủ." },
    { en: "parents", ipa: "/ˈpɛrənts/", vi: "bố mẹ", e: "👪", ex: "I live with my parents.", exVi: "Tôi sống cùng bố mẹ." },
    { en: "cousin", ipa: "/ˈkʌzən/", vi: "anh chị em họ", e: "🧑‍🤝‍🧑", ex: "My cousin lives in Da Nang.", exVi: "Anh họ tôi sống ở Đà Nẵng." }
  ]},
  { id: "a0-school", level: "A0", title: "Ở trường", e: "🏫", words: [
    { en: "school", ipa: "/skuːl/", vi: "trường học", e: "🏫", ex: "My school is big.", exVi: "Trường tôi rộng." },
    { en: "class", ipa: "/klæs/", vi: "lớp học", e: "🧑‍🤝‍🧑", ex: "This class has forty students.", exVi: "Lớp này có bốn mươi học sinh." },
    { en: "book", ipa: "/bʊk/", vi: "quyển sách", e: "📘", ex: "Open your book, please.", exVi: "Mời các em mở sách." },
    { en: "pen", ipa: "/pɛn/", vi: "bút mực", e: "🖊️", ex: "I need a pen.", exVi: "Tôi cần một cây bút." },
    { en: "board", ipa: "/bɔːrd/", vi: "bảng", e: "🧑‍🏫", ex: "Look at the board.", exVi: "Hãy nhìn lên bảng." },
    { en: "desk", ipa: "/dɛsk/", vi: "bàn học", e: "🪑", ex: "The book is on the desk.", exVi: "Quyển sách ở trên bàn." },
    { en: "lesson", ipa: "/ˈlɛsən/", vi: "bài học", e: "📖", ex: "Today's lesson is easy.", exVi: "Bài học hôm nay dễ." },
    { en: "homework", ipa: "/ˈhoʊmwɜːrk/", vi: "bài tập về nhà", e: "📝", ex: "Do your homework.", exVi: "Hãy làm bài tập về nhà." },
    { en: "chair", ipa: "/tʃɛr/", vi: "cái ghế", e: "🪑", ex: "Sit on the chair, please.", exVi: "Mời ngồi lên ghế." },
    { en: "pencil", ipa: "/ˈpɛnsəl/", vi: "bút chì", e: "✏️", ex: "Can I borrow your pencil?", exVi: "Tôi mượn bút chì của bạn được không?" },
    { en: "notebook", ipa: "/ˈnoʊtbʊk/", vi: "quyển vở", e: "📓", ex: "Write it in your notebook.", exVi: "Hãy viết vào vở." },
    { en: "bag", ipa: "/bæɡ/", vi: "cặp, túi", e: "🎒", ex: "My bag is heavy.", exVi: "Cặp của tôi nặng." },
    { en: "ruler", ipa: "/ˈruːlər/", vi: "thước kẻ", e: "📏", ex: "I need a ruler.", exVi: "Tôi cần một cây thước." },
    { en: "read", ipa: "/riːd/", vi: "đọc", e: "📖", ex: "Read the text, please.", exVi: "Mời đọc văn bản." },
    { en: "write", ipa: "/raɪt/", vi: "viết", e: "✍️", ex: "Write your name here.", exVi: "Viết tên của bạn ở đây." }
  ]},
  { id: "a0-numbers", level: "A0", title: "Số đếm & màu sắc", e: "🔢", words: [
    { en: "one", ipa: "/wʌn/", vi: "một", e: "1️⃣", ex: "I have one cat.", exVi: "Tôi có một con mèo." },
    { en: "two", ipa: "/tuː/", vi: "hai", e: "2️⃣", ex: "Two coffees, please.", exVi: "Cho hai ly cà phê." },
    { en: "ten", ipa: "/tɛn/", vi: "mười", e: "🔟", ex: "It is ten o'clock.", exVi: "Bây giờ là mười giờ." },
    { en: "red", ipa: "/rɛd/", vi: "màu đỏ", e: "🟥", ex: "The flag is red.", exVi: "Lá cờ màu đỏ." },
    { en: "blue", ipa: "/bluː/", vi: "màu xanh dương", e: "🟦", ex: "The sky is blue.", exVi: "Bầu trời màu xanh." },
    { en: "green", ipa: "/ɡriːn/", vi: "màu xanh lá", e: "🟩", ex: "I like green tea.", exVi: "Tôi thích trà xanh." },
    { en: "white", ipa: "/waɪt/", vi: "màu trắng", e: "⬜", ex: "She wears a white ao dai.", exVi: "Cô ấy mặc áo dài trắng." },
    { en: "black", ipa: "/blæk/", vi: "màu đen", e: "⬛", ex: "My bag is black.", exVi: "Túi của tôi màu đen." },
    { en: "three", ipa: "/θriː/", vi: "ba", e: "3️⃣", ex: "I have three children.", exVi: "Tôi có ba người con." },
    { en: "five", ipa: "/faɪv/", vi: "năm", e: "5️⃣", ex: "Five students are absent.", exVi: "Năm học sinh vắng mặt." },
    { en: "twenty", ipa: "/ˈtwɛnti/", vi: "hai mươi", e: "🔢", ex: "There are twenty chairs.", exVi: "Có hai mươi cái ghế." },
    { en: "hundred", ipa: "/ˈhʌndrəd/", vi: "trăm", e: "💯", ex: "One hundred people came.", exVi: "Một trăm người đã đến." },
    { en: "yellow", ipa: "/ˈjɛloʊ/", vi: "màu vàng", e: "🟨", ex: "Bananas are yellow.", exVi: "Chuối màu vàng." },
    { en: "pink", ipa: "/pɪŋk/", vi: "màu hồng", e: "🩷", ex: "She likes pink flowers.", exVi: "Cô ấy thích hoa màu hồng." },
    { en: "brown", ipa: "/braʊn/", vi: "màu nâu", e: "🟫", ex: "My dog is brown.", exVi: "Con chó của tôi màu nâu." }
  ]},
  { id: "a0-body", level: "A0", title: "Cơ thể người", e: "🧍", words: [
    { en: "head", ipa: "/hɛd/", vi: "đầu", e: "🗣️", ex: "My head hurts.", exVi: "Đầu tôi đau." },
    { en: "hair", ipa: "/hɛr/", vi: "tóc", e: "💇", ex: "She has long hair.", exVi: "Cô ấy có mái tóc dài." },
    { en: "eye", ipa: "/aɪ/", vi: "mắt", e: "👁️", ex: "Close your eyes.", exVi: "Hãy nhắm mắt lại." },
    { en: "ear", ipa: "/ɪr/", vi: "tai", e: "👂", ex: "Listen with your ears.", exVi: "Hãy lắng nghe bằng tai." },
    { en: "nose", ipa: "/noʊz/", vi: "mũi", e: "👃", ex: "The baby has a small nose.", exVi: "Em bé có cái mũi nhỏ." },
    { en: "mouth", ipa: "/maʊθ/", vi: "miệng", e: "👄", ex: "Open your mouth.", exVi: "Há miệng ra." },
    { en: "tooth", ipa: "/tuːθ/", vi: "răng", e: "🦷", ex: "Brush your teeth every day.", exVi: "Đánh răng mỗi ngày." },
    { en: "face", ipa: "/feɪs/", vi: "khuôn mặt", e: "🙂", ex: "Wash your face.", exVi: "Rửa mặt đi." },
    { en: "hand", ipa: "/hænd/", vi: "bàn tay", e: "✋", ex: "Raise your hand.", exVi: "Giơ tay lên." },
    { en: "arm", ipa: "/ɑːrm/", vi: "cánh tay", e: "💪", ex: "My arm is tired.", exVi: "Cánh tay tôi mỏi." },
    { en: "leg", ipa: "/lɛɡ/", vi: "chân (cẳng chân)", e: "🦵", ex: "He broke his leg.", exVi: "Anh ấy bị gãy chân." },
    { en: "foot", ipa: "/fʊt/", vi: "bàn chân", e: "🦶", ex: "My left foot hurts.", exVi: "Bàn chân trái tôi đau." },
    { en: "finger", ipa: "/ˈfɪŋɡər/", vi: "ngón tay", e: "☝️", ex: "Count on your fingers.", exVi: "Đếm bằng ngón tay." },
    { en: "back", ipa: "/bæk/", vi: "lưng", e: "🔙", ex: "My back hurts after work.", exVi: "Lưng tôi đau sau giờ làm." },
    { en: "heart", ipa: "/hɑːrt/", vi: "tim", e: "❤️", ex: "The heart is very important.", exVi: "Trái tim rất quan trọng." }
  ]},
  { id: "a0-clothes", level: "A0", title: "Quần áo", e: "👗", words: [
    { en: "shirt", ipa: "/ʃɜːrt/", vi: "áo sơ mi", e: "👔", ex: "He wears a white shirt.", exVi: "Anh ấy mặc áo sơ mi trắng." },
    { en: "T-shirt", ipa: "/ˈtiːʃɜːrt/", vi: "áo phông", e: "👕", ex: "I like this T-shirt.", exVi: "Tôi thích cái áo phông này." },
    { en: "dress", ipa: "/drɛs/", vi: "váy liền", e: "👗", ex: "Her dress is beautiful.", exVi: "Chiếc váy của cô ấy đẹp." },
    { en: "skirt", ipa: "/skɜːrt/", vi: "chân váy", e: "👗", ex: "She wears a long skirt.", exVi: "Cô ấy mặc chân váy dài." },
    { en: "trousers", ipa: "/ˈtraʊzərz/", vi: "quần dài", e: "👖", ex: "These trousers are too long.", exVi: "Cái quần này dài quá." },
    { en: "jeans", ipa: "/dʒiːnz/", vi: "quần bò", e: "👖", ex: "I wear jeans at the weekend.", exVi: "Tôi mặc quần bò vào cuối tuần." },
    { en: "shoes", ipa: "/ʃuːz/", vi: "giày", e: "👞", ex: "Take off your shoes.", exVi: "Hãy cởi giày ra." },
    { en: "sandals", ipa: "/ˈsændəlz/", vi: "dép quai hậu, xăng-đan", e: "🩴", ex: "Sandals are cool in summer.", exVi: "Xăng-đan mát vào mùa hè." },
    { en: "hat", ipa: "/hæt/", vi: "mũ, nón", e: "👒", ex: "She wears a conical hat.", exVi: "Cô ấy đội nón lá." },
    { en: "jacket", ipa: "/ˈdʒækɪt/", vi: "áo khoác", e: "🧥", ex: "Take a jacket. It's cold.", exVi: "Mang theo áo khoác. Trời lạnh." },
    { en: "socks", ipa: "/sɑːks/", vi: "tất, vớ", e: "🧦", ex: "I need new socks.", exVi: "Tôi cần tất mới." },
    { en: "glasses", ipa: "/ˈɡlæsɪz/", vi: "kính mắt", e: "👓", ex: "I can't read without my glasses.", exVi: "Tôi không đọc được nếu không có kính." },
    { en: "watch", ipa: "/wɔːtʃ/", vi: "đồng hồ đeo tay", e: "⌚", ex: "My watch is new.", exVi: "Đồng hồ của tôi mới." },
    { en: "wear", ipa: "/wɛr/", vi: "mặc, đội, đeo", e: "🧥", ex: "Teachers wear ao dai on Monday.", exVi: "Giáo viên mặc áo dài vào thứ Hai." },
    { en: "umbrella", ipa: "/ʌmˈbrɛlə/", vi: "cái ô, dù", e: "☂️", ex: "Don't forget your umbrella.", exVi: "Đừng quên mang ô." }
  ]},
  { id: "a0-animals", level: "A0", title: "Con vật", e: "🐶", words: [
    { en: "dog", ipa: "/dɔːɡ/", vi: "con chó", e: "🐶", ex: "The dog is barking.", exVi: "Con chó đang sủa." },
    { en: "cat", ipa: "/kæt/", vi: "con mèo", e: "🐱", ex: "My cat is sleeping.", exVi: "Con mèo của tôi đang ngủ." },
    { en: "bird", ipa: "/bɜːrd/", vi: "con chim", e: "🐦", ex: "A bird is singing.", exVi: "Một con chim đang hót." },
    { en: "fish", ipa: "/fɪʃ/", vi: "con cá", e: "🐟", ex: "Fish live in water.", exVi: "Cá sống dưới nước." },
    { en: "chicken", ipa: "/ˈtʃɪkən/", vi: "con gà", e: "🐔", ex: "We have ten chickens.", exVi: "Chúng tôi có mười con gà." },
    { en: "duck", ipa: "/dʌk/", vi: "con vịt", e: "🦆", ex: "The ducks are in the pond.", exVi: "Lũ vịt đang ở trong ao." },
    { en: "pig", ipa: "/pɪɡ/", vi: "con lợn", e: "🐷", ex: "The farmer has five pigs.", exVi: "Người nông dân có năm con lợn." },
    { en: "cow", ipa: "/kaʊ/", vi: "con bò", e: "🐄", ex: "Cows give us milk.", exVi: "Bò cho chúng ta sữa." },
    { en: "buffalo", ipa: "/ˈbʌfəloʊ/", vi: "con trâu", e: "🐃", ex: "The buffalo works in the rice field.", exVi: "Con trâu làm việc trên ruộng lúa." },
    { en: "horse", ipa: "/hɔːrs/", vi: "con ngựa", e: "🐴", ex: "The horse runs fast.", exVi: "Con ngựa chạy nhanh." },
    { en: "elephant", ipa: "/ˈɛləfənt/", vi: "con voi", e: "🐘", ex: "Elephants are very big.", exVi: "Voi rất to." },
    { en: "monkey", ipa: "/ˈmʌŋki/", vi: "con khỉ", e: "🐒", ex: "The monkey eats bananas.", exVi: "Con khỉ ăn chuối." },
    { en: "tiger", ipa: "/ˈtaɪɡər/", vi: "con hổ", e: "🐯", ex: "The tiger is dangerous.", exVi: "Con hổ rất nguy hiểm." },
    { en: "rabbit", ipa: "/ˈræbɪt/", vi: "con thỏ", e: "🐰", ex: "The rabbit has long ears.", exVi: "Con thỏ có đôi tai dài." },
    { en: "pet", ipa: "/pɛt/", vi: "thú cưng", e: "🐾", ex: "Do you have a pet?", exVi: "Bạn có nuôi thú cưng không?" }
  ]},
  { id: "a0-feelings", level: "A0", title: "Cảm xúc", e: "😊", words: [
    { en: "happy", ipa: "/ˈhæpi/", vi: "vui vẻ", e: "😊", ex: "I am happy today.", exVi: "Hôm nay tôi vui." },
    { en: "sad", ipa: "/sæd/", vi: "buồn", e: "😢", ex: "Why are you sad?", exVi: "Sao bạn buồn vậy?" },
    { en: "angry", ipa: "/ˈæŋɡri/", vi: "tức giận", e: "😠", ex: "My father is angry.", exVi: "Bố tôi đang giận." },
    { en: "scared", ipa: "/skɛrd/", vi: "sợ hãi", e: "😨", ex: "The child is scared of the dark.", exVi: "Đứa trẻ sợ bóng tối." },
    { en: "bored", ipa: "/bɔːrd/", vi: "chán", e: "🥱", ex: "The students are bored.", exVi: "Học sinh thấy chán." },
    { en: "excited", ipa: "/ɪkˈsaɪtɪd/", vi: "hào hứng", e: "🤩", ex: "We are excited about the trip.", exVi: "Chúng tôi háo hức về chuyến đi." },
    { en: "surprised", ipa: "/səˈpraɪzd/", vi: "ngạc nhiên", e: "😮", ex: "I am surprised to see you.", exVi: "Tôi ngạc nhiên khi gặp bạn." },
    { en: "worried", ipa: "/ˈwɜːrid/", vi: "lo lắng", e: "😟", ex: "She is worried about the exam.", exVi: "Cô ấy lo lắng về kỳ thi." },
    { en: "calm", ipa: "/kɑːm/", vi: "bình tĩnh", e: "😌", ex: "Stay calm, please.", exVi: "Hãy bình tĩnh." },
    { en: "proud", ipa: "/praʊd/", vi: "tự hào", e: "🥲", ex: "I am proud of my students.", exVi: "Tôi tự hào về học sinh của mình." },
    { en: "love", ipa: "/lʌv/", vi: "yêu", e: "❤️", ex: "I love my job.", exVi: "Tôi yêu công việc của mình." },
    { en: "like", ipa: "/laɪk/", vi: "thích", e: "👍", ex: "I like reading poems.", exVi: "Tôi thích đọc thơ." },
    { en: "hate", ipa: "/heɪt/", vi: "ghét", e: "👎", ex: "I hate waiting.", exVi: "Tôi ghét phải chờ đợi." },
    { en: "smile", ipa: "/smaɪl/", vi: "mỉm cười; nụ cười", e: "😃", ex: "She has a lovely smile.", exVi: "Cô ấy có nụ cười dễ thương." },
    { en: "cry", ipa: "/kraɪ/", vi: "khóc", e: "😭", ex: "The baby is crying.", exVi: "Em bé đang khóc." }
  ]},

  /* ===== A1 ===== */
  { id: "a1-food", level: "A1", title: "Ăn uống", e: "🍜", words: [
    { en: "breakfast", ipa: "/ˈbrɛkfəst/", vi: "bữa sáng", e: "🍳", ex: "I have breakfast at six.", exVi: "Tôi ăn sáng lúc sáu giờ." },
    { en: "lunch", ipa: "/lʌntʃ/", vi: "bữa trưa", e: "🍱", ex: "We eat lunch at school.", exVi: "Chúng tôi ăn trưa ở trường." },
    { en: "dinner", ipa: "/ˈdɪnər/", vi: "bữa tối", e: "🍲", ex: "Dinner is ready.", exVi: "Bữa tối đã sẵn sàng." },
    { en: "rice", ipa: "/raɪs/", vi: "cơm, gạo", e: "🍚", ex: "Vietnamese people eat rice every day.", exVi: "Người Việt ăn cơm hằng ngày." },
    { en: "noodles", ipa: "/ˈnuːdəlz/", vi: "mì, bún, phở", e: "🍜", ex: "I'd like a bowl of noodles.", exVi: "Tôi muốn một tô phở." },
    { en: "water", ipa: "/ˈwɔːtər/", vi: "nước", e: "💧", ex: "Can I have some water?", exVi: "Cho tôi xin ít nước được không?" },
    { en: "delicious", ipa: "/dɪˈlɪʃəs/", vi: "ngon", e: "😋", ex: "This soup is delicious.", exVi: "Món canh này ngon." },
    { en: "hungry", ipa: "/ˈhʌŋɡri/", vi: "đói", e: "🤤", ex: "I am hungry.", exVi: "Tôi đói." },
    { en: "bread", ipa: "/brɛd/", vi: "bánh mì", e: "🥖", ex: "I eat bread for breakfast.", exVi: "Tôi ăn bánh mì vào bữa sáng." },
    { en: "egg", ipa: "/ɛɡ/", vi: "quả trứng", e: "🥚", ex: "I'd like two fried eggs.", exVi: "Tôi muốn hai quả trứng chiên." },
    { en: "meat", ipa: "/miːt/", vi: "thịt", e: "🥩", ex: "We don't eat much meat.", exVi: "Chúng tôi không ăn nhiều thịt." },
    { en: "vegetables", ipa: "/ˈvɛdʒtəbəlz/", vi: "rau củ", e: "🥦", ex: "Eat more vegetables.", exVi: "Hãy ăn nhiều rau hơn." },
    { en: "fruit", ipa: "/fruːt/", vi: "trái cây", e: "🍎", ex: "Mangoes are my favourite fruit.", exVi: "Xoài là loại trái cây tôi thích nhất." },
    { en: "coffee", ipa: "/ˈkɔːfi/", vi: "cà phê", e: "☕", ex: "Vietnamese coffee is strong.", exVi: "Cà phê Việt Nam đậm." },
    { en: "tea", ipa: "/tiː/", vi: "trà", e: "🍵", ex: "Would you like some tea?", exVi: "Bạn có muốn uống chút trà không?" }
  ]},
  { id: "a1-shop", level: "A1", title: "Mua sắm", e: "🛍️", words: [
    { en: "market", ipa: "/ˈmɑːrkɪt/", vi: "chợ", e: "🏪", ex: "I go to the market on Sunday.", exVi: "Tôi đi chợ vào Chủ nhật." },
    { en: "price", ipa: "/praɪs/", vi: "giá", e: "🏷️", ex: "What is the price of this shirt?", exVi: "Cái áo này giá bao nhiêu?" },
    { en: "cheap", ipa: "/tʃiːp/", vi: "rẻ", e: "🪙", ex: "These shoes are cheap.", exVi: "Đôi giày này rẻ." },
    { en: "expensive", ipa: "/ɪkˈspɛnsɪv/", vi: "đắt", e: "💎", ex: "The phone is expensive.", exVi: "Chiếc điện thoại đắt." },
    { en: "buy", ipa: "/baɪ/", vi: "mua", e: "🛒", ex: "I want to buy some fruit.", exVi: "Tôi muốn mua ít trái cây." },
    { en: "sell", ipa: "/sɛl/", vi: "bán", e: "💰", ex: "They sell fresh fish.", exVi: "Họ bán cá tươi." },
    { en: "size", ipa: "/saɪz/", vi: "cỡ, kích thước", e: "📏", ex: "Do you have a bigger size?", exVi: "Bạn có cỡ lớn hơn không?" },
    { en: "how much", ipa: "/haʊ mʌtʃ/", vi: "bao nhiêu (tiền)", e: "❓", ex: "How much is it?", exVi: "Cái này bao nhiêu tiền?" },
    { en: "money", ipa: "/ˈmʌni/", vi: "tiền", e: "💵", ex: "I don't have enough money.", exVi: "Tôi không có đủ tiền." },
    { en: "pay", ipa: "/peɪ/", vi: "trả tiền", e: "💳", ex: "Can I pay by card?", exVi: "Tôi trả bằng thẻ được không?" },
    { en: "shop", ipa: "/ʃɑːp/", vi: "cửa hàng", e: "🏬", ex: "The shop opens at eight.", exVi: "Cửa hàng mở cửa lúc tám giờ." },
    { en: "supermarket", ipa: "/ˈsuːpərmɑːrkɪt/", vi: "siêu thị", e: "🛒", ex: "Let's go to the supermarket.", exVi: "Mình đi siêu thị nhé." },
    { en: "customer", ipa: "/ˈkʌstəmər/", vi: "khách hàng", e: "🧑‍💼", ex: "The customer is waiting.", exVi: "Khách hàng đang chờ." },
    { en: "discount", ipa: "/ˈdɪskaʊnt/", vi: "giảm giá", e: "🏷️", ex: "Is there a discount?", exVi: "Có giảm giá không?" },
    { en: "receipt", ipa: "/rɪˈsiːt/", vi: "hóa đơn", e: "🧾", ex: "Can I have the receipt, please?", exVi: "Cho tôi xin hóa đơn nhé." }
  ]},
  { id: "a1-time", level: "A1", title: "Thời gian & thói quen", e: "⏰", words: [
    { en: "morning", ipa: "/ˈmɔːrnɪŋ/", vi: "buổi sáng", e: "🌅", ex: "I teach in the morning.", exVi: "Tôi dạy vào buổi sáng." },
    { en: "afternoon", ipa: "/ˌæftərˈnuːn/", vi: "buổi chiều", e: "🌤️", ex: "We have a meeting this afternoon.", exVi: "Chiều nay chúng tôi có cuộc họp." },
    { en: "evening", ipa: "/ˈiːvnɪŋ/", vi: "buổi tối", e: "🌙", ex: "I read books in the evening.", exVi: "Tôi đọc sách vào buổi tối." },
    { en: "always", ipa: "/ˈɔːlweɪz/", vi: "luôn luôn", e: "🔁", ex: "She always gets up early.", exVi: "Cô ấy luôn dậy sớm." },
    { en: "usually", ipa: "/ˈjuːʒuəli/", vi: "thường thường", e: "📅", ex: "I usually go to work by motorbike.", exVi: "Tôi thường đi làm bằng xe máy." },
    { en: "never", ipa: "/ˈnɛvər/", vi: "không bao giờ", e: "🚫", ex: "He never drinks coffee.", exVi: "Anh ấy không bao giờ uống cà phê." },
    { en: "weekend", ipa: "/ˈwiːkɛnd/", vi: "cuối tuần", e: "🏖️", ex: "What do you do at the weekend?", exVi: "Bạn làm gì vào cuối tuần?" },
    { en: "get up", ipa: "/ɡɛt ʌp/", vi: "thức dậy", e: "⏰", ex: "I get up at five thirty.", exVi: "Tôi thức dậy lúc năm giờ rưỡi." },
    { en: "today", ipa: "/təˈdeɪ/", vi: "hôm nay", e: "📅", ex: "Today is Friday.", exVi: "Hôm nay là thứ Sáu." },
    { en: "tomorrow", ipa: "/təˈmɑːroʊ/", vi: "ngày mai", e: "➡️", ex: "See you tomorrow.", exVi: "Hẹn gặp ngày mai." },
    { en: "yesterday", ipa: "/ˈjɛstərdeɪ/", vi: "hôm qua", e: "⬅️", ex: "I was busy yesterday.", exVi: "Hôm qua tôi bận." },
    { en: "early", ipa: "/ˈɜːrli/", vi: "sớm", e: "🐓", ex: "I go to bed early.", exVi: "Tôi đi ngủ sớm." },
    { en: "late", ipa: "/leɪt/", vi: "muộn, trễ", e: "🌃", ex: "Don't be late for class.", exVi: "Đừng đến lớp muộn." },
    { en: "hour", ipa: "/ˈaʊər/", vi: "giờ (tiếng đồng hồ)", e: "⏳", ex: "The lesson lasts one hour.", exVi: "Bài học kéo dài một tiếng." },
    { en: "minute", ipa: "/ˈmɪnət/", vi: "phút", e: "⏱️", ex: "Wait a minute, please.", exVi: "Vui lòng đợi một phút." }
  ]},
  { id: "a1-home", level: "A1", title: "Nhà cửa", e: "🏠", words: [
    { en: "house", ipa: "/haʊs/", vi: "ngôi nhà", e: "🏠", ex: "My house is near the school.", exVi: "Nhà tôi gần trường." },
    { en: "kitchen", ipa: "/ˈkɪtʃən/", vi: "nhà bếp", e: "🍳", ex: "My mother is in the kitchen.", exVi: "Mẹ tôi đang ở trong bếp." },
    { en: "bedroom", ipa: "/ˈbɛdruːm/", vi: "phòng ngủ", e: "🛏️", ex: "There are two bedrooms.", exVi: "Có hai phòng ngủ." },
    { en: "garden", ipa: "/ˈɡɑːrdən/", vi: "khu vườn", e: "🌳", ex: "We grow vegetables in the garden.", exVi: "Chúng tôi trồng rau trong vườn." },
    { en: "door", ipa: "/dɔːr/", vi: "cửa ra vào", e: "🚪", ex: "Please close the door.", exVi: "Làm ơn đóng cửa." },
    { en: "window", ipa: "/ˈwɪndoʊ/", vi: "cửa sổ", e: "🪟", ex: "Open the window, please.", exVi: "Làm ơn mở cửa sổ." },
    { en: "table", ipa: "/ˈteɪbəl/", vi: "cái bàn", e: "🍽️", ex: "The keys are on the table.", exVi: "Chìa khóa ở trên bàn." },
    { en: "clean", ipa: "/kliːn/", vi: "dọn dẹp; sạch sẽ", e: "🧹", ex: "I clean the house on Saturday.", exVi: "Tôi dọn nhà vào thứ Bảy." },
    { en: "living room", ipa: "/ˈlɪvɪŋ ruːm/", vi: "phòng khách", e: "🛋️", ex: "We watch TV in the living room.", exVi: "Chúng tôi xem TV ở phòng khách." },
    { en: "bathroom", ipa: "/ˈbæθruːm/", vi: "phòng tắm", e: "🛁", ex: "The bathroom is upstairs.", exVi: "Phòng tắm ở trên lầu." },
    { en: "bed", ipa: "/bɛd/", vi: "giường", e: "🛏️", ex: "My bed is comfortable.", exVi: "Giường của tôi êm." },
    { en: "sofa", ipa: "/ˈsoʊfə/", vi: "ghế sofa", e: "🛋️", ex: "The cat is on the sofa.", exVi: "Con mèo ở trên ghế sofa." },
    { en: "fridge", ipa: "/frɪdʒ/", vi: "tủ lạnh", e: "🧊", ex: "Put the milk in the fridge.", exVi: "Hãy cất sữa vào tủ lạnh." },
    { en: "fan", ipa: "/fæn/", vi: "quạt", e: "🌀", ex: "Turn on the fan, please.", exVi: "Làm ơn bật quạt lên." },
    { en: "neighbour", ipa: "/ˈneɪbər/", vi: "hàng xóm", e: "🏘️", ex: "My neighbours are friendly.", exVi: "Hàng xóm của tôi thân thiện." }
  ]},
  { id: "a1-jobs", level: "A1", title: "Nghề nghiệp", e: "👷", words: [
    { en: "dentist", ipa: "/ˈdɛntɪst/", vi: "nha sĩ", e: "🦷", ex: "I go to the dentist twice a year.", exVi: "Tôi đi nha sĩ hai lần một năm." },
    { en: "nurse", ipa: "/nɜːrs/", vi: "y tá", e: "👩‍⚕️", ex: "The nurse is very kind.", exVi: "Cô y tá rất tốt bụng." },
    { en: "farmer", ipa: "/ˈfɑːrmər/", vi: "nông dân", e: "🧑‍🌾", ex: "Farmers grow rice.", exVi: "Nông dân trồng lúa." },
    { en: "driver", ipa: "/ˈdraɪvər/", vi: "tài xế", e: "🚗", ex: "He is a bus driver.", exVi: "Anh ấy là tài xế xe buýt." },
    { en: "police officer", ipa: "/pəˈliːs ˈɔːfɪsər/", vi: "cảnh sát", e: "👮", ex: "Ask the police officer for help.", exVi: "Hãy nhờ cảnh sát giúp đỡ." },
    { en: "engineer", ipa: "/ɛndʒɪˈnɪr/", vi: "kỹ sư", e: "👷", ex: "My brother is an engineer.", exVi: "Anh trai tôi là kỹ sư." },
    { en: "worker", ipa: "/ˈwɜːrkər/", vi: "công nhân", e: "👷‍♂️", ex: "The workers start at seven.", exVi: "Công nhân bắt đầu làm lúc bảy giờ." },
    { en: "cook", ipa: "/kʊk/", vi: "đầu bếp; nấu ăn", e: "👨‍🍳", ex: "She is a good cook.", exVi: "Cô ấy nấu ăn giỏi." },
    { en: "singer", ipa: "/ˈsɪŋər/", vi: "ca sĩ", e: "🎤", ex: "She wants to be a singer.", exVi: "Cô bé muốn trở thành ca sĩ." },
    { en: "writer", ipa: "/ˈraɪtər/", vi: "nhà văn", e: "✒️", ex: "Nam Cao is a famous writer.", exVi: "Nam Cao là nhà văn nổi tiếng." },
    { en: "fisherman", ipa: "/ˈfɪʃərmæn/", vi: "ngư dân", e: "🎣", ex: "The fishermen go to sea at night.", exVi: "Ngư dân ra khơi vào ban đêm." },
    { en: "shop assistant", ipa: "/ʃɑːp əˈsɪstənt/", vi: "nhân viên bán hàng", e: "🛍️", ex: "The shop assistant helped me.", exVi: "Nhân viên bán hàng đã giúp tôi." },
    { en: "office", ipa: "/ˈɔːfɪs/", vi: "văn phòng", e: "🏢", ex: "She works in an office.", exVi: "Cô ấy làm việc ở văn phòng." },
    { en: "work", ipa: "/wɜːrk/", vi: "làm việc; công việc", e: "💼", ex: "I work five days a week.", exVi: "Tôi làm việc năm ngày một tuần." },
    { en: "hospital", ipa: "/ˈhɑːspɪtəl/", vi: "bệnh viện", e: "🏥", ex: "The hospital is near my house.", exVi: "Bệnh viện gần nhà tôi." }
  ]},
  { id: "a1-transport", level: "A1", title: "Giao thông", e: "🚌", words: [
    { en: "motorbike", ipa: "/ˈmoʊtərbaɪk/", vi: "xe máy", e: "🛵", ex: "I ride my motorbike to work.", exVi: "Tôi đi xe máy đi làm." },
    { en: "bicycle", ipa: "/ˈbaɪsɪkəl/", vi: "xe đạp", e: "🚲", ex: "Many students ride bicycles.", exVi: "Nhiều học sinh đi xe đạp." },
    { en: "car", ipa: "/kɑːr/", vi: "ô tô", e: "🚗", ex: "My uncle has a new car.", exVi: "Chú tôi có xe ô tô mới." },
    { en: "bus", ipa: "/bʌs/", vi: "xe buýt", e: "🚌", ex: "The bus is late again.", exVi: "Xe buýt lại trễ." },
    { en: "train", ipa: "/treɪn/", vi: "tàu hỏa", e: "🚆", ex: "We took the train to Hue.", exVi: "Chúng tôi đi tàu hỏa ra Huế." },
    { en: "plane", ipa: "/pleɪn/", vi: "máy bay", e: "✈️", ex: "The plane lands at ten.", exVi: "Máy bay hạ cánh lúc mười giờ." },
    { en: "boat", ipa: "/boʊt/", vi: "thuyền", e: "⛵", ex: "We went to the island by boat.", exVi: "Chúng tôi ra đảo bằng thuyền." },
    { en: "taxi", ipa: "/ˈtæksi/", vi: "xe taxi", e: "🚕", ex: "Let's take a taxi.", exVi: "Mình đi taxi nhé." },
    { en: "road", ipa: "/roʊd/", vi: "con đường", e: "🛣️", ex: "The road is very busy.", exVi: "Con đường rất đông xe." },
    { en: "traffic", ipa: "/ˈtræfɪk/", vi: "giao thông, xe cộ", e: "🚦", ex: "There is a lot of traffic today.", exVi: "Hôm nay đường đông xe." },
    { en: "helmet", ipa: "/ˈhɛlmət/", vi: "mũ bảo hiểm", e: "⛑️", ex: "Always wear a helmet.", exVi: "Luôn đội mũ bảo hiểm." },
    { en: "station", ipa: "/ˈsteɪʃən/", vi: "nhà ga, bến xe", e: "🚉", ex: "The bus station is far.", exVi: "Bến xe ở xa." },
    { en: "drive", ipa: "/draɪv/", vi: "lái xe (ô tô)", e: "🚘", ex: "Can you drive a car?", exVi: "Bạn có biết lái ô tô không?" },
    { en: "ride", ipa: "/raɪd/", vi: "đi, cưỡi (xe máy, xe đạp)", e: "🏍️", ex: "My son can ride a bike.", exVi: "Con trai tôi biết đi xe đạp." },
    { en: "walk", ipa: "/wɔːk/", vi: "đi bộ", e: "🚶", ex: "I walk to the market.", exVi: "Tôi đi bộ ra chợ." }
  ]},
  { id: "a1-city", level: "A1", title: "Thành phố & nơi chốn", e: "🏙️", words: [
    { en: "city", ipa: "/ˈsɪti/", vi: "thành phố", e: "🏙️", ex: "Ho Chi Minh City is very big.", exVi: "TP Hồ Chí Minh rất rộng lớn." },
    { en: "village", ipa: "/ˈvɪlɪdʒ/", vi: "ngôi làng", e: "🏡", ex: "I grew up in a small village.", exVi: "Tôi lớn lên ở một ngôi làng nhỏ." },
    { en: "street", ipa: "/striːt/", vi: "đường phố", e: "🛤️", ex: "My house is on this street.", exVi: "Nhà tôi ở trên con phố này." },
    { en: "park", ipa: "/pɑːrk/", vi: "công viên", e: "🏞️", ex: "We walk in the park every evening.", exVi: "Chúng tôi đi dạo công viên mỗi tối." },
    { en: "bank", ipa: "/bæŋk/", vi: "ngân hàng", e: "🏦", ex: "The bank closes at five.", exVi: "Ngân hàng đóng cửa lúc năm giờ." },
    { en: "post office", ipa: "/poʊst ˈɔːfɪs/", vi: "bưu điện", e: "📮", ex: "Where is the post office?", exVi: "Bưu điện ở đâu?" },
    { en: "library", ipa: "/ˈlaɪbrɛri/", vi: "thư viện", e: "📚", ex: "I borrow books from the library.", exVi: "Tôi mượn sách ở thư viện." },
    { en: "museum", ipa: "/mjuˈziːəm/", vi: "bảo tàng", e: "🏛️", ex: "The museum is open today.", exVi: "Bảo tàng mở cửa hôm nay." },
    { en: "restaurant", ipa: "/ˈrɛstrɑːnt/", vi: "nhà hàng", e: "🍽️", ex: "This restaurant is famous.", exVi: "Nhà hàng này nổi tiếng." },
    { en: "cinema", ipa: "/ˈsɪnəmə/", vi: "rạp chiếu phim", e: "🎬", ex: "Let's go to the cinema.", exVi: "Mình đi xem phim nhé." },
    { en: "pagoda", ipa: "/pəˈɡoʊdə/", vi: "chùa", e: "🛕", ex: "There is an old pagoda in my town.", exVi: "Thị trấn tôi có một ngôi chùa cổ." },
    { en: "bridge", ipa: "/brɪdʒ/", vi: "cây cầu", e: "🌉", ex: "The bridge is very long.", exVi: "Cây cầu rất dài." },
    { en: "near", ipa: "/nɪr/", vi: "gần", e: "📍", ex: "The school is near the market.", exVi: "Trường ở gần chợ." },
    { en: "far", ipa: "/fɑːr/", vi: "xa", e: "🗺️", ex: "Is it far from here?", exVi: "Chỗ đó có xa đây không?" },
    { en: "between", ipa: "/bɪtˈwiːn/", vi: "ở giữa", e: "↔️", ex: "The bank is between the café and the shop.", exVi: "Ngân hàng nằm giữa quán cà phê và cửa hàng." }
  ]},
  { id: "a1-hobby", level: "A1", title: "Sở thích", e: "🎨", words: [
    { en: "hobby", ipa: "/ˈhɑːbi/", vi: "sở thích", e: "🎨", ex: "My hobby is reading.", exVi: "Sở thích của tôi là đọc sách." },
    { en: "music", ipa: "/ˈmjuːzɪk/", vi: "âm nhạc", e: "🎵", ex: "I listen to music every day.", exVi: "Tôi nghe nhạc mỗi ngày." },
    { en: "song", ipa: "/sɔːŋ/", vi: "bài hát", e: "🎶", ex: "This song is beautiful.", exVi: "Bài hát này hay." },
    { en: "sing", ipa: "/sɪŋ/", vi: "hát", e: "🎤", ex: "My daughter loves to sing.", exVi: "Con gái tôi rất thích hát." },
    { en: "dance", ipa: "/dæns/", vi: "nhảy, múa", e: "💃", ex: "They dance at the festival.", exVi: "Họ nhảy múa ở lễ hội." },
    { en: "draw", ipa: "/drɔː/", vi: "vẽ", e: "🖍️", ex: "Can you draw a cat?", exVi: "Bạn vẽ được con mèo không?" },
    { en: "bake", ipa: "/beɪk/", vi: "nướng bánh", e: "🧁", ex: "We bake cakes at the weekend.", exVi: "Chúng tôi nướng bánh vào cuối tuần." },
    { en: "go fishing", ipa: "/ɡoʊ ˈfɪʃɪŋ/", vi: "đi câu cá", e: "🎣", ex: "My husband likes to go fishing.", exVi: "Chồng tôi thích đi câu cá." },
    { en: "photo", ipa: "/ˈfoʊtoʊ/", vi: "bức ảnh", e: "📷", ex: "Let's take a photo.", exVi: "Mình chụp một tấm ảnh nhé." },
    { en: "film", ipa: "/fɪlm/", vi: "bộ phim", e: "🎞️", ex: "The film was very good.", exVi: "Bộ phim rất hay." },
    { en: "swim", ipa: "/swɪm/", vi: "bơi", e: "🏊", ex: "I swim in the sea on Sunday.", exVi: "Tôi bơi ở biển vào Chủ nhật." },
    { en: "travel", ipa: "/ˈtrævəl/", vi: "đi du lịch", e: "🧳", ex: "I love to travel.", exVi: "Tôi rất thích đi du lịch." },
    { en: "game", ipa: "/ɡeɪm/", vi: "trò chơi", e: "🎲", ex: "We play a game in class.", exVi: "Chúng tôi chơi trò chơi trong lớp." },
    { en: "free time", ipa: "/friː taɪm/", vi: "thời gian rảnh", e: "🕰️", ex: "What do you do in your free time?", exVi: "Bạn làm gì lúc rảnh?" },
    { en: "interested in", ipa: "/ˈɪntrəstɪd ɪn/", vi: "quan tâm, thích thú với", e: "🤔", ex: "I am interested in poetry.", exVi: "Tôi thích thơ ca." }
  ]},
  { id: "a1-calendar", level: "A1", title: "Ngày, tháng, mùa", e: "🗓️", words: [
    { en: "Monday", ipa: "/ˈmʌndeɪ/", vi: "thứ Hai", e: "1️⃣", ex: "We have a meeting on Monday.", exVi: "Chúng tôi có cuộc họp vào thứ Hai." },
    { en: "Wednesday", ipa: "/ˈwɛnzdeɪ/", vi: "thứ Tư", e: "3️⃣", ex: "I teach 11A6 on Wednesday.", exVi: "Tôi dạy lớp 11A6 vào thứ Tư." },
    { en: "Friday", ipa: "/ˈfraɪdeɪ/", vi: "thứ Sáu", e: "5️⃣", ex: "Friday is my favourite day.", exVi: "Thứ Sáu là ngày tôi thích nhất." },
    { en: "Sunday", ipa: "/ˈsʌndi/", vi: "Chủ nhật", e: "☀️", ex: "We visit my parents on Sunday.", exVi: "Chúng tôi thăm bố mẹ vào Chủ nhật." },
    { en: "week", ipa: "/wiːk/", vi: "tuần", e: "📆", ex: "I have two days off this week.", exVi: "Tuần này tôi được nghỉ hai ngày." },
    { en: "month", ipa: "/mʌnθ/", vi: "tháng", e: "🗓️", ex: "The exam is next month.", exVi: "Kỳ thi diễn ra vào tháng sau." },
    { en: "year", ipa: "/jɪr/", vi: "năm", e: "📅", ex: "I have taught for many years.", exVi: "Tôi đã dạy nhiều năm." },
    { en: "January", ipa: "/ˈdʒænjuɛri/", vi: "tháng Một", e: "❄️", ex: "My birthday is in January.", exVi: "Sinh nhật tôi vào tháng Một." },
    { en: "September", ipa: "/sɛpˈtɛmbər/", vi: "tháng Chín", e: "🏫", ex: "The school year starts in September.", exVi: "Năm học bắt đầu vào tháng Chín." },
    { en: "December", ipa: "/dɪˈsɛmbər/", vi: "tháng Mười Hai", e: "🎄", ex: "It is cool in December.", exVi: "Tháng Mười Hai trời mát." },
    { en: "spring", ipa: "/sprɪŋ/", vi: "mùa xuân", e: "🌸", ex: "Tet is in spring.", exVi: "Tết diễn ra vào mùa xuân." },
    { en: "summer", ipa: "/ˈsʌmər/", vi: "mùa hè", e: "🌞", ex: "Students have a long summer holiday.", exVi: "Học sinh có kỳ nghỉ hè dài." },
    { en: "autumn", ipa: "/ˈɔːtəm/", vi: "mùa thu", e: "🍂", ex: "Ha Noi is beautiful in autumn.", exVi: "Hà Nội đẹp vào mùa thu." },
    { en: "winter", ipa: "/ˈwɪntər/", vi: "mùa đông", e: "⛄", ex: "It is cold in winter.", exVi: "Mùa đông trời lạnh." },
    { en: "birthday", ipa: "/ˈbɜːrθdeɪ/", vi: "sinh nhật", e: "🎂", ex: "Happy birthday!", exVi: "Chúc mừng sinh nhật!" }
  ]},
  { id: "a1-subjects", level: "A1", title: "Môn học", e: "📚", words: [
    { en: "subject", ipa: "/ˈsʌbdʒɪkt/", vi: "môn học", e: "📚", ex: "What is your favourite subject?", exVi: "Môn học yêu thích của bạn là gì?" },
    { en: "Informatics", ipa: "/ˌɪnfərˈmætɪks/", vi: "môn Tin học", e: "💻", ex: "We learn coding in Informatics.", exVi: "Chúng tôi học lập trình trong môn Tin học." },
    { en: "maths", ipa: "/mæθs/", vi: "môn Toán", e: "➗", ex: "Maths is difficult for me.", exVi: "Toán khó đối với tôi." },
    { en: "English", ipa: "/ˈɪŋlɪʃ/", vi: "môn Tiếng Anh", e: "🇬🇧", ex: "I am learning English.", exVi: "Tôi đang học tiếng Anh." },
    { en: "history", ipa: "/ˈhɪstəri/", vi: "môn Lịch sử", e: "🏺", ex: "History helps us understand the past.", exVi: "Lịch sử giúp ta hiểu quá khứ." },
    { en: "geography", ipa: "/dʒiˈɑːɡrəfi/", vi: "môn Địa lí", e: "🌏", ex: "We study maps in geography.", exVi: "Chúng ta học bản đồ trong môn Địa lí." },
    { en: "physics", ipa: "/ˈfɪzɪks/", vi: "môn Vật lí", e: "🧲", ex: "Physics is an interesting subject.", exVi: "Vật lí là môn học thú vị." },
    { en: "chemistry", ipa: "/ˈkɛmɪstri/", vi: "môn Hóa học", e: "⚗️", ex: "The chemistry lab is on the second floor.", exVi: "Phòng thí nghiệm hóa ở tầng hai." },
    { en: "biology", ipa: "/baɪˈɑːlədʒi/", vi: "môn Sinh học", e: "🧬", ex: "We learn about plants in biology.", exVi: "Chúng ta học về thực vật trong môn Sinh." },
    { en: "music class", ipa: "/ˈmjuːzɪk klæs/", vi: "tiết âm nhạc", e: "🎼", ex: "The children sing in music class.", exVi: "Bọn trẻ hát trong tiết âm nhạc." },
    { en: "art", ipa: "/ɑːrt/", vi: "môn Mĩ thuật, nghệ thuật", e: "🖼️", ex: "She is good at art.", exVi: "Cô bé giỏi mĩ thuật." },
    { en: "PE", ipa: "/piː ˈiː/", vi: "môn Thể dục", e: "🤸", ex: "We have PE on Tuesday.", exVi: "Chúng tôi có tiết Thể dục vào thứ Ba." },
    { en: "timetable", ipa: "/ˈtaɪmteɪbəl/", vi: "thời khóa biểu", e: "🗒️", ex: "Check the timetable, please.", exVi: "Hãy xem thời khóa biểu." },
    { en: "difficult", ipa: "/ˈdɪfəkəlt/", vi: "khó", e: "😣", ex: "This exercise is difficult.", exVi: "Bài tập này khó." },
    { en: "easy", ipa: "/ˈiːzi/", vi: "dễ", e: "😌", ex: "The first question is easy.", exVi: "Câu hỏi đầu tiên dễ." }
  ]},
  { id: "a1-restaurant", level: "A1", title: "Ở nhà hàng, quán ăn", e: "🍽️", words: [
    { en: "menu", ipa: "/ˈmɛnjuː/", vi: "thực đơn", e: "📋", ex: "Can I see the menu, please?", exVi: "Cho tôi xem thực đơn nhé." },
    { en: "order", ipa: "/ˈɔːrdər/", vi: "gọi món", e: "📝", ex: "Are you ready to order?", exVi: "Quý khách gọi món chưa ạ?" },
    { en: "waiter", ipa: "/ˈweɪtər/", vi: "người phục vụ", e: "🤵", ex: "The waiter is very friendly.", exVi: "Người phục vụ rất thân thiện." },
    { en: "bill", ipa: "/bɪl/", vi: "hóa đơn thanh toán", e: "🧾", ex: "Can we have the bill, please?", exVi: "Cho chúng tôi xin hóa đơn nhé." },
    { en: "table for two", ipa: "/ˈteɪbəl fər tuː/", vi: "bàn cho hai người", e: "🪑", ex: "A table for two, please.", exVi: "Cho một bàn hai người." },
    { en: "spicy", ipa: "/ˈspaɪsi/", vi: "cay", e: "🌶️", ex: "Is this dish spicy?", exVi: "Món này có cay không?" },
    { en: "sweet", ipa: "/swiːt/", vi: "ngọt", e: "🍬", ex: "This cake is too sweet.", exVi: "Bánh này ngọt quá." },
    { en: "salty", ipa: "/ˈsɔːlti/", vi: "mặn", e: "🧂", ex: "The soup is a bit salty.", exVi: "Canh hơi mặn." },
    { en: "sour", ipa: "/ˈsaʊər/", vi: "chua", e: "🍋", ex: "I like sour soup.", exVi: "Tôi thích canh chua." },
    { en: "bowl", ipa: "/boʊl/", vi: "cái bát, tô", e: "🥣", ex: "A bowl of pho, please.", exVi: "Cho một tô phở." },
    { en: "glass", ipa: "/ɡlæs/", vi: "cái cốc, ly", e: "🥛", ex: "A glass of orange juice, please.", exVi: "Cho một ly nước cam." },
    { en: "chopsticks", ipa: "/ˈtʃɑːpstɪks/", vi: "đôi đũa", e: "🥢", ex: "Can I have some chopsticks?", exVi: "Cho tôi xin đôi đũa." },
    { en: "dish", ipa: "/dɪʃ/", vi: "món ăn", e: "🍛", ex: "This is a famous Vietnamese dish.", exVi: "Đây là món ăn Việt Nam nổi tiếng." },
    { en: "vegetarian", ipa: "/ˌvɛdʒəˈtɛriən/", vi: "người ăn chay; món chay", e: "🥗", ex: "Do you have vegetarian dishes?", exVi: "Quán có món chay không?" },
    { en: "I'd like", ipa: "/aɪd laɪk/", vi: "tôi muốn (lịch sự)", e: "🙋", ex: "I'd like some fried rice.", exVi: "Tôi muốn một phần cơm chiên." }
  ]},

  /* ===== A2 ===== */
  { id: "a2-travel", level: "A2", title: "Du lịch", e: "✈️", words: [
    { en: "trip", ipa: "/trɪp/", vi: "chuyến đi", e: "🧳", ex: "We had a great trip to Da Lat.", exVi: "Chúng tôi có chuyến đi Đà Lạt tuyệt vời." },
    { en: "ticket", ipa: "/ˈtɪkɪt/", vi: "vé", e: "🎫", ex: "I booked two bus tickets.", exVi: "Tôi đã đặt hai vé xe buýt." },
    { en: "hotel", ipa: "/hoʊˈtɛl/", vi: "khách sạn", e: "🏨", ex: "The hotel is near the beach.", exVi: "Khách sạn gần bãi biển." },
    { en: "passport", ipa: "/ˈpæspɔːrt/", vi: "hộ chiếu", e: "🛂", ex: "Don't forget your passport.", exVi: "Đừng quên hộ chiếu." },
    { en: "luggage", ipa: "/ˈlʌɡɪdʒ/", vi: "hành lý", e: "🧳", ex: "My luggage is too heavy.", exVi: "Hành lý của tôi quá nặng." },
    { en: "airport", ipa: "/ˈɛrpɔːrt/", vi: "sân bay", e: "🛫", ex: "We arrived at the airport early.", exVi: "Chúng tôi đến sân bay sớm." },
    { en: "map", ipa: "/mæp/", vi: "bản đồ", e: "🗺️", ex: "Can you show me on the map?", exVi: "Bạn chỉ cho tôi trên bản đồ được không?" },
    { en: "direction", ipa: "/dəˈrɛkʃən/", vi: "phương hướng, đường đi", e: "🧭", ex: "Could you give me directions to the station?", exVi: "Bạn chỉ đường giúp tôi đến nhà ga được không?" },
    { en: "tourist", ipa: "/ˈtʊrɪst/", vi: "khách du lịch", e: "📸", ex: "Many tourists visit Hoi An.", exVi: "Nhiều khách du lịch đến thăm Hội An." },
    { en: "tour guide", ipa: "/tʊr ɡaɪd/", vi: "hướng dẫn viên du lịch", e: "🧑‍✈️", ex: "Our tour guide spoke good English.", exVi: "Hướng dẫn viên của chúng tôi nói tiếng Anh tốt." },
    { en: "sightseeing", ipa: "/ˈsaɪtsiːɪŋ/", vi: "tham quan", e: "🏯", ex: "We went sightseeing in Hue.", exVi: "Chúng tôi đi tham quan ở Huế." },
    { en: "souvenir", ipa: "/ˌsuːvəˈnɪr/", vi: "quà lưu niệm", e: "🎁", ex: "I bought some souvenirs for my colleagues.", exVi: "Tôi mua ít quà lưu niệm cho đồng nghiệp." },
    { en: "journey", ipa: "/ˈdʒɜːrni/", vi: "hành trình", e: "🛤️", ex: "The journey took six hours.", exVi: "Hành trình mất sáu tiếng." },
    { en: "abroad", ipa: "/əˈbrɔːd/", vi: "ở nước ngoài", e: "🌐", ex: "Have you ever travelled abroad?", exVi: "Bạn đã từng đi nước ngoài chưa?" },
    { en: "departure", ipa: "/dɪˈpɑːrtʃər/", vi: "sự khởi hành", e: "🛫", ex: "The departure time is 7 a.m.", exVi: "Giờ khởi hành là 7 giờ sáng." }
  ]},
  { id: "a2-health", level: "A2", title: "Sức khỏe", e: "🩺", words: [
    { en: "healthy", ipa: "/ˈhɛlθi/", vi: "khỏe mạnh", e: "💪", ex: "Eating vegetables keeps you healthy.", exVi: "Ăn rau giúp bạn khỏe mạnh." },
    { en: "headache", ipa: "/ˈhɛdeɪk/", vi: "đau đầu", e: "🤕", ex: "I have a headache.", exVi: "Tôi bị đau đầu." },
    { en: "doctor", ipa: "/ˈdɑːktər/", vi: "bác sĩ", e: "🧑‍⚕️", ex: "You should see a doctor.", exVi: "Bạn nên đi khám bác sĩ." },
    { en: "medicine", ipa: "/ˈmɛdɪsən/", vi: "thuốc", e: "💊", ex: "Take this medicine after meals.", exVi: "Uống thuốc này sau bữa ăn." },
    { en: "exercise", ipa: "/ˈɛksərsaɪz/", vi: "tập thể dục", e: "🏃", ex: "I exercise for thirty minutes every day.", exVi: "Tôi tập thể dục ba mươi phút mỗi ngày." },
    { en: "tired", ipa: "/ˈtaɪərd/", vi: "mệt", e: "😩", ex: "I feel tired after work.", exVi: "Tôi thấy mệt sau giờ làm." },
    { en: "rest", ipa: "/rɛst/", vi: "nghỉ ngơi", e: "🛌", ex: "You need to rest.", exVi: "Bạn cần nghỉ ngơi." },
    { en: "sleep", ipa: "/sliːp/", vi: "ngủ; giấc ngủ", e: "😴", ex: "Good sleep is important.", exVi: "Ngủ ngon rất quan trọng." },
    { en: "fever", ipa: "/ˈfiːvər/", vi: "sốt", e: "🤒", ex: "My son has a fever.", exVi: "Con trai tôi bị sốt." },
    { en: "cough", ipa: "/kɔːf/", vi: "ho", e: "😷", ex: "I have a bad cough.", exVi: "Tôi bị ho nặng." },
    { en: "sore throat", ipa: "/sɔːr θroʊt/", vi: "đau họng", e: "🗣️", ex: "Teachers often get a sore throat.", exVi: "Giáo viên hay bị đau họng." },
    { en: "pharmacy", ipa: "/ˈfɑːrməsi/", vi: "nhà thuốc", e: "💊", ex: "Is there a pharmacy near here?", exVi: "Gần đây có nhà thuốc không?" },
    { en: "hurt", ipa: "/hɜːrt/", vi: "đau, làm đau", e: "🤕", ex: "My back hurts.", exVi: "Lưng tôi đau." },
    { en: "diet", ipa: "/ˈdaɪət/", vi: "chế độ ăn", e: "🥗", ex: "A balanced diet is good for you.", exVi: "Chế độ ăn cân bằng tốt cho bạn." },
    { en: "stress", ipa: "/strɛs/", vi: "căng thẳng", e: "😵", ex: "Too much work causes stress.", exVi: "Quá nhiều việc gây căng thẳng." }
  ]},
  { id: "a2-work", level: "A2", title: "Công việc", e: "💼", words: [
    { en: "job", ipa: "/dʒɑːb/", vi: "công việc", e: "💼", ex: "I love my job.", exVi: "Tôi yêu công việc của mình." },
    { en: "colleague", ipa: "/ˈkɑːliːɡ/", vi: "đồng nghiệp", e: "👥", ex: "My colleagues are very helpful.", exVi: "Đồng nghiệp của tôi rất nhiệt tình." },
    { en: "meeting", ipa: "/ˈmiːtɪŋ/", vi: "cuộc họp", e: "🗓️", ex: "The meeting starts at two o'clock.", exVi: "Cuộc họp bắt đầu lúc hai giờ." },
    { en: "report", ipa: "/rɪˈpɔːrt/", vi: "báo cáo", e: "📊", ex: "I have to finish this report today.", exVi: "Hôm nay tôi phải làm xong báo cáo này." },
    { en: "busy", ipa: "/ˈbɪzi/", vi: "bận rộn", e: "⏳", ex: "Teachers are busy in exam season.", exVi: "Giáo viên bận rộn vào mùa thi." },
    { en: "salary", ipa: "/ˈsæləri/", vi: "tiền lương", e: "💵", ex: "Salaries are paid monthly.", exVi: "Lương được trả hằng tháng." },
    { en: "deadline", ipa: "/ˈdɛdlaɪn/", vi: "hạn chót", e: "⏰", ex: "The deadline is next Friday.", exVi: "Hạn chót là thứ Sáu tuần sau." },
    { en: "experience", ipa: "/ɪkˈspɪriəns/", vi: "kinh nghiệm", e: "🎓", ex: "She has ten years of teaching experience.", exVi: "Cô ấy có mười năm kinh nghiệm giảng dạy." },
    { en: "boss", ipa: "/bɔːs/", vi: "sếp, cấp trên", e: "🧑‍💼", ex: "My boss is very kind.", exVi: "Sếp của tôi rất tốt." },
    { en: "manager", ipa: "/ˈmænɪdʒər/", vi: "người quản lý", e: "📋", ex: "She is the manager of the team.", exVi: "Cô ấy là quản lý của nhóm." },
    { en: "email", ipa: "/ˈiːmeɪl/", vi: "thư điện tử", e: "📧", ex: "I'll send you an email.", exVi: "Tôi sẽ gửi email cho bạn." },
    { en: "schedule", ipa: "/ˈskɛdʒuːl/", vi: "lịch trình", e: "📅", ex: "My schedule is full this week.", exVi: "Lịch của tôi tuần này kín." },
    { en: "task", ipa: "/tæsk/", vi: "nhiệm vụ", e: "✅", ex: "I have many tasks today.", exVi: "Hôm nay tôi có nhiều việc." },
    { en: "career", ipa: "/kəˈrɪr/", vi: "sự nghiệp", e: "📈", ex: "She has a long teaching career.", exVi: "Cô ấy có sự nghiệp dạy học lâu năm." },
    { en: "holiday", ipa: "/ˈhɑːlədeɪ/", vi: "kỳ nghỉ", e: "🏖️", ex: "We have a holiday next week.", exVi: "Tuần sau chúng tôi được nghỉ." }
  ]},
  { id: "a2-weather", level: "A2", title: "Thời tiết & thiên nhiên", e: "🌦️", words: [
    { en: "weather", ipa: "/ˈwɛðər/", vi: "thời tiết", e: "🌦️", ex: "What's the weather like today?", exVi: "Hôm nay thời tiết thế nào?" },
    { en: "sunny", ipa: "/ˈsʌni/", vi: "nắng", e: "☀️", ex: "It's sunny and hot.", exVi: "Trời nắng và nóng." },
    { en: "rainy", ipa: "/ˈreɪni/", vi: "mưa", e: "🌧️", ex: "The rainy season starts in May.", exVi: "Mùa mưa bắt đầu từ tháng Năm." },
    { en: "storm", ipa: "/stɔːrm/", vi: "cơn bão", e: "⛈️", ex: "A storm is coming.", exVi: "Một cơn bão đang đến." },
    { en: "temperature", ipa: "/ˈtɛmprətʃər/", vi: "nhiệt độ", e: "🌡️", ex: "The temperature is 35 degrees.", exVi: "Nhiệt độ là 35 độ." },
    { en: "beach", ipa: "/biːtʃ/", vi: "bãi biển", e: "🏖️", ex: "Vung Tau has beautiful beaches.", exVi: "Vũng Tàu có những bãi biển đẹp." },
    { en: "mountain", ipa: "/ˈmaʊntən/", vi: "núi", e: "⛰️", ex: "We climbed the mountain.", exVi: "Chúng tôi đã leo núi." },
    { en: "river", ipa: "/ˈrɪvər/", vi: "dòng sông", e: "🏞️", ex: "The river is very long.", exVi: "Dòng sông rất dài." },
    { en: "cloudy", ipa: "/ˈklaʊdi/", vi: "nhiều mây", e: "☁️", ex: "It's cloudy this morning.", exVi: "Sáng nay trời nhiều mây." },
    { en: "windy", ipa: "/ˈwɪndi/", vi: "có gió", e: "💨", ex: "It's windy by the sea.", exVi: "Bên bờ biển trời có gió." },
    { en: "hot", ipa: "/hɑːt/", vi: "nóng", e: "🥵", ex: "April is very hot.", exVi: "Tháng Tư rất nóng." },
    { en: "cool", ipa: "/kuːl/", vi: "mát mẻ", e: "😎", ex: "The evening is cool.", exVi: "Buổi tối trời mát." },
    { en: "forecast", ipa: "/ˈfɔːrkæst/", vi: "dự báo", e: "📺", ex: "Let's check the weather forecast.", exVi: "Hãy xem dự báo thời tiết." },
    { en: "flood", ipa: "/flʌd/", vi: "lũ lụt", e: "🌊", ex: "The flood damaged many houses.", exVi: "Trận lũ làm hư hại nhiều ngôi nhà." },
    { en: "season", ipa: "/ˈsiːzən/", vi: "mùa", e: "🍁", ex: "The dry season lasts six months.", exVi: "Mùa khô kéo dài sáu tháng." }
  ]},
  { id: "a2-hotel", level: "A2", title: "Khách sạn", e: "🏨", words: [
    { en: "reception", ipa: "/rɪˈsɛpʃən/", vi: "quầy lễ tân", e: "🛎️", ex: "Please ask at reception.", exVi: "Vui lòng hỏi ở quầy lễ tân." },
    { en: "receptionist", ipa: "/rɪˈsɛpʃənɪst/", vi: "nhân viên lễ tân", e: "💁", ex: "The receptionist gave me the key.", exVi: "Nhân viên lễ tân đưa chìa khóa cho tôi." },
    { en: "reservation", ipa: "/ˌrɛzərˈveɪʃən/", vi: "sự đặt chỗ", e: "📒", ex: "I have a reservation for two nights.", exVi: "Tôi đã đặt phòng hai đêm." },
    { en: "check in", ipa: "/tʃɛk ɪn/", vi: "làm thủ tục nhận phòng", e: "🔑", ex: "We can check in at 2 p.m.", exVi: "Chúng tôi có thể nhận phòng lúc 2 giờ chiều." },
    { en: "check out", ipa: "/tʃɛk aʊt/", vi: "trả phòng", e: "🚪", ex: "What time do we check out?", exVi: "Mấy giờ chúng tôi trả phòng?" },
    { en: "single room", ipa: "/ˈsɪŋɡəl ruːm/", vi: "phòng đơn", e: "🛏️", ex: "I'd like a single room.", exVi: "Tôi muốn một phòng đơn." },
    { en: "double room", ipa: "/ˈdʌbəl ruːm/", vi: "phòng đôi", e: "🛌", ex: "Is there a double room available?", exVi: "Còn phòng đôi trống không?" },
    { en: "available", ipa: "/əˈveɪləbəl/", vi: "còn trống, có sẵn", e: "✅", ex: "Sorry, no rooms are available.", exVi: "Xin lỗi, không còn phòng trống." },
    { en: "key", ipa: "/kiː/", vi: "chìa khóa", e: "🗝️", ex: "I lost my room key.", exVi: "Tôi làm mất chìa khóa phòng." },
    { en: "lift", ipa: "/lɪft/", vi: "thang máy", e: "🛗", ex: "The lift is on the left.", exVi: "Thang máy ở bên trái." },
    { en: "floor", ipa: "/flɔːr/", vi: "tầng", e: "🏢", ex: "My room is on the fifth floor.", exVi: "Phòng tôi ở tầng năm." },
    { en: "air conditioner", ipa: "/ɛr kənˈdɪʃənər/", vi: "máy lạnh", e: "❄️", ex: "The air conditioner doesn't work.", exVi: "Máy lạnh không hoạt động." },
    { en: "towel", ipa: "/ˈtaʊəl/", vi: "khăn tắm", e: "🧺", ex: "Can I have another towel?", exVi: "Cho tôi thêm một cái khăn được không?" },
    { en: "view", ipa: "/vjuː/", vi: "quang cảnh", e: "🌅", ex: "The room has a sea view.", exVi: "Phòng có hướng nhìn ra biển." },
    { en: "stay", ipa: "/steɪ/", vi: "ở lại, lưu trú", e: "🏠", ex: "We stayed in Da Lat for three days.", exVi: "Chúng tôi ở Đà Lạt ba ngày." }
  ]},
  { id: "a2-directions", level: "A2", title: "Hỏi đường", e: "🧭", words: [
    { en: "turn left", ipa: "/tɜːrn lɛft/", vi: "rẽ trái", e: "⬅️", ex: "Turn left at the traffic lights.", exVi: "Rẽ trái ở đèn giao thông." },
    { en: "turn right", ipa: "/tɜːrn raɪt/", vi: "rẽ phải", e: "➡️", ex: "Turn right after the bridge.", exVi: "Rẽ phải sau cây cầu." },
    { en: "go straight", ipa: "/ɡoʊ streɪt/", vi: "đi thẳng", e: "⬆️", ex: "Go straight for 200 metres.", exVi: "Đi thẳng 200 mét." },
    { en: "corner", ipa: "/ˈkɔːrnər/", vi: "góc đường", e: "📐", ex: "The café is on the corner.", exVi: "Quán cà phê ở góc đường." },
    { en: "opposite", ipa: "/ˈɑːpəzɪt/", vi: "đối diện", e: "🔄", ex: "The bank is opposite the school.", exVi: "Ngân hàng ở đối diện trường học." },
    { en: "next to", ipa: "/nɛkst tə/", vi: "bên cạnh", e: "👫", ex: "The pharmacy is next to the market.", exVi: "Nhà thuốc ở cạnh chợ." },
    { en: "behind", ipa: "/bɪˈhaɪnd/", vi: "phía sau", e: "🔙", ex: "The car park is behind the hotel.", exVi: "Bãi đỗ xe ở sau khách sạn." },
    { en: "in front of", ipa: "/ɪn frʌnt əv/", vi: "phía trước", e: "🔜", ex: "Wait for me in front of the gate.", exVi: "Đợi tôi trước cổng nhé." },
    { en: "traffic lights", ipa: "/ˈtræfɪk laɪts/", vi: "đèn giao thông", e: "🚦", ex: "Stop at the traffic lights.", exVi: "Dừng lại ở đèn giao thông." },
    { en: "roundabout", ipa: "/ˈraʊndəbaʊt/", vi: "vòng xoay, bùng binh", e: "🔁", ex: "Go around the roundabout.", exVi: "Đi vòng qua bùng binh." },
    { en: "lost", ipa: "/lɔːst/", vi: "bị lạc", e: "😵‍💫", ex: "Excuse me, I'm lost.", exVi: "Xin lỗi, tôi bị lạc đường." },
    { en: "excuse me", ipa: "/ɪkˈskjuːz miː/", vi: "xin lỗi (khi hỏi, làm phiền)", e: "🙋", ex: "Excuse me, where is the station?", exVi: "Xin lỗi, nhà ga ở đâu ạ?" },
    { en: "how far", ipa: "/haʊ fɑːr/", vi: "bao xa", e: "📏", ex: "How far is it to the beach?", exVi: "Ra bãi biển bao xa?" },
    { en: "cross", ipa: "/krɔːs/", vi: "băng qua", e: "🚸", ex: "Cross the road carefully.", exVi: "Băng qua đường cẩn thận nhé." },
    { en: "along", ipa: "/əˈlɔːŋ/", vi: "dọc theo", e: "🛣️", ex: "Walk along the river.", exVi: "Đi dọc theo bờ sông." }
  ]},
  { id: "a2-phone", level: "A2", title: "Điện thoại & liên lạc", e: "📱", words: [
    { en: "call", ipa: "/kɔːl/", vi: "gọi điện", e: "📞", ex: "I'll call you tonight.", exVi: "Tối nay tôi sẽ gọi cho bạn." },
    { en: "phone number", ipa: "/foʊn ˈnʌmbər/", vi: "số điện thoại", e: "🔢", ex: "What's your phone number?", exVi: "Số điện thoại của bạn là gì?" },
    { en: "message", ipa: "/ˈmɛsɪdʒ/", vi: "tin nhắn", e: "💬", ex: "I sent you a message.", exVi: "Tôi đã gửi tin nhắn cho bạn." },
    { en: "text", ipa: "/tɛkst/", vi: "nhắn tin", e: "✉️", ex: "Text me when you arrive.", exVi: "Đến nơi thì nhắn tin cho tôi nhé." },
    { en: "answer", ipa: "/ˈænsər/", vi: "trả lời, nghe máy", e: "☎️", ex: "She didn't answer the phone.", exVi: "Cô ấy không nghe máy." },
    { en: "hang up", ipa: "/hæŋ ʌp/", vi: "cúp máy", e: "📴", ex: "Please don't hang up.", exVi: "Xin đừng cúp máy." },
    { en: "call back", ipa: "/kɔːl bæk/", vi: "gọi lại", e: "🔁", ex: "Can you call me back later?", exVi: "Lát nữa bạn gọi lại cho tôi được không?" },
    { en: "busy line", ipa: "/ˈbɪzi laɪn/", vi: "máy bận", e: "⛔", ex: "The line is busy.", exVi: "Máy đang bận." },
    { en: "battery", ipa: "/ˈbætəri/", vi: "pin", e: "🔋", ex: "My phone battery is low.", exVi: "Điện thoại tôi sắp hết pin." },
    { en: "charge", ipa: "/tʃɑːrdʒ/", vi: "sạc", e: "🔌", ex: "I need to charge my phone.", exVi: "Tôi cần sạc điện thoại." },
    { en: "voice message", ipa: "/vɔɪs ˈmɛsɪdʒ/", vi: "tin nhắn thoại", e: "🎙️", ex: "She left a voice message.", exVi: "Cô ấy để lại tin nhắn thoại." },
    { en: "speak up", ipa: "/spiːk ʌp/", vi: "nói to lên", e: "🔊", ex: "Could you speak up, please?", exVi: "Bạn nói to hơn được không?" },
    { en: "hold on", ipa: "/hoʊld ɔːn/", vi: "giữ máy, chờ chút", e: "⏸️", ex: "Hold on a moment, please.", exVi: "Vui lòng giữ máy một chút." },
    { en: "contact", ipa: "/ˈkɑːntækt/", vi: "liên lạc", e: "🤳", ex: "Please contact me by email.", exVi: "Vui lòng liên lạc với tôi qua email." },
    { en: "video call", ipa: "/ˈvɪdioʊ kɔːl/", vi: "cuộc gọi video", e: "📹", ex: "We have a video call every Sunday.", exVi: "Chúng tôi gọi video mỗi Chủ nhật." }
  ]},
  { id: "a2-festival", level: "A2", title: "Lễ hội & văn hóa Việt", e: "🏮", words: [
    { en: "festival", ipa: "/ˈfɛstɪvəl/", vi: "lễ hội", e: "🎉", ex: "The Mid-Autumn Festival is for children.", exVi: "Tết Trung thu dành cho trẻ em." },
    { en: "Lunar New Year", ipa: "/ˈluːnər nuː jɪr/", vi: "Tết Nguyên đán", e: "🧧", ex: "Lunar New Year is the biggest holiday.", exVi: "Tết Nguyên đán là kỳ nghỉ lớn nhất." },
    { en: "lucky money", ipa: "/ˈlʌki ˈmʌni/", vi: "tiền lì xì", e: "🧧", ex: "Children receive lucky money at Tet.", exVi: "Trẻ em được nhận lì xì dịp Tết." },
    { en: "lantern", ipa: "/ˈlæntərn/", vi: "đèn lồng", e: "🏮", ex: "Children carry lanterns at night.", exVi: "Trẻ em rước đèn lồng vào buổi tối." },
    { en: "mooncake", ipa: "/ˈmuːnkeɪk/", vi: "bánh trung thu", e: "🥮", ex: "We eat mooncakes in autumn.", exVi: "Chúng tôi ăn bánh trung thu vào mùa thu." },
    { en: "tradition", ipa: "/trəˈdɪʃən/", vi: "truyền thống", e: "🎎", ex: "It is a beautiful tradition.", exVi: "Đó là một truyền thống đẹp." },
    { en: "custom", ipa: "/ˈkʌstəm/", vi: "phong tục", e: "🙇", ex: "Visiting relatives is a Tet custom.", exVi: "Đi thăm họ hàng là phong tục ngày Tết." },
    { en: "celebrate", ipa: "/ˈsɛləbreɪt/", vi: "kỷ niệm, ăn mừng", e: "🥳", ex: "We celebrate Teachers' Day on 20 November.", exVi: "Chúng tôi kỷ niệm Ngày Nhà giáo vào 20/11." },
    { en: "fireworks", ipa: "/ˈfaɪərwɜːrks/", vi: "pháo hoa", e: "🎆", ex: "We watched the fireworks at midnight.", exVi: "Chúng tôi xem pháo hoa lúc nửa đêm." },
    { en: "decorate", ipa: "/ˈdɛkəreɪt/", vi: "trang trí", e: "🎀", ex: "We decorate the house with flowers.", exVi: "Chúng tôi trang trí nhà bằng hoa." },
    { en: "ancestor", ipa: "/ˈænsɛstər/", vi: "tổ tiên", e: "🕯️", ex: "We remember our ancestors.", exVi: "Chúng ta tưởng nhớ tổ tiên." },
    { en: "wish", ipa: "/wɪʃ/", vi: "lời chúc; chúc", e: "✨", ex: "Best wishes for the new year!", exVi: "Những lời chúc tốt đẹp nhất cho năm mới!" },
    { en: "gift", ipa: "/ɡɪft/", vi: "món quà", e: "🎁", ex: "My students gave me a gift.", exVi: "Học sinh tặng tôi một món quà." },
    { en: "culture", ipa: "/ˈkʌltʃər/", vi: "văn hóa", e: "🎭", ex: "I want to learn about British culture.", exVi: "Tôi muốn tìm hiểu văn hóa Anh." },
    { en: "traditional", ipa: "/trəˈdɪʃənəl/", vi: "thuộc về truyền thống", e: "👘", ex: "Ao dai is a traditional dress.", exVi: "Áo dài là trang phục truyền thống." }
  ]},
  { id: "a2-exams", level: "A2", title: "Thi cử & học tập", e: "📝", words: [
    { en: "exam", ipa: "/ɪɡˈzæm/", vi: "kỳ thi, bài thi", e: "📝", ex: "The final exam is in May.", exVi: "Kỳ thi cuối kỳ vào tháng Năm." },
    { en: "test", ipa: "/tɛst/", vi: "bài kiểm tra", e: "🧪", ex: "We have a short test today.", exVi: "Hôm nay có bài kiểm tra ngắn." },
    { en: "mark", ipa: "/mɑːrk/", vi: "điểm số; chấm điểm", e: "💯", ex: "She got a high mark.", exVi: "Em ấy được điểm cao." },
    { en: "pass", ipa: "/pæs/", vi: "đỗ, qua", e: "✅", ex: "I hope I pass the exam.", exVi: "Tôi hi vọng mình thi đỗ." },
    { en: "fail", ipa: "/feɪl/", vi: "trượt, không đạt", e: "❌", ex: "Don't worry if you fail.", exVi: "Đừng lo nếu bạn bị trượt." },
    { en: "revise", ipa: "/rɪˈvaɪz/", vi: "ôn tập", e: "📚", ex: "Students revise for the exam.", exVi: "Học sinh ôn thi." },
    { en: "practise", ipa: "/ˈpræktɪs/", vi: "luyện tập", e: "🔁", ex: "Practise speaking every day.", exVi: "Hãy luyện nói mỗi ngày." },
    { en: "mistake", ipa: "/mɪˈsteɪk/", vi: "lỗi sai", e: "⚠️", ex: "Everyone makes mistakes.", exVi: "Ai cũng mắc lỗi." },
    { en: "correct", ipa: "/kəˈrɛkt/", vi: "đúng; sửa", e: "✔️", ex: "Is this answer correct?", exVi: "Câu trả lời này có đúng không?" },
    { en: "answer sheet", ipa: "/ˈænsər ʃiːt/", vi: "phiếu trả lời", e: "📄", ex: "Write your answers on the answer sheet.", exVi: "Ghi đáp án vào phiếu trả lời." },
    { en: "result", ipa: "/rɪˈzʌlt/", vi: "kết quả", e: "📊", ex: "The results will come out next week.", exVi: "Kết quả sẽ có vào tuần sau." },
    { en: "certificate", ipa: "/sərˈtɪfɪkət/", vi: "chứng chỉ", e: "📜", ex: "I want to get a B1 certificate.", exVi: "Tôi muốn lấy chứng chỉ B1." },
    { en: "score", ipa: "/skɔːr/", vi: "điểm số", e: "🔢", ex: "What was your score?", exVi: "Bạn được bao nhiêu điểm?" },
    { en: "prepare", ipa: "/prɪˈpɛr/", vi: "chuẩn bị", e: "🗂️", ex: "I need to prepare for the test.", exVi: "Tôi cần chuẩn bị cho bài kiểm tra." },
    { en: "cheat", ipa: "/tʃiːt/", vi: "gian lận", e: "🙈", ex: "Cheating in exams is wrong.", exVi: "Gian lận trong thi cử là sai." }
  ]},
  { id: "a2-personality", level: "A2", title: "Tính cách con người", e: "🧑", words: [
    { en: "kind", ipa: "/kaɪnd/", vi: "tốt bụng", e: "🤗", ex: "My neighbour is very kind.", exVi: "Hàng xóm tôi rất tốt bụng." },
    { en: "friendly", ipa: "/ˈfrɛndli/", vi: "thân thiện", e: "😊", ex: "The students are friendly.", exVi: "Học sinh rất thân thiện." },
    { en: "honest", ipa: "/ˈɑːnɪst/", vi: "trung thực", e: "🤝", ex: "An honest person tells the truth.", exVi: "Người trung thực nói sự thật." },
    { en: "hard-working", ipa: "/ˌhɑːrdˈwɜːrkɪŋ/", vi: "chăm chỉ", e: "💪", ex: "She is a hard-working student.", exVi: "Em ấy là học sinh chăm chỉ." },
    { en: "lazy", ipa: "/ˈleɪzi/", vi: "lười biếng", e: "🛋️", ex: "Don't be lazy!", exVi: "Đừng lười biếng!" },
    { en: "shy", ipa: "/ʃaɪ/", vi: "nhút nhát", e: "☺️", ex: "He is shy in class.", exVi: "Cậu ấy nhút nhát trong lớp." },
    { en: "patient", ipa: "/ˈpeɪʃənt/", vi: "kiên nhẫn", e: "⏳", ex: "Teachers need to be patient.", exVi: "Giáo viên cần kiên nhẫn." },
    { en: "funny", ipa: "/ˈfʌni/", vi: "vui tính, hài hước", e: "😂", ex: "My colleague is very funny.", exVi: "Đồng nghiệp tôi rất vui tính." },
    { en: "clever", ipa: "/ˈklɛvər/", vi: "thông minh", e: "🧠", ex: "She is a clever girl.", exVi: "Cô bé rất thông minh." },
    { en: "polite", ipa: "/pəˈlaɪt/", vi: "lịch sự", e: "🙇", ex: "Please be polite to everyone.", exVi: "Hãy lịch sự với mọi người." },
    { en: "rude", ipa: "/ruːd/", vi: "thô lỗ", e: "😤", ex: "It's rude to interrupt.", exVi: "Ngắt lời người khác là bất lịch sự." },
    { en: "confident", ipa: "/ˈkɑːnfədənt/", vi: "tự tin", e: "😎", ex: "Be confident when you speak.", exVi: "Hãy tự tin khi nói." },
    { en: "generous", ipa: "/ˈdʒɛnərəs/", vi: "hào phóng", e: "🎁", ex: "My uncle is very generous.", exVi: "Chú tôi rất hào phóng." },
    { en: "careful", ipa: "/ˈkɛrfəl/", vi: "cẩn thận", e: "🔍", ex: "Be careful with this question.", exVi: "Hãy cẩn thận với câu hỏi này." },
    { en: "creative", ipa: "/kriˈeɪtɪv/", vi: "sáng tạo", e: "🎨", ex: "Creative students write good stories.", exVi: "Học sinh sáng tạo viết truyện hay." }
  ]},
  { id: "a2-sports", level: "A2", title: "Thể thao", e: "⚽", words: [
    { en: "football", ipa: "/ˈfʊtbɔːl/", vi: "bóng đá", e: "⚽", ex: "Vietnamese people love football.", exVi: "Người Việt rất mê bóng đá." },
    { en: "volleyball", ipa: "/ˈvɑːlibɔːl/", vi: "bóng chuyền", e: "🏐", ex: "We play volleyball after school.", exVi: "Chúng tôi chơi bóng chuyền sau giờ học." },
    { en: "badminton", ipa: "/ˈbædmɪntən/", vi: "cầu lông", e: "🏸", ex: "I play badminton with my colleagues.", exVi: "Tôi chơi cầu lông với đồng nghiệp." },
    { en: "table tennis", ipa: "/ˈteɪbəl ˈtɛnɪs/", vi: "bóng bàn", e: "🏓", ex: "Table tennis is fun.", exVi: "Bóng bàn rất vui." },
    { en: "running", ipa: "/ˈrʌnɪŋ/", vi: "chạy bộ", e: "🏃", ex: "Running is good for your health.", exVi: "Chạy bộ tốt cho sức khỏe." },
    { en: "yoga", ipa: "/ˈjoʊɡə/", vi: "yoga", e: "🧘", ex: "I do yoga in the morning.", exVi: "Tôi tập yoga vào buổi sáng." },
    { en: "team", ipa: "/tiːm/", vi: "đội", e: "👥", ex: "Our team won the match.", exVi: "Đội của chúng tôi đã thắng trận." },
    { en: "match", ipa: "/mætʃ/", vi: "trận đấu", e: "🏟️", ex: "The match starts at eight.", exVi: "Trận đấu bắt đầu lúc tám giờ." },
    { en: "win", ipa: "/wɪn/", vi: "thắng", e: "🏆", ex: "Who won the game?", exVi: "Ai thắng trận đấu?" },
    { en: "lose", ipa: "/luːz/", vi: "thua", e: "😞", ex: "We lost two to one.", exVi: "Chúng tôi thua hai một." },
    { en: "player", ipa: "/ˈpleɪər/", vi: "cầu thủ, người chơi", e: "🧑‍🦱", ex: "He is a famous player.", exVi: "Anh ấy là cầu thủ nổi tiếng." },
    { en: "coach", ipa: "/koʊtʃ/", vi: "huấn luyện viên", e: "📣", ex: "The coach is very strict.", exVi: "Huấn luyện viên rất nghiêm khắc." },
    { en: "score a goal", ipa: "/skɔːr ə ɡoʊl/", vi: "ghi bàn", e: "🥅", ex: "He scored a goal in the last minute.", exVi: "Anh ấy ghi bàn ở phút cuối." },
    { en: "fit", ipa: "/fɪt/", vi: "cân đối, khỏe mạnh", e: "💯", ex: "I want to keep fit.", exVi: "Tôi muốn giữ dáng khỏe mạnh." },
    { en: "competition", ipa: "/ˌkɑːmpəˈtɪʃən/", vi: "cuộc thi đấu", e: "🥇", ex: "She won a swimming competition.", exVi: "Cô ấy thắng một cuộc thi bơi." }
  ]},

  /* ===== B1 ===== */
  { id: "b1-edu", level: "B1", title: "Giáo dục", e: "🎓", words: [
    { en: "curriculum", ipa: "/kəˈrɪkjələm/", vi: "chương trình học", e: "📚", ex: "The new curriculum focuses on skills.", exVi: "Chương trình mới chú trọng kĩ năng." },
    { en: "assessment", ipa: "/əˈsɛsmənt/", vi: "sự đánh giá", e: "✅", ex: "Assessment should help students improve.", exVi: "Đánh giá nên giúp học sinh tiến bộ." },
    { en: "knowledge", ipa: "/ˈnɑːlɪdʒ/", vi: "kiến thức", e: "🧠", ex: "Reading broadens your knowledge.", exVi: "Đọc sách mở rộng kiến thức." },
    { en: "skill", ipa: "/skɪl/", vi: "kĩ năng", e: "🛠️", ex: "Critical thinking is an important skill.", exVi: "Tư duy phản biện là kĩ năng quan trọng." },
    { en: "encourage", ipa: "/ɪnˈkɜːrɪdʒ/", vi: "khuyến khích", e: "👏", ex: "Teachers encourage students to ask questions.", exVi: "Giáo viên khuyến khích học sinh đặt câu hỏi." },
    { en: "improve", ipa: "/ɪmˈpruːv/", vi: "cải thiện", e: "📈", ex: "I want to improve my English.", exVi: "Tôi muốn cải thiện tiếng Anh." },
    { en: "literature", ipa: "/ˈlɪtərətʃər/", vi: "văn học", e: "📜", ex: "Vietnamese literature is rich and deep.", exVi: "Văn học Việt Nam phong phú và sâu sắc." },
    { en: "achievement", ipa: "/əˈtʃiːvmənt/", vi: "thành tích", e: "🏆", ex: "Her achievement made us proud.", exVi: "Thành tích của em khiến chúng tôi tự hào." },
    { en: "graduate", ipa: "/ˈɡrædʒueɪt/", vi: "tốt nghiệp", e: "🎓", ex: "She graduated from university in 2012.", exVi: "Cô ấy tốt nghiệp đại học năm 2012." },
    { en: "qualification", ipa: "/ˌkwɑːləfɪˈkeɪʃən/", vi: "bằng cấp", e: "📜", ex: "You need a teaching qualification.", exVi: "Bạn cần có bằng sư phạm." },
    { en: "attend", ipa: "/əˈtɛnd/", vi: "tham dự, đi học", e: "🏫", ex: "All students must attend the meeting.", exVi: "Tất cả học sinh phải dự buổi họp." },
    { en: "lecture", ipa: "/ˈlɛktʃər/", vi: "bài giảng", e: "🎙️", ex: "The lecture lasted two hours.", exVi: "Bài giảng kéo dài hai tiếng." },
    { en: "scholarship", ipa: "/ˈskɑːlərʃɪp/", vi: "học bổng", e: "💰", ex: "He won a scholarship to study abroad.", exVi: "Cậu ấy giành học bổng du học." },
    { en: "discipline", ipa: "/ˈdɪsəplɪn/", vi: "kỷ luật", e: "📏", ex: "Good discipline helps students learn.", exVi: "Kỷ luật tốt giúp học sinh học tập." },
    { en: "motivate", ipa: "/ˈmoʊtəveɪt/", vi: "tạo động lực", e: "🔥", ex: "Good teachers motivate their students.", exVi: "Giáo viên giỏi tạo động lực cho học sinh." }
  ]},
  { id: "b1-reading", level: "B1", title: "Từ dùng khi đọc tài liệu", e: "📄", words: [
    { en: "however", ipa: "/haʊˈɛvər/", vi: "tuy nhiên", e: "↔️", ex: "The plan is good. However, it is expensive.", exVi: "Kế hoạch tốt. Tuy nhiên, nó tốn kém." },
    { en: "therefore", ipa: "/ˈðɛrfɔːr/", vi: "vì vậy", e: "➡️", ex: "It rained; therefore, the match was cancelled.", exVi: "Trời mưa, vì vậy trận đấu bị hủy." },
    { en: "according to", ipa: "/əˈkɔːrdɪŋ tə/", vi: "theo (nguồn nào đó)", e: "📰", ex: "According to the report, sales increased.", exVi: "Theo báo cáo, doanh số đã tăng." },
    { en: "significant", ipa: "/sɪɡˈnɪfɪkənt/", vi: "đáng kể, quan trọng", e: "❗", ex: "There was a significant change.", exVi: "Đã có một thay đổi đáng kể." },
    { en: "research", ipa: "/rɪˈsɜːrtʃ/", vi: "nghiên cứu", e: "🔬", ex: "Research shows that sleep helps memory.", exVi: "Nghiên cứu cho thấy giấc ngủ giúp trí nhớ." },
    { en: "purpose", ipa: "/ˈpɜːrpəs/", vi: "mục đích", e: "🎯", ex: "What is the purpose of this text?", exVi: "Mục đích của văn bản này là gì?" },
    { en: "main idea", ipa: "/meɪn aɪˈdiə/", vi: "ý chính", e: "💡", ex: "Find the main idea of the paragraph.", exVi: "Hãy tìm ý chính của đoạn văn." },
    { en: "conclusion", ipa: "/kənˈkluːʒən/", vi: "kết luận", e: "🏁", ex: "In conclusion, reading is useful.", exVi: "Tóm lại, việc đọc rất có ích." },
    { en: "evidence", ipa: "/ˈɛvɪdəns/", vi: "bằng chứng", e: "🔎", ex: "There is no evidence for this claim.", exVi: "Không có bằng chứng cho nhận định này." },
    { en: "claim", ipa: "/kleɪm/", vi: "nhận định, khẳng định", e: "📢", ex: "The writer claims that reading is declining.", exVi: "Tác giả khẳng định việc đọc đang giảm sút." },
    { en: "summary", ipa: "/ˈsʌməri/", vi: "bản tóm tắt", e: "📝", ex: "Write a short summary of the text.", exVi: "Hãy viết bản tóm tắt ngắn của văn bản." },
    { en: "detail", ipa: "/ˈdiːteɪl/", vi: "chi tiết", e: "🔬", ex: "Read the details carefully.", exVi: "Hãy đọc kỹ các chi tiết." },
    { en: "for example", ipa: "/fər ɪɡˈzæmpəl/", vi: "ví dụ", e: "👉", ex: "Some fruits, for example mangoes, are sweet.", exVi: "Một số loại quả, ví dụ xoài, có vị ngọt." },
    { en: "in addition", ipa: "/ɪn əˈdɪʃən/", vi: "ngoài ra", e: "➕", ex: "In addition, the plan is cheap.", exVi: "Ngoài ra, kế hoạch còn rẻ." },
    { en: "on the other hand", ipa: "/ɔːn ðə ˈʌðər hænd/", vi: "mặt khác", e: "🤲", ex: "On the other hand, it takes time.", exVi: "Mặt khác, việc đó tốn thời gian." }
  ]},
  { id: "b1-tech", level: "B1", title: "Công nghệ", e: "💻", words: [
    { en: "device", ipa: "/dɪˈvaɪs/", vi: "thiết bị", e: "📱", ex: "Students use digital devices to learn.", exVi: "Học sinh dùng thiết bị số để học." },
    { en: "download", ipa: "/ˈdaʊnloʊd/", vi: "tải xuống", e: "⬇️", ex: "You can download the file here.", exVi: "Bạn có thể tải tệp ở đây." },
    { en: "password", ipa: "/ˈpæswɜːrd/", vi: "mật khẩu", e: "🔑", ex: "Never share your password.", exVi: "Đừng bao giờ chia sẻ mật khẩu." },
    { en: "online", ipa: "/ˈɔːnlaɪn/", vi: "trực tuyến", e: "🌐", ex: "We had an online meeting.", exVi: "Chúng tôi đã họp trực tuyến." },
    { en: "artificial intelligence", ipa: "/ˌɑːrtɪˈfɪʃəl ɪnˈtɛlɪdʒəns/", vi: "trí tuệ nhân tạo", e: "🤖", ex: "Artificial intelligence can support teachers.", exVi: "Trí tuệ nhân tạo có thể hỗ trợ giáo viên." },
    { en: "data", ipa: "/ˈdætə/", vi: "dữ liệu", e: "🗂️", ex: "Protect your personal data.", exVi: "Hãy bảo vệ dữ liệu cá nhân." },
    { en: "update", ipa: "/ˈʌpdeɪt/", vi: "cập nhật", e: "🔄", ex: "Please update the app.", exVi: "Vui lòng cập nhật ứng dụng." },
    { en: "social media", ipa: "/ˈsoʊʃəl ˈmiːdiə/", vi: "mạng xã hội", e: "💬", ex: "Teenagers spend a lot of time on social media.", exVi: "Thanh thiếu niên dành nhiều thời gian cho mạng xã hội." },
    { en: "app", ipa: "/æp/", vi: "ứng dụng", e: "📲", ex: "I use an app to learn English.", exVi: "Tôi dùng ứng dụng để học tiếng Anh." },
    { en: "website", ipa: "/ˈwɛbsaɪt/", vi: "trang web", e: "🌐", ex: "The school website has a lot of news.", exVi: "Trang web của trường có nhiều tin tức." },
    { en: "search", ipa: "/sɜːrtʃ/", vi: "tìm kiếm", e: "🔍", ex: "Search for the answer online.", exVi: "Hãy tìm câu trả lời trên mạng." },
    { en: "upload", ipa: "/ˈʌploʊd/", vi: "tải lên", e: "⬆️", ex: "Upload your essay before Friday.", exVi: "Tải bài luận lên trước thứ Sáu." },
    { en: "screen", ipa: "/skriːn/", vi: "màn hình", e: "🖥️", ex: "Don't look at the screen for too long.", exVi: "Đừng nhìn màn hình quá lâu." },
    { en: "privacy", ipa: "/ˈpraɪvəsi/", vi: "quyền riêng tư", e: "🔒", ex: "Respect other people's privacy.", exVi: "Hãy tôn trọng quyền riêng tư của người khác." },
    { en: "fake news", ipa: "/feɪk nuːz/", vi: "tin giả", e: "📰", ex: "Be careful with fake news.", exVi: "Hãy cẩn thận với tin giả." }
  ]},
  { id: "b1-env", level: "B1", title: "Môi trường & xã hội", e: "🌍", words: [
    { en: "environment", ipa: "/ɪnˈvaɪrənmənt/", vi: "môi trường", e: "🌍", ex: "We must protect the environment.", exVi: "Chúng ta phải bảo vệ môi trường." },
    { en: "pollution", ipa: "/pəˈluːʃən/", vi: "sự ô nhiễm", e: "🏭", ex: "Air pollution is a big problem in cities.", exVi: "Ô nhiễm không khí là vấn đề lớn ở thành phố." },
    { en: "recycle", ipa: "/riˈsaɪkəl/", vi: "tái chế", e: "♻️", ex: "We recycle plastic bottles.", exVi: "Chúng tôi tái chế chai nhựa." },
    { en: "community", ipa: "/kəˈmjuːnəti/", vi: "cộng đồng", e: "🏘️", ex: "Volunteers help the local community.", exVi: "Tình nguyện viên giúp đỡ cộng đồng địa phương." },
    { en: "responsibility", ipa: "/rɪˌspɑːnsəˈbɪləti/", vi: "trách nhiệm", e: "🤲", ex: "It is everyone's responsibility.", exVi: "Đó là trách nhiệm của mọi người." },
    { en: "climate change", ipa: "/ˈklaɪmɪt tʃeɪndʒ/", vi: "biến đổi khí hậu", e: "🌡️", ex: "Climate change affects farmers.", exVi: "Biến đổi khí hậu ảnh hưởng đến nông dân." },
    { en: "reduce", ipa: "/rɪˈduːs/", vi: "giảm bớt", e: "📉", ex: "We should reduce plastic waste.", exVi: "Chúng ta nên giảm rác thải nhựa." },
    { en: "solution", ipa: "/səˈluːʃən/", vi: "giải pháp", e: "🔑", ex: "We need a practical solution.", exVi: "Chúng ta cần một giải pháp thiết thực." },
    { en: "waste", ipa: "/weɪst/", vi: "rác thải; lãng phí", e: "🗑️", ex: "Don't waste water.", exVi: "Đừng lãng phí nước." },
    { en: "plastic", ipa: "/ˈplæstɪk/", vi: "nhựa", e: "🧴", ex: "Plastic bags harm the ocean.", exVi: "Túi nhựa gây hại cho đại dương." },
    { en: "energy", ipa: "/ˈɛnərdʒi/", vi: "năng lượng", e: "⚡", ex: "Solar energy is clean.", exVi: "Năng lượng mặt trời là năng lượng sạch." },
    { en: "protect", ipa: "/prəˈtɛkt/", vi: "bảo vệ", e: "🛡️", ex: "We should protect wild animals.", exVi: "Chúng ta nên bảo vệ động vật hoang dã." },
    { en: "forest", ipa: "/ˈfɔːrɪst/", vi: "rừng", e: "🌲", ex: "Forests give us clean air.", exVi: "Rừng cho ta không khí trong lành." },
    { en: "volunteer", ipa: "/ˌvɑːlənˈtɪr/", vi: "tình nguyện viên; tình nguyện", e: "🙋", ex: "Students volunteer to clean the beach.", exVi: "Học sinh tình nguyện dọn dẹp bãi biển." },
    { en: "poverty", ipa: "/ˈpɑːvərti/", vi: "sự nghèo đói", e: "🏚️", ex: "Education helps reduce poverty.", exVi: "Giáo dục giúp giảm nghèo." }
  ]},
  { id: "b1-verbs", level: "B1", title: "Động từ học thuật", e: "🧩", words: [
    { en: "analyse", ipa: "/ˈænəlaɪz/", vi: "phân tích", e: "🔬", ex: "Analyse the poem's structure.", exVi: "Hãy phân tích cấu trúc bài thơ." },
    { en: "compare", ipa: "/kəmˈpɛr/", vi: "so sánh", e: "⚖️", ex: "Compare the two characters.", exVi: "Hãy so sánh hai nhân vật." },
    { en: "describe", ipa: "/dɪˈskraɪb/", vi: "miêu tả", e: "🖋️", ex: "Describe your hometown.", exVi: "Hãy miêu tả quê hương bạn." },
    { en: "explain", ipa: "/ɪkˈspleɪn/", vi: "giải thích", e: "💬", ex: "Can you explain this word?", exVi: "Bạn giải thích từ này được không?" },
    { en: "suggest", ipa: "/səˈdʒɛst/", vi: "gợi ý, đề xuất", e: "💡", ex: "I suggest reading every day.", exVi: "Tôi đề xuất đọc sách mỗi ngày." },
    { en: "support", ipa: "/səˈpɔːrt/", vi: "ủng hộ, hỗ trợ", e: "🤝", ex: "The data support this idea.", exVi: "Dữ liệu ủng hộ ý kiến này." },
    { en: "argue", ipa: "/ˈɑːrɡjuː/", vi: "lập luận, tranh luận", e: "🗣️", ex: "The author argues that money cannot buy happiness.", exVi: "Tác giả lập luận rằng tiền không mua được hạnh phúc." },
    { en: "influence", ipa: "/ˈɪnfluəns/", vi: "ảnh hưởng", e: "🌊", ex: "Parents influence their children.", exVi: "Cha mẹ ảnh hưởng đến con cái." },
    { en: "develop", ipa: "/dɪˈvɛləp/", vi: "phát triển", e: "🌱", ex: "Reading helps develop imagination.", exVi: "Đọc sách giúp phát triển trí tưởng tượng." },
    { en: "increase", ipa: "/ɪnˈkriːs/", vi: "tăng lên", e: "📈", ex: "The number of readers increased.", exVi: "Số lượng người đọc đã tăng." },
    { en: "decrease", ipa: "/dɪˈkriːs/", vi: "giảm xuống", e: "📉", ex: "Prices decreased last month.", exVi: "Giá đã giảm vào tháng trước." },
    { en: "achieve", ipa: "/əˈtʃiːv/", vi: "đạt được", e: "🏅", ex: "She achieved her goal.", exVi: "Cô ấy đã đạt được mục tiêu." },
    { en: "require", ipa: "/rɪˈkwaɪər/", vi: "đòi hỏi, yêu cầu", e: "📋", ex: "This job requires patience.", exVi: "Công việc này đòi hỏi sự kiên nhẫn." },
    { en: "involve", ipa: "/ɪnˈvɑːlv/", vi: "bao gồm, liên quan", e: "🔗", ex: "The project involves all students.", exVi: "Dự án có sự tham gia của tất cả học sinh." },
    { en: "consider", ipa: "/kənˈsɪdər/", vi: "cân nhắc, xem xét", e: "🤔", ex: "Please consider my suggestion.", exVi: "Xin hãy cân nhắc đề xuất của tôi." }
  ]},
  { id: "b1-adj", level: "B1", title: "Tính từ học thuật", e: "🏷️", words: [
    { en: "essential", ipa: "/ɪˈsɛnʃəl/", vi: "thiết yếu", e: "🔑", ex: "Water is essential for life.", exVi: "Nước thiết yếu cho sự sống." },
    { en: "effective", ipa: "/ɪˈfɛktɪv/", vi: "hiệu quả", e: "🎯", ex: "This is an effective method.", exVi: "Đây là một phương pháp hiệu quả." },
    { en: "efficient", ipa: "/ɪˈfɪʃənt/", vi: "năng suất, ít lãng phí", e: "⚙️", ex: "We need a more efficient system.", exVi: "Chúng ta cần một hệ thống hiệu quả hơn." },
    { en: "appropriate", ipa: "/əˈproʊpriət/", vi: "phù hợp", e: "👌", ex: "Wear appropriate clothes to school.", exVi: "Hãy mặc trang phục phù hợp đến trường." },
    { en: "relevant", ipa: "/ˈrɛləvənt/", vi: "liên quan, thích hợp", e: "📎", ex: "Give relevant examples.", exVi: "Hãy đưa ra ví dụ liên quan." },
    { en: "common", ipa: "/ˈkɑːmən/", vi: "phổ biến, chung", e: "👥", ex: "It is a common mistake.", exVi: "Đó là một lỗi phổ biến." },
    { en: "complex", ipa: "/ˈkɑːmplɛks/", vi: "phức tạp", e: "🧶", ex: "The problem is complex.", exVi: "Vấn đề này phức tạp." },
    { en: "positive", ipa: "/ˈpɑːzətɪv/", vi: "tích cực", e: "➕", ex: "Stay positive!", exVi: "Hãy luôn tích cực!" },
    { en: "negative", ipa: "/ˈnɛɡətɪv/", vi: "tiêu cực", e: "➖", ex: "Social media can have negative effects.", exVi: "Mạng xã hội có thể có tác động tiêu cực." },
    { en: "modern", ipa: "/ˈmɑːdərn/", vi: "hiện đại", e: "🏙️", ex: "Modern life is busy.", exVi: "Cuộc sống hiện đại bận rộn." },
    { en: "traditional values", ipa: "/trəˈdɪʃənəl ˈvæljuːz/", vi: "giá trị truyền thống", e: "🏯", ex: "We should keep traditional values.", exVi: "Chúng ta nên giữ gìn giá trị truyền thống." },
    { en: "necessary", ipa: "/ˈnɛsəsɛri/", vi: "cần thiết", e: "❗", ex: "Is it necessary to book in advance?", exVi: "Có cần đặt trước không?" },
    { en: "possible", ipa: "/ˈpɑːsəbəl/", vi: "có thể", e: "✔️", ex: "Is it possible to change the date?", exVi: "Có thể đổi ngày được không?" },
    { en: "useful", ipa: "/ˈjuːsfəl/", vi: "hữu ích", e: "🧰", ex: "This dictionary is very useful.", exVi: "Quyển từ điển này rất hữu ích." },
    { en: "various", ipa: "/ˈvɛriəs/", vi: "đa dạng, khác nhau", e: "🌈", ex: "Students have various interests.", exVi: "Học sinh có nhiều sở thích khác nhau." }
  ]},
  { id: "b1-linking", level: "B1", title: "Từ nối trong bài viết", e: "🔗", words: [
    { en: "firstly", ipa: "/ˈfɜːrstli/", vi: "thứ nhất, trước hết", e: "1️⃣", ex: "Firstly, let me introduce myself.", exVi: "Trước hết, xin cho tôi giới thiệu bản thân." },
    { en: "finally", ipa: "/ˈfaɪnəli/", vi: "cuối cùng", e: "🏁", ex: "Finally, I would like to thank you.", exVi: "Cuối cùng, tôi xin cảm ơn các bạn." },
    { en: "moreover", ipa: "/mɔːrˈoʊvər/", vi: "hơn nữa", e: "➕", ex: "Moreover, it is good for your health.", exVi: "Hơn nữa, điều đó tốt cho sức khỏe." },
    { en: "although", ipa: "/ɔːlˈðoʊ/", vi: "mặc dù", e: "🔀", ex: "Although it rained, we went out.", exVi: "Mặc dù trời mưa, chúng tôi vẫn ra ngoài." },
    { en: "because", ipa: "/bɪˈkʌz/", vi: "bởi vì", e: "❓", ex: "I stayed home because I was ill.", exVi: "Tôi ở nhà vì bị ốm." },
    { en: "so", ipa: "/soʊ/", vi: "vì vậy, nên", e: "➡️", ex: "It was late, so I went home.", exVi: "Trời đã muộn nên tôi về nhà." },
    { en: "but", ipa: "/bʌt/", vi: "nhưng", e: "↩️", ex: "It's cheap but good.", exVi: "Nó rẻ nhưng tốt." },
    { en: "while", ipa: "/waɪl/", vi: "trong khi", e: "⏱️", ex: "I read while my son sleeps.", exVi: "Tôi đọc sách trong khi con trai ngủ." },
    { en: "unless", ipa: "/ənˈlɛs/", vi: "trừ khi", e: "🚧", ex: "You won't improve unless you practise.", exVi: "Bạn sẽ không tiến bộ trừ khi luyện tập." },
    { en: "as a result", ipa: "/æz ə rɪˈzʌlt/", vi: "kết quả là", e: "📌", ex: "He studied hard. As a result, he passed.", exVi: "Cậu ấy học chăm. Kết quả là cậu ấy thi đỗ." },
    { en: "in other words", ipa: "/ɪn ˈʌðər wɜːrdz/", vi: "nói cách khác", e: "🔁", ex: "In other words, practice makes perfect.", exVi: "Nói cách khác, có công mài sắt có ngày nên kim." },
    { en: "for instance", ipa: "/fər ˈɪnstəns/", vi: "chẳng hạn", e: "👉", ex: "Many poets, for instance Xuan Dieu, wrote about love.", exVi: "Nhiều nhà thơ, chẳng hạn Xuân Diệu, viết về tình yêu." },
    { en: "in my opinion", ipa: "/ɪn maɪ əˈpɪnjən/", vi: "theo tôi", e: "💭", ex: "In my opinion, reading is important.", exVi: "Theo tôi, việc đọc rất quan trọng." },
    { en: "instead of", ipa: "/ɪnˈstɛd əv/", vi: "thay vì", e: "🔄", ex: "Walk instead of driving.", exVi: "Hãy đi bộ thay vì lái xe." },
    { en: "despite", ipa: "/dɪˈspaɪt/", vi: "mặc dù, bất chấp", e: "💪", ex: "Despite the rain, the festival continued.", exVi: "Bất chấp trời mưa, lễ hội vẫn tiếp tục." }
  ]},
  { id: "b1-news", level: "B1", title: "Báo chí & truyền thông", e: "📰", words: [
    { en: "newspaper", ipa: "/ˈnuːzpeɪpər/", vi: "tờ báo", e: "🗞️", ex: "My father reads the newspaper every morning.", exVi: "Bố tôi đọc báo mỗi sáng." },
    { en: "article", ipa: "/ˈɑːrtɪkəl/", vi: "bài báo", e: "📄", ex: "I read an interesting article about education.", exVi: "Tôi đọc một bài báo thú vị về giáo dục." },
    { en: "headline", ipa: "/ˈhɛdlaɪn/", vi: "tiêu đề bài báo", e: "🔠", ex: "The headline was shocking.", exVi: "Tiêu đề bài báo gây sốc." },
    { en: "journalist", ipa: "/ˈdʒɜːrnəlɪst/", vi: "nhà báo", e: "🎙️", ex: "The journalist interviewed the principal.", exVi: "Nhà báo phỏng vấn thầy hiệu trưởng." },
    { en: "interview", ipa: "/ˈɪntərvjuː/", vi: "cuộc phỏng vấn; phỏng vấn", e: "🎤", ex: "I have a job interview tomorrow.", exVi: "Ngày mai tôi có buổi phỏng vấn xin việc." },
    { en: "advertisement", ipa: "/ˌædvərˈtaɪzmənt/", vi: "quảng cáo", e: "📺", ex: "There are too many advertisements on TV.", exVi: "Trên TV có quá nhiều quảng cáo." },
    { en: "audience", ipa: "/ˈɔːdiəns/", vi: "khán giả", e: "👥", ex: "The audience clapped loudly.", exVi: "Khán giả vỗ tay rất to." },
    { en: "broadcast", ipa: "/ˈbrɔːdkæst/", vi: "phát sóng", e: "📡", ex: "The match was broadcast live.", exVi: "Trận đấu được phát sóng trực tiếp." },
    { en: "event", ipa: "/ɪˈvɛnt/", vi: "sự kiện", e: "🎪", ex: "The event was held at our school.", exVi: "Sự kiện được tổ chức tại trường chúng tôi." },
    { en: "press", ipa: "/prɛs/", vi: "báo giới", e: "📰", ex: "The press wrote about the festival.", exVi: "Báo giới đã viết về lễ hội." },
    { en: "opinion", ipa: "/əˈpɪnjən/", vi: "ý kiến", e: "💬", ex: "What is your opinion?", exVi: "Ý kiến của bạn là gì?" },
    { en: "information", ipa: "/ˌɪnfərˈmeɪʃən/", vi: "thông tin", e: "ℹ️", ex: "I need more information.", exVi: "Tôi cần thêm thông tin." },
    { en: "source", ipa: "/sɔːrs/", vi: "nguồn", e: "🔗", ex: "Check the source of the news.", exVi: "Hãy kiểm tra nguồn của tin tức." },
    { en: "public", ipa: "/ˈpʌblɪk/", vi: "công chúng; công khai", e: "🌍", ex: "The library is open to the public.", exVi: "Thư viện mở cửa cho công chúng." },
    { en: "issue", ipa: "/ˈɪʃuː/", vi: "vấn đề", e: "❗", ex: "Pollution is a serious issue.", exVi: "Ô nhiễm là vấn đề nghiêm trọng." }
  ]},
  { id: "b1-science", level: "B1", title: "Khoa học & khám phá", e: "🔬", words: [
    { en: "science", ipa: "/ˈsaɪəns/", vi: "khoa học", e: "🧪", ex: "Science helps us understand the world.", exVi: "Khoa học giúp ta hiểu thế giới." },
    { en: "scientist", ipa: "/ˈsaɪəntɪst/", vi: "nhà khoa học", e: "👩‍🔬", ex: "Scientists study climate change.", exVi: "Các nhà khoa học nghiên cứu biến đổi khí hậu." },
    { en: "experiment", ipa: "/ɪkˈspɛrɪmənt/", vi: "thí nghiệm", e: "⚗️", ex: "We did an experiment in class.", exVi: "Chúng tôi làm thí nghiệm trong lớp." },
    { en: "discover", ipa: "/dɪˈskʌvər/", vi: "khám phá, phát hiện", e: "🔭", ex: "They discovered a new planet.", exVi: "Họ phát hiện ra một hành tinh mới." },
    { en: "invent", ipa: "/ɪnˈvɛnt/", vi: "phát minh", e: "💡", ex: "Who invented the telephone?", exVi: "Ai đã phát minh ra điện thoại?" },
    { en: "invention", ipa: "/ɪnˈvɛnʃən/", vi: "sự phát minh", e: "⚙️", ex: "The internet is a great invention.", exVi: "Internet là một phát minh vĩ đại." },
    { en: "observe", ipa: "/əbˈzɜːrv/", vi: "quan sát", e: "👀", ex: "Observe the plants every day.", exVi: "Hãy quan sát cây mỗi ngày." },
    { en: "theory", ipa: "/ˈθiːəri/", vi: "lý thuyết", e: "📐", ex: "This theory is difficult to understand.", exVi: "Lý thuyết này khó hiểu." },
    { en: "space", ipa: "/speɪs/", vi: "vũ trụ, không gian", e: "🚀", ex: "I'd love to travel to space.", exVi: "Tôi rất muốn du hành vũ trụ." },
    { en: "planet", ipa: "/ˈplænət/", vi: "hành tinh", e: "🪐", ex: "Earth is our planet.", exVi: "Trái Đất là hành tinh của chúng ta." },
    { en: "medical research", ipa: "/ˈmɛdɪkəl rɪˈsɜːrtʃ/", vi: "nghiên cứu y học", e: "🧫", ex: "Medical research saves lives.", exVi: "Nghiên cứu y học cứu sống nhiều người." },
    { en: "laboratory", ipa: "/ˈlæbrətɔːri/", vi: "phòng thí nghiệm", e: "🧑‍🔬", ex: "The laboratory is well equipped.", exVi: "Phòng thí nghiệm được trang bị tốt." },
    { en: "measure", ipa: "/ˈmɛʒər/", vi: "đo lường", e: "📏", ex: "Measure the temperature every hour.", exVi: "Đo nhiệt độ mỗi giờ." },
    { en: "prove", ipa: "/pruːv/", vi: "chứng minh", e: "✅", ex: "Can you prove it?", exVi: "Bạn chứng minh được không?" },
    { en: "knowledge gap", ipa: "/ˈnɑːlɪdʒ ɡæp/", vi: "lỗ hổng kiến thức", e: "🕳️", ex: "This test shows my knowledge gaps.", exVi: "Bài kiểm tra này cho thấy lỗ hổng kiến thức của tôi." }
  ]},
  { id: "b1-literature", level: "B1", title: "Văn học & giảng dạy", e: "📜", words: [
    { en: "poem", ipa: "/ˈpoʊəm/", vi: "bài thơ", e: "📃", ex: "This poem is about the sea.", exVi: "Bài thơ này viết về biển." },
    { en: "poet", ipa: "/ˈpoʊət/", vi: "nhà thơ", e: "🖋️", ex: "Xuan Dieu is a famous poet.", exVi: "Xuân Diệu là nhà thơ nổi tiếng." },
    { en: "novel", ipa: "/ˈnɑːvəl/", vi: "tiểu thuyết", e: "📕", ex: "I am reading a long novel.", exVi: "Tôi đang đọc một cuốn tiểu thuyết dài." },
    { en: "short story", ipa: "/ʃɔːrt ˈstɔːri/", vi: "truyện ngắn", e: "📗", ex: "\"Chi Pheo\" is a famous short story.", exVi: "\"Chí Phèo\" là một truyện ngắn nổi tiếng." },
    { en: "character", ipa: "/ˈkærəktər/", vi: "nhân vật", e: "🎭", ex: "The main character is a poor farmer.", exVi: "Nhân vật chính là một người nông dân nghèo." },
    { en: "plot", ipa: "/plɑːt/", vi: "cốt truyện", e: "🧵", ex: "The plot is simple but moving.", exVi: "Cốt truyện đơn giản nhưng cảm động." },
    { en: "theme", ipa: "/θiːm/", vi: "chủ đề", e: "🎯", ex: "The theme of the story is love.", exVi: "Chủ đề của câu chuyện là tình yêu." },
    { en: "author", ipa: "/ˈɔːθər/", vi: "tác giả", e: "✍️", ex: "Who is the author of this book?", exVi: "Ai là tác giả cuốn sách này?" },
    { en: "setting", ipa: "/ˈsɛtɪŋ/", vi: "bối cảnh", e: "🏞️", ex: "The setting is a village in the north.", exVi: "Bối cảnh là một ngôi làng ở miền Bắc." },
    { en: "image", ipa: "/ˈɪmɪdʒ/", vi: "hình ảnh", e: "🖼️", ex: "The poem has many beautiful images.", exVi: "Bài thơ có nhiều hình ảnh đẹp." },
    { en: "essay", ipa: "/ˈɛseɪ/", vi: "bài luận, bài văn", e: "📝", ex: "Students write an essay every month.", exVi: "Học sinh viết một bài văn mỗi tháng." },
    { en: "lesson plan", ipa: "/ˈlɛsən plæn/", vi: "kế hoạch bài dạy", e: "🗒️", ex: "I prepare my lesson plans on Sunday.", exVi: "Tôi soạn giáo án vào Chủ nhật." },
    { en: "group work", ipa: "/ɡruːp wɜːrk/", vi: "làm việc nhóm", e: "👥", ex: "Group work helps students share ideas.", exVi: "Làm việc nhóm giúp học sinh chia sẻ ý tưởng." },
    { en: "feedback", ipa: "/ˈfiːdbæk/", vi: "nhận xét, phản hồi", e: "💬", ex: "Teachers give feedback on essays.", exVi: "Giáo viên nhận xét bài văn." },
    { en: "imagination", ipa: "/ɪˌmædʒɪˈneɪʃən/", vi: "trí tưởng tượng", e: "🌈", ex: "Children have a rich imagination.", exVi: "Trẻ em có trí tưởng tượng phong phú." }
  ]}
];

/* ---------- 2. NGỮ PHÁP ----------
   q: câu hỏi | o: các lựa chọn | a: số thứ tự đáp án đúng (bắt đầu từ 0) */
const GRAMMAR = [
  /* A0 */
  { id: "g-a0-be", level: "A0", title: "Động từ to be: am / is / are",
    explain: "• I → <b>am</b>: I am a teacher.<br>• He / She / It / tên 1 người → <b>is</b>: She is a student.<br>• You / We / They / nhiều người → <b>are</b>: They are my friends.<br>Phủ định thêm <b>not</b>: I am not tired. Câu hỏi đưa be lên đầu: <i>Are you a teacher?</i>",
    qs: [
      { q: "I ___ a teacher.", o: ["am", "is", "are"], a: 0 },
      { q: "My mother ___ kind.", o: ["am", "is", "are"], a: 1 },
      { q: "They ___ students.", o: ["is", "am", "are"], a: 2 },
      { q: "___ you hungry?", o: ["Is", "Are", "Am"], a: 1 },
      { q: "It ___ not cold today.", o: ["is", "are", "am"], a: 0 }
    ]},
  { id: "g-a0-article", level: "A0", title: "Mạo từ a / an",
    explain: "Dùng trước danh từ số ít đếm được.<br>• <b>an</b> trước <u>âm</u> nguyên âm (a, e, i, o, u): an apple, an hour (h câm).<br>• <b>a</b> trước âm phụ âm: a book, a university (u đọc /ju/).",
    qs: [
      { q: "I have ___ apple.", o: ["a", "an"], a: 1 },
      { q: "She is ___ teacher.", o: ["a", "an"], a: 0 },
      { q: "Wait ___ hour, please.", o: ["a", "an"], a: 1 },
      { q: "He studies at ___ university.", o: ["a", "an"], a: 0 },
      { q: "This is ___ egg.", o: ["a", "an"], a: 1 }
    ]},
  { id: "g-a0-plural", level: "A0", title: "Danh từ số nhiều",
    explain: "• Thường thêm <b>-s</b>: book → books.<br>• Tận cùng s, x, ch, sh → thêm <b>-es</b>: class → classes, box → boxes.<br>• Phụ âm + y → <b>-ies</b>: city → cities.<br>• Bất quy tắc: man → men, woman → women, child → children.",
    qs: [
      { q: "one class → two ___", o: ["classs", "classes", "classies"], a: 1 },
      { q: "one city → three ___", o: ["citys", "cities", "cityes"], a: 1 },
      { q: "one child → many ___", o: ["childs", "childrens", "children"], a: 2 },
      { q: "one book → five ___", o: ["books", "bookes", "book"], a: 0 },
      { q: "one woman → two ___", o: ["womans", "women", "womens"], a: 1 }
    ]},
  { id: "g-a0-this", level: "A0", title: "This / That / These / Those",
    explain: "• Gần, số ít: <b>this</b> (cái này). Gần, số nhiều: <b>these</b>.<br>• Xa, số ít: <b>that</b> (cái kia). Xa, số nhiều: <b>those</b>.<br>Ví dụ: This is my pen. Those are my students.",
    qs: [
      { q: "___ is my book. (ở gần, 1 quyển)", o: ["This", "These", "Those"], a: 0 },
      { q: "___ are my students. (ở xa, nhiều người)", o: ["That", "Those", "This"], a: 1 },
      { q: "___ shoes are new. (ở gần, nhiều)", o: ["This", "That", "These"], a: 2 },
      { q: "Look at ___ house over there.", o: ["that", "these", "this"], a: 0 },
      { q: "Are ___ your keys? (ở gần)", o: ["this", "these", "that"], a: 1 }
    ]},

  /* A1 */
  { id: "g-a1-present", level: "A1", title: "Thì hiện tại đơn",
    explain: "Diễn tả thói quen, sự thật.<br>• I/You/We/They + động từ nguyên mẫu: I <b>teach</b> literature.<br>• He/She/It + động từ thêm <b>-s/-es</b>: She <b>teaches</b>, He <b>goes</b>.<br>• Phủ định: don't / doesn't + nguyên mẫu. Hỏi: Do/Does + chủ ngữ + nguyên mẫu?",
    qs: [
      { q: "She ___ to school by bike.", o: ["go", "goes", "going"], a: 1 },
      { q: "I ___ coffee every morning.", o: ["drink", "drinks", "drinking"], a: 0 },
      { q: "He ___ like fish.", o: ["don't", "doesn't", "isn't"], a: 1 },
      { q: "___ they live in Vung Tau?", o: ["Does", "Are", "Do"], a: 2 },
      { q: "My father ___ TV in the evening.", o: ["watch", "watches", "watchs"], a: 1 }
    ]},
  { id: "g-a1-there", level: "A1", title: "There is / There are",
    explain: "Nói “có cái gì ở đâu”.<br>• <b>There is</b> + danh từ số ít / không đếm được: There is a book on the desk.<br>• <b>There are</b> + danh từ số nhiều: There are 40 students in my class.<br>• Hỏi: Is there…? / Are there…?",
    qs: [
      { q: "There ___ a cat in the garden.", o: ["is", "are"], a: 0 },
      { q: "There ___ three bedrooms.", o: ["is", "are"], a: 1 },
      { q: "There ___ some water in the bottle.", o: ["is", "are"], a: 0 },
      { q: "___ there any students in the room?", o: ["Is", "Are"], a: 1 },
      { q: "There ___ many trees in my village.", o: ["is", "are"], a: 1 }
    ]},
  { id: "g-a1-can", level: "A1", title: "Can / Can't – khả năng",
    explain: "<b>can</b> + động từ nguyên mẫu (không thêm s, không có to).<br>• I can swim. She can speak English.<br>• Phủ định: can't (cannot). Hỏi: Can you…?",
    qs: [
      { q: "She can ___ English well.", o: ["speaks", "speak", "to speak"], a: 1 },
      { q: "I ___ drive a car. I never learned.", o: ["can", "can't"], a: 1 },
      { q: "___ you help me, please?", o: ["Do", "Can", "Are"], a: 1 },
      { q: "Birds can ___.", o: ["fly", "flies", "flying"], a: 0 },
      { q: "He can ___ the guitar.", o: ["play", "plays", "to play"], a: 0 }
    ]},
  { id: "g-a1-poss", level: "A1", title: "Tính từ sở hữu: my, your, his, her…",
    explain: "I → <b>my</b> · you → <b>your</b> · he → <b>his</b> · she → <b>her</b> · it → <b>its</b> · we → <b>our</b> · they → <b>their</b>.<br>Ví dụ: This is <b>her</b> book. <b>Our</b> school is big.",
    qs: [
      { q: "She loves ___ students.", o: ["his", "her", "their"], a: 1 },
      { q: "We clean ___ classroom every day.", o: ["our", "their", "my"], a: 0 },
      { q: "He lives with ___ parents.", o: ["her", "his", "its"], a: 1 },
      { q: "The dog wags ___ tail.", o: ["it's", "its", "his"], a: 1 },
      { q: "They visit ___ grandparents.", o: ["their", "there", "they"], a: 0 }
    ]},

  /* A2 */
  { id: "g-a2-past", level: "A2", title: "Thì quá khứ đơn",
    explain: "Diễn tả việc đã xong trong quá khứ (yesterday, last week, ago…).<br>• Động từ có quy tắc thêm <b>-ed</b>: visit → visited.<br>• Bất quy tắc: go → <b>went</b>, have → <b>had</b>, see → <b>saw</b>, buy → <b>bought</b>.<br>• Phủ định/hỏi: didn't / Did + nguyên mẫu.",
    qs: [
      { q: "Yesterday I ___ to the market.", o: ["go", "went", "gone"], a: 1 },
      { q: "We ___ Da Lat last summer.", o: ["visit", "visited", "visiting"], a: 1 },
      { q: "She didn't ___ breakfast this morning.", o: ["had", "has", "have"], a: 2 },
      { q: "___ you see the film last night?", o: ["Did", "Do", "Were"], a: 0 },
      { q: "He ___ a new phone two days ago.", o: ["buyed", "bought", "buys"], a: 1 }
    ]},
  { id: "g-a2-cont", level: "A2", title: "Thì hiện tại tiếp diễn",
    explain: "Việc đang diễn ra lúc nói (now, at the moment, look!).<br>Cấu trúc: <b>am/is/are + V-ing</b>.<br>I am reading. They are playing football now.",
    qs: [
      { q: "Look! The children ___ in the rain.", o: ["play", "are playing", "plays"], a: 1 },
      { q: "I ___ dinner at the moment.", o: ["am cooking", "cook", "is cooking"], a: 0 },
      { q: "She ___ a letter now.", o: ["writes", "is writing", "are writing"], a: 1 },
      { q: "What ___ you doing?", o: ["is", "do", "are"], a: 2 },
      { q: "We ___ not watching TV now.", o: ["are", "is", "do"], a: 0 }
    ]},
  { id: "g-a2-future", level: "A2", title: "Tương lai: will / be going to",
    explain: "• <b>will</b> + nguyên mẫu: quyết định ngay lúc nói, dự đoán. <i>I'm thirsty. I will get some water.</i><br>• <b>be going to</b> + nguyên mẫu: dự định đã có từ trước. <i>I am going to visit Hue next month.</i>",
    qs: [
      { q: "The phone is ringing. I ___ answer it.", o: ["will", "am going to"], a: 0 },
      { q: "We have bought tickets. We ___ travel to Ha Noi.", o: ["will", "are going to"], a: 1 },
      { q: "I think it ___ rain tomorrow.", o: ["will", "is"], a: 0 },
      { q: "She is going ___ a new house.", o: ["buy", "to buy", "buying"], a: 1 },
      { q: "They ___ come to the party. (đã dự định)", o: ["are going to", "will to"], a: 0 }
    ]},
  { id: "g-a2-comp", level: "A2", title: "So sánh hơn & so sánh nhất",
    explain: "• Tính từ ngắn: <b>-er than</b> / <b>the -est</b>: tall → taller → the tallest.<br>• Tính từ dài: <b>more … than</b> / <b>the most …</b>: beautiful → more beautiful → the most beautiful.<br>• Bất quy tắc: good → better → the best; bad → worse → the worst.",
    qs: [
      { q: "My brother is ___ than me.", o: ["tall", "taller", "tallest"], a: 1 },
      { q: "This book is ___ interesting than that one.", o: ["more", "most", "-er"], a: 0 },
      { q: "She is the ___ student in my class.", o: ["better", "good", "best"], a: 2 },
      { q: "Ha Noi is ___ than Vung Tau in winter.", o: ["colder", "coldest", "more cold"], a: 0 },
      { q: "It is the ___ beautiful beach here.", o: ["more", "most", "much"], a: 1 }
    ]},

  /* B1 */
  { id: "g-b1-perfect", level: "B1", title: "Thì hiện tại hoàn thành",
    explain: "Việc đã xảy ra nhưng còn liên quan đến hiện tại, hoặc kinh nghiệm.<br>Cấu trúc: <b>have/has + V3 (quá khứ phân từ)</b>.<br>Dấu hiệu: already, yet, ever, never, just, since, for.<br>I <b>have taught</b> here <b>for</b> ten years. She <b>has</b> never <b>been</b> to Japan.",
    qs: [
      { q: "I ___ here since 2015.", o: ["have worked", "worked", "work"], a: 0 },
      { q: "She ___ finished her report yet.", o: ["hasn't", "didn't", "haven't"], a: 0 },
      { q: "Have you ever ___ sushi?", o: ["eat", "ate", "eaten"], a: 2 },
      { q: "They have lived here ___ five years.", o: ["since", "for", "ago"], a: 1 },
      { q: "He ___ just left the office.", o: ["has", "have", "is"], a: 0 }
    ]},
  { id: "g-b1-passive", level: "B1", title: "Câu bị động",
    explain: "Nhấn mạnh việc/đối tượng chịu tác động.<br>Cấu trúc: <b>be + V3</b>.<br>• Hiện tại: English <b>is spoken</b> all over the world.<br>• Quá khứ: The poem <b>was written</b> in 1945.<br>Người thực hiện (nếu cần) đặt sau <b>by</b>.",
    qs: [
      { q: "This school ___ in 1990.", o: ["built", "was built", "is building"], a: 1 },
      { q: "Rice ___ in many Asian countries.", o: ["is grown", "grows by", "was grow"], a: 0 },
      { q: "The letters ___ yesterday.", o: ["were sent", "was sent", "sent"], a: 0 },
      { q: "The novel was written ___ Nam Cao.", o: ["from", "by", "with"], a: 1 },
      { q: "Exams ___ by teachers every term.", o: ["are marked", "is marked", "marked"], a: 0 }
    ]},
  { id: "g-b1-cond", level: "B1", title: "Câu điều kiện loại 1",
    explain: "Điều có thể xảy ra ở hiện tại/tương lai.<br>Cấu trúc: <b>If + hiện tại đơn, will + nguyên mẫu</b>.<br>If it <b>rains</b>, we <b>will stay</b> at home.<br>Lưu ý: không dùng will trong vế If.",
    qs: [
      { q: "If you study hard, you ___ pass the exam.", o: ["will", "would", "are"], a: 0 },
      { q: "If it ___ tomorrow, we will cancel the trip.", o: ["will rain", "rains", "rained"], a: 1 },
      { q: "She will be late if she ___ hurry.", o: ["doesn't", "won't", "didn't"], a: 0 },
      { q: "If I see him, I ___ tell him.", o: ["told", "will", "would"], a: 1 },
      { q: "What will you do if you ___ the job?", o: ["get", "will get", "got"], a: 0 }
    ]},
  { id: "g-b1-relative", level: "B1", title: "Mệnh đề quan hệ: who / which / that",
    explain: "Dùng để nối thông tin bổ sung cho danh từ.<br>• <b>who</b>: thay cho người. The teacher <b>who</b> teaches us is kind.<br>• <b>which</b>: thay cho vật. The book <b>which</b> I bought is useful.<br>• <b>that</b>: thay cho người hoặc vật (trong mệnh đề xác định).",
    qs: [
      { q: "The woman ___ lives next door is a doctor.", o: ["which", "who", "whose"], a: 1 },
      { q: "This is the phone ___ I bought last week.", o: ["who", "which", "where"], a: 1 },
      { q: "Students ___ work hard usually succeed.", o: ["who", "which", "what"], a: 0 },
      { q: "I like stories ___ have happy endings.", o: ["that", "who", "where"], a: 0 },
      { q: "The poem ___ we read today is by Xuan Dieu.", o: ["who", "which", "when"], a: 1 }
    ]}
];

/* ---------- 3. ĐỌC HIỂU ---------- */
const READINGS = [
  { id: "r-a0-1", level: "A0", title: "My family",
    text: "Hello! My name is Lan. I am a teacher. I am thirty-six years old. There are four people in my family: my husband, my son, my daughter and me. My son is ten. My daughter is seven. We live in a small house near the sea. I love my family.",
    vi: "Bài nói về gia đình cô Lan.",
    qs: [
      { q: "What is Lan's job?", o: ["She is a doctor.", "She is a teacher.", "She is a student."], a: 1 },
      { q: "How many people are there in her family?", o: ["Three", "Four", "Five"], a: 1 },
      { q: "Where is their house?", o: ["Near the sea", "In the mountains", "In the city centre"], a: 0 }
    ]},
  { id: "r-a1-1", level: "A1", title: "A teacher's day",
    text: "Mrs. Hoa is a literature teacher. She usually gets up at five thirty. She has breakfast with her family and goes to school by motorbike. She teaches four classes in the morning. In the afternoon, she marks students' essays. In the evening, she reads books or watches the news. She never goes to bed late.",
    vi: "Một ngày của cô giáo Hoa.",
    qs: [
      { q: "How does Mrs. Hoa go to school?", o: ["By bus", "On foot", "By motorbike"], a: 2 },
      { q: "What does she do in the afternoon?", o: ["She marks essays.", "She goes shopping.", "She sleeps."], a: 0 },
      { q: "Which sentence is true?", o: ["She goes to bed late.", "She never goes to bed late.", "She teaches in the evening."], a: 1 }
    ]},
  { id: "r-a2-1", level: "A2", title: "A trip to Con Dao",
    text: "Last summer, my colleagues and I went to Con Dao. We took a boat from Vung Tau. The trip was long, but the sea was calm. We stayed in a small hotel near the beach. During the day, we swam, visited the museum and learned about the history of the islands. The food was fresh and cheap. It was a wonderful trip, and we are going to go back next year.",
    vi: "Chuyến đi Côn Đảo.",
    qs: [
      { q: "How did they travel to Con Dao?", o: ["By plane", "By boat", "By bus"], a: 1 },
      { q: "What did they learn about?", o: ["The history of the islands", "Cooking", "Fishing"], a: 0 },
      { q: "What are they going to do next year?", o: ["Stay at home", "Go back to Con Dao", "Visit Ha Noi"], a: 1 }
    ]},
  { id: "r-b1-1", level: "B1", title: "Reading in the digital age",
    text: "Many people believe that young people no longer read. However, research shows that teenagers read a lot, but in different ways. They read short texts on phones and social media every day. The problem is that this kind of reading is often fast and shallow. According to experts, deep reading of books helps students develop concentration, empathy and critical thinking. Therefore, schools should encourage students to read both online texts and printed books, and teach them how to read carefully.",
    vi: "Việc đọc trong thời đại số.",
    qs: [
      { q: "What is the main idea of the text?", o: ["Teenagers never read.", "Teenagers read differently, and deep reading should be encouraged.", "Printed books are useless."], a: 1 },
      { q: "According to experts, deep reading helps students develop…", o: ["concentration and empathy", "faster typing", "social media skills"], a: 0 },
      { q: "The word 'shallow' in the text is closest in meaning to…", o: ["deep", "not careful or serious", "expensive"], a: 1 }
    ]}
];

/* ---------- 4. KIỂM TRA ĐẦU VÀO (20 câu, dễ → khó) ---------- */
const PLACEMENT = [
  { lv: "A0", q: "“Hello” nghĩa là gì?", o: ["Tạm biệt", "Xin chào", "Cảm ơn"], a: 1 },
  { lv: "A0", q: "I ___ a teacher.", o: ["is", "am", "are"], a: 1 },
  { lv: "A0", q: "Chọn từ chỉ “mẹ”:", o: ["father", "sister", "mother"], a: 2 },
  { lv: "A0", q: "This is ___ apple.", o: ["a", "an", "the two"], a: 1 },
  { lv: "A0", q: "“Red” là màu gì?", o: ["Đỏ", "Xanh", "Vàng"], a: 0 },
  { lv: "A1", q: "She ___ to work every day.", o: ["go", "goes", "going"], a: 1 },
  { lv: "A1", q: "There ___ two books on the desk.", o: ["is", "are", "be"], a: 1 },
  { lv: "A1", q: "“How much is it?” dùng để hỏi gì?", o: ["Giá tiền", "Thời gian", "Tuổi"], a: 0 },
  { lv: "A1", q: "He ___ like coffee.", o: ["don't", "doesn't", "not"], a: 1 },
  { lv: "A1", q: "We clean ___ house on Sunday.", o: ["our", "we", "us"], a: 0 },
  { lv: "A2", q: "Yesterday we ___ to the beach.", o: ["go", "went", "gone"], a: 1 },
  { lv: "A2", q: "Look! It ___ now.", o: ["rains", "is raining", "rained"], a: 1 },
  { lv: "A2", q: "Ha Noi is ___ than Vung Tau in winter.", o: ["cold", "colder", "coldest"], a: 1 },
  { lv: "A2", q: "“Luggage” nghĩa là:", o: ["Hành lý", "Hộ chiếu", "Khách sạn"], a: 0 },
  { lv: "A2", q: "I have bought the tickets. I ___ visit Hue.", o: ["am going to", "will to", "going"], a: 0 },
  { lv: "B1", q: "I ___ here since 2015.", o: ["work", "worked", "have worked"], a: 2 },
  { lv: "B1", q: "This school ___ in 1990.", o: ["built", "was built", "is build"], a: 1 },
  { lv: "B1", q: "If it ___ tomorrow, we will stay home.", o: ["rains", "will rain", "rained"], a: 0 },
  { lv: "B1", q: "The woman ___ lives next door is a doctor.", o: ["which", "who", "what"], a: 1 },
  { lv: "B1", q: "“However” gần nghĩa nhất với:", o: ["Vì vậy", "Tuy nhiên", "Ví dụ"], a: 1 }
];
/* ---------- 2b. NGỮ PHÁP BỔ SUNG (lộ trình 90 ngày) ---------- */
GRAMMAR.push(
  { id: "g-a0-wh", level: "A0", title: "Từ để hỏi: What, Where, Who, When, How…",
    explain: "• <b>What</b>: cái gì – What is your name?<br>• <b>Where</b>: ở đâu – Where do you live?<br>• <b>Who</b>: ai – Who is your teacher?<br>• <b>When</b>: khi nào – When is your birthday?<br>• <b>How old</b>: bao nhiêu tuổi · <b>How many</b>: bao nhiêu (đếm được) · <b>Why</b>: tại sao.<br>Câu hỏi: Từ để hỏi + be/do/does + chủ ngữ…?",
    qs: [
      { q: "___ is your name? – My name is Diep.", o: ["What", "Where", "Who"], a: 0 },
      { q: "___ do you live? – In Vung Tau.", o: ["When", "Where", "Why"], a: 1 },
      { q: "___ old are you? – I'm 36.", o: ["How", "What", "Who"], a: 0 },
      { q: "___ is your birthday? – In January.", o: ["Who", "When", "Where"], a: 1 },
      { q: "___ is that woman? – She is my sister.", o: ["What", "Who", "How"], a: 1 }
    ]},
  { id: "g-a1-freq", level: "A1", title: "Trạng từ tần suất: always, usually, sometimes, never",
    explain: "Mức độ: <b>always</b> (luôn luôn, 100%) → <b>usually</b> (thường) → <b>often</b> (hay) → <b>sometimes</b> (thỉnh thoảng) → <b>rarely</b> (hiếm khi) → <b>never</b> (không bao giờ).<br>Vị trí: <b>trước động từ thường</b> – I <i>usually</i> get up early.<br><b>Sau động từ to be</b> – She is <i>always</i> busy.",
    qs: [
      { q: "Chọn câu đúng:", o: ["I always drink tea.", "I drink always tea.", "Always I drink tea."], a: 0 },
      { q: "She is ___ late for class. (không bao giờ)", o: ["never", "always", "often"], a: 0 },
      { q: "Chọn câu đúng:", o: ["He usually is tired.", "He is usually tired.", "He is tired usually always."], a: 1 },
      { q: "“Sometimes” nghĩa là:", o: ["luôn luôn", "thỉnh thoảng", "không bao giờ"], a: 1 },
      { q: "We ___ go to the beach on Sunday. (thường)", o: ["usually", "never", "rarely"], a: 0 }
    ]},
  { id: "g-a1-prep", level: "A1", title: "Giới từ chỉ nơi chốn: in, on, under, next to…",
    explain: "• <b>in</b>: ở trong – in the box, in Vung Tau.<br>• <b>on</b>: ở trên (tiếp xúc bề mặt) – on the table.<br>• <b>under</b>: ở dưới – under the chair.<br>• <b>next to</b>: bên cạnh · <b>behind</b>: phía sau · <b>in front of</b>: phía trước · <b>between</b>: ở giữa.<br>• <b>at</b>: tại một điểm – at school, at home.",
    qs: [
      { q: "The book is ___ the table.", o: ["on", "in", "at"], a: 0 },
      { q: "My keys are ___ my bag.", o: ["on", "in", "under"], a: 1 },
      { q: "The cat is sleeping ___ the bed. (dưới gầm)", o: ["on", "under", "between"], a: 1 },
      { q: "I'm ___ home now.", o: ["in", "on", "at"], a: 2 },
      { q: "The bank is ___ the school and the market.", o: ["between", "next", "behind of"], a: 0 }
    ]},
  { id: "g-a1-imper", level: "A1", title: "Câu mệnh lệnh, đề nghị",
    explain: "• Dùng động từ nguyên mẫu ở đầu câu: <b>Open</b> your books. <b>Sit</b> down, please.<br>• Phủ định: <b>Don't</b> + động từ: <b>Don't</b> talk in class.<br>• Rủ cùng làm: <b>Let's</b> + động từ: <b>Let's</b> go!<br>Thêm <b>please</b> cho lịch sự.",
    qs: [
      { q: "___ your books, please.", o: ["Open", "Opens", "Opening"], a: 0 },
      { q: "___ talk during the test.", o: ["Not", "Don't", "No"], a: 1 },
      { q: "___ go to the cinema tonight!", o: ["Let's", "Let", "Lets us"], a: 0 },
      { q: "Please ___ down.", o: ["sitting", "sit", "sits"], a: 1 },
      { q: "Don't ___ late tomorrow.", o: ["be", "are", "is"], a: 0 }
    ]},
  { id: "g-a1-objpro", level: "A1", title: "Đại từ tân ngữ: me, you, him, her, us, them",
    explain: "Đứng <b>sau động từ</b> hoặc <b>sau giới từ</b>.<br>I → <b>me</b> · you → <b>you</b> · he → <b>him</b> · she → <b>her</b> · it → <b>it</b> · we → <b>us</b> · they → <b>them</b>.<br>Ví dụ: She helps <b>me</b>. I talk to <b>them</b> every day.",
    qs: [
      { q: "My students love ___. (tôi)", o: ["I", "me", "my"], a: 1 },
      { q: "I see Nam every day. I talk to ___.", o: ["he", "him", "his"], a: 1 },
      { q: "Lan is my friend. I like ___ very much.", o: ["she", "her", "hers"], a: 1 },
      { q: "Can you help ___? (chúng tôi)", o: ["we", "our", "us"], a: 2 },
      { q: "These books are new. I bought ___ yesterday.", o: ["them", "they", "their"], a: 0 }
    ]},
  { id: "g-a2-likeing", level: "A2", title: "like / love / enjoy / hate + V-ing",
    explain: "Sau các động từ chỉ sở thích dùng <b>V-ing</b>:<br>• I <b>like reading</b>. She <b>enjoys cooking</b>. They <b>hate waiting</b>.<br>• <b>would like</b> + to V: muốn (lịch sự) – I <b>would like to</b> order.<br>Cách thêm -ing: swim → swimming, dance → dancing.",
    qs: [
      { q: "I enjoy ___ poems.", o: ["read", "reading", "to reading"], a: 1 },
      { q: "She loves ___ in the sea.", o: ["swiming", "swimming", "swim"], a: 1 },
      { q: "I would like ___ a coffee, please.", o: ["having", "to have", "have"], a: 1 },
      { q: "My son hates ___ up early.", o: ["getting", "get", "gets"], a: 0 },
      { q: "Do you like ___? (nhảy múa)", o: ["danceing", "dancing", "dances"], a: 1 }
    ]},
  { id: "g-a2-someany", level: "A2", title: "some / any",
    explain: "• <b>some</b>: câu khẳng định và lời mời/đề nghị – I have <b>some</b> apples. Would you like <b>some</b> tea?<br>• <b>any</b>: câu phủ định và câu hỏi – I don't have <b>any</b> money. Are there <b>any</b> eggs?<br>Dùng được với danh từ số nhiều và không đếm được.",
    qs: [
      { q: "There are ___ students in the library.", o: ["some", "any"], a: 0 },
      { q: "I don't have ___ time today.", o: ["some", "any"], a: 1 },
      { q: "Are there ___ questions?", o: ["some", "any"], a: 1 },
      { q: "Would you like ___ cake?", o: ["some", "any"], a: 0 },
      { q: "We need ___ eggs for the cake.", o: ["some", "any"], a: 0 }
    ]},
  { id: "g-a2-much", level: "A2", title: "Danh từ đếm được / không đếm được: much, many, a lot of",
    explain: "• Đếm được (book, student…): <b>many</b> – How <b>many</b> students?<br>• Không đếm được (water, money, time, rice…): <b>much</b> – How <b>much</b> water?<br>• <b>a lot of</b>: nhiều, dùng cho cả hai (thường trong câu khẳng định).<br>• Hỏi giá: How <b>much</b> is it?",
    qs: [
      { q: "How ___ students are there in your class?", o: ["much", "many"], a: 1 },
      { q: "How ___ money do you need?", o: ["much", "many"], a: 0 },
      { q: "I don't drink ___ coffee.", o: ["much", "many"], a: 0 },
      { q: "She has ___ friends in Da Lat.", o: ["a lot of", "much"], a: 0 },
      { q: "Từ nào là danh từ KHÔNG đếm được?", o: ["chair", "water", "pen"], a: 1 }
    ]},
  { id: "g-a2-irreg", level: "A2", title: "Quá khứ đơn: động từ bất quy tắc thường gặp",
    explain: "Không thêm -ed mà phải học thuộc:<br>go → <b>went</b> · have → <b>had</b> · do → <b>did</b> · make → <b>made</b> · eat → <b>ate</b> · see → <b>saw</b> · take → <b>took</b> · get → <b>got</b> · come → <b>came</b> · buy → <b>bought</b> · teach → <b>taught</b> · write → <b>wrote</b> · read → <b>read</b> (đọc là /red/).<br>Câu hỏi/phủ định vẫn dùng <b>did/didn't + nguyên mẫu</b>.",
    qs: [
      { q: "Last year I ___ English at a centre.", o: ["teached", "taught", "teach"], a: 1 },
      { q: "We ___ pho for breakfast yesterday.", o: ["ate", "eated", "eat"], a: 0 },
      { q: "She ___ a letter to her mother.", o: ["writed", "wrote", "written"], a: 1 },
      { q: "They ___ home late last night.", o: ["came", "comed", "come"], a: 0 },
      { q: "Did you ___ the news?", o: ["saw", "see", "seen"], a: 1 }
    ]},
  { id: "g-a2-should", level: "A2", title: "should / must – khuyên bảo và bắt buộc",
    explain: "• <b>should</b> + nguyên mẫu: nên (lời khuyên) – You <b>should</b> rest.<br>• <b>shouldn't</b>: không nên.<br>• <b>must</b> + nguyên mẫu: phải (bắt buộc, quy định) – Students <b>must</b> wear uniforms.<br>• <b>mustn't</b>: cấm – You <b>mustn't</b> smoke here.<br>• <b>have to</b>: phải (do hoàn cảnh) – I <b>have to</b> work on Saturday.",
    qs: [
      { q: "You look tired. You ___ go to bed early.", o: ["should", "mustn't", "shouldn't"], a: 0 },
      { q: "Students ___ cheat in exams. (cấm)", o: ["must", "mustn't", "should"], a: 1 },
      { q: "You ___ eat so much sugar. (không nên)", o: ["shouldn't", "should", "must"], a: 0 },
      { q: "Drivers ___ stop at red lights.", o: ["must", "mustn't", "shouldn't"], a: 0 },
      { q: "She ___ to get up at 5 a.m. every day.", o: ["must", "has", "should"], a: 1 }
    ]},
  { id: "g-b1-usedto", level: "B1", title: "used to – thói quen trong quá khứ",
    explain: "<b>used to + nguyên mẫu</b>: đã từng (thói quen/trạng thái trong quá khứ, nay không còn).<br>• I <b>used to</b> live in the countryside.<br>• Phủ định: I <b>didn't use to</b> like vegetables.<br>• Hỏi: <b>Did</b> you <b>use to</b> play football?",
    qs: [
      { q: "I ___ walk to school when I was a child.", o: ["used to", "use to", "am used"], a: 0 },
      { q: "She didn't ___ drink coffee.", o: ["used to", "use to", "using to"], a: 1 },
      { q: "Did you use to ___ in Hue?", o: ["live", "lived", "living"], a: 0 },
      { q: "“There used to be a cinema here” nghĩa là:", o: ["Ở đây sắp có rạp phim", "Ở đây từng có rạp phim (nay không còn)", "Ở đây đang có rạp phim"], a: 1 },
      { q: "My father ___ smoke, but he stopped.", o: ["used to", "uses to", "is used to"], a: 0 }
    ]},
  { id: "g-b1-gerinf", level: "B1", title: "to V hay V-ing sau động từ",
    explain: "• Sau <b>want, hope, decide, plan, need, learn, would like</b> → <b>to V</b>: I <b>want to improve</b> my English.<br>• Sau <b>enjoy, finish, mind, avoid, practise, keep, suggest</b> → <b>V-ing</b>: I <b>enjoy reading</b>.<br>• Sau giới từ (in, of, at, about…) → <b>V-ing</b>: She is good <b>at singing</b>.",
    qs: [
      { q: "I want ___ English well.", o: ["speaking", "to speak", "speak"], a: 1 },
      { q: "She finished ___ the report.", o: ["writing", "to write", "write"], a: 0 },
      { q: "We decided ___ to Da Lat.", o: ["going", "to go", "go"], a: 1 },
      { q: "He is interested in ___ history.", o: ["learn", "to learn", "learning"], a: 2 },
      { q: "You should practise ___ every day.", o: ["speaking", "to speak", "speak"], a: 0 }
    ]}
);

/* ---------- 3b. BÀI ĐỌC BỔ SUNG ---------- */
READINGS.push(
  { id: "r-a0-2", level: "A0", title: "My classroom",
    text: "This is my classroom. It is big and clean. There are forty desks and forty chairs. The board is green. My desk is near the window. On my desk, there is a book, a pen and a notebook. My students are friendly. I love my classroom.",
    vi: "Lớp học của tôi.",
    qs: [
      { q: "How many desks are there?", o: ["Thirty", "Forty", "Fourteen"], a: 1 },
      { q: "What colour is the board?", o: ["Black", "White", "Green"], a: 2 },
      { q: "Where is the teacher's desk?", o: ["Near the door", "Near the window", "Behind the board"], a: 1 }
    ]},
  { id: "r-a0-3", level: "A0", title: "Who are they?",
    text: "Where is my family? Who is in the photo? This is my father. He is tall. That is my mother. She has long black hair. Those are my two brothers. They are students. Where are we? We are at the beach in Vung Tau. We are very happy.",
    vi: "Ảnh gia đình ở bãi biển.",
    qs: [
      { q: "What does the mother look like?", o: ["She has short hair.", "She has long black hair.", "She is tall."], a: 1 },
      { q: "How many brothers are there?", o: ["One", "Two", "Three"], a: 1 },
      { q: "Where are they in the photo?", o: ["At school", "At home", "At the beach"], a: 2 }
    ]},
  { id: "r-a1-2", level: "A1", title: "My town",
    text: "I live in a small town near the sea. There is a big market in the town centre. Next to the market, there is a post office and a bank. The school is behind the park. People usually go to work by motorbike. On Sunday morning, many families walk in the park or swim in the sea. I like my town because it is quiet and friendly.",
    vi: "Thị trấn của tôi.",
    qs: [
      { q: "What is next to the market?", o: ["A school and a park", "A post office and a bank", "A hospital"], a: 1 },
      { q: "How do people usually go to work?", o: ["By bus", "By motorbike", "On foot"], a: 1 },
      { q: "Why does the writer like the town?", o: ["It is quiet and friendly.", "It is big and noisy.", "It has many shops."], a: 0 }
    ]},
  { id: "r-a1-3", level: "A1", title: "Weekend plans",
    text: "It is Saturday morning. Mai is having breakfast with her family. Her father is reading the newspaper and her little brother is watching cartoons. Mai likes cooking, so this afternoon she is making a cake for her grandmother's birthday. In the evening, the whole family is going to her grandmother's house. They love spending time together.",
    vi: "Cuối tuần của gia đình Mai.",
    qs: [
      { q: "What is Mai's father doing?", o: ["Watching cartoons", "Reading the newspaper", "Cooking"], a: 1 },
      { q: "Why is Mai making a cake?", o: ["For her grandmother's birthday", "For her class", "To sell"], a: 0 },
      { q: "What does Mai like?", o: ["Swimming", "Cooking", "Singing"], a: 1 }
    ]},
  { id: "r-a2-2", level: "A2", title: "A busy week",
    text: "Last week was very busy for Mr. Tuan, a maths teacher. On Monday, he had a meeting with parents. On Wednesday, he marked one hundred test papers. On Friday, he took his students to the science museum. They saw many interesting things and asked a lot of questions. On Saturday, he was very tired, so he stayed at home and slept. He didn't check any emails all day.",
    vi: "Một tuần bận rộn của thầy Tuấn.",
    qs: [
      { q: "What did Mr. Tuan do on Wednesday?", o: ["He had a meeting.", "He marked test papers.", "He went to the museum."], a: 1 },
      { q: "Where did the class go on Friday?", o: ["To the science museum", "To the beach", "To the library"], a: 0 },
      { q: "What did he do on Saturday?", o: ["He checked emails.", "He stayed at home and slept.", "He went shopping."], a: 1 }
    ]},
  { id: "r-a2-3", level: "A2", title: "Tet holiday",
    text: "Tet is the most important holiday in Viet Nam. Before Tet, people clean and decorate their houses with peach or apricot flowers. They also make banh chung. On the first day of the new year, children wish their grandparents good health and receive lucky money. Many people go to the pagoda. You should wear new clothes and you shouldn't say bad words at Tet. This year, my family is going to visit our hometown.",
    vi: "Ngày Tết ở Việt Nam.",
    qs: [
      { q: "What do people do before Tet?", o: ["Clean and decorate their houses", "Go to school", "Travel abroad"], a: 0 },
      { q: "What do children receive?", o: ["New books", "Lucky money", "Flowers"], a: 1 },
      { q: "What shouldn't you do at Tet?", o: ["Wear new clothes", "Say bad words", "Go to the pagoda"], a: 1 }
    ]},
  { id: "r-b1-2", level: "B1", title: "Learning a language as an adult",
    text: "Many adults believe they are too old to learn a new language. However, research has shown that adults can learn languages successfully. Adults often have better study habits and clearer goals than children. The key is regular practice: studying for twenty minutes every day is more effective than studying for three hours once a week. Speaking is often the hardest skill, so learners should not be afraid of making mistakes. In fact, mistakes are a natural part of learning.",
    vi: "Học ngoại ngữ khi đã trưởng thành.",
    qs: [
      { q: "What is the writer's main point?", o: ["Adults are too old to learn languages.", "Adults can learn languages successfully with regular practice.", "Children always learn faster."], a: 1 },
      { q: "According to the text, what is more effective?", o: ["Three hours once a week", "Twenty minutes every day", "Studying only before exams"], a: 1 },
      { q: "How does the writer see mistakes?", o: ["As a natural part of learning", "As something to avoid", "As a sign of failure"], a: 0 }
    ]},
  { id: "r-b1-3", level: "B1", title: "Plastic in the ocean",
    text: "Every year, millions of tonnes of plastic end up in the ocean. Plastic bags, bottles and straws are often used for only a few minutes, but they can stay in the sea for hundreds of years. Sea animals, which mistake plastic for food, are badly affected. If we reduce single-use plastic, we will protect marine life. Many schools in Viet Nam have started campaigns in which students collect rubbish on beaches and learn to recycle.",
    vi: "Rác nhựa trong đại dương.",
    qs: [
      { q: "How long can plastic stay in the sea?", o: ["A few minutes", "A few years", "Hundreds of years"], a: 2 },
      { q: "Why are sea animals affected?", o: ["They mistake plastic for food.", "They like playing with plastic.", "They need plastic to live."], a: 0 },
      { q: "What will happen if we reduce single-use plastic?", o: ["We will protect marine life.", "We will have more rubbish.", "Nothing will change."], a: 0 }
    ]}
);

/* ---------- 5. LỘ TRÌNH 90 NGÀY ----------
   Mỗi tuần: 6 ngày học (thứ Hai → thứ Bảy) + 1 ngày ôn (Chủ nhật).
   topics: chủ đề từ vựng của tuần | grammar: bài ngữ pháp | reading: bài đọc thứ Bảy
   speak: chủ đề nói chuyện với trợ lý AI | talk: đề bài nói 2 phút ngày Chủ nhật */
const ROADMAP = [
  { week: 1, month: 1, goal: "Giới thiệu bản thân", topics: ["a0-greet", "a0-family", "a0-school"], grammar: ["g-a0-be", "g-a0-article"], reading: "r-a0-1",
    speak: "Introduce yourself: name, job, where you live",
    talk: { vi: "Giới thiệu bản thân", en: "Introduce yourself.", hints: ["My name is…", "I am a teacher at…", "I live in…", "I am … years old.", "I like…"] } },
  { week: 2, month: 1, goal: "Giới thiệu gia đình", topics: ["a0-numbers", "a0-body", "a0-clothes"], grammar: ["g-a0-plural", "g-a0-this", "g-a0-wh"], reading: "r-a0-2",
    speak: "Talk about your family members",
    talk: { vi: "Giới thiệu gia đình em", en: "Talk about your family.", hints: ["There are … people in my family.", "My husband is…", "My son/daughter is … years old.", "He/She likes…"] } },
  { week: 3, month: 1, goal: "Kể một ngày của tôi", topics: ["a0-animals", "a0-feelings", "a1-food"], grammar: ["g-a1-present", "g-a1-freq"], reading: "r-a0-3",
    speak: "Your daily routine: what you do every day",
    talk: { vi: "Một ngày bình thường của em", en: "Describe your typical day.", hints: ["I usually get up at…", "I have breakfast…", "I go to school by…", "In the evening, I…"] } },
  { week: 4, month: 1, goal: "Tả ngôi nhà, đi chợ hỏi giá", topics: ["a1-shop", "a1-time", "a1-home"], grammar: ["g-a1-there", "g-a1-prep", "g-a1-poss"], reading: "r-a1-1",
    speak: "Describe your house, and role-play buying fruit at the market",
    talk: { vi: "Tả ngôi nhà của em", en: "Describe your house.", hints: ["My house is…", "There is/are…", "The kitchen is next to…", "My favourite room is… because…"] } },
  { week: 5, month: 2, goal: "Nói về công việc dạy học", topics: ["a1-jobs", "a1-transport", "a1-city"], grammar: ["g-a1-can", "g-a1-imper", "g-a1-objpro"], reading: "r-a1-2",
    speak: "Your job as a literature teacher",
    talk: { vi: "Công việc của em", en: "Talk about your job.", hints: ["I am a literature teacher.", "I teach … classes.", "I can…", "My students…", "I like my job because…"] } },
  { week: 6, month: 2, goal: "Nói về sở thích", topics: ["a1-hobby", "a1-calendar", "a1-subjects"], grammar: ["g-a2-cont", "g-a2-likeing"], reading: "r-a1-3",
    speak: "Hobbies and free time",
    talk: { vi: "Sở thích của em", en: "Talk about your hobbies.", hints: ["In my free time, I like…", "I enjoy … -ing", "I usually … at the weekend.", "Right now I am…"] } },
  { week: 7, month: 2, goal: "Gọi món, hỏi đường", topics: ["a1-restaurant", "a2-travel", "a2-health"], grammar: ["g-a2-someany", "g-a2-much"], reading: "r-a2-1",
    speak: "Role-play: ordering food in a restaurant",
    talk: { vi: "Món ăn em thích và cách gọi món", en: "Talk about your favourite food.", hints: ["My favourite dish is…", "It has some…", "I'd like…", "How much is…?"] } },
  { week: 8, month: 2, goal: "Kể chuyện cuối tuần", topics: ["a2-work", "a2-weather", "a2-hotel"], grammar: ["g-a2-past", "g-a2-irreg"], reading: "r-a2-2",
    speak: "What did you do last weekend?",
    talk: { vi: "Cuối tuần vừa rồi của em", en: "Talk about last weekend.", hints: ["Last weekend, I…", "On Saturday, I went…", "I saw / ate / bought…", "It was…"] } },
  { week: 9, month: 3, goal: "Kể về Tết, lên kế hoạch", topics: ["a2-directions", "a2-phone", "a2-festival"], grammar: ["g-a2-future", "g-a2-should"], reading: "r-a2-3",
    speak: "Tet holiday and your plans for next month",
    talk: { vi: "Tết của gia đình em và kế hoạch sắp tới", en: "Talk about Tet and your plans.", hints: ["At Tet, we usually…", "Next Tet, I am going to…", "I will…", "People should…"] } },
  { week: 10, month: 3, goal: "So sánh hai nơi, hai người", topics: ["a2-exams", "a2-personality", "a2-sports"], grammar: ["g-a2-comp"], reading: "r-b1-1",
    speak: "Compare two places or two people you know",
    talk: { vi: "So sánh quê em với thành phố", en: "Compare your hometown and a big city.", hints: ["My hometown is quieter than…", "The city is more modern…", "The best thing about… is…", "I prefer… because…"] } },
  { week: 11, month: 3, goal: "Kể kinh nghiệm, nêu ý kiến", topics: ["b1-edu", "b1-reading", "b1-tech", "b1-env"], grammar: ["g-b1-perfect", "g-b1-passive", "g-b1-usedto"], reading: "r-b1-2",
    speak: "Your experiences: places you have visited, things you used to do",
    talk: { vi: "Kinh nghiệm dạy học của em", en: "Talk about your teaching experience.", hints: ["I have taught for … years.", "I used to…", "I have never…", "The school was built in…"] } },
  { week: 12, month: 3, goal: "Trình bày ý kiến 2 phút", topics: ["b1-verbs", "b1-adj", "b1-linking", "b1-news"], grammar: ["g-b1-cond", "g-b1-relative", "g-b1-gerinf"], reading: "r-b1-3",
    speak: "Give your opinion: Should students use phones at school?",
    talk: { vi: "Học sinh có nên dùng điện thoại ở trường?", en: "Should students use phones at school?", hints: ["In my opinion,…", "Firstly,… Moreover,…", "However,…", "If students…, they will…", "In conclusion,…"] } },
  { week: 13, month: 3, goal: "Ôn tổng hợp, thi thử nói B1", topics: ["b1-science", "b1-literature"], grammar: [], reading: null,
    speak: "B1 speaking mock test: introduce yourself, describe a picture, discuss a topic",
    talk: { vi: "Thi thử nói: Một cuốn sách em yêu thích", en: "Talk about a book you love.", hints: ["The book I love is… by…", "It is about…", "The main character…", "I like it because…", "I think everyone should read it because…"] } }
];

/* ---------- 6. NGỮ ÂM IPA (giọng Mỹ) ----------
   s: kí hiệu | tip: cách đọc gần đúng bằng tiếng Việt | ex: từ ví dụ */
const PHONEMES = [
  { g: "Nguyên âm ngắn", items: [
    { s: "ɪ", tip: "“i” ngắn, gọn, miệng hơi mở", ex: ["sit", "fish", "big"] },
    { s: "ɛ", tip: "gần “e” tiếng Việt", ex: ["bed", "pen", "red"] },
    { s: "æ", tip: "giữa “a” và “e”, miệng mở rộng, bè sang hai bên", ex: ["cat", "bag", "happy"] },
    { s: "ʌ", tip: "gần “â” / “ơ” ngắn", ex: ["cup", "bus", "love"] },
    { s: "ʊ", tip: "“u” ngắn, môi hơi tròn", ex: ["book", "good", "foot"] },
    { s: "ə", tip: "“ơ” rất nhẹ, không nhấn (âm schwa)", ex: ["about", "today", "banana"] },
    { s: "ər", tip: "“ơ” nhẹ rồi uốn lưỡi, không nhấn", ex: ["teacher", "water", "doctor"] }
  ]},
  { g: "Nguyên âm dài", items: [
    { s: "iː", tip: "“i” kéo dài, môi bè như cười", ex: ["see", "tea", "sheep"] },
    { s: "uː", tip: "“u” kéo dài, môi tròn", ex: ["food", "blue", "school"] },
    { s: "ɑː", tip: "“a” kéo dài, miệng mở to", ex: ["car", "hot", "father"] },
    { s: "ɔː", tip: "“o” kéo dài, môi tròn", ex: ["dog", "walk", "water"] },
    { s: "ɜːr", tip: "“ơ” dài rồi uốn lưỡi “r”", ex: ["bird", "work", "nurse"] }
  ]},
  { g: "Nguyên âm đôi", items: [
    { s: "eɪ", tip: "“ây”", ex: ["day", "name", "rain"] },
    { s: "aɪ", tip: "“ai”", ex: ["my", "five", "time"] },
    { s: "ɔɪ", tip: "“oi”", ex: ["boy", "toy", "voice"] },
    { s: "aʊ", tip: "“ao”", ex: ["now", "house", "cow"] },
    { s: "oʊ", tip: "“âu” (tròn môi ở cuối)", ex: ["go", "home", "phone"] },
    { s: "ɪr", tip: "“ia” + uốn lưỡi", ex: ["ear", "near", "year"] },
    { s: "ɛr", tip: "“e” + uốn lưỡi", ex: ["hair", "chair", "where"] },
    { s: "ʊr", tip: "“ua” + uốn lưỡi", ex: ["tour", "sure", "poor"] }
  ]},
  { g: "Phụ âm", items: [
    { s: "p", tip: "“p” bật hơi mạnh", ex: ["pen", "happy", "cup"] },
    { s: "b", tip: "“b”", ex: ["book", "baby", "job"] },
    { s: "t", tip: "“th” bật hơi (như “t” bật mạnh)", ex: ["ten", "water", "cat"] },
    { s: "d", tip: "“đ”", ex: ["dog", "ladder", "bed"] },
    { s: "k", tip: "“kh” nhẹ, bật hơi", ex: ["cat", "kind", "book"] },
    { s: "ɡ", tip: "“g”", ex: ["go", "bigger", "bag"] },
    { s: "f", tip: "“ph”", ex: ["fish", "coffee", "life"] },
    { s: "v", tip: "“v”, răng trên chạm môi dưới", ex: ["very", "seven", "love"] },
    { s: "θ", tip: "đặt đầu lưỡi giữa hai răng, thổi hơi (không phải “th” Việt)", ex: ["think", "three", "month"] },
    { s: "ð", tip: "như θ nhưng rung cổ họng", ex: ["this", "mother", "with"] },
    { s: "s", tip: "“x”", ex: ["sun", "class", "bus"] },
    { s: "z", tip: "“d” miền Bắc, rung như tiếng ong", ex: ["zoo", "busy", "nose"] },
    { s: "ʃ", tip: "“s” uốn lưỡi, môi chu ra (suỵt)", ex: ["she", "fish", "station"] },
    { s: "ʒ", tip: "như ʃ nhưng rung cổ họng", ex: ["usually", "television", "measure"] },
    { s: "tʃ", tip: "“ch” bật mạnh, môi chu", ex: ["chair", "teacher", "lunch"] },
    { s: "dʒ", tip: "“gi” bật mạnh, môi chu", ex: ["job", "orange", "bridge"] },
    { s: "h", tip: "“h”", ex: ["hat", "hello", "behind"] },
    { s: "m", tip: "“m”", ex: ["man", "summer", "room"] },
    { s: "n", tip: "“n”", ex: ["no", "dinner", "sun"] },
    { s: "ŋ", tip: "“ng”", ex: ["sing", "morning", "long"] },
    { s: "l", tip: "“l”; cuối từ cong lưỡi chạm lợi trên", ex: ["light", "yellow", "ball"] },
    { s: "r", tip: "uốn lưỡi về sau, không chạm vòm miệng (khác “r” Việt)", ex: ["red", "sorry", "car"] },
    { s: "w", tip: "“qu” / “oa”, môi tròn rồi mở", ex: ["we", "water", "window"] },
    { s: "j", tip: "“d” miền Nam / “y”", ex: ["yes", "yellow", "you"] }
  ]}
];

/* Cặp âm dễ nhầm với người Việt: nghe máy đọc một từ, chọn đúng từ */
const MINIMAL_PAIRS = [
  { note: "/ɪ/ ngắn – /iː/ dài", pairs: [["ship", "sheep"], ["sit", "seat"], ["live", "leave"], ["fill", "feel"], ["bit", "beat"]] },
  { note: "/θ/ – /s/ (đặt lưỡi giữa răng)", pairs: [["think", "sink"], ["thick", "sick"], ["mouth", "mouse"], ["path", "pass"]] },
  { note: "/ð/ – /d/", pairs: [["they", "day"], ["then", "den"], ["those", "dose"]] },
  { note: "/l/ – /r/", pairs: [["light", "right"], ["long", "wrong"], ["fly", "fry"], ["glass", "grass"], ["collect", "correct"]] },
  { note: "/ʃ/ – /s/", pairs: [["she", "see"], ["shoe", "sue"], ["shell", "sell"], ["ship", "sip"]] },
  { note: "/æ/ – /ɛ/", pairs: [["bad", "bed"], ["man", "men"], ["pan", "pen"], ["sat", "set"]] },
  { note: "/v/ – /w/", pairs: [["vest", "west"], ["vet", "wet"], ["vine", "wine"]] },
  { note: "Âm cuối: có – không (người Việt hay bỏ âm cuối)", pairs: [["rice", "rise"], ["right", "ride"], ["back", "bag"], ["price", "prize"], ["cap", "cab"]] }
];

/* Ghi nhớ trọng âm (dấu ˈ đặt trước âm tiết được nhấn) */
const STRESS_TIPS = [
  "Dấu <b>ˈ</b> đứng trước âm tiết được nhấn mạnh: /ˈtiːtʃər/ → <b>TEA</b>-cher.",
  "Dấu <b>ː</b> nghĩa là kéo dài âm: /iː/ dài hơn /ɪ/.",
  "Danh từ, tính từ 2 âm tiết thường nhấn âm đầu: <b>TA</b>ble, <b>HAP</b>py.",
  "Động từ 2 âm tiết thường nhấn âm sau: re<b>PORT</b>, ex<b>PLAIN</b>.",
  "Từ tận cùng -tion, -sion, -ic: nhấn âm tiết ngay trước đuôi: infor<b>MA</b>tion, de<b>CI</b>sion, e<b>LEC</b>tric.",
  "Âm cuối (t, d, s, k…) phải đọc rõ – người Việt hay bỏ âm cuối."
];

/* Phiên âm cho từ ví dụ trong bảng âm và cặp âm */
const PH_IPA = {"sit": "/sɪt/", "fish": "/fɪʃ/", "big": "/bɪɡ/", "bed": "/bɛd/", "pen": "/pɛn/", "red": "/rɛd/", "cat": "/kæt/", "bag": "/bæɡ/", "happy": "/ˈhæpi/", "cup": "/kʌp/", "bus": "/bʌs/", "love": "/lʌv/", "book": "/bʊk/", "good": "/ɡʊd/", "foot": "/fʊt/", "about": "/əˈbaʊt/", "today": "/təˈdeɪ/", "banana": "/bəˈnænə/", "teacher": "/ˈtiːtʃər/", "water": "/ˈwɔːtər/", "doctor": "/ˈdɑːktər/", "see": "/siː/", "tea": "/tiː/", "sheep": "/ʃiːp/", "food": "/fuːd/", "blue": "/bluː/", "school": "/skuːl/", "car": "/kɑːr/", "hot": "/hɑːt/", "father": "/ˈfɑːðər/", "dog": "/dɔːɡ/", "walk": "/wɔːk/", "bird": "/bɜːrd/", "work": "/wɜːrk/", "nurse": "/nɜːrs/", "day": "/deɪ/", "name": "/neɪm/", "rain": "/reɪn/", "my": "/maɪ/", "five": "/faɪv/", "time": "/taɪm/", "boy": "/bɔɪ/", "toy": "/tɔɪ/", "voice": "/vɔɪs/", "now": "/naʊ/", "house": "/haʊs/", "cow": "/kaʊ/", "go": "/ɡoʊ/", "home": "/hoʊm/", "phone": "/foʊn/", "ear": "/ɪr/", "near": "/nɪr/", "year": "/jɪr/", "hair": "/hɛr/", "chair": "/tʃɛr/", "where": "/wɛr/", "tour": "/tʊr/", "sure": "/ʃʊr/", "poor": "/pʊr/", "baby": "/ˈbeɪbi/", "job": "/dʒɑːb/", "ten": "/tɛn/", "ladder": "/ˈlædər/", "kind": "/kaɪnd/", "bigger": "/ˈbɪɡər/", "coffee": "/ˈkɔːfi/", "life": "/laɪf/", "very": "/ˈvɛri/", "seven": "/ˈsɛvən/", "think": "/θɪŋk/", "three": "/θriː/", "month": "/mʌnθ/", "this": "/ðɪs/", "mother": "/ˈmʌðər/", "with": "/wɪθ/", "sun": "/sʌn/", "class": "/klæs/", "zoo": "/zuː/", "busy": "/ˈbɪzi/", "nose": "/noʊz/", "she": "/ʃiː/", "station": "/ˈsteɪʃən/", "usually": "/ˈjuːʒuəli/", "television": "/ˈtɛləvɪʒən/", "measure": "/ˈmɛʒər/", "lunch": "/lʌntʃ/", "orange": "/ˈɔːrɪndʒ/", "bridge": "/brɪdʒ/", "hat": "/hæt/", "hello": "/hɛˈloʊ/", "behind": "/bɪˈhaɪnd/", "man": "/mæn/", "summer": "/ˈsʌmər/", "room": "/ruːm/", "no": "/noʊ/", "dinner": "/ˈdɪnər/", "sing": "/sɪŋ/", "morning": "/ˈmɔːrnɪŋ/", "long": "/lɔːŋ/", "light": "/laɪt/", "yellow": "/ˈjɛloʊ/", "ball": "/bɔːl/", "sorry": "/ˈsɑːri/", "we": "/wiː/", "window": "/ˈwɪndoʊ/", "yes": "/jɛs/", "you": "/juː/", "ship": "/ʃɪp/", "seat": "/siːt/", "live": "/lɪv/", "leave": "/liːv/", "fill": "/fɪl/", "feel": "/fiːl/", "bit": "/bɪt/", "beat": "/biːt/", "sink": "/sɪŋk/", "thick": "/θɪk/", "sick": "/sɪk/", "mouth": "/maʊθ/", "mouse": "/maʊs/", "path": "/pæθ/", "pass": "/pæs/", "they": "/ðeɪ/", "then": "/ðɛn/", "den": "/dɛn/", "those": "/ðoʊz/", "dose": "/doʊs/", "right": "/raɪt/", "wrong": "/rɔːŋ/", "fly": "/flaɪ/", "fry": "/fraɪ/", "glass": "/ɡlæs/", "grass": "/ɡræs/", "collect": "/kəˈlɛkt/", "correct": "/kəˈrɛkt/", "shoe": "/ʃuː/", "sue": "/suː/", "shell": "/ʃɛl/", "sell": "/sɛl/", "sip": "/sɪp/", "bad": "/bæd/", "men": "/mɛn/", "pan": "/pæn/", "sat": "/sæt/", "set": "/sɛt/", "vest": "/vɛst/", "west": "/wɛst/", "vet": "/vɛt/", "wet": "/wɛt/", "vine": "/vaɪn/", "wine": "/waɪn/", "rice": "/raɪs/", "rise": "/raɪz/", "ride": "/raɪd/", "back": "/bæk/", "price": "/praɪs/", "prize": "/praɪz/", "cap": "/kæp/", "cab": "/kæb/"};

/* ---------- 7. VIDEO PHIM NGẮN (YouTube, kênh chính thức) ----------
   id: mã video YouTube | cat: nhóm | min: thời lượng (phút, xấp xỉ) | en: tóm tắt tiếng Anh gửi cho trợ lý AI */
const VIDEO_CATS = [
  { id: "film", name: "Phim hoạt hình ngắn ý nghĩa", e: "🎞️" },
  { id: "learn", name: "Phim học tiếng Anh có hội thoại", e: "🗣️" },
  { id: "talk", name: "Bài nói truyền cảm hứng", e: "💡" },
  { id: "story", name: "Kể chuyện, ngụ ngôn, thần thoại", e: "📖" }
];
const VIDEOS = [
  { id: "C_nJJHaNmnY", cat: "film", level: "A0", min: 4, title: "The Present", by: "Jacob Frey",
    vi: "Cậu bé suốt ngày chơi điện tử thì được mẹ tặng một chú chó con bị khuyết một chân. Cái kết bất ngờ, cảm động về việc chấp nhận bản thân.",
    en: "A boy who plays video games all day receives a puppy with three legs from his mother. At first he rejects it, but the ending reveals that the boy also has only one leg. It is about accepting yourself.",
    ask: ["How did the boy feel at first?", "What did you learn from the film?"] },
  { id: "kNw8V_Fkw28", cat: "film", level: "A1", min: 7, title: "Hair Love", by: "Sony Pictures Animation (đoạt giải Oscar)",
    vi: "Một ông bố lần đầu tết tóc cho con gái theo video hướng dẫn của mẹ. Phim về tình cha con và tình yêu gia đình.",
    en: "A father tries to do his daughter's hair for the first time with the help of a video made by her mother, who is ill in hospital. It is about family love.",
    ask: ["Who helped the father?", "Tell me about a time your family helped you."] },
  { id: "kQjtK32mGJQ", cat: "film", level: "A0", min: 8, title: "Alike", by: "Daniel Martínez Lara & Rafa Cano Méndez",
    vi: "Hai bố con Copi và Paste giữa cuộc sống bận rộn, đơn điệu. Người con mất dần màu sắc khi bị ép theo khuôn mẫu, và người bố nhận ra điều gì mới thật sự quan trọng. Phim không lời, về nuôi dưỡng sự sáng tạo.",
    en: "In a busy, grey city, a father named Copi tries to teach his son Paste the 'right' way to live. The colourful, creative boy slowly loses his colour, and the father realises that his son's creativity and happiness matter most.",
    ask: ["What happened to the colours in the film?", "How can parents and teachers keep children creative?"] },
  { id: "iveeU2efRb0", cat: "film", level: "A0", min: 3, title: "The Bridge", by: "Ting Chian Tey (Academy of Art University)",
    vi: "Bốn con vật gặp nhau trên một cây cầu hẹp, không ai chịu nhường ai. Phim hoạt hình không lời, vui nhộn về sự hợp tác.",
    en: "Four animals – a bear, a moose, a rabbit and a raccoon – meet on a narrow bridge. Nobody wants to let the others pass, and they learn something about cooperation.",
    ask: ["Which animals were on the bridge?", "Tell me about a time you worked together with someone."] },

  { id: "heycg7D5VZw", cat: "learn", level: "A0", min: 5, title: "Let's Learn English 1: Welcome!", by: "VOA Learning English",
    vi: "Anna chuyển đến Washington và gặp Pete ở căn hộ mới. Học chào hỏi, giới thiệu tên, đánh vần tên.",
    en: "Anna moves to Washington, D.C. and meets Pete at her new apartment. They say hello, introduce themselves and spell names.",
    ask: ["What is your name? Can you spell it?", "Where do you live?"] },
  { id: "mjlLO28FlSY", cat: "learn", level: "A0", min: 5, title: "Let's Learn English 2: Hello, I'm Anna!", by: "VOA Learning English",
    vi: "Anna gặp bạn mới, hỏi đáp “Where are you from?”. Học giới thiệu quê quán.",
    en: "Anna meets a new friend and they talk about where they are from.",
    ask: ["Where are you from?", "Introduce a friend to me."] },
  { id: "KN2jyw6D1ak", cat: "learn", level: "A2", min: 5, title: "English at Work 1: How to prepare for an interview", by: "BBC Learning English",
    vi: "Anna chuẩn bị phỏng vấn xin việc. Học các câu nói về điểm mạnh, kinh nghiệm của bản thân.",
    en: "Anna is nervous because she is preparing for a job interview. She learns phrases like 'I'm particularly proud of...' and 'A good example that comes to mind...'.",
    ask: ["What are you particularly proud of in your job?", "Tell me about your strengths."] },
  { id: "1AmS9h8g3E4", cat: "learn", level: "A2", min: 4, title: "English at Work 4: Introduce yourself and make friends", by: "BBC Learning English",
    vi: "Anna làm quen đồng nghiệp mới và gặp một hiểu lầm buồn cười. Học cách giới thiệu bản thân nơi làm việc.",
    en: "Anna introduces herself to her new colleagues, but a small misunderstanding leads to an embarrassing mistake.",
    ask: ["Introduce yourself to a new colleague.", "Have you ever had a funny misunderstanding?"] },

  { id: "JnfBXjWm7hc", cat: "talk", level: "B1", min: 4, title: "Try something new for 30 days", by: "Matt Cutts – TED",
    vi: "Thử làm một điều mới trong 30 ngày để tạo thói quen tốt. Lời nói chậm, dễ nghe – rất hợp với lộ trình học của cô!",
    en: "Matt Cutts suggests trying something new for 30 days. Thirty days is the right amount of time to add a new habit or stop an old one, and it builds self-confidence.",
    ask: ["What will you try for 30 days?", "What small habit has changed your life?"] },
  { id: "NHopJHSlVo4", cat: "talk", level: "B1", min: 3, title: "Keep your goals to yourself", by: "Derek Sivers – TED",
    vi: "Vì sao nói trước mục tiêu với người khác lại khiến ta dễ bỏ cuộc hơn.",
    en: "Derek Sivers explains research showing that telling people your goals can make you less likely to achieve them, because you feel satisfied too early.",
    ask: ["Do you tell people about your goals?", "Do you agree with Derek Sivers? Why?"] },
  { id: "V74AxCqOTvg", cat: "talk", level: "B1", min: 3, title: "How to start a movement", by: "Derek Sivers – TED",
    vi: "Một người nhảy múa trên đồi cỏ và bài học về người đi theo đầu tiên – vai trò của lòng can đảm.",
    en: "Using a video of a man dancing at a festival, Derek Sivers shows that the first follower is very important in starting a movement.",
    ask: ["Why is the first follower important?", "How can teachers encourage shy students?"] },

  { id: "s7H6HIRZlbY", cat: "story", level: "A0", title: "The Lion and the Mouse", by: "British Council",
    vi: "Truyện ngụ ngôn Aesop: chú chuột nhỏ cứu sư tử. Ai nhỏ bé cũng có thể giúp người khác.",
    en: "Aesop's fable: a lion lets a little mouse go. Later the mouse saves the lion from a hunter's net. Even small friends can help.",
    ask: ["Who helped the lion?", "What is the lesson of the story?"] },
  { id: "g0IdpVuxmD0", cat: "story", level: "A1", title: "The Boy Who Cried Wolf", by: "Aesop's Fable (hoạt hình)",
    vi: "Cậu bé chăn cừu nói dối “Có sói!” nhiều lần, đến khi sói đến thật thì không ai tin. Bài học về sự trung thực.",
    en: "A shepherd boy shouts 'Wolf!' many times as a joke. When a real wolf comes, nobody believes him. The lesson is about honesty.",
    ask: ["Why did nobody believe the boy?", "Why is honesty important?"] },
  { id: "nn8YGPZdCvA", cat: "story", level: "B1", min: 5, title: "The myth of King Midas and his golden touch", by: "TED-Ed",
    vi: "Thần thoại Hy Lạp: vua Midas ước mọi thứ chạm vào hóa vàng và nhận ra cái giá của lòng tham.",
    en: "In Greek mythology, King Midas wishes that everything he touches turns to gold, and he learns the danger of greed.",
    ask: ["What did King Midas wish for?", "Is there a similar story in Vietnamese literature?"] }
];
