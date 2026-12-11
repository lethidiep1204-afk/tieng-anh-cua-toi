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
    { en: "hello", vi: "xin chào", e: "👋", ex: "Hello, my name is Diep.", exVi: "Xin chào, tên tôi là Điệp." },
    { en: "goodbye", vi: "tạm biệt", e: "🙋", ex: "Goodbye, see you tomorrow.", exVi: "Tạm biệt, hẹn gặp ngày mai." },
    { en: "name", vi: "tên", e: "🏷️", ex: "What is your name?", exVi: "Bạn tên là gì?" },
    { en: "teacher", vi: "giáo viên", e: "👩‍🏫", ex: "I am a teacher.", exVi: "Tôi là giáo viên." },
    { en: "student", vi: "học sinh", e: "🧑‍🎓", ex: "She is a student.", exVi: "Cô ấy là học sinh." },
    { en: "friend", vi: "bạn bè", e: "🤝", ex: "He is my friend.", exVi: "Anh ấy là bạn tôi." },
    { en: "thank you", vi: "cảm ơn", e: "🙏", ex: "Thank you very much.", exVi: "Cảm ơn rất nhiều." },
    { en: "nice to meet you", vi: "rất vui được gặp bạn", e: "😊", ex: "Nice to meet you, Mr. Brown.", exVi: "Rất vui được gặp ông, ông Brown." }
  ]},
  { id: "a0-family", level: "A0", title: "Gia đình", e: "👨‍👩‍👧", words: [
    { en: "family", vi: "gia đình", e: "👨‍👩‍👧", ex: "I love my family.", exVi: "Tôi yêu gia đình tôi." },
    { en: "mother", vi: "mẹ", e: "👩", ex: "My mother is kind.", exVi: "Mẹ tôi rất hiền." },
    { en: "father", vi: "bố", e: "👨", ex: "My father is a farmer.", exVi: "Bố tôi là nông dân." },
    { en: "son", vi: "con trai", e: "👦", ex: "My son is ten years old.", exVi: "Con trai tôi mười tuổi." },
    { en: "daughter", vi: "con gái", e: "👧", ex: "Her daughter likes music.", exVi: "Con gái chị ấy thích âm nhạc." },
    { en: "husband", vi: "chồng", e: "🤵", ex: "My husband cooks dinner.", exVi: "Chồng tôi nấu bữa tối." },
    { en: "sister", vi: "chị/em gái", e: "👩‍🦰", ex: "I have one sister.", exVi: "Tôi có một chị gái." },
    { en: "brother", vi: "anh/em trai", e: "🧑", ex: "My brother lives in Ho Chi Minh City.", exVi: "Anh trai tôi sống ở TP Hồ Chí Minh." }
  ]},
  { id: "a0-school", level: "A0", title: "Ở trường", e: "🏫", words: [
    { en: "school", vi: "trường học", e: "🏫", ex: "My school is big.", exVi: "Trường tôi rộng." },
    { en: "class", vi: "lớp học", e: "🧑‍🤝‍🧑", ex: "This class has forty students.", exVi: "Lớp này có bốn mươi học sinh." },
    { en: "book", vi: "quyển sách", e: "📘", ex: "Open your book, please.", exVi: "Mời các em mở sách." },
    { en: "pen", vi: "bút mực", e: "🖊️", ex: "I need a pen.", exVi: "Tôi cần một cây bút." },
    { en: "board", vi: "bảng", e: "🧑‍🏫", ex: "Look at the board.", exVi: "Hãy nhìn lên bảng." },
    { en: "desk", vi: "bàn học", e: "🪑", ex: "The book is on the desk.", exVi: "Quyển sách ở trên bàn." },
    { en: "lesson", vi: "bài học", e: "📖", ex: "Today's lesson is easy.", exVi: "Bài học hôm nay dễ." },
    { en: "homework", vi: "bài tập về nhà", e: "📝", ex: "Do your homework.", exVi: "Hãy làm bài tập về nhà." }
  ]},
  { id: "a0-numbers", level: "A0", title: "Số đếm & màu sắc", e: "🔢", words: [
    { en: "one", vi: "một", e: "1️⃣", ex: "I have one cat.", exVi: "Tôi có một con mèo." },
    { en: "two", vi: "hai", e: "2️⃣", ex: "Two coffees, please.", exVi: "Cho hai ly cà phê." },
    { en: "ten", vi: "mười", e: "🔟", ex: "It is ten o'clock.", exVi: "Bây giờ là mười giờ." },
    { en: "red", vi: "màu đỏ", e: "🟥", ex: "The flag is red.", exVi: "Lá cờ màu đỏ." },
    { en: "blue", vi: "màu xanh dương", e: "🟦", ex: "The sky is blue.", exVi: "Bầu trời màu xanh." },
    { en: "green", vi: "màu xanh lá", e: "🟩", ex: "I like green tea.", exVi: "Tôi thích trà xanh." },
    { en: "white", vi: "màu trắng", e: "⬜", ex: "She wears a white ao dai.", exVi: "Cô ấy mặc áo dài trắng." },
    { en: "black", vi: "màu đen", e: "⬛", ex: "My bag is black.", exVi: "Túi của tôi màu đen." }
  ]},

  /* ===== A1 ===== */
  { id: "a1-food", level: "A1", title: "Ăn uống", e: "🍜", words: [
    { en: "breakfast", vi: "bữa sáng", e: "🍳", ex: "I have breakfast at six.", exVi: "Tôi ăn sáng lúc sáu giờ." },
    { en: "lunch", vi: "bữa trưa", e: "🍱", ex: "We eat lunch at school.", exVi: "Chúng tôi ăn trưa ở trường." },
    { en: "dinner", vi: "bữa tối", e: "🍲", ex: "Dinner is ready.", exVi: "Bữa tối đã sẵn sàng." },
    { en: "rice", vi: "cơm, gạo", e: "🍚", ex: "Vietnamese people eat rice every day.", exVi: "Người Việt ăn cơm hằng ngày." },
    { en: "noodles", vi: "mì, bún, phở", e: "🍜", ex: "I'd like a bowl of noodles.", exVi: "Tôi muốn một tô phở." },
    { en: "water", vi: "nước", e: "💧", ex: "Can I have some water?", exVi: "Cho tôi xin ít nước được không?" },
    { en: "delicious", vi: "ngon", e: "😋", ex: "This soup is delicious.", exVi: "Món canh này ngon." },
    { en: "hungry", vi: "đói", e: "🤤", ex: "I am hungry.", exVi: "Tôi đói." }
  ]},
  { id: "a1-shop", level: "A1", title: "Mua sắm", e: "🛍️", words: [
    { en: "market", vi: "chợ", e: "🏪", ex: "I go to the market on Sunday.", exVi: "Tôi đi chợ vào Chủ nhật." },
    { en: "price", vi: "giá", e: "🏷️", ex: "What is the price of this shirt?", exVi: "Cái áo này giá bao nhiêu?" },
    { en: "cheap", vi: "rẻ", e: "🪙", ex: "These shoes are cheap.", exVi: "Đôi giày này rẻ." },
    { en: "expensive", vi: "đắt", e: "💎", ex: "The phone is expensive.", exVi: "Chiếc điện thoại đắt." },
    { en: "buy", vi: "mua", e: "🛒", ex: "I want to buy some fruit.", exVi: "Tôi muốn mua ít trái cây." },
    { en: "sell", vi: "bán", e: "💰", ex: "They sell fresh fish.", exVi: "Họ bán cá tươi." },
    { en: "size", vi: "cỡ, kích thước", e: "📏", ex: "Do you have a bigger size?", exVi: "Bạn có cỡ lớn hơn không?" },
    { en: "how much", vi: "bao nhiêu (tiền)", e: "❓", ex: "How much is it?", exVi: "Cái này bao nhiêu tiền?" }
  ]},
  { id: "a1-time", level: "A1", title: "Thời gian & thói quen", e: "⏰", words: [
    { en: "morning", vi: "buổi sáng", e: "🌅", ex: "I teach in the morning.", exVi: "Tôi dạy vào buổi sáng." },
    { en: "afternoon", vi: "buổi chiều", e: "🌤️", ex: "We have a meeting this afternoon.", exVi: "Chiều nay chúng tôi có cuộc họp." },
    { en: "evening", vi: "buổi tối", e: "🌙", ex: "I read books in the evening.", exVi: "Tôi đọc sách vào buổi tối." },
    { en: "always", vi: "luôn luôn", e: "🔁", ex: "She always gets up early.", exVi: "Cô ấy luôn dậy sớm." },
    { en: "usually", vi: "thường thường", e: "📅", ex: "I usually go to work by motorbike.", exVi: "Tôi thường đi làm bằng xe máy." },
    { en: "never", vi: "không bao giờ", e: "🚫", ex: "He never drinks coffee.", exVi: "Anh ấy không bao giờ uống cà phê." },
    { en: "weekend", vi: "cuối tuần", e: "🏖️", ex: "What do you do at the weekend?", exVi: "Bạn làm gì vào cuối tuần?" },
    { en: "get up", vi: "thức dậy", e: "⏰", ex: "I get up at five thirty.", exVi: "Tôi thức dậy lúc năm giờ rưỡi." }
  ]},
  { id: "a1-home", level: "A1", title: "Nhà cửa", e: "🏠", words: [
    { en: "house", vi: "ngôi nhà", e: "🏠", ex: "My house is near the school.", exVi: "Nhà tôi gần trường." },
    { en: "kitchen", vi: "nhà bếp", e: "🍳", ex: "My mother is in the kitchen.", exVi: "Mẹ tôi đang ở trong bếp." },
    { en: "bedroom", vi: "phòng ngủ", e: "🛏️", ex: "There are two bedrooms.", exVi: "Có hai phòng ngủ." },
    { en: "garden", vi: "khu vườn", e: "🌳", ex: "We grow vegetables in the garden.", exVi: "Chúng tôi trồng rau trong vườn." },
    { en: "door", vi: "cửa ra vào", e: "🚪", ex: "Please close the door.", exVi: "Làm ơn đóng cửa." },
    { en: "window", vi: "cửa sổ", e: "🪟", ex: "Open the window, please.", exVi: "Làm ơn mở cửa sổ." },
    { en: "table", vi: "cái bàn", e: "🍽️", ex: "The keys are on the table.", exVi: "Chìa khóa ở trên bàn." },
    { en: "clean", vi: "dọn dẹp; sạch sẽ", e: "🧹", ex: "I clean the house on Saturday.", exVi: "Tôi dọn nhà vào thứ Bảy." }
  ]},

  /* ===== A2 ===== */
  { id: "a2-travel", level: "A2", title: "Du lịch", e: "✈️", words: [
    { en: "trip", vi: "chuyến đi", e: "🧳", ex: "We had a great trip to Da Lat.", exVi: "Chúng tôi có chuyến đi Đà Lạt tuyệt vời." },
    { en: "ticket", vi: "vé", e: "🎫", ex: "I booked two bus tickets.", exVi: "Tôi đã đặt hai vé xe buýt." },
    { en: "hotel", vi: "khách sạn", e: "🏨", ex: "The hotel is near the beach.", exVi: "Khách sạn gần bãi biển." },
    { en: "passport", vi: "hộ chiếu", e: "🛂", ex: "Don't forget your passport.", exVi: "Đừng quên hộ chiếu." },
    { en: "luggage", vi: "hành lý", e: "🧳", ex: "My luggage is too heavy.", exVi: "Hành lý của tôi quá nặng." },
    { en: "airport", vi: "sân bay", e: "🛫", ex: "We arrived at the airport early.", exVi: "Chúng tôi đến sân bay sớm." },
    { en: "map", vi: "bản đồ", e: "🗺️", ex: "Can you show me on the map?", exVi: "Bạn chỉ cho tôi trên bản đồ được không?" },
    { en: "direction", vi: "phương hướng, đường đi", e: "🧭", ex: "Could you give me directions to the station?", exVi: "Bạn chỉ đường giúp tôi đến nhà ga được không?" }
  ]},
  { id: "a2-health", level: "A2", title: "Sức khỏe", e: "🩺", words: [
    { en: "healthy", vi: "khỏe mạnh", e: "💪", ex: "Eating vegetables keeps you healthy.", exVi: "Ăn rau giúp bạn khỏe mạnh." },
    { en: "headache", vi: "đau đầu", e: "🤕", ex: "I have a headache.", exVi: "Tôi bị đau đầu." },
    { en: "doctor", vi: "bác sĩ", e: "🧑‍⚕️", ex: "You should see a doctor.", exVi: "Bạn nên đi khám bác sĩ." },
    { en: "medicine", vi: "thuốc", e: "💊", ex: "Take this medicine after meals.", exVi: "Uống thuốc này sau bữa ăn." },
    { en: "exercise", vi: "tập thể dục", e: "🏃", ex: "I exercise for thirty minutes every day.", exVi: "Tôi tập thể dục ba mươi phút mỗi ngày." },
    { en: "tired", vi: "mệt", e: "😩", ex: "I feel tired after work.", exVi: "Tôi thấy mệt sau giờ làm." },
    { en: "rest", vi: "nghỉ ngơi", e: "🛌", ex: "You need to rest.", exVi: "Bạn cần nghỉ ngơi." },
    { en: "sleep", vi: "ngủ; giấc ngủ", e: "😴", ex: "Good sleep is important.", exVi: "Ngủ ngon rất quan trọng." }
  ]},
  { id: "a2-work", level: "A2", title: "Công việc", e: "💼", words: [
    { en: "job", vi: "công việc", e: "💼", ex: "I love my job.", exVi: "Tôi yêu công việc của mình." },
    { en: "colleague", vi: "đồng nghiệp", e: "👥", ex: "My colleagues are very helpful.", exVi: "Đồng nghiệp của tôi rất nhiệt tình." },
    { en: "meeting", vi: "cuộc họp", e: "🗓️", ex: "The meeting starts at two o'clock.", exVi: "Cuộc họp bắt đầu lúc hai giờ." },
    { en: "report", vi: "báo cáo", e: "📊", ex: "I have to finish this report today.", exVi: "Hôm nay tôi phải làm xong báo cáo này." },
    { en: "busy", vi: "bận rộn", e: "⏳", ex: "Teachers are busy in exam season.", exVi: "Giáo viên bận rộn vào mùa thi." },
    { en: "salary", vi: "tiền lương", e: "💵", ex: "Salaries are paid monthly.", exVi: "Lương được trả hằng tháng." },
    { en: "deadline", vi: "hạn chót", e: "⏰", ex: "The deadline is next Friday.", exVi: "Hạn chót là thứ Sáu tuần sau." },
    { en: "experience", vi: "kinh nghiệm", e: "🎓", ex: "She has ten years of teaching experience.", exVi: "Cô ấy có mười năm kinh nghiệm giảng dạy." }
  ]},
  { id: "a2-weather", level: "A2", title: "Thời tiết & thiên nhiên", e: "🌦️", words: [
    { en: "weather", vi: "thời tiết", e: "🌦️", ex: "What's the weather like today?", exVi: "Hôm nay thời tiết thế nào?" },
    { en: "sunny", vi: "nắng", e: "☀️", ex: "It's sunny and hot.", exVi: "Trời nắng và nóng." },
    { en: "rainy", vi: "mưa", e: "🌧️", ex: "The rainy season starts in May.", exVi: "Mùa mưa bắt đầu từ tháng Năm." },
    { en: "storm", vi: "cơn bão", e: "⛈️", ex: "A storm is coming.", exVi: "Một cơn bão đang đến." },
    { en: "temperature", vi: "nhiệt độ", e: "🌡️", ex: "The temperature is 35 degrees.", exVi: "Nhiệt độ là 35 độ." },
    { en: "beach", vi: "bãi biển", e: "🏖️", ex: "Vung Tau has beautiful beaches.", exVi: "Vũng Tàu có những bãi biển đẹp." },
    { en: "mountain", vi: "núi", e: "⛰️", ex: "We climbed the mountain.", exVi: "Chúng tôi đã leo núi." },
    { en: "river", vi: "dòng sông", e: "🏞️", ex: "The river is very long.", exVi: "Dòng sông rất dài." }
  ]},

  /* ===== B1 ===== */
  { id: "b1-edu", level: "B1", title: "Giáo dục", e: "🎓", words: [
    { en: "curriculum", vi: "chương trình học", e: "📚", ex: "The new curriculum focuses on skills.", exVi: "Chương trình mới chú trọng kĩ năng." },
    { en: "assessment", vi: "sự đánh giá", e: "✅", ex: "Assessment should help students improve.", exVi: "Đánh giá nên giúp học sinh tiến bộ." },
    { en: "knowledge", vi: "kiến thức", e: "🧠", ex: "Reading broadens your knowledge.", exVi: "Đọc sách mở rộng kiến thức." },
    { en: "skill", vi: "kĩ năng", e: "🛠️", ex: "Critical thinking is an important skill.", exVi: "Tư duy phản biện là kĩ năng quan trọng." },
    { en: "encourage", vi: "khuyến khích", e: "👏", ex: "Teachers encourage students to ask questions.", exVi: "Giáo viên khuyến khích học sinh đặt câu hỏi." },
    { en: "improve", vi: "cải thiện", e: "📈", ex: "I want to improve my English.", exVi: "Tôi muốn cải thiện tiếng Anh." },
    { en: "literature", vi: "văn học", e: "📜", ex: "Vietnamese literature is rich and deep.", exVi: "Văn học Việt Nam phong phú và sâu sắc." },
    { en: "achievement", vi: "thành tích", e: "🏆", ex: "Her achievement made us proud.", exVi: "Thành tích của em khiến chúng tôi tự hào." }
  ]},
  { id: "b1-reading", level: "B1", title: "Từ dùng khi đọc tài liệu", e: "📄", words: [
    { en: "however", vi: "tuy nhiên", e: "↔️", ex: "The plan is good. However, it is expensive.", exVi: "Kế hoạch tốt. Tuy nhiên, nó tốn kém." },
    { en: "therefore", vi: "vì vậy", e: "➡️", ex: "It rained; therefore, the match was cancelled.", exVi: "Trời mưa, vì vậy trận đấu bị hủy." },
    { en: "according to", vi: "theo (nguồn nào đó)", e: "📰", ex: "According to the report, sales increased.", exVi: "Theo báo cáo, doanh số đã tăng." },
    { en: "significant", vi: "đáng kể, quan trọng", e: "❗", ex: "There was a significant change.", exVi: "Đã có một thay đổi đáng kể." },
    { en: "research", vi: "nghiên cứu", e: "🔬", ex: "Research shows that sleep helps memory.", exVi: "Nghiên cứu cho thấy giấc ngủ giúp trí nhớ." },
    { en: "purpose", vi: "mục đích", e: "🎯", ex: "What is the purpose of this text?", exVi: "Mục đích của văn bản này là gì?" },
    { en: "main idea", vi: "ý chính", e: "💡", ex: "Find the main idea of the paragraph.", exVi: "Hãy tìm ý chính của đoạn văn." },
    { en: "conclusion", vi: "kết luận", e: "🏁", ex: "In conclusion, reading is useful.", exVi: "Tóm lại, việc đọc rất có ích." }
  ]},
  { id: "b1-tech", level: "B1", title: "Công nghệ", e: "💻", words: [
    { en: "device", vi: "thiết bị", e: "📱", ex: "Students use digital devices to learn.", exVi: "Học sinh dùng thiết bị số để học." },
    { en: "download", vi: "tải xuống", e: "⬇️", ex: "You can download the file here.", exVi: "Bạn có thể tải tệp ở đây." },
    { en: "password", vi: "mật khẩu", e: "🔑", ex: "Never share your password.", exVi: "Đừng bao giờ chia sẻ mật khẩu." },
    { en: "online", vi: "trực tuyến", e: "🌐", ex: "We had an online meeting.", exVi: "Chúng tôi đã họp trực tuyến." },
    { en: "artificial intelligence", vi: "trí tuệ nhân tạo", e: "🤖", ex: "Artificial intelligence can support teachers.", exVi: "Trí tuệ nhân tạo có thể hỗ trợ giáo viên." },
    { en: "data", vi: "dữ liệu", e: "🗂️", ex: "Protect your personal data.", exVi: "Hãy bảo vệ dữ liệu cá nhân." },
    { en: "update", vi: "cập nhật", e: "🔄", ex: "Please update the app.", exVi: "Vui lòng cập nhật ứng dụng." },
    { en: "social media", vi: "mạng xã hội", e: "💬", ex: "Teenagers spend a lot of time on social media.", exVi: "Thanh thiếu niên dành nhiều thời gian cho mạng xã hội." }
  ]},
  { id: "b1-env", level: "B1", title: "Môi trường & xã hội", e: "🌍", words: [
    { en: "environment", vi: "môi trường", e: "🌍", ex: "We must protect the environment.", exVi: "Chúng ta phải bảo vệ môi trường." },
    { en: "pollution", vi: "sự ô nhiễm", e: "🏭", ex: "Air pollution is a big problem in cities.", exVi: "Ô nhiễm không khí là vấn đề lớn ở thành phố." },
    { en: "recycle", vi: "tái chế", e: "♻️", ex: "We recycle plastic bottles.", exVi: "Chúng tôi tái chế chai nhựa." },
    { en: "community", vi: "cộng đồng", e: "🏘️", ex: "Volunteers help the local community.", exVi: "Tình nguyện viên giúp đỡ cộng đồng địa phương." },
    { en: "responsibility", vi: "trách nhiệm", e: "🤲", ex: "It is everyone's responsibility.", exVi: "Đó là trách nhiệm của mọi người." },
    { en: "climate change", vi: "biến đổi khí hậu", e: "🌡️", ex: "Climate change affects farmers.", exVi: "Biến đổi khí hậu ảnh hưởng đến nông dân." },
    { en: "reduce", vi: "giảm bớt", e: "📉", ex: "We should reduce plastic waste.", exVi: "Chúng ta nên giảm rác thải nhựa." },
    { en: "solution", vi: "giải pháp", e: "🔑", ex: "We need a practical solution.", exVi: "Chúng ta cần một giải pháp thiết thực." }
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
