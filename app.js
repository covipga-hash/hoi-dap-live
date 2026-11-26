(function () {
  'use strict';

  /* EMBEDDED_QUESTIONS_START */
  const EMBEDDED_QUESTIONS = [
  {
    "id": 1,
    "topic": "Liên Quân",
    "question": "Tướng Valhein trong Liên Quân Mobile thuộc vai trò chính nào?",
    "options": [
      "Xạ Thủ",
      "Đỡ Đòn",
      "Pháp Sư",
      "Sát Thủ"
    ],
    "correct": 0,
    "explanation": "Valhein là tướng Xạ Thủ biểu tượng của Liên Quân Mobile, chuyên gây sát thương tầm xa bằng phi tiêu.",
    "difficulty": "de"
  },
  {
    "id": 2,
    "topic": "Liên Quân",
    "question": "Tướng Triệu Vân trong Liên Quân Mobile sử dụng loại vũ khí nào?",
    "options": [
      "Trượng phép",
      "Thương dài",
      "Súng ngắn",
      "Cung tên"
    ],
    "correct": 1,
    "explanation": "Triệu Vân là Đấu Sĩ quen thuộc sử dụng cây thương dài, mạnh trong các pha lao vào giao tranh.",
    "difficulty": "de"
  },
  {
    "id": 3,
    "topic": "Liên Quân",
    "question": "Đường nào trên bản đồ Bình Nguyên Vô Tận thường dành cho Xạ Thủ?",
    "options": [
      "Khu vực Rừng",
      "Đường Giữa",
      "Đường Rồng",
      "Đường Tà Thần"
    ],
    "correct": 2,
    "explanation": "Xạ Thủ thường đi Đường Rồng để dễ farm vàng và phối hợp cùng đồng đội ăn Rồng.",
    "difficulty": "de"
  },
  {
    "id": 4,
    "topic": "Liên Quân",
    "question": "Phép bổ trợ nào giúp tướng dịch chuyển tức thời một đoạn ngắn theo hướng chỉ định?",
    "options": [
      "Bộc Phá",
      "Thanh Tẩy",
      "Cấp Cứu",
      "Tốc Biến"
    ],
    "correct": 3,
    "explanation": "Tốc Biến cho phép vượt địa hình mỏng, truy đuổi hoặc né chiêu thức nguy hiểm ngay lập tức.",
    "difficulty": "de"
  },
  {
    "id": 5,
    "topic": "Liên Quân",
    "question": "Bên cạnh Rồng, mục tiêu quái lớn nằm ở bờ sông đối diện trên bản đồ Liên Quân là gì?",
    "options": [
      "Bùa Đỏ",
      "Tà Thần Caesar",
      "Chim Trinh Thám",
      "Bùa Xanh"
    ],
    "correct": 1,
    "explanation": "Tà Thần Caesar là mục tiêu lớn cực kỳ quan trọng giúp đội kiểm soát thế trận và đẩy trụ.",
    "difficulty": "de"
  },
  {
    "id": 6,
    "topic": "Liên Quân",
    "question": "Tướng Nakroth trong Liên Quân Mobile nổi tiếng nhất ở vị trí nào?",
    "options": [
      "Xạ Thủ",
      "Trợ Thủ",
      "Đi Rừng",
      "Đường Giữa"
    ],
    "correct": 2,
    "explanation": "Nakroth là Sát Thủ Đi Rừng cực kỳ cơ động nhờ bộ chiêu thức lướt liên tục.",
    "difficulty": "de"
  },
  {
    "id": 7,
    "topic": "Liên Quân",
    "question": "Trong Liên Quân Mobile, tướng Alice thuộc nhóm vai trò chính nào?",
    "options": [
      "Sát Thủ",
      "Xạ Thủ",
      "Đấu Sĩ",
      "Trợ Thủ"
    ],
    "correct": 3,
    "explanation": "Alice là Trợ Thủ chuyên tạo lá chắn tăng tốc, làm choáng và làm chậm câm lặng đối thủ.",
    "difficulty": "de"
  },
  {
    "id": 8,
    "topic": "Liên Quân",
    "question": "Mục tiêu cuối cùng để giành chiến thắng một trận đấu 5v5 Liên Quân Mobile là gì?",
    "options": [
      "Phá hủy Nhà Chính đối phương",
      "Đạt cấp độ 15 trước",
      "Hạ gục 3 con Rồng",
      "Ăn đủ 50 mạng hạ gục"
    ],
    "correct": 0,
    "explanation": "Dù chênh lệch mạng hạ gục thế nào, đội phá hủy Nhà Chính đối phương trước sẽ chiến thắng.",
    "difficulty": "de"
  },
  {
    "id": 9,
    "topic": "Liên Quân",
    "question": "Trang bị \"Giáp Hộ Mệnh\" nổi tiếng với công dụng đặc biệt nào?",
    "options": [
      "Đóng băng mục tiêu",
      "Tăng tốc chạy vĩnh viễn",
      "Hồi sinh tướng sau khi bị hạ gục",
      "Tàng hình trong 5 giây"
    ],
    "correct": 2,
    "explanation": "Giáp Hộ Mệnh giúp tướng sống lại tại chỗ sau một khoảng ngắn khi bị hạ gục.",
    "difficulty": "de"
  },
  {
    "id": 10,
    "topic": "Liên Quân",
    "question": "Tướng Violet trong Liên Quân Mobile sử dụng loại vũ khí nào?",
    "options": [
      "Kiếm lớn",
      "Rìu chiến",
      "Quạt giấy",
      "Súng"
    ],
    "correct": 3,
    "explanation": "Violet là Xạ Thủ sử dụng súng với chiêu Đạn Xuyên Thấu có tầm bắn và sát thương bùng nổ.",
    "difficulty": "de"
  },
  {
    "id": 11,
    "topic": "Liên Quân",
    "question": "Tên phiên bản quốc tế (toàn cầu) của Liên Quân Mobile là gì?",
    "options": [
      "Arena of Valor",
      "Heroes of Glory",
      "Battle of Legends",
      "League of Mobile"
    ],
    "correct": 0,
    "explanation": "Liên Quân Mobile được phát hành trên thị trường quốc tế dưới tên gọi Arena of Valor (AoV).",
    "difficulty": "kho"
  },
  {
    "id": 12,
    "topic": "Liên Quân",
    "question": "Tướng Murad cần làm gì để mở khóa chiêu cuối \"Ảo Ảnh Trảm\"?",
    "options": [
      "Còn dưới 30% máu",
      "Tích đủ 4 đòn đánh thường lên mục tiêu",
      "Đứng yên trong bụi cỏ 3 giây",
      "Hạ gục một quái rừng lớn"
    ],
    "correct": 1,
    "explanation": "Nội tại của Murad yêu cầu đánh thường đủ 4 lần lên mục tiêu để mở phong ấn chiêu cuối Ảo Ảnh Trảm.",
    "difficulty": "kho"
  },
  {
    "id": 13,
    "topic": "Liên Quân",
    "question": "Chiêu 2 \"Viễn Trình Kích\" của Xạ Thủ Elsu nổi tiếng với đặc điểm nào?",
    "options": [
      "Hồi máu cho toàn đội",
      "Dịch chuyển ra sau lưng địch",
      "Triệu hồi thú trợ chiến",
      "Tầm ngắm bắn cực xa, gây sát thương lớn"
    ],
    "correct": 3,
    "explanation": "Viễn Trình Kích cho phép Elsu ngắm bắn từ khoảng cách rất xa với lượng sát thương xuyên giáp cao.",
    "difficulty": "kho"
  },
  {
    "id": 14,
    "topic": "Liên Quân",
    "question": "Trang bị kích hoạt nào trong Liên Quân giúp tướng bất tử ngắn bằng cách hóa cầu băng?",
    "options": [
      "Quả Cầu Băng Sương",
      "Huân Chương Troy",
      "Nanh Fenrir",
      "Liềm Đoạt Mệnh"
    ],
    "correct": 0,
    "explanation": "Quả Cầu Băng Sương giúp tướng rơi vào trạng thái bất động nhưng miễn nhiễm sát thương và không thể bị chọn làm mục tiêu.",
    "difficulty": "kho"
  },
  {
    "id": 15,
    "topic": "Liên Quân",
    "question": "Tướng Trợ Thủ Rouie nổi tiếng với cơ chế độc đáo nào dành cho đồng đội?",
    "options": [
      "Xây thêm trụ phòng thủ mới",
      "Tạo cổng dịch chuyển về Tế Đàn và triệu hồi đồng đội",
      "Sao chép chiêu cuối của địch",
      "Biến đồng đội thành khổng lồ"
    ],
    "correct": 1,
    "explanation": "Rouie có thể mở vòng đưa đồng đội về Tế Đàn hồi máu nhanh rồi triệu hồi ngay lại giao tranh bằng chiêu cuối.",
    "difficulty": "kho"
  },
  {
    "id": 16,
    "topic": "Free Fire",
    "question": "Dòng chữ biểu tượng xuất hiện khi bạn giành hạng 1 trong một trận Free Fire là gì?",
    "options": [
      "VICTORY",
      "CHAMPION",
      "BOOYAH!",
      "WINNER"
    ],
    "correct": 2,
    "explanation": "BOOYAH! là khẩu hiệu chiến thắng đặc trưng quen thuộc của cộng đồng Free Fire toàn cầu.",
    "difficulty": "de"
  },
  {
    "id": 17,
    "topic": "Free Fire",
    "question": "Bản đồ kinh điển đầu tiên và quen thuộc nhất trong Free Fire tên là gì?",
    "options": [
      "Đảo Quân Sự (Bermuda)",
      "Đảo Rừng Rậm",
      "Đảo Dung Nham",
      "Đảo Tuyết"
    ],
    "correct": 0,
    "explanation": "Đảo Quân Sự (Bermuda) là bản đồ biểu tượng gắn liền với Free Fire từ những ngày đầu ra mắt.",
    "difficulty": "de"
  },
  {
    "id": 18,
    "topic": "Free Fire",
    "question": "Chế độ đấu 4v4 chia hiệp ngắn và mua súng đầu mỗi hiệp trong Free Fire gọi là gì?",
    "options": [
      "Sinh Tồn Đêm",
      "Tử Chiến (Clash Squad)",
      "Đua Xe Tử Thần",
      "Đấu Trường Bắn Tỉa"
    ],
    "correct": 1,
    "explanation": "Tử Chiến (Clash Squad) là chế độ 4v4 nhịp độ nhanh, mua trang bị đầu mỗi hiệp và thắng trước 4 hiệp.",
    "difficulty": "de"
  },
  {
    "id": 19,
    "topic": "Free Fire",
    "question": "Vật phẩm nào giúp tạo bức tường chắn đạn tức thời khi giao tranh trong Free Fire?",
    "options": [
      "Bom Khói",
      "Mìn Gài",
      "Bom Keo (Gloo Wall)",
      "Lựu Đạn Choáng"
    ],
    "correct": 2,
    "explanation": "Bom Keo (Gloo Wall) là vật phẩm đặc trưng giúp người chơi dựng lá chắn che đạn ngay giữa địa hình trống.",
    "difficulty": "de"
  },
  {
    "id": 20,
    "topic": "Free Fire",
    "question": "Nhân vật Kelly trong Free Fire nổi tiếng với kỹ năng hỗ trợ khả năng nào?",
    "options": [
      "Bơi nhanh dưới nước",
      "Nhảy cao gấp đôi",
      "Lái xe nhanh hơn",
      "Tăng tốc độ chạy nhanh"
    ],
    "correct": 3,
    "explanation": "Kelly là vận động viên điền kinh với kỹ năng bị động giúp tăng tốc độ chạy nước rút.",
    "difficulty": "de"
  },
  {
    "id": 21,
    "topic": "Free Fire",
    "question": "Khẩu súng bắn tỉa hạng nặng quen thuộc bậc nhất trong Free Fire là khẩu nào?",
    "options": [
      "USP",
      "AWM",
      "MP40",
      "M1014"
    ],
    "correct": 1,
    "explanation": "AWM là khẩu súng bắn tỉa có sát thương cực cao, thường xuất hiện trong hòm thính.",
    "difficulty": "de"
  },
  {
    "id": 22,
    "topic": "Free Fire",
    "question": "Ăn \"Nấm\" rải rác trên bản đồ Free Fire có tác dụng chính là gì?",
    "options": [
      "Tăng sát thương súng",
      "Tăng dung lượng balo",
      "Hồi thanh EP (điểm năng lượng)",
      "Sửa giáp lập tức"
    ],
    "correct": 2,
    "explanation": "Nấm giúp nạp thanh EP, sau đó EP sẽ tự động chuyển hóa dần thành máu (HP) khi bị mất máu.",
    "difficulty": "de"
  },
  {
    "id": 23,
    "topic": "Free Fire",
    "question": "Đơn vị tiền tệ nạp cao cấp trong Free Fire là gì?",
    "options": [
      "Xu Bạc",
      "Pha Lê",
      "Ngọc Lục Bảo",
      "Kim Cương"
    ],
    "correct": 3,
    "explanation": "Kim Cương là đơn vị tiền tệ cao cấp dùng để mua trang phục, nhân vật và vật phẩm sự kiện trong Free Fire.",
    "difficulty": "de"
  },
  {
    "id": 24,
    "topic": "Free Fire",
    "question": "Trong chế độ Sinh Tồn, vòng tròn thu hẹp dần ép người chơi tiến vào giữa gọi là gì?",
    "options": [
      "Vòng Bo (Vùng An Toàn)",
      "Vòng Cấm Địa",
      "Vòng Xoáy",
      "Vòng Bão Tuyết"
    ],
    "correct": 0,
    "explanation": "Người chơi cần di chuyển vào trong Vòng Bo (Vùng An Toàn) để tránh bị trừ máu liên tục.",
    "difficulty": "de"
  },
  {
    "id": 25,
    "topic": "Free Fire",
    "question": "Nhân vật DJ Alok trong Free Fire được lấy cảm hứng từ nghệ sĩ nổi tiếng nước nào?",
    "options": [
      "Mỹ",
      "Hàn Quốc",
      "Brazil",
      "Pháp"
    ],
    "correct": 2,
    "explanation": "DJ Alok là nhà sản xuất âm nhạc và DJ nổi tiếng người Brazil hợp tác cùng Free Fire.",
    "difficulty": "de"
  },
  {
    "id": 26,
    "topic": "Free Fire",
    "question": "Công ty nào là nhà phát hành chính thức của tựa game Free Fire?",
    "options": [
      "Valve",
      "Blizzard",
      "Supercell",
      "Garena"
    ],
    "correct": 3,
    "explanation": "Free Fire do Garena phát hành toàn cầu và trở thành một trong những game bắn súng sinh tồn mobile phổ biến nhất.",
    "difficulty": "kho"
  },
  {
    "id": 27,
    "topic": "Free Fire",
    "question": "Kỹ năng chủ động \"Giai Điệu Sinh Mệnh\" của DJ Alok tạo ra vùng hào quang có tác dụng gì?",
    "options": [
      "Tăng tốc độ di chuyển và hồi HP",
      "Tự động nạp đạn cho đồng đội",
      "Gây sát thương lửa lên địch",
      "Làm mù kẻ địch xung quanh"
    ],
    "correct": 0,
    "explanation": "Vùng hào quang của Alok giúp tăng tốc độ chạy và hồi dần điểm máu (HP) cho người dùng và đồng đội trong phạm vi.",
    "difficulty": "kho"
  },
  {
    "id": 28,
    "topic": "Free Fire",
    "question": "Khẩu MP40 nổi tiếng trong giao tranh tầm gần thuộc dòng súng nào?",
    "options": [
      "Súng trường tấn công (AR)",
      "Súng tiểu liên (SMG)",
      "Súng shotgun",
      "Súng bắn tỉa (SR)"
    ],
    "correct": 1,
    "explanation": "MP40 thuộc dòng súng tiểu liên (SMG) có tốc độ xả đạn rất cao ở cự ly gần.",
    "difficulty": "kho"
  },
  {
    "id": 29,
    "topic": "Free Fire",
    "question": "Bản đồ mang bối cảnh sa mạc đầy cát và các khu di tích cổ trong Free Fire tên là gì?",
    "options": [
      "Đảo Mặt Trời",
      "Đảo Băng Giá",
      "Đảo Thiên Đường",
      "Đảo Sa Mạc (Kalahari)"
    ],
    "correct": 3,
    "explanation": "Đảo Sa Mạc (Kalahari) là bản đồ địa hình sa mạc nhiều độ cao chênh lệch đặc trưng trong Free Fire.",
    "difficulty": "kho"
  },
  {
    "id": 30,
    "topic": "Free Fire",
    "question": "Nhân vật Chrono trong Free Fire là màn hợp tác với siêu sao bóng đá nào?",
    "options": [
      "Cristiano Ronaldo",
      "Kylian Mbappé",
      "Lionel Messi",
      "Neymar Jr."
    ],
    "correct": 0,
    "explanation": "Nhân vật Chrono được thiết kế dựa trên siêu sao bóng đá người Bồ Đào Nha Cristiano Ronaldo.",
    "difficulty": "kho"
  },
  {
    "id": 31,
    "topic": "Roblox",
    "question": "Đơn vị tiền tệ chính thức dùng để mua vật phẩm và trang phục trên Roblox là gì?",
    "options": [
      "V-Bucks",
      "Robux",
      "Minecoins",
      "Diamonds"
    ],
    "correct": 1,
    "explanation": "Robux là đơn vị tiền tệ chính của hệ sinh thái Roblox dùng để mua phụ kiện, Game Pass và vật phẩm.",
    "difficulty": "de"
  },
  {
    "id": 32,
    "topic": "Roblox",
    "question": "Công cụ miễn phí giúp người dùng tự xây dựng và lập trình game trên Roblox gọi là gì?",
    "options": [
      "Roblox Craft",
      "Roblox Builder",
      "Roblox Studio",
      "Roblox Maker"
    ],
    "correct": 2,
    "explanation": "Roblox Studio là phần mềm chính thức cho phép cộng đồng thiết kế bản đồ và viết mã tạo trò chơi.",
    "difficulty": "de"
  },
  {
    "id": 33,
    "topic": "Roblox",
    "question": "Tựa game cực hot trên Roblox lấy cảm hứng từ hải tặc và trái ác quỷ có tên là gì?",
    "options": [
      "Blox Fruits",
      "Work at a Pizza Place",
      "Tower Defense",
      "Natural Disaster"
    ],
    "correct": 0,
    "explanation": "Blox Fruits là một trong những trò chơi có lượng người chơi đông đảo nhất lịch sử Roblox.",
    "difficulty": "de"
  },
  {
    "id": 34,
    "topic": "Roblox",
    "question": "Tựa game nhập vai gia đình và nuôi thú cưng nổi tiếng hàng đầu trên Roblox là gì?",
    "options": [
      "Jailbreak",
      "Adopt Me!",
      "Arsenal",
      "Phantom Forces"
    ],
    "correct": 1,
    "explanation": "Adopt Me! nổi tiếng toàn cầu với lối chơi sưu tầm, chăm sóc và trao đổi thú cưng.",
    "difficulty": "de"
  },
  {
    "id": 35,
    "topic": "Roblox",
    "question": "Tựa game nhập vai thành phố cho phép chọn nhà, lái xe và sống tự do trên Roblox tên là gì?",
    "options": [
      "BedWars",
      "Piggy",
      "Brookhaven RP",
      "Murder Mystery 2"
    ],
    "correct": 2,
    "explanation": "Brookhaven RP là game nhập vai đời sống đô thị cực kỳ phổ biến với hàng chục tỷ lượt truy cập.",
    "difficulty": "de"
  },
  {
    "id": 36,
    "topic": "Roblox",
    "question": "Trên Roblox, từ \"Obby\" dùng để chỉ thể loại trò chơi nào?",
    "options": [
      "Đua xe tốc độ",
      "Bắn súng góc nhìn thứ nhất",
      "Mô phỏng nông trại",
      "Vượt chướng ngại vật (Obstacle Course)"
    ],
    "correct": 3,
    "explanation": "Obby là cách gọi ngắn của Obstacle Course — các màn nhảy vượt chướng ngại vật qua từng checkpoint.",
    "difficulty": "de"
  },
  {
    "id": 37,
    "topic": "Roblox",
    "question": "Nền tảng Roblox được phát hành công khai lần đầu vào năm nào?",
    "options": [
      "2001",
      "2006",
      "2012",
      "2016"
    ],
    "correct": 1,
    "explanation": "Roblox chính thức ra mắt công chúng vào năm 2006 sau giai đoạn thử nghiệm beta trước đó.",
    "difficulty": "de"
  },
  {
    "id": 38,
    "topic": "Roblox",
    "question": "Trong Roblox, \"Avatar\" dùng để chỉ điều gì?",
    "options": [
      "Thanh máu nhân vật",
      "Nhóm bạn bè",
      "Nhân vật đại diện của người chơi",
      "Bản đồ màn chơi"
    ],
    "correct": 2,
    "explanation": "Avatar là nhân vật đại diện mà người chơi có thể tùy biến quần áo, kiểu tóc và phụ kiện.",
    "difficulty": "de"
  },
  {
    "id": 39,
    "topic": "Roblox",
    "question": "Tựa game kinh dị đi qua 100 cánh cửa và né quái vật rất nổi tiếng trên Roblox tên là gì?",
    "options": [
      "ESCAPE RUN",
      "ROOMS 99",
      "DARK HOUSE",
      "DOORS"
    ],
    "correct": 3,
    "explanation": "DOORS là game kinh dị giải đố nổi tiếng nơi người chơi phải vượt qua chuỗi cánh cửa trong khách sạn bí ẩn.",
    "difficulty": "de"
  },
  {
    "id": 40,
    "topic": "Roblox",
    "question": "Nhân vật \"Noob\" mặc định kinh điển của Roblox nổi tiếng với bộ màu sắc nào?",
    "options": [
      "Đầu vàng, thân xanh dương, chân xanh lá",
      "Toàn thân màu đen",
      "Đầu đỏ, thân trắng, chân vàng",
      "Toàn thân màu tím"
    ],
    "correct": 0,
    "explanation": "Hình tượng Noob đầu vàng, áo xanh dương, quần xanh lá là biểu tượng văn hóa gắn liền với Roblox.",
    "difficulty": "de"
  },
  {
    "id": 41,
    "topic": "Roblox",
    "question": "Ngôn ngữ lập trình được sử dụng để viết script trong Roblox Studio là gì?",
    "options": [
      "Java",
      "Swift",
      "Luau (biến thể của Lua)",
      "Python"
    ],
    "correct": 2,
    "explanation": "Roblox Studio dùng Luau — một ngôn ngữ phát triển từ Lua được tối ưu tốc độ và có kiểm tra kiểu dữ liệu.",
    "difficulty": "kho"
  },
  {
    "id": 42,
    "topic": "Roblox",
    "question": "Hai nhà đồng sáng lập nền tảng Roblox là ai?",
    "options": [
      "Gabe Newell và Mike Harrington",
      "Markus Persson và Jens Bergensten",
      "Tim Sweeney và Mark Rein",
      "David Baszucki và Erik Cassel"
    ],
    "correct": 3,
    "explanation": "David Baszucki và Erik Cassel đã cùng nhau tạo dựng Roblox từ năm 2004 và phát hành năm 2006.",
    "difficulty": "kho"
  },
  {
    "id": 43,
    "topic": "Roblox",
    "question": "Trước khi mang tên Roblox, bản thử nghiệm ban đầu năm 2004 từng có tên gọi là gì?",
    "options": [
      "DynaBlocks",
      "BlockWorld",
      "PixelLab",
      "CubeCraft"
    ],
    "correct": 0,
    "explanation": "Tên ban đầu của dự án là DynaBlocks trước khi được đổi thành Roblox để dễ nhớ hơn.",
    "difficulty": "kho"
  },
  {
    "id": 44,
    "topic": "Roblox",
    "question": "Loại tiền miễn phí nhận hằng ngày từng tồn tại song song với Robux cho đến năm 2016 là gì?",
    "options": [
      "Gold",
      "Tix (Tickets)",
      "Tokens",
      "Stars"
    ],
    "correct": 1,
    "explanation": "Tix (Tickets) là đơn vị tiền miễn phí quen thuộc với người chơi Roblox đời đầu trước khi bị gỡ vào tháng 4/2016.",
    "difficulty": "kho"
  },
  {
    "id": 45,
    "topic": "Roblox",
    "question": "Tên gọi \"Roblox\" được ghép từ hai từ tiếng Anh nào?",
    "options": [
      "Room và Box",
      "Robot và Box",
      "Road và Blocks",
      "Robots và Blocks"
    ],
    "correct": 3,
    "explanation": "Roblox là từ ghép giữa \"Robots\" và \"Blocks\", phản ánh thế giới lắp ghép và mô phỏng vật lý của nền tảng.",
    "difficulty": "kho"
  },
  {
    "id": 46,
    "topic": "Smartphone & Công nghệ",
    "question": "Hệ điều hành iOS trên iPhone do công ty công nghệ nào phát triển?",
    "options": [
      "Apple",
      "Samsung",
      "Microsoft",
      "Sony"
    ],
    "correct": 0,
    "explanation": "Apple phát triển độc quyền hệ điều hành iOS dành cho các dòng điện thoại iPhone.",
    "difficulty": "de"
  },
  {
    "id": 47,
    "topic": "Smartphone & Công nghệ",
    "question": "Từ viết tắt \"RAM\" trên điện thoại và máy tính có nghĩa đầy đủ là gì?",
    "options": [
      "Rapid Action Module",
      "Random Access Memory",
      "Remote Access Machine",
      "Read Always Memory"
    ],
    "correct": 1,
    "explanation": "RAM (Random Access Memory) là bộ nhớ truy cập ngẫu nhiên lưu dữ liệu tạm thời cho các ứng dụng đang chạy.",
    "difficulty": "de"
  },
  {
    "id": 48,
    "topic": "Smartphone & Công nghệ",
    "question": "Chuẩn cổng sạc hình bầu dục cắm được cả hai chiều phổ biến trên smartphone hiện nay là gì?",
    "options": [
      "VGA",
      "Micro-USB",
      "USB-C (USB Type-C)",
      "Mini-USB"
    ],
    "correct": 2,
    "explanation": "USB-C có thiết kế đối xứng cắm không sợ ngược, hỗ trợ sạc nhanh và truyền dữ liệu tốc độ cao.",
    "difficulty": "de"
  },
  {
    "id": 49,
    "topic": "Smartphone & Công nghệ",
    "question": "Thông số \"mAh\" ghi trên viên pin điện thoại biểu thị đại lượng nào?",
    "options": [
      "Dung lượng pin",
      "Tốc độ mạng 5G",
      "Độ sáng màn hình",
      "Độ phân giải camera"
    ],
    "correct": 0,
    "explanation": "mAh (milliampere-giờ) cho biết mức năng lượng điện tích trữ trong viên pin.",
    "difficulty": "de"
  },
  {
    "id": 50,
    "topic": "Smartphone & Công nghệ",
    "question": "Linh kiện nào thường được ví như \"bộ não\" xử lý các lệnh tính toán chính của thiết bị?",
    "options": [
      "Loa ngoài",
      "CPU",
      "Cảm biến vân tay",
      "Ổ cứng lưu trữ"
    ],
    "correct": 1,
    "explanation": "CPU (Central Processing Unit) là bộ xử lý trung tâm thực thi các lệnh của hệ điều hành và ứng dụng.",
    "difficulty": "de"
  },
  {
    "id": 51,
    "topic": "Smartphone & Công nghệ",
    "question": "Công nghệ kết nối không dây tầm ngắn phổ biến để ghép tai nghe với điện thoại là gì?",
    "options": [
      "HDMI",
      "GPS",
      "Bluetooth",
      "Ethernet"
    ],
    "correct": 2,
    "explanation": "Bluetooth cho phép truyền âm thanh và dữ liệu không dây ở cự ly gần giữa điện thoại và phụ kiện.",
    "difficulty": "de"
  },
  {
    "id": 52,
    "topic": "Smartphone & Công nghệ",
    "question": "Hệ điều hành Android trên phần lớn smartphone hiện nay do tập đoàn nào phát triển chính?",
    "options": [
      "Meta",
      "Intel",
      "Oracle",
      "Google"
    ],
    "correct": 3,
    "explanation": "Google mua lại Android năm 2005 và dẫn dắt việc phát triển hệ điều hành di động phổ biến nhất thế giới này.",
    "difficulty": "de"
  },
  {
    "id": 53,
    "topic": "Smartphone & Công nghệ",
    "question": "Đơn vị \"Hz\" (Hertz) khi nói về màn hình smartphone thể hiện thông số nào?",
    "options": [
      "Độ dày viền máy",
      "Tần số quét màn hình",
      "Công suất loa",
      "Độ bền mặt kính"
    ],
    "correct": 1,
    "explanation": "Tần số quét (Hz) cho biết màn hình làm mới hình ảnh bao nhiêu lần mỗi giây — càng cao cuộn và chơi game càng mượt.",
    "difficulty": "de"
  },
  {
    "id": 54,
    "topic": "Smartphone & Công nghệ",
    "question": "Theo hệ nhị phân tin học tiêu chuẩn, 1 Gigabyte (GB) bằng bao nhiêu Megabyte (MB)?",
    "options": [
      "100 MB",
      "500 MB",
      "1024 MB",
      "2048 MB"
    ],
    "correct": 2,
    "explanation": "Trong tin học nhị phân (2^10), 1 GB tương đương 1024 MB.",
    "difficulty": "de"
  },
  {
    "id": 55,
    "topic": "Smartphone & Công nghệ",
    "question": "Trình duyệt web Chrome phổ biến trên cả máy tính lẫn điện thoại do hãng nào phát triển?",
    "options": [
      "Mozilla",
      "Apple",
      "Opera",
      "Google"
    ],
    "correct": 3,
    "explanation": "Google Chrome ra mắt lần đầu năm 2008 và hiện là trình duyệt web phổ biến rộng rãi nhất.",
    "difficulty": "de"
  },
  {
    "id": 56,
    "topic": "Smartphone & Công nghệ",
    "question": "Dòng chip xử lý Snapdragon nổi tiếng trên điện thoại Android do hãng nào thiết kế?",
    "options": [
      "Qualcomm",
      "AMD",
      "IBM",
      "MediaTek"
    ],
    "correct": 0,
    "explanation": "Qualcomm là hãng bán dẫn của Mỹ thiết kế dòng chip di động Snapdragon phổ biến trên smartphone Android.",
    "difficulty": "kho"
  },
  {
    "id": 57,
    "topic": "Smartphone & Công nghệ",
    "question": "Ưu điểm nổi bật của màn hình OLED/AMOLED so với màn hình LCD truyền thống là gì?",
    "options": [
      "Tự động sạc pin bằng ánh sáng",
      "Không cần dùng điện năng",
      "Mỗi điểm ảnh tự phát sáng, cho màu đen sâu",
      "Chống vỡ kính hoàn toàn"
    ],
    "correct": 2,
    "explanation": "Điểm ảnh trên tấm nền OLED có thể tắt hoàn toàn khi hiển thị màu đen, tạo độ tương phản rất cao và tiết kiệm pin ở giao diện tối.",
    "difficulty": "kho"
  },
  {
    "id": 58,
    "topic": "Smartphone & Công nghệ",
    "question": "Trong chuẩn kháng bụi nước \"IP68\" trên smartphone, chữ số \"6\" đầu tiên biểu thị điều gì?",
    "options": [
      "Chống nước ở độ sâu 6 mét",
      "Chịu rơi từ độ cao 6 mét",
      "Bảo hành 6 năm",
      "Mức chống bụi tối đa (chống bụi hoàn toàn)"
    ],
    "correct": 3,
    "explanation": "Trong mã IP, chữ số thứ nhất chỉ khả năng kháng vật thể rắn/bụi (6 là mức cao nhất), chữ số thứ hai chỉ khả năng kháng nước.",
    "difficulty": "kho"
  },
  {
    "id": 59,
    "topic": "Smartphone & Công nghệ",
    "question": "Công nghệ \"NFC\" dùng để thanh toán một chạm trên điện thoại là viết tắt của cụm từ nào?",
    "options": [
      "Near Field Communication",
      "New Frequency Channel",
      "Next Fiber Control",
      "Network Fast Connect"
    ],
    "correct": 0,
    "explanation": "NFC (Near Field Communication) là giao tiếp trường gần giúp truyền dữ liệu an toàn trong phạm vi vài centimet.",
    "difficulty": "kho"
  },
  {
    "id": 60,
    "topic": "Smartphone & Công nghệ",
    "question": "Thành phần \"GPU\" bên trong smartphone và máy tính đảm nhận nhiệm vụ chính nào?",
    "options": [
      "Điều khiển cảm biến vân tay",
      "Xử lý đồ họa và dựng hình ảnh 2D/3D",
      "Lưu trữ ảnh và video lâu dài",
      "Thu sóng Wi-Fi và 5G"
    ],
    "correct": 1,
    "explanation": "GPU (Graphics Processing Unit) chuyên xử lý song song các tác vụ đồ họa, khung hình game và hiệu ứng hình ảnh.",
    "difficulty": "kho"
  }
];
  /* EMBEDDED_QUESTIONS_END */

  const LETTERS = ['A', 'B', 'C', 'D'];
  const QUESTION_DURATION = 20;
  const REVEAL_DURATION = 8;
  const TOPIC_STREAK_LENGTH = 5;
  const POINTS_PER_CORRECT = 100;
  const MAX_FEED_ITEMS = 10;
  const TOPICS_ORDER = [
    'Liên Quân',
    'Free Fire',
    'Roblox',
    'Smartphone & Công nghệ',
  ];

  const TOPIC_GIFTS = [
    {
      key: 've-hanh-trinh',
      displayName: 'Vé hành trình',
      topic: 'Liên Quân',
      diamondCount: 10,
      giftId: 9901,
      icon: 'assets/gifts/ve-hanh-trinh.webp',
      emoji: '🎫',
      aliases: ['vé hành trình', 've hanh trinh', 'journey pass'],
    },
    {
      key: 'nhin-la-me',
      displayName: 'Nhìn là mê',
      topic: 'Free Fire',
      diamondCount: 10,
      giftId: 9902,
      icon: 'assets/gifts/nhin-la-me.webp',
      emoji: '😍',
      aliases: ['nhìn là mê', 'nhin la me', 'i like what i see'],
    },
    {
      key: 'rosa',
      displayName: 'Rosa',
      topic: 'Roblox',
      diamondCount: 10,
      giftId: 8913,
      icon: 'assets/gifts/rosa.webp',
      emoji: '🌹',
      aliases: ['rosa'],
    },
    {
      key: 'vong-co-tinh-ban',
      displayName: 'Vòng cổ tình bạn',
      topic: 'Smartphone & Công nghệ',
      diamondCount: 10,
      giftId: 9904,
      icon: 'assets/gifts/vong-co-tinh-ban.webp',
      emoji: '📿',
      aliases: [
        'vòng cổ tình bạn',
        'vong co tinh ban',
        'vòng cổ tình yêu',
        'vong co tinh yeu',
        'vòng cổ tình',
        'vong co tinh',
        'friendship necklace',
      ],
    },
  ];

  const DEMO_BOTS = [
    'minh_gaming',
    'linh_lq',
    'hoang_ff',
    'bao_roblox',
    'thao_tech',
    'khanh_pro',
    'ngoc_cute',
    'tuan_anh99',
    'nam_k8',
    'huy_dev',
    'trang_2k7',
    'duc_mobile',
    'vy_streamer',
    'son_esport',
    'anh_kiet',
    'phuong_nt',
  ];

  const DEMO_GIFTS = [
    { giftName: 'GG', diamondCount: 1, giftId: 6064 },
    { giftName: 'OK', diamondCount: 5, giftId: 5827 },
    { giftName: 'Kẹo mút', diamondCount: 10, giftId: 5658 },
    { giftName: 'Vé hành trình', diamondCount: 10, giftId: 9901 },
    { giftName: 'Nhìn là mê', diamondCount: 10, giftId: 9902 },
    { giftName: 'Rosa', diamondCount: 10, giftId: 8913 },
    { giftName: 'Vòng cổ tình bạn', diamondCount: 10, giftId: 9904 },
  ];

  // =========================================================
  // URL PARAMS
  // =========================================================
  const urlParams = new URLSearchParams(window.location.search || '');
  const PARAM_CLEAN = urlParams.get('clean') === '1';
  const PARAM_LIVE = (urlParams.get('live') || '').trim().replace(/^@+/, '');
  const PARAM_TTS = urlParams.get('tts') !== '0';
  const PARAM_MUSIC = urlParams.get('music') !== '0';
  const PARAM_OBS = urlParams.get('obs') === '1';

  // =========================================================
  // DOM REFERENCES
  // =========================================================
  const el = {
    liveStage: document.getElementById('live-stage'),
    confettiCanvas: document.getElementById('confetti-canvas'),
    toastContainer: document.getElementById('toast-container'),
    pauseBanner: document.getElementById('pause-banner'),

    modePill: document.getElementById('mode-pill'),
    topicPill: document.getElementById('topic-pill'),
    difficultyPill: document.getElementById('difficulty-pill'),
    questionCounter: document.getElementById('question-counter'),

    topGiftersList: document.getElementById('top-gifters-list'),
    voteSummaryMini: document.getElementById('vote-summary-mini'),
    commentFeed: document.getElementById('comment-feed'),

    timerFill: document.getElementById('timer-fill'),
    timerValue: document.getElementById('timer-value'),
    topicStreakBadge: document.getElementById('topic-streak-badge'),
    effectBadge: document.getElementById('effect-badge'),
    questionText: document.getElementById('question-text'),
    optionsGrid: document.getElementById('options-grid'),
    optionBtns: [0, 1, 2, 3].map((i) => document.getElementById(`opt-btn-${i}`)),
    optionTexts: [0, 1, 2, 3].map((i) => document.getElementById(`opt-text-${i}`)),
    optionFills: [0, 1, 2, 3].map((i) => document.getElementById(`opt-fill-${i}`)),
    optionStats: [0, 1, 2, 3].map((i) => document.getElementById(`opt-stats-${i}`)),

    explanationBox: document.getElementById('explanation-box'),
    explanationStatus: document.getElementById('explanation-status'),
    explanationText: document.getElementById('explanation-text'),
    nextCountdown: document.getElementById('next-countdown'),

    topSlots: [0, 1, 2].map((i) => document.getElementById(`top-slot-${i}`)),
    top4to8List: document.getElementById('top4to8-list'),
    topicGiftCards: Array.from(document.querySelectorAll('.topic-gift-card')),

    startOverlay: document.getElementById('start-overlay'),
    btnStart: document.getElementById('btn-start'),
    endScreen: document.getElementById('end-screen'),
    endTopPlayers: document.getElementById('end-top-players'),
    endTopGifters: document.getElementById('end-top-gifters'),
    btnPlayAgain: document.getElementById('btn-play-again'),

    hostControls: document.getElementById('host-controls'),
    btnPause: document.getElementById('btn-pause'),
    btnNext: document.getElementById('btn-next'),
    btnResetScores: document.getElementById('btn-reset-scores'),
    btnModeDemo: document.getElementById('btn-mode-demo'),
    btnModeLive: document.getElementById('btn-mode-live'),
    tiktokUsername: document.getElementById('tiktok-username'),
    btnConnectLive: document.getElementById('btn-connect-live'),
    liveStatusText: document.getElementById('live-status-text'),

    chkTts: document.getElementById('chk-tts'),
    btnReplayTts: document.getElementById('btn-replay-tts'),
    chkMusic: document.getElementById('chk-music'),
    musicVolume: document.getElementById('music-volume'),

    testCommentForm: document.getElementById('test-comment-form'),
    testCommentUser: document.getElementById('test-comment-user'),
    testCommentText: document.getElementById('test-comment-text'),
    testCommentStatus: document.getElementById('test-comment-status'),
    testGiftUser: document.getElementById('test-gift-user'),
    testGiftStatus: document.getElementById('test-gift-status'),
    hostPhaseBadge: document.getElementById('host-phase-badge'),
    btnGift1: document.getElementById('btn-gift-1'),
    btnGift5: document.getElementById('btn-gift-5'),
    btnGift10: document.getElementById('btn-gift-10'),
    btnGiftTopicLq: document.getElementById('btn-gift-topic-lq'),
    btnGiftTopicFf: document.getElementById('btn-gift-topic-ff'),
    btnGiftTopicRb: document.getElementById('btn-gift-topic-rb'),
    btnGiftTopicTech: document.getElementById('btn-gift-topic-tech'),
  };

  // =========================================================
  // GAME STATE
  // =========================================================
  let allQuestions = Array.isArray(EMBEDDED_QUESTIONS)
    ? EMBEDDED_QUESTIONS.map((q) => ({ ...q, options: [...q.options] }))
    : [];

  const state = {
    started: false,
    phase: 'idle', // 'idle' | 'open' | 'revealed' | 'ended'
    paused: false,
    mode: PARAM_LIVE ? 'live' : 'demo',
    clean: PARAM_CLEAN,

    remainingPool: [],
    askedCount: 0,
    totalQuestions: allQuestions.length,
    currentQuestion: null,
    currentRoundId: 0,

    timeLeft: QUESTION_DURATION,
    nextCountdown: REVEAL_DURATION,

    votesByUser: new Map(), // normalized username -> { username, choice, roundId }
    eliminated: [], // eliminated option indices (from 50:50)
    fiftyUsed: false,
    hardNextQueued: false,
    hardPreferredTopic: null,
    isCurrentHardBoosted: false,
    topicStreak: null, // { topic, remaining, activeOnCurrent, giftName, by }
    majorityCorrect: false,

    playerScores: new Map(), // normalized key -> { username, score, lastScoredSeq }
    scoreSeq: 0,
    gifterScores: new Map(), // normalized key -> { username, diamonds }
    feed: [], // max 10 items, newest at index 0

    liveConnected: false,
    liveUsername: PARAM_LIVE || '',
  };

  let tickTimer = null;
  let botVoteTimer = null;
  let botGiftTimer = null;
  // Ably transport (bản Pages): chống trùng + lọc tin cũ sau reconnect.
  const seenMsgIds = new Set();
  const pageLoadTs = Date.now();
  let ablyClient = null;
  let ablyChannel = null;
  let ablyConnected = false;
  let ablyAttachedOnce = false;
  let confettiAnimId = null;

  // =========================================================
  // UTILITIES
  // =========================================================
  function normalizeKey(username) {
    return String(username || '')
      .trim()
      .replace(/^@+/, '')
      .toLowerCase();
  }

  function formatDisplayUser(username) {
    const clean = String(username || '').trim().replace(/^@+/, '');
    return clean || 'Ẩn danh';
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message, isGift) {
    if (!el.toastContainer) return;
    const node = document.createElement('div');
    node.className = `toast${isGift ? ' toast-gift' : ''}`;
    node.textContent = message;
    el.toastContainer.appendChild(node);

    while (el.toastContainer.children.length > 3) {
      el.toastContainer.removeChild(el.toastContainer.firstChild);
    }

    setTimeout(() => {
      if (node.parentNode) {
        node.parentNode.removeChild(node);
      }
    }, 3400);
  }

  // =========================================================
  // VOTE PARSER (A/B/C/D, case-insensitive, "đáp án A", etc.)
  // =========================================================
  function parseVote(text) {
    if (typeof text !== 'string') return null;
    const cleaned = text.trim().replace(/\s+/g, ' ');
    if (!cleaned) return null;

    // Form 1: Explicit Vietnamese/English quiz prefix ("đáp án A", "chọn B", "vote C", "câu D")
    const prefixRe =
      /^(?:(?:em|mình|minh|tôi|toi|tui|e|m)\s+)?(?:đáp\s*án|dap\s*an|chọn|chon|câu|cau|vote|đáp|dap)\s*[:=\-]?\s*\(?([abcd])\)?(?:[\s.!?,)]+(?:ạ|nha|nhé|nhe|đi|di|nè|ne|luôn|luon|ơi|oi|nhỉ|nhi))?[\s.!?,]*$/i;
    let m = cleaned.match(prefixRe);
    if (m) {
      return LETTERS.indexOf(m[1].toUpperCase());
    }

    // Form 2: Standalone A/B/C/D with optional punctuation or short Vietnamese particle
    const singleRe =
      /^\(?([abcd])\)?(?:[\s.!?,)]+(?:ạ|nha|nhé|nhe|đi|di|nè|ne|luôn|luon|ơi|oi|nhỉ|nhi))?[\s.!?,]*$/i;
    m = cleaned.match(singleRe);
    if (m) {
      return LETTERS.indexOf(m[1].toUpperCase());
    }

    return null;
  }

  // =========================================================
  // ORIGINAL WEB AUDIO GAMING MUSIC (A Minor, 120 BPM) + SFX
  // =========================================================
  const musicEngine = (function createMusicEngine() {
    let enabled = PARAM_MUSIC;
    let volume = 0.35;
    let ducked = false;
    let playing = false;
    let ctx = null;
    let masterGain = null;
    let stepTimer = null;
    let stepIdx = 0;

    // A minor 120 BPM original arcade/gaming loop (32 eighth-note steps = 4 bars)
    const MELODY = [
      440.0, 0, 523.25, 587.33, 659.25, 0, 587.33, 523.25,
      440.0, 0, 392.0, 440.0, 523.25, 0, 493.88, 392.0,
      349.23, 0, 440.0, 523.25, 587.33, 0, 523.25, 440.0,
      392.0, 493.88, 587.33, 0, 659.25, 587.33, 523.25, 493.88,
    ];

    const BASS = [
      110.0, 110.0, 220.0, 110.0, 110.0, 110.0, 220.0, 110.0,
      130.81, 130.81, 261.63, 130.81, 98.0, 98.0, 196.0, 98.0,
      87.31, 87.31, 174.61, 87.31, 87.31, 87.31, 174.61, 87.31,
      98.0, 98.0, 196.0, 98.0, 123.47, 123.47, 164.81, 146.83,
    ];

    function ensureContext() {
      if (ctx) return ctx;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        ctx = new AudioCtx();
        masterGain = ctx.createGain();
        masterGain.gain.value = computeGain();
        masterGain.connect(ctx.destination);
      } catch (_) {
        ctx = null;
        masterGain = null;
      }
      return ctx;
    }

    function computeGain() {
      if (!enabled) return 0;
      const factor = ducked ? 0.22 : 1.0;
      return Math.max(0, Math.min(1, volume * factor));
    }

    function applyGain() {
      if (!masterGain || !ctx) return;
      const target = computeGain();
      try {
        if (typeof masterGain.gain.setTargetAtTime === 'function') {
          masterGain.gain.setTargetAtTime(target, ctx.currentTime, 0.06);
        } else {
          masterGain.gain.value = target;
        }
      } catch (_) {
        masterGain.gain.value = target;
      }
    }

    function playTone(freq, duration, type, peakGain, dest) {
      if (!ctx || !freq) return;
      try {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(peakGain, now + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        osc.connect(g);
        g.connect(dest || masterGain || ctx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
      } catch (_) {
        // ignore Web Audio errors in restricted environments
      }
    }

    function tickStep() {
      if (!playing || !enabled || state.paused) return;
      if (!ctx) return;
      const i = stepIdx % MELODY.length;
      const lead = MELODY[i];
      const bass = BASS[i];

      if (lead > 0) {
        playTone(lead, 0.19, 'triangle', 0.22, masterGain);
        playTone(lead * 2, 0.09, 'sine', 0.05, masterGain);
      }
      if (bass > 0) {
        playTone(bass, 0.21, 'sawtooth', 0.12, masterGain);
      }
      // Subtle rhythmic pulse on offbeats
      if (i % 2 === 1) {
        playTone(920, 0.03, 'square', 0.025, masterGain);
      }

      stepIdx = (stepIdx + 1) % MELODY.length;
    }

    function start() {
      if (!enabled || !state.started || state.paused) return;
      const c = ensureContext();
      if (c && c.state === 'suspended' && typeof c.resume === 'function') {
        c.resume().catch(() => {});
      }
      applyGain();
      if (playing) return;
      playing = true;
      // 120 BPM eighth note = 250ms
      stepTimer = setInterval(tickStep, 250);
    }

    function stop() {
      playing = false;
      if (stepTimer) {
        clearInterval(stepTimer);
        stepTimer = null;
      }
    }

    function setEnabled(val) {
      enabled = Boolean(val);
      if (el.chkMusic) el.chkMusic.checked = enabled;
      if (enabled && state.started && !state.paused) {
        start();
      } else {
        stop();
      }
      applyGain();
    }

    function setVolume(val) {
      const num = Number(val);
      if (Number.isNaN(num)) return;
      volume = Math.max(0, Math.min(1, num > 1 ? num / 100 : num));
      if (el.musicVolume) el.musicVolume.value = String(Math.round(volume * 100));
      applyGain();
    }

    function duck() {
      ducked = true;
      applyGain();
    }

    function unduck() {
      ducked = false;
      applyGain();
    }

    function playFanfare() {
      if (!enabled && volume <= 0) return;
      const c = ensureContext();
      if (!c) return;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        setTimeout(() => {
          if (!ctx) return;
          playTone(freq, 0.28, 'triangle', 0.26, c.destination);
        }, idx * 85);
      });
    }

    function playSad() {
      if (!enabled && volume <= 0) return;
      const c = ensureContext();
      if (!c) return;
      const notes = [293.66, 261.63, 220.0];
      notes.forEach((freq, idx) => {
        setTimeout(() => {
          if (!ctx) return;
          playTone(freq, 0.34, 'sawtooth', 0.14, c.destination);
        }, idx * 140);
      });
    }

    function playTick() {
      if (!enabled) return;
      const c = ensureContext();
      if (!c) return;
      playTone(1180, 0.055, 'square', 0.14, c.destination);
    }

    return {
      get enabled() {
        return enabled;
      },
      set enabled(v) {
        setEnabled(v);
      },
      get volume() {
        return volume;
      },
      set volume(v) {
        setVolume(v);
      },
      setEnabled,
      setVolume,
      start,
      stop,
      duck,
      unduck,
      playFanfare,
      playSad,
      playTick,
      isDucked: () => ducked,
      isPlaying: () => playing,
      effectiveGain: () => computeGain(),
    };
  })();

  // =========================================================
  // TTS ENGINE (Web Speech API, vi-VN, music ducking)
  // =========================================================
  const ttsEngine = (function createTtsEngine() {
    let enabled = PARAM_TTS;
    let speaking = false;
    let lastSpokenText = '';
    let duckSafetyTimer = null;

    function clearSafetyTimer() {
      if (duckSafetyTimer) {
        clearTimeout(duckSafetyTimer);
        duckSafetyTimer = null;
      }
    }

    function finishSpeech() {
      speaking = false;
      clearSafetyTimer();
      musicEngine.unduck();
    }

    function stop() {
      if (window.speechSynthesis && typeof window.speechSynthesis.cancel === 'function') {
        try {
          window.speechSynthesis.cancel();
        } catch (_) {
          // ignore
        }
      }
      finishSpeech();
    }

    function speak(text) {
      if (!text) return false;
      lastSpokenText = text;
      if (!enabled || state.paused) return false;

      if (
        !window.speechSynthesis ||
        typeof window.speechSynthesis.speak !== 'function' ||
        typeof window.SpeechSynthesisUtterance !== 'function'
      ) {
        return false;
      }

      stop();
      try {
        const utter = new window.SpeechSynthesisUtterance(text);
        utter.lang = 'vi-VN';
        utter.rate = 1.05;
        utter.pitch = 1.0;

        speaking = true;
        musicEngine.duck();

        utter.onstart = () => {
          speaking = true;
          musicEngine.duck();
        };
        utter.onend = () => {
          finishSpeech();
        };
        utter.onerror = () => {
          finishSpeech();
        };

        // Fallback safety unduck in case browser never fires onend
        clearSafetyTimer();
        duckSafetyTimer = setTimeout(() => {
          if (speaking) finishSpeech();
        }, 16000);

        window.speechSynthesis.speak(utter);
        return true;
      } catch (_) {
        finishSpeech();
        return false;
      }
    }

    function buildQuestionSpeech(q) {
      if (!q) return '';
      const opts = q.options
        .map((opt, idx) => `${LETTERS[idx]}: ${opt}`)
        .join('. ');
      return `Câu ${state.askedCount}, chủ đề ${q.topic}. ${q.question}. ${opts}.`;
    }

    function buildAnswerSpeech(q) {
      if (!q) return '';
      const letter = LETTERS[q.correct];
      return `Đáp án đúng là ${letter}: ${q.options[q.correct]}. ${q.explanation}`;
    }

    function replay() {
      if (!state.currentQuestion || state.paused) return false;
      const text =
        state.phase === 'revealed'
          ? buildAnswerSpeech(state.currentQuestion)
          : buildQuestionSpeech(state.currentQuestion);
      return speak(text);
    }

    function setEnabled(val) {
      enabled = Boolean(val);
      if (el.chkTts) el.chkTts.checked = enabled;
      if (!enabled) {
        stop();
      }
    }

    return {
      get enabled() {
        return enabled;
      },
      set enabled(v) {
        setEnabled(v);
      },
      setEnabled,
      speak,
      stop,
      replay,
      isSpeaking: () => speaking,
      lastText: () => lastSpokenText,
      buildQuestionSpeech,
      buildAnswerSpeech,
    };
  })();

  // =========================================================
  // CONFETTI CANVAS EFFECT (Majority Correct)
  // =========================================================
  function triggerConfetti() {
    const canvas = el.confettiCanvas;
    if (!canvas || typeof canvas.getContext !== 'function') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (confettiAnimId) {
      cancelAnimationFrame(confettiAnimId);
      confettiAnimId = null;
    }

    const colors = ['#00e5ff', '#8b5cf6', '#22d36b', '#ffd166', '#ff3b5c', '#ff9f1c'];
    const particles = Array.from({ length: 110 }, () => ({
      x: Math.random() * 1080,
      y: -20 - Math.random() * 280,
      w: 8 + Math.random() * 10,
      h: 6 + Math.random() * 8,
      vx: (Math.random() - 0.5) * 6,
      vy: 4 + Math.random() * 7,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
    }));

    let frames = 0;
    const maxFrames = 140;

    function renderFrame() {
      frames++;
      ctx.clearRect(0, 0, 1080, 1920);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08;
        p.rot += p.vrot;
        if (frames > maxFrames - 35) {
          p.alpha = Math.max(0, p.alpha - 0.03);
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (frames < maxFrames) {
        confettiAnimId = requestAnimationFrame(renderFrame);
      } else {
        ctx.clearRect(0, 0, 1080, 1920);
        confettiAnimId = null;
      }
    }

    confettiAnimId = requestAnimationFrame(renderFrame);
  }

  // =========================================================
  // QUESTION POOL BUILDER (Interleaved across all 4 topics)
  // =========================================================
  function buildQuestionPool(questions) {
    const byTopicEasy = new Map();
    const byTopicHard = new Map();
    TOPICS_ORDER.forEach((t) => {
      byTopicEasy.set(t, []);
      byTopicHard.set(t, []);
    });

    for (const q of questions) {
      const target = q.difficulty === 'kho' ? byTopicHard : byTopicEasy;
      if (!target.has(q.topic)) target.set(q.topic, []);
      target.get(q.topic).push({ ...q, options: [...q.options] });
    }

    const pool = [];
    const topics = Array.from(byTopicEasy.keys());

    // Round-robin easy questions across all 4 topics first
    let added = true;
    while (added) {
      added = false;
      for (const t of topics) {
        const list = byTopicEasy.get(t);
        if (list && list.length > 0) {
          pool.push(list.shift());
          added = true;
        }
      }
    }

    // Then round-robin hard questions across all 4 topics
    added = true;
    while (added) {
      added = false;
      for (const t of topics) {
        const list = byTopicHard.get(t);
        if (list && list.length > 0) {
          pool.push(list.shift());
          added = true;
        }
      }
    }

    return pool;
  }

  function normalizeGiftName(name) {
    return String(name || '')
      .trim()
      .toLowerCase()
      .replace(/[.…]+$/g, '')
      .replace(/\s+/g, ' ');
  }

  function stripAccents(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D');
  }

  function matchTopicGift(giftName) {
    const norm = normalizeGiftName(giftName);
    if (!norm) return null;
    const stripped = stripAccents(norm);

    for (const item of TOPIC_GIFTS) {
      for (const alias of item.aliases) {
        const aNorm = normalizeGiftName(alias);
        const aStripped = stripAccents(aNorm);
        if (norm === aNorm || stripped === aStripped) {
          return item;
        }
      }
    }

    // Handle truncated "Vòng cổ tình..." variants gracefully
    if (stripped.startsWith('vong co tinh')) {
      return TOPIC_GIFTS[3];
    }
    return null;
  }

  function pullNextQuestion() {
    if (state.remainingPool.length === 0) return null;

    // Advance active topic streak counter strictly by 1 for each streak question played
    let endedStreakTopic = null;
    if (state.topicStreak && state.topicStreak.activeOnCurrent) {
      state.topicStreak.remaining -= 1;
      if (state.topicStreak.remaining <= 0) {
        endedStreakTopic = state.topicStreak.topic;
        state.topicStreak = null;
      }
    }

    let chosenIndex = 0;
    let boosted = false;

    if (state.topicStreak && state.topicStreak.remaining > 0) {
      // Topic streak ALWAYS governs the topic of the very next question
      const matchingIndices = [];
      for (let i = 0; i < state.remainingPool.length; i++) {
        if (state.remainingPool[i].topic === state.topicStreak.topic) {
          matchingIndices.push(i);
        }
      }

      if (matchingIndices.length > 0) {
        if (state.hardNextQueued) {
          const hardInTopic = matchingIndices.find(
            (i) => state.remainingPool[i].difficulty === 'kho'
          );
          if (hardInTopic !== undefined) {
            chosenIndex = hardInTopic;
            boosted = true;
          } else {
            chosenIndex =
              matchingIndices[Math.floor(Math.random() * matchingIndices.length)];
          }
          state.hardNextQueued = false;
          state.hardPreferredTopic = null;
        } else {
          // Sample uniformly among remaining questions of this topic to preserve natural easy/hard ratio
          chosenIndex =
            matchingIndices[Math.floor(Math.random() * matchingIndices.length)];
        }
        state.topicStreak.activeOnCurrent = true;
      } else {
        // All questions of this topic exhausted in remainingPool -> end streak cleanly
        state.topicStreak = null;
      }
    } else if (state.hardNextQueued) {
      // If a 5-question streak just ended, avoid picking the same topic again for question #6
      let idx = -1;
      if (endedStreakTopic) {
        idx = state.remainingPool.findIndex(
          (q) => q.difficulty === 'kho' && q.topic !== endedStreakTopic
        );
      } else {
        idx = state.remainingPool.findIndex(
          (q) => q.difficulty === 'kho' && q.topic === state.hardPreferredTopic
        );
      }
      if (idx === -1) {
        idx = state.remainingPool.findIndex((q) => q.difficulty === 'kho');
      }
      if (idx !== -1) {
        chosenIndex = idx;
        boosted = true;
      }
      state.hardNextQueued = false;
      state.hardPreferredTopic = null;
    } else if (endedStreakTopic) {
      // Right after a 5-question streak finishes, pick a different topic so question #6 exits the streak cleanly
      const diffIdx = state.remainingPool.findIndex(
        (q) => q.topic !== endedStreakTopic
      );
      if (diffIdx !== -1) {
        chosenIndex = diffIdx;
      }
    }

    const [nextQ] = state.remainingPool.splice(chosenIndex, 1);
    state.isCurrentHardBoosted = boosted;
    return nextQ;
  }

  // =========================================================
  // LEADERBOARD & GIFT SCORE QUERIES
  // =========================================================
  function getSortedScores() {
    return Array.from(state.playerScores.values())
      .filter((entry) => entry.score > 0)
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        const seqDiff = (b.lastScoredSeq || 0) - (a.lastScoredSeq || 0);
        if (seqDiff !== 0) return seqDiff;
        return a.username.localeCompare(b.username, 'vi');
      })
      .map((e) => ({ username: e.username, score: e.score }));
  }

  function getTop4To8() {
    return getSortedScores().slice(3, 8);
  }

  function getSortedGifters() {
    return Array.from(state.gifterScores.values())
      .filter((entry) => entry.diamonds > 0)
      .sort((a, b) => {
        if (b.diamonds !== a.diamonds) return b.diamonds - a.diamonds;
        return a.username.localeCompare(b.username, 'vi');
      })
      .map((e) => ({ username: e.username, diamonds: e.diamonds }));
  }

  // =========================================================
  // FEED MANAGEMENT (Single top banner, max 10 lines)
  // =========================================================
  function pushFeedItem(item) {
    state.feed.unshift(item);
    if (state.feed.length > MAX_FEED_ITEMS) {
      state.feed.length = MAX_FEED_ITEMS;
    }
    renderFeed();
  }

  // =========================================================
  // GIFT SYSTEM (1-4💎, 5-9💎 50:50, 10💎 Topic Gifts, Other 10💎+ Hard Next)
  // =========================================================
  const giftSystem = {
    tier(diamondCount) {
      const d = Number(diamondCount) || 0;
      if (d >= 10) return 'hard';
      if (d >= 5) return 'fifty';
      if (d >= 1) return 'support';
      return 'none';
    },

    matchTopic(giftName) {
      return matchTopicGift(giftName);
    },

    topicGifts() {
      return TOPIC_GIFTS.map((g) => ({ ...g, aliases: [...g.aliases] }));
    },

    scores() {
      return getSortedGifters();
    },

    fifty() {
      if (state.phase !== 'open' || !state.currentQuestion || state.fiftyUsed) {
        return [];
      }
      const wrongIndices = [0, 1, 2, 3].filter(
        (i) => i !== state.currentQuestion.correct
      );
      // Shuffle wrongIndices to pick 2 wrong answers
      for (let i = wrongIndices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [wrongIndices[i], wrongIndices[j]] = [wrongIndices[j], wrongIndices[i]];
      }
      const toEliminate = wrongIndices.slice(0, 2).sort((a, b) => a - b);
      state.eliminated = toEliminate;
      state.fiftyUsed = true;
      renderQuestionArea();
      return [...toEliminate];
    },

    handle(giftObj) {
      if (!giftObj || typeof giftObj !== 'object') return null;

      const username = formatDisplayUser(giftObj.username);
      const key = normalizeKey(username);
      const giftName = String(giftObj.giftName || 'Quà tặng').trim();
      const diamondCount = Math.max(0, Number(giftObj.diamondCount) || 0);
      const repeatCount = Math.max(1, Number(giftObj.repeatCount) || 1);
      const totalDiamonds = diamondCount * repeatCount;
      const matchedTopic = diamondCount >= 10 ? matchTopicGift(giftName) : null;
      const tier = matchedTopic ? 'topic' : giftSystem.tier(diamondCount);

      if (totalDiamonds > 0) {
        const existing = state.gifterScores.get(key) || {
          username,
          diamonds: 0,
        };
        existing.username = username;
        existing.diamonds += totalDiamonds;
        state.gifterScores.set(key, existing);
      }

      const isSupportOne = diamondCount === 1;
      const repeatLabel = repeatCount > 1 ? ` ×${repeatCount}` : '';
      let effectApplied = 'none';

      const isGameActive =
        state.started &&
        (state.phase === 'open' || state.phase === 'revealed');

      // Topic gifts apply to the NEXT 5 questions whenever the game is active (both 'open' and 'revealed')
      if (matchedTopic) {
        if (isGameActive) {
          state.topicStreak = {
            topic: matchedTopic.topic,
            remaining: TOPIC_STREAK_LENGTH,
            activeOnCurrent: false,
            giftName: matchedTopic.displayName,
            by: username,
          };
          effectApplied = 'topic';
          showToast(
            `🎁 ${username} tặng ${giftName} — ${TOPIC_STREAK_LENGTH} câu tiếp theo: ${matchedTopic.topic}`,
            true
          );
          renderEffectBadge();
          renderHostPhaseBadge();
        } else {
          showToast(
            `🎁 ${username} tặng ${giftName} (${diamondCount}💎) — Chỉ tính Top tặng quà (game chưa mở câu)`,
            true
          );
        }
      } else if (state.phase === 'open' && state.currentQuestion) {
        if (tier === 'fifty') {
          if (!state.fiftyUsed) {
            const elim = giftSystem.fifty();
            if (elim.length === 2) {
              effectApplied = 'fifty';
              const elimLetters = elim.map((i) => LETTERS[i]).join(' & ');
              showToast(
                `🎁 ${username} tặng ${giftName} (${diamondCount}💎) — 50:50 loại đáp án ${elimLetters}!`,
                true
              );
            }
          } else {
            showToast(
              `🎁 ${username} tặng ${giftName} (${diamondCount}💎) — 50:50 đã dùng ở câu này!`,
              true
            );
          }
        } else if (tier === 'hard') {
          state.hardNextQueued = true;
          state.hardPreferredTopic = state.currentQuestion.topic;
          effectApplied = 'hard';
          showToast(
            `🔥 ${username} tặng ${giftName} (${diamondCount}💎) — Câu sau sẽ là CÂU KHÓ!`,
            true
          );
          renderEffectBadge();
          renderHostPhaseBadge();
        } else if (tier === 'support') {
          showToast(
            `🎁 ${username} tặng ${giftName} (${diamondCount}💎)${
              isSupportOne ? ' — Ủng hộ chủ thớt!' : ''
            }`,
            true
          );
        }
      } else if (tier === 'fifty' || tier === 'hard') {
        showToast(
          `🎁 ${username} tặng ${giftName} (${diamondCount}💎) — Chỉ tính Top tặng quà (chưa có câu đang mở)`,
          true
        );
      }

      pushFeedItem({
        type: 'gift',
        username,
        giftName,
        diamondCount,
        repeatCount,
        text: `tặng ${giftName}${repeatLabel} (${diamondCount}💎)`,
        supportOne: isSupportOne,
      });

      renderTopGifters();

      return {
        username,
        giftName,
        diamondCount,
        repeatCount,
        totalDiamonds,
        tier,
        topic: matchedTopic ? matchedTopic.topic : null,
        effectApplied,
      };
    },
  };

  // =========================================================
  // RENDERING FUNCTIONS
  // =========================================================
  function renderHeader() {
    if (el.modePill) {
      el.modePill.textContent = state.mode === 'live' ? 'LIVE' : 'DEMO';
      el.modePill.className = `meta-pill ${
        state.mode === 'live' ? 'pill-live' : 'pill-demo'
      }`;
    }

    const q = state.currentQuestion;
    if (q) {
      if (el.topicPill) el.topicPill.textContent = q.topic;
      if (el.difficultyPill) {
        const isHard = q.difficulty === 'kho';
        el.difficultyPill.textContent = isHard ? '🔥 KHÓ' : 'DỄ';
        el.difficultyPill.className = `meta-pill ${
          isHard ? 'pill-hard' : 'pill-easy'
        }`;
      }
      if (el.questionCounter) {
        el.questionCounter.textContent = `Câu ${state.askedCount}/${state.totalQuestions}`;
      }
    } else if (el.questionCounter) {
      el.questionCounter.textContent = `Câu ${state.askedCount}/${state.totalQuestions}`;
    }
  }

  function renderTopGifters() {
    if (!el.topGiftersList) return;
    const top3 = getSortedGifters().slice(0, 3);
    if (top3.length === 0) {
      el.topGiftersList.innerHTML =
        '<span class="gifter-empty">Chưa có quà tặng — gửi 🎁 để lên bảng vàng!</span>';
      return;
    }

    el.topGiftersList.innerHTML = top3
      .map((g, idx) => {
        const prefix = idx === 0 ? '👑' : `#${idx + 1}`;
        return `<span class="gifter-chip ${
          idx === 0 ? 'gifter-rank-1' : ''
        }"><span>${prefix}</span><span>${escapeHtml(
          g.username
        )}</span><span class="gifter-diamonds">${g.diamonds}💎</span></span>`;
      })
      .join('');
  }

  function renderFeed() {
    if (!el.commentFeed) return;
    el.commentFeed.innerHTML = state.feed
      .map((item) => {
        if (item.type === 'gift') {
          const supportBadge = item.supportOne
            ? '<span class="feed-tag-support">Ủng hộ chủ thớt</span>'
            : '';
          return `<li class="feed-item feed-gift">
            <span class="feed-badge badge-gift">🎁</span>
            <span class="feed-user">${escapeHtml(item.username)}</span>
            <span class="feed-text">${escapeHtml(item.text)}</span>
            ${supportBadge}
          </li>`;
        }

        if (item.type === 'vote') {
          const letter = LETTERS[item.choice];
          const badgeCls = `badge-${letter.toLowerCase()}`;
          let statusCls = '';
          let tagHtml = '';
          if (item.status === 'correct') {
            statusCls = ' vote-correct';
            tagHtml = '<span class="feed-tag-correct">✓ ĐÚNG</span>';
          } else if (item.status === 'wrong') {
            statusCls = ' vote-wrong';
          }

          return `<li class="feed-item${statusCls}" data-round="${item.roundId}" data-choice="${item.choice}">
            <span class="feed-badge ${badgeCls}">${letter}</span>
            <span class="feed-user">${escapeHtml(item.username)}</span>
            <span class="feed-text">${escapeHtml(item.text)}</span>
            ${tagHtml}
          </li>`;
        }

        return `<li class="feed-item">
          <span class="feed-badge badge-chat">💬</span>
          <span class="feed-user">${escapeHtml(item.username)}</span>
          <span class="feed-text">${escapeHtml(item.text)}</span>
        </li>`;
      })
      .join('');
  }

  function syncTestGiftStatus() {
    if (!el.testGiftStatus) return;
    if (state.topicStreak && state.topicStreak.remaining > 0) {
      el.testGiftStatus.dataset.mode = 'topic';
      el.testGiftStatus.classList.remove('is-warn');
      el.testGiftStatus.classList.add('is-ok');
      const by = state.topicStreak.by || 'Khán giả';
      const gName = state.topicStreak.giftName || 'Quà chủ đề';
      if (state.topicStreak.activeOnCurrent) {
        el.testGiftStatus.textContent = `🎯 Chuỗi đang chạy (${by} — ${gName}): ${state.topicStreak.topic} — còn ${state.topicStreak.remaining} câu`;
      } else {
        el.testGiftStatus.textContent = `🎯 ${by} tặng ${gName} → Sắp tới: ${state.topicStreak.remaining} câu ${state.topicStreak.topic}`;
      }
    } else if (el.testGiftStatus.dataset.mode === 'topic') {
      el.testGiftStatus.textContent = '';
      el.testGiftStatus.classList.remove('is-ok', 'is-warn');
      el.testGiftStatus.dataset.mode = '';
    }
  }

  function renderEffectBadge() {
    if (el.topicStreakBadge) {
      if (state.topicStreak && state.topicStreak.remaining > 0) {
        el.topicStreakBadge.textContent = state.topicStreak.activeOnCurrent
          ? `🎯 Chuỗi chủ đề: ${state.topicStreak.topic} — còn ${state.topicStreak.remaining} câu`
          : `🎯 Sắp tới: ${state.topicStreak.remaining} câu ${state.topicStreak.topic}`;
        el.topicStreakBadge.classList.remove('hidden');
      } else {
        el.topicStreakBadge.textContent = '';
        el.topicStreakBadge.classList.add('hidden');
      }
    }

    if (el.topicGiftCards && el.topicGiftCards.length > 0) {
      const activeTopic =
        state.topicStreak && state.topicStreak.remaining > 0
          ? state.topicStreak.topic
          : '';
      el.topicGiftCards.forEach((card) => {
        card.classList.toggle(
          'is-active',
          Boolean(activeTopic && card.dataset.topic === activeTopic)
        );
      });
    }

    syncTestGiftStatus();

    if (!el.effectBadge) return;
    const labels = [];
    if (state.fiftyUsed) labels.push('50:50 ĐÃ DÙNG');
    if (state.isCurrentHardBoosted) labels.push('🔥 CÂU KHÓ 10💎');
    if (state.hardNextQueued) labels.push('⚡ CÂU SAU KHÓ');

    if (labels.length > 0) {
      el.effectBadge.textContent = labels.join(' • ');
      el.effectBadge.classList.remove('hidden');
    } else {
      el.effectBadge.textContent = '';
      el.effectBadge.classList.add('hidden');
    }
  }

  function renderTimer() {
    const pct = Math.max(0, Math.min(100, (state.timeLeft / QUESTION_DURATION) * 100));
    const urgent = state.phase === 'open' && state.timeLeft <= 5 && state.timeLeft > 0;

    if (el.timerFill) {
      el.timerFill.style.width = `${pct}%`;
      el.timerFill.classList.toggle('urgent', urgent);
    }
    if (el.timerValue) {
      el.timerValue.textContent = `${state.timeLeft}s`;
      el.timerValue.classList.toggle('urgent', urgent);
    }
    if (el.nextCountdown) {
      if (state.phase === 'revealed') {
        el.nextCountdown.textContent = `Câu tiếp: ${state.nextCountdown}s`;
        el.nextCountdown.classList.remove('hidden');
      } else {
        el.nextCountdown.classList.add('hidden');
      }
    }
    renderHostPhaseBadge();
  }

  function renderHostPhaseBadge() {
    if (!el.hostPhaseBadge) return;
    el.hostPhaseBadge.classList.remove('phase-open', 'phase-revealed');
    if (!state.started) {
      el.hostPhaseBadge.textContent = 'Chưa bắt đầu';
      return;
    }
    if (state.phase === 'ended') {
      el.hostPhaseBadge.textContent = '🏁 Đã kết thúc 60 câu';
      return;
    }
    if (state.paused) {
      el.hostPhaseBadge.textContent = `⏸ Tạm dừng • Câu ${state.askedCount}/${state.totalQuestions}`;
      el.hostPhaseBadge.classList.add('phase-revealed');
      return;
    }
    const extras = [];
    if (state.topicStreak && state.topicStreak.remaining > 0) {
      extras.push(
        state.topicStreak.activeOnCurrent
          ? `🎯 ${state.topicStreak.topic} (còn ${state.topicStreak.remaining})`
          : `🎯 Sắp tới: ${state.topicStreak.topic} (${state.topicStreak.remaining})`
      );
    }
    if (state.hardNextQueued) extras.push('⚡ Câu sau khó');
    const extraStr = extras.length > 0 ? ` • ${extras.join(' • ')}` : '';

    if (state.phase === 'open') {
      el.hostPhaseBadge.textContent = `🟢 Câu ${state.askedCount}/${state.totalQuestions} đang mở (${state.timeLeft}s)${extraStr}`;
      el.hostPhaseBadge.classList.add('phase-open');
    } else if (state.phase === 'revealed') {
      el.hostPhaseBadge.textContent = `🟡 Đang hiện đáp án (${state.nextCountdown}s)${extraStr}`;
      el.hostPhaseBadge.classList.add('phase-revealed');
    }
  }

  function renderTestUserScore(prefixMsg, tone) {
    if (!el.testCommentStatus) return;
    const rawUser = el.testCommentUser ? el.testCommentUser.value.trim() : '';
    const user = rawUser || 'host_test';
    const key = normalizeKey(user);
    const all = getSortedScores();
    const rankIdx = all.findIndex((entry) => normalizeKey(entry.username) === key);
    const score = rankIdx >= 0 ? all[rankIdx].score : 0;
    const scorePart =
      rankIdx >= 0
        ? `${user}: ${score}đ (Hạng #${rankIdx + 1}/${all.length})`
        : `${user}: 0đ`;

    el.testCommentStatus.classList.remove('is-ok', 'is-warn');
    if (tone === 'ok') el.testCommentStatus.classList.add('is-ok');
    if (tone === 'warn') el.testCommentStatus.classList.add('is-warn');

    el.testCommentStatus.textContent = prefixMsg
      ? `${prefixMsg} • ${scorePart}`
      : scorePart;
  }

  function renderVoteCounts() {
    const counts = [0, 0, 0, 0];
    let total = 0;
    for (const v of state.votesByUser.values()) {
      if (v.choice >= 0 && v.choice < 4) {
        counts[v.choice]++;
        total++;
      }
    }

    if (el.voteSummaryMini) {
      el.voteSummaryMini.textContent = `${total} lượt vote`;
    }

    for (let i = 0; i < 4; i++) {
      const pct = total > 0 ? Math.round((counts[i] / total) * 100) : 0;
      if (el.optionFills[i]) {
        el.optionFills[i].style.width = `${pct}%`;
      }
      if (el.optionStats[i]) {
        el.optionStats[i].textContent = total > 0 ? `${counts[i]} (${pct}%)` : '0';
      }
    }
  }

  function renderQuestionArea() {
    const q = state.currentQuestion;
    renderHeader();
    renderEffectBadge();
    renderTimer();

    if (!q) return;

    if (el.questionText) {
      el.questionText.textContent = q.question;
    }

    for (let i = 0; i < 4; i++) {
      const btn = el.optionBtns[i];
      if (!btn) continue;
      if (el.optionTexts[i]) {
        el.optionTexts[i].textContent = q.options[i];
      }

      const isElim = state.eliminated.includes(i);
      const isRevealed = state.phase === 'revealed';
      const isCorrect = i === q.correct;

      btn.classList.toggle('eliminated', isElim);
      btn.classList.toggle('revealed', isRevealed);
      btn.classList.toggle('correct', isRevealed && isCorrect);
      btn.classList.toggle('wrong', isRevealed && !isCorrect);
      btn.disabled = isElim && !isRevealed;
    }

    renderVoteCounts();

    if (el.explanationBox && el.explanationStatus && el.explanationText) {
      if (state.phase === 'revealed') {
        const correctLetter = LETTERS[q.correct];
        let totalVotes = 0;
        let correctVotes = 0;
        for (const v of state.votesByUser.values()) {
          totalVotes++;
          if (v.choice === q.correct) correctVotes++;
        }
        el.explanationBox.classList.add('is-revealed');
        el.explanationStatus.textContent = `✓ Đáp án đúng: ${correctLetter} (${correctVotes}/${totalVotes} người đúng${
          state.majorityCorrect ? ' 🎉' : ''
        })`;
        el.explanationText.textContent = q.explanation;
      } else {
        el.explanationBox.classList.remove('is-revealed');
        el.explanationStatus.textContent =
          '💬 Comment A, B, C hoặc D — Mỗi người 1 phiếu mỗi câu';
        el.explanationText.textContent =
          'Hết 20 giây hệ thống tự chốt đáp án và cộng +100 điểm cho tất cả người trả lời đúng.';
      }
    }
  }

  function renderLeaderboard() {
    const all = getSortedScores();
    const medals = ['🥇', '🥈', '🥉'];

    for (let i = 0; i < 3; i++) {
      const slot = el.topSlots[i];
      if (!slot) continue;
      const entry = all[i];
      const nameEl = slot.querySelector('.podium-name');
      const scoreEl = slot.querySelector('.podium-score');
      const medalEl = slot.querySelector('.podium-medal');
      if (medalEl) medalEl.textContent = medals[i];
      if (nameEl) nameEl.textContent = entry ? entry.username : '—';
      if (scoreEl) scoreEl.textContent = entry ? `${entry.score}đ` : '0đ';
    }

    if (el.top4to8List) {
      const rest = all.slice(3, 8);
      if (rest.length === 0) {
        el.top4to8List.innerHTML =
          '<li class="rank4to8-empty">Chưa có thêm người chơi ở hạng 4–8</li>';
      } else {
        el.top4to8List.innerHTML = rest
          .map(
            (entry, idx) => `<li class="rank4to8-item">
              <span class="rank4to8-left">
                <span class="rank-num">#${idx + 4}</span>
                <span class="rank-player-name">${escapeHtml(entry.username)}</span>
              </span>
              <span class="rank-player-score">${entry.score}đ</span>
            </li>`
          )
          .join('');
      }
    }
    renderTestUserScore();
  }

  function renderEndScreen() {
    if (!el.endScreen) return;
    const topPlayers = getSortedScores().slice(0, 3);
    const topGifters = getSortedGifters().slice(0, 3);
    const medals = ['🥇', '🥈', '🥉'];

    if (el.endTopPlayers) {
      el.endTopPlayers.innerHTML =
        topPlayers.length > 0
          ? topPlayers
              .map(
                (p, i) =>
                  `<li><span>${medals[i]} ${escapeHtml(
                    p.username
                  )}</span><span>${p.score}đ</span></li>`
              )
              .join('')
          : '<li><span>Chưa có người ghi điểm</span><span>0đ</span></li>';
    }

    if (el.endTopGifters) {
      el.endTopGifters.innerHTML =
        topGifters.length > 0
          ? topGifters
              .map(
                (g, i) =>
                  `<li><span>${i === 0 ? '👑' : `#${i + 1}`} ${escapeHtml(
                    g.username
                  )}</span><span>${g.diamonds}💎</span></li>`
              )
              .join('')
          : '<li><span>Chưa có quà tặng</span><span>0💎</span></li>';
    }

    el.endScreen.classList.remove('hidden');
  }

  function renderPauseUI() {
    if (el.pauseBanner) {
      el.pauseBanner.classList.toggle('hidden', !state.paused);
    }
    if (el.btnPause) {
      el.btnPause.textContent = state.paused
        ? '▶ Tiếp tục (Space)'
        : '⏸ Dừng (Space)';
    }
    renderHostPhaseBadge();
  }

  function renderModeUI() {
    if (el.btnModeDemo) {
      el.btnModeDemo.classList.toggle('active', state.mode === 'demo');
    }
    if (el.btnModeLive) {
      el.btnModeLive.classList.toggle('active', state.mode === 'live');
    }
    renderHeader();
  }

  // =========================================================
  // DEMO BOT ENGINE (55% accuracy, skips eliminated, gifts 45-60s)
  // =========================================================
  function stopDemoBots() {
    if (botVoteTimer) {
      clearTimeout(botVoteTimer);
      botVoteTimer = null;
    }
    if (botGiftTimer) {
      clearTimeout(botGiftTimer);
      botGiftTimer = null;
    }
  }

  function scheduleBotVote() {
    if (botVoteTimer) clearTimeout(botVoteTimer);
    if (!state.started || state.mode !== 'demo' || state.phase === 'ended') {
      return;
    }
    const delay = 1800 + Math.floor(Math.random() * 1600);
    botVoteTimer = setTimeout(() => {
      if (
        state.started &&
        state.mode === 'demo' &&
        state.phase === 'open' &&
        !state.paused &&
        state.currentQuestion
      ) {
        triggerSingleBotVote();
      }
      scheduleBotVote();
    }, delay);
  }

  function triggerSingleBotVote() {
    const q = state.currentQuestion;
    if (!q || state.phase !== 'open') return null;

    // Find a bot that hasn't voted in this round yet
    const availableBots = DEMO_BOTS.filter(
      (b) => !state.votesByUser.has(normalizeKey(b))
    );
    if (availableBots.length === 0) return null;

    const bot = availableBots[Math.floor(Math.random() * availableBots.length)];
    const validWrong = [0, 1, 2, 3].filter(
      (i) => i !== q.correct && !state.eliminated.includes(i)
    );

    let choice;
    if (Math.random() < 0.55 || validWrong.length === 0) {
      choice = q.correct;
    } else {
      choice = validWrong[Math.floor(Math.random() * validWrong.length)];
    }

    const forms = [
      LETTERS[choice],
      LETTERS[choice].toLowerCase(),
      `đáp án ${LETTERS[choice]}`,
      `${LETTERS[choice]} nha`,
    ];
    const text = forms[Math.floor(Math.random() * forms.length)];
    submitComment(bot, text);
    return { bot, choice, text };
  }

  function scheduleBotGift() {
    if (botGiftTimer) clearTimeout(botGiftTimer);
    if (!state.started || state.mode !== 'demo' || state.phase === 'ended') {
      return;
    }
    // Simulated gift every 45-60 seconds
    const delay = 45000 + Math.floor(Math.random() * 15000);
    botGiftTimer = setTimeout(() => {
      if (
        state.started &&
        state.mode === 'demo' &&
        state.phase === 'open' &&
        !state.paused
      ) {
        const bot = DEMO_BOTS[Math.floor(Math.random() * DEMO_BOTS.length)];
        const gift = DEMO_GIFTS[Math.floor(Math.random() * DEMO_GIFTS.length)];
        giftSystem.handle({
          username: bot,
          giftName: gift.giftName,
          diamondCount: gift.diamondCount,
          repeatCount: 1,
          giftId: gift.giftId,
        });
      }
      scheduleBotGift();
    }, delay);
  }

  // =========================================================
  // CORE GAME FLOW
  // =========================================================
  function startTickLoop() {
    if (tickTimer) clearInterval(tickTimer);
    tickTimer = setInterval(onSecondTick, 1000);
  }

  function stopTickLoop() {
    if (tickTimer) {
      clearInterval(tickTimer);
      tickTimer = null;
    }
  }

  function onSecondTick() {
    if (!state.started || state.paused) return;

    if (state.phase === 'open') {
      state.timeLeft = Math.max(0, state.timeLeft - 1);
      renderTimer();
      if (state.timeLeft > 0 && state.timeLeft <= 5) {
        musicEngine.playTick();
      }
      if (state.timeLeft <= 0) {
        resolveCurrentQuestion();
      }
    } else if (state.phase === 'revealed') {
      state.nextCountdown = Math.max(0, state.nextCountdown - 1);
      renderTimer();
      if (state.nextCountdown <= 0) {
        advanceQuestion();
      }
    }
  }

  function openQuestion(q) {
    state.currentQuestion = q;
    state.currentRoundId++;
    state.askedCount++;
    state.phase = 'open';
    state.timeLeft = QUESTION_DURATION;
    state.nextCountdown = REVEAL_DURATION;
    state.votesByUser = new Map();
    state.eliminated = [];
    state.fiftyUsed = false;
    state.majorityCorrect = false;

    renderQuestionArea();

    if (ttsEngine.enabled && !state.paused) {
      ttsEngine.speak(ttsEngine.buildQuestionSpeech(q));
    }
  }

  function advanceQuestion() {
    ttsEngine.stop();
    const nextQ = pullNextQuestion();
    if (!nextQ) {
      state.phase = 'ended';
      state.currentQuestion = null;
      stopTickLoop();
      stopDemoBots();
      musicEngine.stop();
      renderEndScreen();
      return null;
    }
    openQuestion(nextQ);
    return nextQ;
  }

  function resolveCurrentQuestion() {
    if (state.phase !== 'open' || !state.currentQuestion) return null;

    const q = state.currentQuestion;
    state.phase = 'revealed';
    state.nextCountdown = REVEAL_DURATION;

    let totalVotes = 0;
    let correctVotes = 0;

    for (const [key, vote] of state.votesByUser.entries()) {
      totalVotes++;
      if (vote.choice === q.correct) {
        correctVotes++;
        const existing = state.playerScores.get(key) || {
          username: vote.username,
          score: 0,
          lastScoredSeq: 0,
        };
        existing.username = vote.username;
        existing.score += POINTS_PER_CORRECT;
        existing.lastScoredSeq = ++state.scoreSeq;
        state.playerScores.set(key, existing);
      }
    }

    // Update vote statuses in the single feed for this round
    for (const item of state.feed) {
      if (item.type === 'vote' && item.roundId === state.currentRoundId) {
        item.status = item.choice === q.correct ? 'correct' : 'wrong';
      }
    }

    state.majorityCorrect = totalVotes > 0 && correctVotes > totalVotes / 2;

    renderQuestionArea();
    renderFeed();
    renderLeaderboard();

    if (state.majorityCorrect) {
      triggerConfetti();
      musicEngine.playFanfare();
    } else if (correctVotes === 0) {
      musicEngine.playSad();
    }

    if (ttsEngine.enabled && !state.paused) {
      ttsEngine.speak(ttsEngine.buildAnswerSpeech(q));
    }

    return {
      questionId: q.id,
      correct: q.correct,
      totalVotes,
      correctVotes,
      majorityCorrect: state.majorityCorrect,
    };
  }

  function submitComment(username, text) {
    const displayUser = formatDisplayUser(username);
    const key = normalizeKey(displayUser);
    const rawText = String(text || '').trim();
    if (!rawText) return { accepted: false, reason: 'empty' };

    const choice = parseVote(rawText);

    if (choice !== null && state.phase === 'open' && state.currentQuestion) {
      // Eliminated options cannot be voted
      if (state.eliminated.includes(choice)) {
        pushFeedItem({
          type: 'chat',
          username: displayUser,
          text: `${rawText} (đáp án đã bị loại)`,
        });
        return { accepted: false, reason: 'eliminated', choice };
      }

      // Only 1 vote per user per question — subsequent votes are ignored
      if (state.votesByUser.has(key)) {
        return { accepted: false, reason: 'duplicate', choice };
      }

      state.votesByUser.set(key, {
        username: displayUser,
        choice,
        roundId: state.currentRoundId,
      });

      pushFeedItem({
        type: 'vote',
        username: displayUser,
        choice,
        text: rawText,
        roundId: state.currentRoundId,
        status: 'pending',
      });

      renderVoteCounts();
      return { accepted: true, choice, username: displayUser };
    }

    // Regular non-vote comment or comment outside open phase
    pushFeedItem({
      type: 'chat',
      username: displayUser,
      text: rawText,
    });
    return { accepted: false, reason: choice === null ? 'not_a_vote' : 'not_open' };
  }

  function startGame() {
    if (allQuestions.length === 0) {
      showToast('Không tìm thấy dữ liệu câu hỏi!', false);
      return false;
    }

    stopTickLoop();
    stopDemoBots();
    ttsEngine.stop();

    state.started = true;
    state.paused = false;
    state.askedCount = 0;
    state.totalQuestions = allQuestions.length;
    state.remainingPool = buildQuestionPool(allQuestions);
    state.hardNextQueued = false;
    state.hardPreferredTopic = null;
    state.isCurrentHardBoosted = false;
    state.topicStreak = null;
    state.playerScores = new Map();
    state.scoreSeq = 0;
    state.gifterScores = new Map();
    state.feed = [];

    if (el.startOverlay) el.startOverlay.classList.add('hidden');
    if (el.endScreen) el.endScreen.classList.add('hidden');
    if (el.testGiftStatus) {
      el.testGiftStatus.textContent = '';
      el.testGiftStatus.classList.remove('is-ok', 'is-warn');
      el.testGiftStatus.dataset.mode = '';
    }

    renderPauseUI();
    renderLeaderboard();
    renderTopGifters();
    renderFeed();

    advanceQuestion();
    startTickLoop();

    if (musicEngine.enabled) {
      musicEngine.start();
    }

    if (state.mode === 'demo') {
      scheduleBotVote();
      scheduleBotGift();
    } else if (state.liveUsername) {
      connectLive(state.liveUsername);
    }

    return true;
  }

  function handleNextButton() {
    if (!state.started) {
      return startGame();
    }
    if (state.phase === 'ended') {
      return startGame();
    }
    if (state.phase === 'open') {
      // Open answer first ("mở đáp án rồi sang câu sau")
      return resolveCurrentQuestion();
    }
    if (state.phase === 'revealed') {
      return advanceQuestion();
    }
    return null;
  }

  function togglePause(forceVal) {
    if (!state.started || state.phase === 'ended') return state.paused;
    const nextPaused =
      typeof forceVal === 'boolean' ? forceVal : !state.paused;
    state.paused = nextPaused;

    if (state.paused) {
      ttsEngine.stop();
      musicEngine.stop();
    } else {
      if (musicEngine.enabled) {
        musicEngine.start();
      }
    }

    renderPauseUI();
    return state.paused;
  }

  function resetScoresOnly() {
    state.playerScores = new Map();
    state.scoreSeq = 0;
    state.gifterScores = new Map();
    renderLeaderboard();
    renderTopGifters();
    showToast('↺ Đã reset bảng điểm và Top tặng quà!', false);
  }

  function setMode(mode) {
    const normalized = mode === 'live' ? 'live' : 'demo';
    state.mode = normalized;
    renderModeUI();
    if (normalized === 'demo') {
      if (state.started && state.phase !== 'ended') {
        scheduleBotVote();
        scheduleBotGift();
      }
    } else {
      stopDemoBots();
    }
  }

  // =========================================================
  // WEBSOCKET LIVE CONNECTION (server.js on port 8080)
  // =========================================================
  function updateLiveStatus(text, connected) {
    state.liveConnected = Boolean(connected);
    if (el.liveStatusText) {
      el.liveStatusText.textContent = text;
    }
  }

  // =========================================================
  // ABLY TRANSPORT (bản GitHub Pages — thay WebSocket nội bộ)
  // SDK: @ably/pubsub-device 3.x (global AblyPubSub, API createClient).
  // SDK cổ điển `ably` v2 bị tài khoản MAU pricing từ chối (lỗi 40168).
  // Server VM tự nối TikTok theo TIKTOK_USERNAME trong .env và publish
  // comment/gift/status lên channel; trang này chỉ subscribe.
  // =========================================================
  function getAblyConfig() {
    const fromFile = window.ABLY_CONFIG || {};
    return {
      key: urlParams.get('ablyKey') || fromFile.key || '',
      channel: urlParams.get('ablyChannel') || fromFile.channel || 'hoi-dap-cong-nghe-game'
    };
  }

  function connectAbly() {
    if (typeof AblyPubSub === 'undefined' || typeof AblyPubSub.createClient !== 'function') {
      updateLiveStatus('Không tải được Ably SDK', false);
      return;
    }
    const cfg = getAblyConfig();
    if (!cfg.key) {
      updateLiveStatus('Chưa cấu hình Ably key', false);
      return;
    }
    // Tài khoản MAU bắt buộc clientId trên device (không có thì 401).
    const realtime = AblyPubSub.createClient({
      key: cfg.key,
      clientId: 'obs-' + Math.random().toString(36).slice(2, 8)
    });
    ablyClient = realtime;

    realtime.connection.on('connected', () => {
      ablyConnected = true;
      updateLiveStatus(`Ably: Đã nối @${state.liveUsername || ''}`, true);
    });
    realtime.connection.on('disconnected', () => {
      ablyConnected = false;
      updateLiveStatus('Ably: Đang nối lại…', false);
    });
    realtime.connection.on('suspended', () => {
      ablyConnected = false;
      updateLiveStatus('Ably: Tạm mất nối', false);
    });
    realtime.connection.on('failed', (err) => {
      ablyConnected = false;
      updateLiveStatus('Ably: Lỗi kết nối', false);
      console.error('[Ably] connection failed:', err && err.message ? err.message : err);
    });

    const channel = realtime.channels.get(cfg.channel);
    ablyChannel = channel;

    channel.on('attached', (change) => {
      // Lần attach đầu resumed=false là bình thường. Attach lại sau mà
      // resumed=false nghĩa là Ably không resume được — có thể đã miss
      // vài bình luận trong lúc rớt (hơn ~2 phút); game vẫn chạy tiếp
      // với bình luận mới.
      if (ablyAttachedOnce && change && change.resumed === false) {
        console.warn('[Ably] channel re-attached without resume — có thể thiếu vài bình luận');
      }
      ablyAttachedOnce = true;
    });
    channel.on('failed', (err) => {
      updateLiveStatus('Ably: Không attach được channel', false);
      console.error('[Ably] channel failed:', err && err.message ? err.message : err);
    });

    channel.subscribe('comment', onAblyComment);
    channel.subscribe('status', onAblyStatus);
    channel.subscribe('gift', onAblyGift);
  }

  function parseAblyData(raw) {
    if (raw && typeof raw === 'object') return raw;
    if (typeof raw === 'string') {
      try { return JSON.parse(raw); } catch { return null; }
    }
    return null;
  }

  function dedupeAblyMsg(msg) {
    // Chống trùng khi Ably replay sau reconnect (mỗi message có id duy nhất).
    if (msg.id) {
      if (seenMsgIds.has(msg.id)) return true;
      seenMsgIds.add(msg.id);
      if (seenMsgIds.size > 500) {
        const first = seenMsgIds.values().next().value;
        seenMsgIds.delete(first);
      }
    }
    return false;
  }

  function onAblyComment(msg) {
    if (dedupeAblyMsg(msg)) return;
    const data = parseAblyData(msg.data);
    if (!data || typeof data.text !== 'string') return;
    // Chỉ nhận bình luận từ sau lúc trang tải (trừ 10s sai lệch đồng hồ):
    // Ably có thể replay message trong ~2 phút khi resume sau rớt mạng.
    const ts = Number(data.timestamp || msg.timestamp || 0);
    if (ts && ts < pageLoadTs - 10000) return;
    submitComment(data.user || data.username || 'Khán giả', data.text);
  }

  function onAblyGift(msg) {
    if (dedupeAblyMsg(msg)) return;
    const data = parseAblyData(msg.data);
    if (!data || typeof data.giftName !== 'string') return;
    const ts = Number(data.timestamp || msg.timestamp || 0);
    if (ts && ts < pageLoadTs - 10000) return;
    giftSystem.handle({
      username: data.user || data.username || 'Khán giả',
      giftName: data.giftName,
      diamondCount: data.diamondCount ?? data.coins ?? 0,
      repeatCount: data.repeatCount || 1,
      giftId: data.giftId,
    });
  }

  function onAblyStatus(msg) {
    const data = parseAblyData(msg.data);
    if (!data) return;
    state.liveConnected = Boolean(data.connected);
    if (data.username) state.liveUsername = data.username;
    updateLiveStatus(
      data.connected
        ? `Đã kết nối Live @${data.username || ''}`
        : (data.message ? `Ably: ${data.message}` : 'Ably: Chưa có live'),
      Boolean(data.connected)
    );
    // Khi live đã nối mà game còn ở demo thì dừng bot demo.
    if (data.connected && state.mode === 'demo') {
      stopDemoBots();
    }
  }

  function connectLive(usernameInput) {
    const clean = String(
      usernameInput !== undefined
        ? usernameInput
        : (el.tiktokUsername && el.tiktokUsername.value) || state.liveUsername
    )
      .trim()
      .replace(/^@+/, '');

    if (!clean) {
      showToast('Vui lòng nhập TikTok @username để kết nối Live!', false);
      return false;
    }

    state.liveUsername = clean;
    if (el.tiktokUsername) el.tiktokUsername.value = clean;
    setMode('live');

    // Bản Pages: nhận bình luận/quà qua Ably (server VM tự nối TikTok theo
    // TIKTOK_USERNAME trong .env). Không mở WebSocket nội bộ nữa.
    updateLiveStatus(`Đang kết nối @${clean} qua Ably...`, false);
    connectAbly();
    return true;
  }

  function handleServerMessage(msg) {
    if (!msg || typeof msg !== 'object') return;
    if (msg.type === 'comment') {
      submitComment(msg.username, msg.comment);
    } else if (msg.type === 'gift') {
      giftSystem.handle({
        username: msg.username,
        giftName: msg.giftName,
        diamondCount: msg.diamondCount,
        repeatCount: msg.repeatCount || 1,
        giftId: msg.giftId,
      });
    } else if (msg.type === 'status') {
      updateLiveStatus(msg.message || '', Boolean(msg.connected));
      if (msg.message) showToast(msg.message, false);
    } else if (msg.type === 'error') {
      updateLiveStatus(msg.message || 'Lỗi Live', false);
      if (msg.message) showToast(msg.message, false);
    }
  }

  // =========================================================
  // EVENT LISTENERS & INITIALIZATION
  // =========================================================
  function bindEvents() {
    if (el.btnStart) {
      el.btnStart.addEventListener('click', () => startGame());
    }
    if (el.btnPlayAgain) {
      el.btnPlayAgain.addEventListener('click', () => startGame());
    }
    if (el.btnPause) {
      el.btnPause.addEventListener('click', () => togglePause());
    }
    if (el.btnNext) {
      el.btnNext.addEventListener('click', () => handleNextButton());
    }
    if (el.btnResetScores) {
      el.btnResetScores.addEventListener('click', () => resetScoresOnly());
    }
    if (el.btnModeDemo) {
      el.btnModeDemo.addEventListener('click', () => setMode('demo'));
    }
    if (el.btnModeLive) {
      el.btnModeLive.addEventListener('click', () => setMode('live'));
    }
    if (el.btnConnectLive) {
      el.btnConnectLive.addEventListener('click', () => connectLive());
    }

    // Host clicks any option on the frame to resolve early
    el.optionBtns.forEach((btn) => {
      if (!btn) return;
      btn.addEventListener('click', () => {
        if (state.phase === 'open' && !btn.classList.contains('eliminated')) {
          resolveCurrentQuestion();
        }
      });
    });

    if (el.chkTts) {
      el.chkTts.checked = ttsEngine.enabled;
      el.chkTts.addEventListener('change', (e) => {
        ttsEngine.setEnabled(e.target.checked);
      });
    }
    if (el.btnReplayTts) {
      el.btnReplayTts.addEventListener('click', () => ttsEngine.replay());
    }

    if (el.chkMusic) {
      el.chkMusic.checked = musicEngine.enabled;
      el.chkMusic.addEventListener('change', (e) => {
        musicEngine.setEnabled(e.target.checked);
      });
    }
    if (el.musicVolume) {
      el.musicVolume.value = String(Math.round(musicEngine.volume * 100));
      el.musicVolume.addEventListener('input', (e) => {
        musicEngine.setVolume(Number(e.target.value) / 100);
      });
    }

    if (el.testCommentUser) {
      el.testCommentUser.addEventListener('input', () => renderTestUserScore());
    }

    if (el.testCommentForm) {
      el.testCommentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const rawUser = el.testCommentUser ? el.testCommentUser.value.trim() : '';
        const user = rawUser || 'host_test';
        const txt = (el.testCommentText && el.testCommentText.value) || '';
        if (!txt.trim()) return;
        const res = submitComment(user, txt);
        if (el.testCommentText) el.testCommentText.value = '';

        if (res && res.accepted) {
          renderTestUserScore(`✓ Đã nhận phiếu ${LETTERS[res.choice]}`, 'ok');
        } else if (res && res.reason === 'not_open') {
          renderTestUserScore('⚠ Câu đang hiện đáp án — chờ câu mới để gửi phiếu', 'warn');
          showToast('⚠ Câu hiện tại đã chốt — chờ câu mới để gửi phiếu!', false);
        } else if (res && res.reason === 'duplicate') {
          renderTestUserScore('⚠ Đã vote câu này rồi (mỗi người 1 phiếu/câu)', 'warn');
          showToast(`⚠ ${user} đã gửi phiếu ở câu này rồi!`, false);
        } else if (res && res.reason === 'eliminated') {
          renderTestUserScore('⚠ Đáp án này đã bị 50:50 loại', 'warn');
        } else {
          renderTestUserScore('💬 Đã gửi bình luận (chỉ A/B/C/D mới tính phiếu)', '');
        }
      });
    }

    const bindGiftBtn = (btn, giftName, diamondCount, giftId) => {
      if (!btn) return;
      btn.addEventListener('click', () => {
        const rawUser = el.testGiftUser ? el.testGiftUser.value.trim() : '';
        const user = rawUser || 'vip_fan';
        const res = giftSystem.handle({
          username: user,
          giftName,
          diamondCount,
          repeatCount: 1,
          giftId,
        });
        renderHostPhaseBadge();
        if (el.testGiftStatus && res) {
          if (res.effectApplied === 'topic') {
            syncTestGiftStatus();
          } else {
            el.testGiftStatus.dataset.mode = 'other';
            el.testGiftStatus.classList.remove('is-ok', 'is-warn');
            if (res.effectApplied === 'hard') {
              el.testGiftStatus.classList.add('is-ok');
              el.testGiftStatus.textContent = '🔥 Đã kích hoạt: Câu sau sẽ là CÂU KHÓ!';
            } else if (res.effectApplied === 'fifty') {
              el.testGiftStatus.classList.add('is-ok');
              el.testGiftStatus.textContent = '✂️ Đã kích hoạt 50:50 (loại 2 đáp án sai)!';
            } else if (res.tier === 'topic') {
              el.testGiftStatus.classList.add('is-warn');
              el.testGiftStatus.textContent =
                '⚠ Game chưa bắt đầu hoặc đã kết thúc — chỉ cộng Top tặng quà (hãy bấm Bắt đầu trước)';
            } else if (res.tier === 'hard' || res.tier === 'fifty') {
              el.testGiftStatus.classList.add('is-warn');
              if (state.phase !== 'open') {
                el.testGiftStatus.textContent =
                  '⚠ Câu chưa mở/đang hiện đáp án — chỉ cộng Top tặng quà (hãy bấm khi câu đang đếm ngược 20s)';
              } else {
                el.testGiftStatus.textContent = 'ℹ 50:50 đã được dùng ở câu này rồi';
              }
            } else {
              el.testGiftStatus.textContent = `🎁 Đã gửi ${giftName} (${diamondCount}💎)`;
            }
          }
        }
      });
    };
    bindGiftBtn(el.btnGift1, 'GG', 1, 6064);
    bindGiftBtn(el.btnGift5, 'OK', 5, 5827);
    bindGiftBtn(el.btnGift10, 'Kẹo mút', 10, 5658);
    bindGiftBtn(el.btnGiftTopicLq, 'Vé hành trình', 10, 9901);
    bindGiftBtn(el.btnGiftTopicFf, 'Nhìn là mê', 10, 9902);
    bindGiftBtn(el.btnGiftTopicRb, 'Rosa', 10, 8913);
    bindGiftBtn(el.btnGiftTopicTech, 'Vòng cổ tình bạn', 10, 9904);

    // Keyboard shortcuts: Space = pause/resume, S = replay TTS
    document.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.code === 'Space' || e.key === ' ') {
        if (state.started && state.phase !== 'ended') {
          e.preventDefault();
          togglePause();
        }
      } else if (e.key === 's' || e.key === 'S') {
        if (state.started && state.currentQuestion && !state.paused) {
          e.preventDefault();
          ttsEngine.replay();
        }
      }
    });
  }

  function init() {
    if (PARAM_CLEAN) {
      document.body.classList.add('clean-mode');
    }
    if (PARAM_LIVE && el.tiktokUsername) {
      el.tiktokUsername.value = PARAM_LIVE;
    }

    renderModeUI();
    renderHeader();
    renderTopGifters();
    renderLeaderboard();
    renderTimer();
    bindEvents();

    // OBS mode (?obs=1): tự bắt đầu game, không cần host bấm Bắt đầu.
    if (PARAM_OBS) {
      setTimeout(() => {
        if (!state.started) startGame();
      }, 800);
    }

    // Try loading fresh questions.json when served over http(s)
    if (
      typeof window.fetch === 'function' &&
      (window.location.protocol === 'http:' ||
        window.location.protocol === 'https:')
    ) {
      window
        .fetch('questions.json')
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (Array.isArray(data) && data.length > 0 && !state.started) {
            allQuestions = data.map((q) => ({ ...q, options: [...q.options] }));
            state.totalQuestions = allQuestions.length;
            renderHeader();
          }
        })
        .catch(() => {
          // Fallback silently to EMBEDDED_QUESTIONS
        });
    }
  }

  // =========================================================
  // PUBLIC TEST & HOST API: window.GAME
  // =========================================================
  window.GAME = {
    get state() {
      return {
        started: state.started,
        phase: state.phase,
        paused: state.paused,
        mode: state.mode,
        clean: state.clean,
        askedCount: state.askedCount,
        totalQuestions: state.totalQuestions,
        remainingCount: state.remainingPool.length,
        timeLeft: state.timeLeft,
        nextCountdown: state.nextCountdown,
        fiftyUsed: state.fiftyUsed,
        eliminated: [...state.eliminated],
        hardNextQueued: state.hardNextQueued,
        hardPreferredTopic: state.hardPreferredTopic,
        isCurrentHardBoosted: state.isCurrentHardBoosted,
        topicStreak: state.topicStreak ? { ...state.topicStreak } : null,
        majorityCorrect: state.majorityCorrect,
        liveConnected: state.liveConnected,
        liveUsername: state.liveUsername,
      };
    },
    start: startGame,
    next: handleNextButton,
    advance: advanceQuestion,
    submit: submitComment,
    resolve: resolveCurrentQuestion,
    pause: togglePause,
    resetScores: resetScoresOnly,
    setMode,
    connectLive,
    handleServerMessage,
    current: () =>
      state.currentQuestion
        ? {
            ...state.currentQuestion,
            options: [...state.currentQuestion.options],
          }
        : null,
    scores: getSortedScores,
    top4to8: getTop4To8,
    parseVote,
    feed: () => state.feed.map((f) => ({ ...f })),
    votes: () => Array.from(state.votesByUser.values()).map((v) => ({ ...v })),
    questions: () =>
      allQuestions.map((q) => ({ ...q, options: [...q.options] })),
    triggerBotVote: triggerSingleBotVote,
    tick: onSecondTick,
    gift: giftSystem,
    tts: ttsEngine,
    music: musicEngine,
  };

  if (document.readyState === 'loading' && !document.getElementById('live-stage')) {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
