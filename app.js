// Cấu hình tài khoản nhận VietQR (Tài khoản Demo cửa hàng JOYBOY NHA TRANG)
const VIETQR_CONFIG = {
  bankId: "ICB",
  bankName: "VietinBank (Tài khoản Demo)",
  accountNo: "888866669999",
  accountName: "JOYBOY NHA TRANG",
  template: "compact2"
};

const FREESHIP_THRESHOLD = 150000;

// Danh sách 3 chi nhánh Local tại TP. Nha Trang (kèm bản đồ Google Maps riêng)
const STORES = [
  {
    id: "cs1",
    shortName: "CS1: 02 Nguyễn Đình Chiểu, Vĩnh Thọ",
    mobileName: "CS1: Vĩnh Thọ (ĐH Nha Trang)",
    address: "02 Nguyễn Đình Chiểu, P. Vĩnh Thọ, TP. Nha Trang",
    openTime: "08:00 – 22:30",
    eta: "15 phút",
    shipFee: "10.000đ",
    hours: "08:00 – 22:30 • Giao trung bình 15 phút • Ship 10.000đ",
    wardIndex: 0,
    mapSrc: "https://maps.google.com/maps?q=02+Nguy%E1%BB%85n+%C4%90%C3%ACnh+Chi%E1%BB%83u,+V%C4%A9nh+Th%E1%BB%8D,+Nha+Trang,+Kh%C3%A1nh+H%C3%B2a&t=&z=16&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "cs2",
    shortName: "CS2: 78 Trần Phú, Lộc Thọ",
    mobileName: "CS2: Trần Phú (Trung tâm)",
    address: "78 Trần Phú, P. Lộc Thọ, TP. Nha Trang",
    openTime: "08:00 – 22:30",
    eta: "20 phút",
    shipFee: "15.000đ",
    hours: "08:00 – 22:30 • Giao trung bình 20 phút • Ship 15.000đ",
    wardIndex: 2,
    mapSrc: "https://maps.google.com/maps?q=78+Tr%E1%BA%A7n+Ph%C3%BA,+L%E1%BB%99c+Th%E1%BB%8D,+Nha+Trang,+Kh%C3%A1nh+H%C3%B2a&t=&z=16&ie=UTF8&iwloc=&output=embed"
  },
  {
    id: "cs3",
    shortName: "CS3: 152 Đường 2/4, Vĩnh Hải",
    mobileName: "CS3: Đường 2/4 (Vĩnh Hải)",
    address: "152 Đường 2/4, P. Vĩnh Hải, TP. Nha Trang",
    openTime: "08:00 – 22:30",
    eta: "20 phút",
    shipFee: "15.000đ",
    hours: "08:00 – 22:30 • Giao trung bình 20 phút • Ship 15.000đ",
    wardIndex: 1,
    mapSrc: "https://maps.google.com/maps?q=152+%C4%90%C6%B0%E1%BB%9Dng+2%2F4,+V%C4%A9nh+H%E1%BA%A3i,+Nha+Trang,+Kh%C3%A1nh+H%C3%B2a&t=&z=16&ie=UTF8&iwloc=&output=embed"
  }
];

// Thực đơn 40 món (chia đều 7 danh mục: 6 Gà, 6 Mì Ý, 6 Burger, 6 Pizza, 6 Ăn kèm, 5 Combo, 5 Đồ uống & cân bằng 6 nhóm đối tượng)
const PRODUCTS = [
  {
    id: "ck1",
    name: "Gà Giòn JoyBoy (2 Miếng)",
    category: "chicken",
    audiences: ["adult", "student", "spicy"],
    audBadges: ["Người lớn", "Cay nhẹ"],
    price: 65000,
    oldPrice: 78000,
    rating: 4.9,
    sold: 842,
    tag: "Phải thử",
    flashSale: true,
    flashSold: 43,
    flashTotal: 50,
    desc: "2 miếng gà tẩm gia vị giòn rụm, thịt mọng nước ăn kèm tương cà & tương ớt.",
    img: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "ps1",
    name: "Mì Ý Sốt Bò Bằm Phô Mai",
    category: "pasta",
    audiences: ["kids", "adult", "student"],
    audBadges: ["Không cay", "Sinh viên"],
    price: 45000,
    oldPrice: 55000,
    rating: 4.9,
    sold: 710,
    tag: "Bán chạy",
    flashSale: true,
    flashSold: 38,
    flashTotal: 50,
    desc: "Sợi mì Ý mềm dai hòa quyện sốt bò bằm đậm đà và lớp phô mai béo thơm.",
    img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "cb1",
    name: "Combo Sinh Viên Tiết Kiệm",
    category: "combo",
    audiences: ["student", "adult"],
    audBadges: ["Sinh viên", "Văn phòng"],
    price: 79000,
    oldPrice: 99000,
    rating: 5.0,
    sold: 960,
    tag: "Tiết kiệm",
    flashSale: true,
    flashSold: 46,
    flashTotal: 50,
    desc: "1 Mì Ý Bò Bằm + 1 Miếng Gà Giòn + 1 Khoai tây vừa + 1 Pepsi lạnh.",
    img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "kd1",
    name: "JoyBoy Kid's Meal (Cho Bé)",
    category: "combo",
    audiences: ["kids", "family"],
    audBadges: ["Trẻ em", "Kèm Milo"],
    price: 55000,
    rating: 4.9,
    sold: 465,
    tag: "Cho bé",
    desc: "1 Miếng gà giòn không cay + Khoai tây chiên ít muối + 1 Hộp sữa lúa mạch Milo.",
    img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "kd2",
    name: "Mì Ý Phô Mai Sốt Cà Bé Yêu",
    category: "pasta",
    audiences: ["kids"],
    audBadges: ["Trẻ em", "Ít gia vị"],
    price: 39000,
    rating: 4.9,
    sold: 320,
    desc: "Phần nhỏ vừa miệng cho bé, sợi mì mềm, sốt cà chua tươi ngọt tự nhiên không cay.",
    img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "bg1",
    name: "Burger Bò Phô Mai 2 Tầng",
    category: "burger",
    audiences: ["adult", "student"],
    audBadges: ["Người lớn", "No lâu"],
    price: 59000,
    rating: 4.8,
    sold: 530,
    tag: "Hot",
    desc: "Bò nướng lửa hồng, 2 lớp phô mai cheddar béo ngậy và sốt đặc biệt JoyBoy.",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "ck2",
    name: "Cánh Gà Sốt Mật Ong (4 Cánh)",
    category: "chicken",
    audiences: ["kids", "adult", "family"],
    audBadges: ["Không cay", "Chia sẻ"],
    price: 72000,
    rating: 4.9,
    sold: 412,
    desc: "Cánh gà chiên phủ sốt mật ong tỏi thơm lừng, ăn kèm khoai tây chiên.",
    img: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "ck3",
    name: "Gà Pop Giòn Lắc Phô Mai",
    category: "chicken",
    audiences: ["kids", "student"],
    audBadges: ["Trẻ em", "Sinh viên"],
    price: 42000,
    rating: 4.8,
    sold: 389,
    desc: "Gà viên không xương chiên giòn lắc bột phô mai Hàn Quốc siêu cuốn.",
    img: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "ps2",
    name: "Mì Ý Kem Nấm Thịt Xông Khói",
    category: "pasta",
    audiences: ["adult", "student"],
    audBadges: ["Văn phòng", "Sinh viên"],
    price: 52000,
    rating: 4.7,
    sold: 264,
    desc: "Sốt kem tươi béo ngậy, nấm đùi gà áp chảo và thịt xông khói thơm lừng.",
    img: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "bg2",
    name: "Burger Gà Giòn Cay",
    category: "burger",
    audiences: ["adult", "student", "spicy"],
    audBadges: ["Cay ngon", "Sinh viên"],
    price: 49000,
    rating: 4.8,
    sold: 485,
    desc: "Ức gà chiên giòn rụm kèm xà lách tươi và sốt mayo cay nhẹ.",
    img: "https://images.unsplash.com/photo-1615297928064-24977384d0da?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "pz1",
    name: "Pizza Hải Sản Nha Trang (Cỡ Vừa)",
    category: "pizza",
    audiences: ["adult", "family"],
    audBadges: ["Gia đình", "Đặc sản Local"],
    price: 119000,
    rating: 4.9,
    sold: 620,
    tag: "Đặc sản Local",
    desc: "Tôm, mực tươi địa phương, phô mai mozzarella kéo sợi cực đã.",
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "pz2",
    name: "Pizza Xúc Xích Pepperoni Phô Mai",
    category: "pizza",
    audiences: ["adult", "family", "spicy"],
    audBadges: ["Cay nhẹ", "Nhóm bạn"],
    price: 109000,
    rating: 4.8,
    sold: 340,
    desc: "Xúc xích Pepperoni nướng xém cạnh trên nền sốt cà chua Ý và phô mai.",
    img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "sd1",
    name: "Khoai Tây Chiên Lắc Phô Mai (Lớn)",
    category: "side",
    audiences: ["kids", "student", "family"],
    audBadges: ["Trẻ em", "Ăn vặt"],
    price: 32000,
    rating: 4.9,
    sold: 690,
    desc: "Khoai tây cắt dày chiên vàng giòn phủ bột phô mai mặn ngọt vừa miệng.",
    img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "sd2",
    name: "Salad Ức Gà Nướng Sốt Mè Rang",
    category: "side",
    audiences: ["healthy", "adult"],
    audBadges: ["Healthy", "Ít dầu mỡ"],
    price: 48000,
    rating: 4.9,
    sold: 310,
    tag: "Healthy",
    desc: "Rau xà lách giòn, cà chua bi, ức gà áp chảo mềm mọng và sốt mè rang Nhật.",
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "cb2",
    name: "Combo Nhóm 2 Người JoyBoy",
    category: "combo",
    audiences: ["family", "adult"],
    audBadges: ["2 Người", "Tiết kiệm"],
    price: 149000,
    oldPrice: 175000,
    rating: 4.9,
    sold: 515,
    tag: "Nhóm 2N",
    desc: "2 Burger Bò + 2 Miếng Gà Giòn + 1 Khoai lắc phô mai + 2 Ly nước ngọt.",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "cb3",
    name: "Combo Đại Gia Đình JoyBoy (4 Người)",
    category: "combo",
    audiences: ["family", "kids"],
    audBadges: ["4 Người", "Có phần cho bé"],
    price: 259000,
    oldPrice: 310000,
    rating: 5.0,
    sold: 280,
    tag: "Gia đình 4N",
    desc: "1 Pizza Hải Sản + 4 Miếng Gà Giòn (2 cay, 2 không cay) + 2 Mì Ý + 4 Nước ngọt.",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "dr1",
    name: "Trà Đào Cam Sả (Ly Lớn)",
    category: "drink",
    audiences: ["adult", "student", "healthy"],
    audBadges: ["Ít ngọt", "Sinh viên"],
    price: 29000,
    rating: 4.9,
    sold: 810,
    desc: "Trà đen ủ lạnh thanh mát, đào miếng giòn và hương sả tươi.",
    img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "dr2",
    name: "Trà Chanh Dây Nha Đam Mát Lạnh",
    category: "drink",
    audiences: ["kids", "student", "healthy"],
    audBadges: ["Healthy", "Giải nhiệt"],
    price: 25000,
    rating: 4.8,
    sold: 430,
    desc: "Chanh dây tươi chua ngọt giải ngấy cực đỉnh kèm topping nha đam giòn.",
    img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80"
  },
  // --- 10 MÓN MỚI BỔ SUNG CHIA ĐỀU 7 DANH MỤC (MỖI LOẠI 4 MÓN) & 6 ĐỐI TƯỢNG ---
  {
    id: "ck4",
    name: "Đùi Gà Nướng Tiêu Đen Ít Dầu",
    category: "chicken",
    audiences: ["healthy", "adult", "spicy"],
    audBadges: ["Nướng ít dầu", "Tiêu đen"],
    price: 58000,
    rating: 4.9,
    sold: 295,
    tag: "Mới",
    desc: "Đùi gà góc tư ướp tiêu đen Phú Quốc nướng lò không chiên dầu, da vàng thơm.",
    img: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "ps3",
    name: "Mì Ý Hải Sản Sốt Cay Arrabbiata",
    category: "pasta",
    audiences: ["adult", "spicy"],
    audBadges: ["Cay đậm", "Hải sản"],
    price: 62000,
    rating: 4.8,
    sold: 340,
    tag: "Cay ngon",
    desc: "Tôm mực tươi Nha Trang xào sốt cà chua ớt đỏ Ý cay nồng kích thích vị giác.",
    img: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "bg3",
    name: "Burger Gà Nướng Bơ Rau Củ",
    category: "burger",
    audiences: ["healthy", "adult", "student"],
    audBadges: ["Healthy", "Văn phòng"],
    price: 54000,
    rating: 4.9,
    sold: 278,
    desc: "Ức gà nướng áp chảo ít béo, lát bơ tươi béo ngậy cùng xà lách và bánh nguyên cám.",
    img: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "bg4",
    name: "Burger Phô Mai Mini Cho Bé (2 Chiếc)",
    category: "burger",
    audiences: ["kids", "student"],
    audBadges: ["Trẻ em", "Không cay"],
    price: 44000,
    rating: 4.9,
    sold: 365,
    tag: "Cho bé",
    desc: "2 chiếc burger cỡ nhỏ mềm xốp kẹp thịt bò bằm mềm và phô mai ngọt dịu cho bé.",
    img: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "pz3",
    name: "Pizza Phô Mai Bắp Ngọt (Cỡ Nhỏ)",
    category: "pizza",
    audiences: ["kids", "student", "family"],
    audBadges: ["Trẻ em", "Bắp ngọt"],
    price: 69000,
    rating: 4.9,
    sold: 410,
    desc: "Đế bánh mềm thơm, phủ đầy phô mai mozzarella kéo sợi và hạt bắp Mỹ ngọt thanh.",
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "pz4",
    name: "Pizza Gà Nướng Rau Củ Đế Mỏng",
    category: "pizza",
    audiences: ["healthy", "family", "adult"],
    audBadges: ["Đế mỏng", "Chia sẻ"],
    price: 99000,
    rating: 4.8,
    sold: 255,
    desc: "Đế bánh mỏng giòn ít tinh bột, nhân ức gà nướng thảo mộc, nấm tươi và ớt chuông.",
    img: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "sd3",
    name: "Bánh Cuộn Gà Xé Rau Tươi (Wrap)",
    category: "side",
    audiences: ["healthy", "student", "adult"],
    audBadges: ["Healthy", "Tiện lợi"],
    price: 45000,
    rating: 4.8,
    sold: 330,
    desc: "Vỏ bánh tortilla mềm cuộn ức gà xé, rau xà lách giòn, cà chua và sốt sữa chua.",
    img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "sd4",
    name: "Tokbokki Cay Phô Mai Kéo Sợi",
    category: "side",
    audiences: ["spicy", "student", "family"],
    audBadges: ["Cay Hàn Quốc", "Ăn vặt"],
    price: 49000,
    rating: 4.9,
    sold: 520,
    tag: "Hot",
    desc: "Bánh gạo Hàn Quốc dẻo mềm nấu sốt cay Gochujang kèm chả cá và phô mai phủ đầy.",
    img: "https://images.unsplash.com/photo-1580651315530-69c8e0026377?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "dr3",
    name: "Sữa Tươi Trân Châu Đường Đen",
    category: "drink",
    audiences: ["kids", "student"],
    audBadges: ["Bé thích", "Sinh viên"],
    price: 32000,
    rating: 4.9,
    sold: 615,
    desc: "Sữa tươi thanh trùng mát lạnh kết hợp trân châu dẻo nấu đường đen thơm béo.",
    img: "https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "dr4",
    name: "Nước Ép Cam Tươi Nguyên Chất",
    category: "drink",
    audiences: ["healthy", "kids", "adult", "family"],
    audBadges: ["100% Tươi", "Vitamin C"],
    price: 35000,
    rating: 4.9,
    sold: 380,
    desc: "Ép từ 100% cam tươi không pha đường, bổ sung Vitamin C tươi mát cho cả gia đình.",
    img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600&q=80"
  },
  // --- 12 MÓN MỚI NÂNG CẤP THỰC ĐƠN LÊN ĐỦ 40 MÓN CÂN BẰNG 7 DANH MỤC & 6 KHẨU VỊ ---
  {
    id: "ck5",
    name: "Gà Sốt Cay Hàn Quốc Yangnyeom (3 Miếng)",
    category: "chicken",
    audiences: ["adult", "spicy", "student"],
    audBadges: ["Cay Hàn Quốc", "Đậm đà"],
    price: 68000,
    rating: 4.9,
    sold: 410,
    tag: "Cay ngon",
    desc: "3 miếng gà giòn áo sốt ớt ngọt Hàn Quốc bóng mượt, rắc mè rang thơm béo.",
    img: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "ck6",
    name: "Gà Viên Chiên Không Cay Cho Bé (8 Viên)",
    category: "chicken",
    audiences: ["kids", "student"],
    audBadges: ["Trẻ em", "Không cay"],
    price: 38000,
    rating: 4.9,
    sold: 355,
    tag: "Cho bé",
    desc: "8 viên ức gà tươi tẩm bột xù chiên vàng giòn rụm, không xương, không cay, chấm tương cà.",
    img: "https://images.unsplash.com/photo-1562967916-eb82221dfb92?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "ps4",
    name: "Mì Ý Gà Nướng Sốt Pesto Xanh",
    category: "pasta",
    audiences: ["healthy", "adult"],
    audBadges: ["Healthy", "Văn phòng"],
    price: 56000,
    rating: 4.8,
    sold: 240,
    tag: "Healthy",
    desc: "Sợi mì Ý trộn sốt lá húng quế Pesto thanh mát, kết hợp ức gà áp chảo ít dầu và cà chua bi.",
    img: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "ps5",
    name: "Mì Ý Đút Lò Phô Mai Bò Bằm (Cỡ Lớn)",
    category: "pasta",
    audiences: ["family", "adult", "kids"],
    audBadges: ["Phô mai kéo sợi", "Gia đình"],
    price: 69000,
    rating: 4.9,
    sold: 390,
    tag: "Mới",
    desc: "Mì Ý bò bằm phủ lớp phô mai mozzarella nướng xém vàng trong lò, thơm béo ngất ngây.",
    img: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "bg5",
    name: "Burger Tôm Chiên Giòn Nha Trang",
    category: "burger",
    audiences: ["adult", "student", "kids"],
    audBadges: ["Đặc sản Local", "Không cay"],
    price: 52000,
    rating: 4.9,
    sold: 425,
    tag: "Đặc sản Local",
    desc: "Nhân chả tôm tươi địa phương chiên xù giòn tan, kèm rau xà lách và sốt Tartar béo dịu.",
    img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "bg6",
    name: "Burger Bò Sốt Tiêu Đen Cay Nồng",
    category: "burger",
    audiences: ["adult", "spicy"],
    audBadges: ["Cay nồng", "Người lớn"],
    price: 62000,
    rating: 4.8,
    sold: 315,
    desc: "Bò nướng mọng nước rưới sốt tiêu đen cay ấm, hành tây áp chảo và phô mai cheddar.",
    img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "pz5",
    name: "Pizza Thịt Xông Khói & Nấm Phô Mai",
    category: "pizza",
    audiences: ["family", "adult", "kids"],
    audBadges: ["Gia đình", "Không cay"],
    price: 115000,
    rating: 4.9,
    sold: 370,
    desc: "Thịt xông khói thơm lừng kết hợp nấm hương tươi và phô mai mozzarella nướng giòn nóng.",
    img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "pz6",
    name: "Pizza Gà Cay Tứ Xuyên (Cỡ Vừa)",
    category: "pizza",
    audiences: ["spicy", "family", "adult"],
    audBadges: ["Cay tê", "Nhóm bạn"],
    price: 109000,
    rating: 4.8,
    sold: 285,
    tag: "Cay ngon",
    desc: "Thịt gà xào sốt ớt tiêu Tứ Xuyên cay nồng trên nền sốt cà chua Ý và phô mai béo ngậy.",
    img: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "sd5",
    name: "Bắp Mỹ Xào Bơ Phô Mai Nóng Hổi",
    category: "side",
    audiences: ["kids", "student", "healthy"],
    audBadges: ["Trẻ em", "Ăn nhẹ"],
    price: 28000,
    rating: 4.9,
    sold: 460,
    desc: "Hạt bắp Mỹ ngọt giòn xào bơ lạt thơm lừng phủ phô mai béo nhẹ, món khoái khẩu của các bé.",
    img: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "sd6",
    name: "Khoai Tây Chiên Sốt Phô Mai Cay",
    category: "side",
    audiences: ["spicy", "student", "family"],
    audBadges: ["Cay béo", "Ăn vặt"],
    price: 38000,
    rating: 4.8,
    sold: 395,
    desc: "Khoai tây chiên giòn rụm rưới đẫm sốt phô mai tan chảy pha ớt bột Paprika cay nhẹ.",
    img: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "cb4",
    name: "Combo Healthy Văn Phòng (Ít Dầu Mỡ)",
    category: "combo",
    audiences: ["healthy", "adult"],
    audBadges: ["Healthy", "Văn phòng"],
    price: 95000,
    oldPrice: 115000,
    rating: 4.9,
    sold: 310,
    tag: "Healthy",
    desc: "1 Đùi gà nướng tiêu đen không dầu + 1 Salad ức gà mè rang + 1 Nước ép cam tươi nguyên chất.",
    img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "dr5",
    name: "Trà Sữa Ô Long Nướng Trân Châu",
    category: "drink",
    audiences: ["student", "adult"],
    audBadges: ["Sinh viên", "Bán chạy"],
    price: 34000,
    rating: 4.9,
    sold: 540,
    tag: "Hot",
    desc: "Trà Ô Long rang đậm vị hòa quyện sữa tươi ít béo và trân châu trắng giòn dai.",
    img: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&w=600&q=80"
  }
];

const VOUCHERS = [
  { code: "JOYBOY15", title: "Giảm 15% toàn bộ thực đơn", desc: "Áp dụng cho mọi đơn hàng đặt online tại Nha Trang", type: "percent", value: 15, minOrder: 0 },
  { code: "COMBO20K", title: "Giảm ngay 20.000đ", desc: "Áp dụng cho đơn hàng từ 120.000đ trở lên", type: "fixed", value: 20000, minOrder: 120000 },
  { code: "FREESHIP", title: "Miễn phí giao hàng nội thành", desc: "Freeship 100% cho các phường trung tâm TP. Nha Trang", type: "freeship", value: 0, minOrder: 0 }
];

const DEFAULT_REVIEWS = [
  { name: "Trần Quốc Bảo (SV ĐH Nha Trang)", stars: 5, dish: "Combo Sinh Viên Tiết Kiệm", comment: "Giao từ cơ sở Nguyễn Đình Chiểu qua KTX chỉ đúng 12 phút, gà vẫn nóng giòn. Quét VietQR trên điện thoại siêu tiện, không cần tìm tiền lẻ!" },
  { name: "Lê Thị Thu Hà (P. Lộc Thọ)", stars: 5, dish: "Pizza Hải Sản Nha Trang", comment: "Pizza nhiều tôm mực và phô mai, dùng mã COMBO20K tiết kiệm được hẳn 20k. Rất thích vì không bắt tạo tài khoản lằng nhằng." },
  { name: "Nguyễn Hoàng Nam (P. Vĩnh Hải)", stars: 5, dish: "Gà Giòn JoyBoy & Trà Đào", comment: "Giao diện điện thoại mượt như app lớn, bấm lưu ảnh QR tải thẳng về máy rồi mở MB Bank quét là xong trong 5 giây." }
];

const OPTION_SETS = {
  food: {
    sizeTitle: "Chọn kích cỡ / phần ăn",
    sizes: [
      { label: "Phần Tiêu chuẩn", price: 0 },
      { label: "Nâng cấp Cỡ Lớn (L)", price: 15000 }
    ],
    toppingTitle: "Thêm Topping đồ ăn (tùy chọn)",
    toppings: [
      { label: "Thêm phô mai Cheddar", price: 10000 },
      { label: "Kèm khoai tây chiên nhỏ", price: 12000 },
      { label: "Chén sốt phô mai cay", price: 5000 }
    ]
  },
  drink: {
    sizeTitle: "Chọn kích cỡ ly",
    sizes: [
      { label: "Ly Tiêu chuẩn (M)", price: 0 },
      { label: "Ly Khổng lồ (XL)", price: 8000 }
    ],
    toppingTitle: "Tùy chỉnh đồ uống (tùy chọn)",
    toppings: [
      { label: "Thêm trân châu trắng", price: 7000 },
      { label: "Thêm thạch nha đam giòn", price: 6000 },
      { label: "Ít đường / Không đường", price: 0 },
      { label: "Ít đá / Để đá riêng", price: 0 }
    ]
  }
};

// State persisted across ALL 9 HTML pages (scoped per logged-in account or guest)
let usersDb = JSON.parse(localStorage.getItem("joyboy_users") || "[]");
let currentUser = JSON.parse(localStorage.getItem("joyboy_current_user") || "null");

function userKey(base) {
  return currentUser && currentUser.phone ? `joyboy_${base}_${currentUser.phone}` : `joyboy_${base}_guest`;
}

let cart = [];
let orders = [];
let favorites = [];
let joyPoints = 0;

function loadUserScopedState() {
  if (!currentUser || !currentUser.phone) {
    cart = [];
    orders = [];
    favorites = [];
    joyPoints = 0;
    activeVoucher = null;
    return;
  }
  cart = JSON.parse(localStorage.getItem(userKey("cart")) || "[]");
  orders = JSON.parse(localStorage.getItem(userKey("orders")) || "[]");
  favorites = JSON.parse(localStorage.getItem(userKey("favs")) || "[]");
  activeVoucher = JSON.parse(localStorage.getItem(userKey("voucher")) || "null");
  const savedPts = localStorage.getItem(userKey("points"));
  joyPoints = savedPts !== null ? Number(savedPts) : 20;
}

function requireLogin(actionLabel = "sử dụng tính năng này") {
  if (currentUser) return true;
  document.querySelectorAll(".modal-overlay:not(.hidden)").forEach((m) => m.classList.add("hidden"));
  document.getElementById("chatWidget")?.classList.add("hidden");
  openAccountModal("login");
  const fb = document.getElementById("authFeedback");
  if (fb) {
    fb.style.background = "#fef3c7";
    fb.style.color = "#b45309";
    fb.textContent = `Vui lòng đăng nhập hoặc đăng ký tài khoản JoyBoy để ${actionLabel}!`;
    fb.classList.remove("hidden");
  }
  showToast(`Vui lòng đăng nhập để ${actionLabel}!`);
  return false;
}

let reviews = JSON.parse(localStorage.getItem("joyboy_reviews") || "null") || DEFAULT_REVIEWS;
let selectedStoreId = localStorage.getItem("joyboy_store") || "cs1";
let activeVoucher = JSON.parse(localStorage.getItem("joyboy_voucher") || "null");
let recentSearches = JSON.parse(localStorage.getItem("joyboy_recent_searches") || "[]");

loadUserScopedState();

// Đảm bảo luôn có sẵn 1 tài khoản Demo để giảng viên / khách test 1 chạm
if (!usersDb.some((u) => u.phone === "0912345678")) {
  usersDb.push({
    name: "Nguyễn Văn Tĩnh",
    phone: "0912345678",
    address: "02 Nguyễn Đình Chiểu, KTX ĐH Nha Trang",
    wardIndex: 0,
    pass: "123456"
  });
  localStorage.setItem("joyboy_users", JSON.stringify(usersDb));
}

const NEWS_ARTICLES = [
  {
    id: "n1",
    cat: "event",
    catLabel: "Sự kiện & Khai trương",
    date: "18/12/2026",
    title: "JoyBoy Nha Trang mở rộng bếp thứ 3 tại Đường 2/4 – Giao nóng 15 phút khu vực Vĩnh Hải",
    excerpt: "Chi nhánh thứ 3 chính thức đi vào hoạt động giúp rút ngắn thời gian giao đồ ăn xuống còn 15–20 phút cho toàn bộ khu vực phía Bắc TP. Nha Trang.",
    img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=700&q=80",
    body: [
      "Nhằm đáp ứng nhu cầu đặt đồ ăn nhanh tăng mạnh vào giờ nghỉ trưa và buổi tối của sinh viên, cư dân khu vực Vĩnh Hải – Vĩnh Phước, hệ thống JoyBoy Nha Trang do anh Nguyễn Văn Tĩnh sáng lập chính thức vận hành bếp trung tâm thứ 3 tại số 152 Đường 2/4.",
      "Với bán kính giao hàng tối ưu dưới 3km từ cả 3 chi nhánh (Vĩnh Thọ, Lộc Thọ, Vĩnh Hải), 95% đơn hàng gà giòn, mì Ý và pizza tại JoyBoy đều đến tay khách hàng trong tình trạng nóng giòn.",
      "Nhân dịp mở rộng mạng lưới, khách hàng đặt món trực tuyến và thanh toán qua mã VietQR được nhập mã JOYBOY15 giảm ngay 15% toàn bộ thực đơn."
    ]
  },
  {
    id: "n2",
    cat: "food",
    catLabel: "Món mới & Ẩm thực",
    date: "12/12/2026",
    title: "Ra mắt bộ 12 món mới nâng thực đơn lên 40 món: Từ thực đơn Trẻ em đến Healthy",
    excerpt: "Thực đơn JoyBoy chính thức chạm mốc 40 món với Đùi Gà Nướng Tiêu Đen ít dầu, Burger Tôm Nha Trang và Combo Healthy Văn Phòng.",
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=700&q=80",
    body: [
      "Lắng nghe phản hồi từ phụ huynh và dân văn phòng tại TP. Nha Trang, bếp JoyBoy đã phát triển thêm 12 món ăn mới (như Gà Sốt Cay Hàn Quốc, Burger Tôm Nha Trang, Combo Healthy Văn Phòng...) nâng tổng thực đơn lên tròn 40 món cho mọi lứa tuổi.",
      "Các bậc phụ huynh có thể dễ dàng lọc nhóm Thực đơn Trẻ em để chọn Burger Phô Mai Mini, Mì Ý Sốt Cà ít gia vị hoặc JoyBoy Kid's Meal kèm sữa Milo. Trong khi đó, nhóm Healthy bổ sung Đùi Gà Nướng Tiêu Đen không chiên dầu và Bánh Cuộn Gà Xé thanh nhẹ.",
      "Mỗi món ăn khi bấm xem chi tiết đều hiển thị minh bạch lượng Calo ước tính và cảnh báo dị ứng (hải sản, sữa, gluten)."
    ]
  },
  {
    id: "n3",
    cat: "tech",
    catLabel: "Thanh toán số & Bảo mật",
    date: "05/12/2026",
    title: "Thanh toán VietQR động trên Mobile: Vì sao an toàn hơn nhập thông tin thẻ ngân hàng?",
    excerpt: "Tìm hiểu cơ chế tạo mã VietQR riêng cho từng đơn hàng và cam kết 3 KHÔNG tuân thủ Nghị định 13/2023/NĐ-CP tại JoyBoy Nha Trang.",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=700&q=80",
    body: [
      "Khi đặt đồ ăn nhanh trên điện thoại, nhiều khách hàng lo ngại việc nhập số thẻ tín dụng hoặc mật khẩu trực tiếp lên website lạ. Giải pháp VietQR động tại JoyBoy loại bỏ hoàn toàn rủi ro này.",
      "Mỗi đơn hàng tự động sinh một mã QR duy nhất gắn sẵn số tiền và mã đơn #JB. Khách hàng chỉ cần lưu ảnh mã QR và quét ngay trong ứng dụng Ngân hàng (VietinBank iPay, Vietcombank, MB Bank...) hoặc ví MoMo/VNPAY. Toàn bộ xác thực FaceID/OTP diễn ra bên trong app ngân hàng của khách.",
      "Ngoài ra, khách hàng có thể chủ động xóa lịch sử hoặc gửi yêu cầu chỉnh sửa dữ liệu cá nhân bất cứ lúc nào tại Trung tâm Quyền riêng tư (DSAR) trên website."
    ]
  },
  {
    id: "n4",
    cat: "event",
    catLabel: "Sự kiện & Khai trương",
    date: "28/11/2026",
    title: "Đồng hành mùa thi Đại học Nha Trang: Mã NTUSV giảm 15% & Gói tiệc lớp chỉ 79K/người",
    excerpt: "Tiếp sức sinh viên ôn thi cuối kỳ với ưu đãi đặc quyền tại cơ sở 02 Nguyễn Đình Chiểu và dịch vụ giao tiệc tận sân trường.",
    img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=700&q=80",
    body: [
      "Từ Thứ 2 đến Thứ 4 hằng tuần, sinh viên các trường đại học tại TP. Nha Trang chỉ cần nhập mã NTUSV khi đặt món để nhận ngay ưu đãi giảm 15%.",
      "Đặc biệt, các lớp học và câu lạc bộ tổ chức liên hoan cuối học kỳ từ 15 người trở lên có thể sử dụng Công cụ tính báo giá tự động tại trang Đặt tiệc để nhận chiết khấu từ 5% đến 15% và miễn phí giao hàng tận nơi."
    ]
  },
  {
    id: "n5",
    cat: "food",
    catLabel: "Món mới & Ẩm thực",
    date: "20/11/2026",
    title: "Pizza Hải Sản Nha Trang: Bí quyết kết hợp tôm mực tươi địa phương & phô mai Mozzarella",
    excerpt: "Điều gì khiến chiếc Pizza đặc sản Local của JoyBoy luôn nằm trong top món bán chạy nhất cuối tuần?",
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=700&q=80",
    body: [
      "Khác với các dòng pizza dùng hải sản đông lạnh dài ngày, Pizza Hải Sản Nha Trang tại JoyBoy sử dụng tôm thẻ và mực ống tươi được nhập mới mỗi sáng từ nguồn cung địa phương.",
      "Bánh chỉ bắt đầu cán đế và nướng ở nhiệt độ cao ngay khi khách xác nhận đơn, giúp phần viền giòn xốp còn lớp phô mai mozzarella bên trên luôn kéo sợi nóng hổi khi mở hộp."
    ]
  },
  {
    id: "n6",
    cat: "tech",
    catLabel: "Thanh toán số & Bảo mật",
    date: "14/11/2026",
    title: "Chiến dịch Giao hàng Xanh: Tùy chọn không lấy đồ nhựa 1 lần & tích điểm JoyPoints",
    excerpt: "Mỗi đơn hàng chọn không lấy muỗng nĩa nhựa giúp giảm hàng nghìn sản phẩm nhựa thải ra bãi biển Nha Trang mỗi tháng.",
    img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80",
    body: [
      "Là thương hiệu ra đời tại thành phố biển Nha Trang, JoyBoy khuyến khích khách hàng tích chọn mục 'Không lấy dụng cụ ăn uống nhựa' ngay trong Giỏ hàng khi đặt món về nhà hoặc văn phòng.",
      "Song song đó, hệ thống tự động tích 1 điểm JoyPoint cho mỗi 10.000đ thanh toán thành công, giúp khách hàng đổi ngay mã giảm 15.000đ mà không cần đăng ký tài khoản phức tạp."
    ]
  }
];

let currentCategory = "all";
let currentAudience = "all";
let currentSort = "popular";
let currentReviewFilter = "all";
let draftStoreId = selectedStoreId;
let activeProductForModal = null;
let modalQty = 1;
let pendingOrder = null;
let currentQrUrl = "";
let countdownTimer = null;
let trackingTimer = null;
let qrVerifyTimer = null;

function formatVND(amount) {
  return amount.toLocaleString("vi-VN") + "đ";
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.add("hidden"), 2600);
}

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// Inject Shared Modals into every page so Cart / QR / Tracking / Favorites / Stores work on ALL 5 HTML pages!
function injectSharedModals() {
  const root = document.getElementById("sharedModalsRoot");
  if (!root) return;
  root.innerHTML = `
  <div class="modal-overlay hidden" id="storeModal">
    <div class="modal-sheet">
      <div class="modal-header">
        <h2 class="inline-icon-text"><i data-lucide="map-pin"></i> Chọn chi nhánh JoyBoy gần bạn</h2>
        <button class="close-btn" data-close="storeModal" aria-label="Đóng">✕</button>
      </div>
      <div class="modal-body">
        <div class="ward-finder-box">
          <label for="wardFinderSelect" class="inline-icon-text"><i data-lucide="compass" class="icon-sm"></i> <strong>Gợi ý nhanh bếp gần khu vực bạn ở</strong></label>
          <select id="wardFinderSelect">
            <option value="">-- Chọn phường tại TP. Nha Trang --</option>
            <option value="cs1">P. Vĩnh Thọ / ĐH Nha Trang / Hòn Chồng → Gần CS1 (15p)</option>
            <option value="cs2">P. Lộc Thọ / Tân Lập / Trần Phú → Gần CS2 (15–20p)</option>
            <option value="cs3">P. Vĩnh Hải / Vĩnh Phước / Đường 2/4 → Gần CS3 (15–20p)</option>
            <option value="cs2">P. Phước Long / Vĩnh Nguyên / Bình Tân → Gần CS2 (25p)</option>
          </select>
        </div>
        <div id="storeListContainer"></div>
        <div style="margin-top:14px;">
          <button type="button" class="btn btn-primary btn-block" id="confirmStoreBtn">Xác nhận chọn chi nhánh này</button>
        </div>
      </div>
    </div>
  </div>

  <div class="modal-overlay hidden" id="globalSearchModal">
    <div class="modal-sheet">
      <div class="modal-header">
        <h2 class="inline-icon-text"><i data-lucide="search"></i> Tìm kiếm món ăn JoyBoy</h2>
        <button class="close-btn" data-close="globalSearchModal" aria-label="Đóng">✕</button>
      </div>
      <div class="modal-body">
        <div class="global-search-bar">
          <i data-lucide="search" class="icon-sm"></i>
          <input type="text" id="globalSearchInput" placeholder="Gõ tên món: gà giòn, mì ý, pizza, trà đào, cho bé..." autocomplete="off" />
          <button type="button" class="btn-link-reset hidden" id="clearGlobalSearchBtn">Xóa</button>
        </div>
        <div class="search-hot-wrap">
          <small>Từ khóa nổi bật:</small>
          <div class="quick-vouchers" id="globalSearchTags" style="margin-top:6px;">
            <button type="button" class="qv-chip" data-sq="gà">Gà giòn</button>
            <button type="button" class="qv-chip" data-sq="mì ý">Mì Ý</button>
            <button type="button" class="qv-chip" data-sq="pizza">Pizza Hải Sản</button>
            <button type="button" class="qv-chip" data-sq="burger">Burger</button>
            <button type="button" class="qv-chip" data-sq="trà">Trà & Nước ép</button>
            <button type="button" class="qv-chip" data-sq="bé">Món cho bé</button>
          </div>
        </div>
        <div id="recentSearchesWrap" class="hidden" style="margin-bottom:10px;"></div>
        <div id="globalSearchResults" class="global-search-results"></div>
        <div class="search-quick-pages">
          <small>Đi nhanh tới trang:</small>
          <div class="quick-vouchers" style="margin-top:6px;">
            <a href="dat-tiec.html" class="qv-chip">Đặt tiệc & Sự kiện</a>
            <a href="ve-chung-toi.html" class="qv-chip">Về JoyBoy & VSATTP</a>
            <a href="tin-tuc.html" class="qv-chip">Tin tức</a>
            <a href="huong-dan-thanh-toan.html" class="qv-chip">Hướng dẫn QR & FAQ</a>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="modal-overlay hidden" id="pointsModal">
    <div class="modal-sheet">
      <div class="modal-header">
        <h2 class="inline-icon-text"><i data-lucide="coins"></i> Điểm thưởng JoyPoints</h2>
        <button class="close-btn" data-close="pointsModal" aria-label="Đóng">✕</button>
      </div>
      <div class="modal-body">
        <div class="points-hero-card">
          <span>Điểm tích lũy hiện tại trên thiết bị</span>
          <strong id="pointsBalanceBig">15 điểm</strong>
          <small>Tự động tích 1 điểm cho mỗi 10.000đ đặt hàng thành công trên tài khoản của bạn</small>
        </div>
        <div class="points-redeem-card">
          <div>
            <strong>Đổi 20 điểm → Mã giảm 15.000đ (JOYPOINT15K)</strong>
            <p style="font-size:12.5px;color:var(--muted);margin-top:2px;">Áp dụng trực tiếp cho đơn hàng tiếp theo khi thanh toán VietQR hoặc COD.</p>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="redeemPointsBtn">Đổi ngay</button>
        </div>
        <p id="pointsFeedback" class="dsar-feedback hidden"></p>
      </div>
    </div>
  </div>

  <div class="modal-overlay hidden" id="articleModal">
    <div class="modal-sheet">
      <div class="modal-header">
        <h2 id="artModalCat">Tin tức JoyBoy</h2>
        <button class="close-btn" data-close="articleModal" aria-label="Đóng">✕</button>
      </div>
      <div class="modal-body" id="artModalBody"></div>
    </div>
  </div>

  <div class="modal-overlay hidden" id="accountModal">
    <div class="modal-sheet account-sheet">
      <div class="modal-header">
        <h2 class="inline-icon-text" id="accountModalTitle"><i data-lucide="user"></i> Tài khoản thành viên JoyBoy</h2>
        <button class="close-btn" data-close="accountModal" aria-label="Đóng">✕</button>
      </div>
      <div class="modal-body account-body">
        <!-- Auth View (Chưa đăng nhập) -->
        <div id="authSection">
          <div class="auth-hero">
            <img src="logo-joyboy.jpg" alt="JoyBoy Nha Trang" class="auth-logo" />
            <h3>Chào mừng đến với JoyBoy Nha Trang</h3>
            <p>Đăng nhập để tự động điền địa chỉ giao nóng & tích điểm đổi mã giảm giá</p>
          </div>

          <div class="auth-tabs">
            <button type="button" class="auth-tab active" data-auth-tab="login">Đăng nhập</button>
            <button type="button" class="auth-tab" data-auth-tab="register">Đăng ký (+20 điểm)</button>
          </div>

          <form id="loginForm" class="checkout-form auth-form">
            <div class="form-group">
              <label for="loginPhone">Số điện thoại *</label>
              <input type="tel" id="loginPhone" required placeholder="Nhập SĐT (vd: 0912 345 678)" />
            </div>
            <div class="form-group">
              <label for="loginPass">Mật khẩu *</label>
              <input type="password" id="loginPass" required placeholder="Nhập mật khẩu của bạn..." />
            </div>
            <button type="submit" class="btn btn-primary btn-block auth-submit-btn">Đăng nhập ngay</button>
            <div class="auth-divider"><span>Hoặc trải nghiệm nhanh</span></div>
            <button type="button" class="btn btn-outline btn-block auth-demo-btn" id="demoLoginBtn"><i data-lucide="zap" class="icon-sm"></i> Dùng nhanh tài khoản Demo (0912 345 678)</button>
            <div class="auth-perks">
              <span class="inline-icon-text"><i data-lucide="check-circle-2" class="icon-sm"></i> Tự điền địa chỉ</span>
              <span class="inline-icon-text"><i data-lucide="coins" class="icon-sm"></i> Tích điểm JoyPoints</span>
              <span class="inline-icon-text"><i data-lucide="shield-check" class="icon-sm"></i> Xóa dữ liệu 1 chạm</span>
            </div>
          </form>

          <form id="registerForm" class="checkout-form auth-form hidden">
            <div class="form-row">
              <div class="form-group">
                <label for="regName">Họ và tên *</label>
                <input type="text" id="regName" required placeholder="Nguyễn Văn A" />
              </div>
              <div class="form-group">
                <label for="regPhone">Số điện thoại (10 số) *</label>
                <input type="tel" id="regPhone" required placeholder="0905 123 456" />
              </div>
            </div>
            <div class="form-group">
              <label for="regAddress">Địa chỉ giao hàng mặc định *</label>
              <input type="text" id="regAddress" required placeholder="Số nhà, tên đường, KTX / tòa nhà..." />
            </div>
            <div class="form-group">
              <label for="regPass">Mật khẩu (tối thiểu 6 ký tự) *</label>
              <input type="password" id="regPass" required placeholder="Tạo mật khẩu tối thiểu 6 ký tự..." />
            </div>
            <button type="submit" class="btn btn-primary btn-block auth-submit-btn">Tạo tài khoản & Nhận +20 JoyPoints</button>
          </form>
          <p id="authFeedback" class="dsar-feedback hidden"></p>
        </div>

        <!-- Profile View (Đã đăng nhập) -->
        <div id="profileSection" class="hidden">
          <div class="profile-banner">
            <div class="profile-avatar" id="profileAvatar">NT</div>
            <div style="flex:1;min-width:0;">
              <strong id="profileNameText" style="font-size:18px;display:block;">Nguyễn Văn Tĩnh</strong>
              <small id="profilePhoneText" style="color:rgba(255,255,255,0.85);font-size:13px;">0905123456</small>
              <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">
                <span class="profile-tier-pill" id="profileTierText">Thành viên Mới</span>
                <span class="profile-tier-pill" id="profilePtsText">15 điểm JoyPoints</span>
              </div>
            </div>
          </div>

          <div class="profile-quick-links">
            <button type="button" class="btn btn-outline btn-sm" id="profileOpenPointsBtn"><i data-lucide="coins" class="icon-sm"></i> Đổi điểm JoyPoints</button>
            <button type="button" class="btn btn-outline btn-sm" id="profileOpenFavBtn"><i data-lucide="heart" class="icon-sm"></i> Món yêu thích (<span id="profFavCount">0</span>)</button>
          </div>

          <form id="profileUpdateForm" class="checkout-form auth-form" style="margin-top:16px;">
            <div class="form-group">
              <label for="profName">Họ và tên</label>
              <input type="text" id="profName" required />
            </div>
            <div class="form-group">
              <label for="profAddress">Địa chỉ giao hàng mặc định</label>
              <input type="text" id="profAddress" required />
            </div>
            <button type="submit" class="btn btn-primary btn-block auth-submit-btn">Lưu thay đổi hồ sơ</button>
          </form>

          <div class="profile-actions-row">
            <button type="button" class="btn btn-outline btn-sm" id="logoutBtn"><i data-lucide="log-out" class="icon-sm"></i> Đăng xuất</button>
            <button type="button" class="btn btn-outline btn-sm btn-cancel-order" id="deleteAccountBtn"><i data-lucide="trash-2" class="icon-sm"></i> Xóa tài khoản</button>
          </div>
          <p id="profileFeedback" class="dsar-feedback hidden"></p>
        </div>
      </div>
    </div>
  </div>

  <div class="modal-overlay hidden" id="quickReviewModal">
    <div class="modal-sheet">
      <div class="modal-header">
        <h2 class="inline-icon-text"><i data-lucide="star"></i> Đánh giá đơn hàng</h2>
        <button class="close-btn" data-close="quickReviewModal" aria-label="Đóng">✕</button>
      </div>
      <div class="modal-body">
        <form id="quickReviewForm" class="checkout-form">
          <input type="hidden" id="qrvDish" />
          <div class="form-group">
            <label for="qrvName">Tên hiển thị của bạn *</label>
            <input type="text" id="qrvName" required placeholder="Nguyễn Văn A" />
          </div>
          <div class="form-group">
            <label for="qrvStars">Mức độ hài lòng</label>
            <select id="qrvStars">
              <option value="5">5 sao - Rất ngon & giao nhanh</option>
              <option value="4">4 sao - Hài lòng</option>
              <option value="3">3 sao - Bình thường</option>
              <option value="2">2 sao - Chưa hài lòng</option>
              <option value="1">1 sao - Rất tệ, cần cải thiện</option>
            </select>
          </div>
          <div class="form-group">
            <label for="qrvComment">Nhận xét của bạn *</label>
            <input type="text" id="qrvComment" required placeholder="Gà giòn nóng hổi, quét VietQR rất nhanh..." />
          </div>
          <button type="submit" class="btn btn-primary btn-block">Gửi đánh giá ngay</button>
        </form>
      </div>
    </div>
  </div>

  <div class="modal-overlay hidden" id="favModal">
    <div class="modal-sheet">
      <div class="modal-header">
        <h2 class="inline-icon-text"><i data-lucide="heart"></i> Món ăn yêu thích</h2>
        <button class="close-btn" data-close="favModal" aria-label="Đóng">✕</button>
      </div>
      <div class="modal-body" id="favListContainer"></div>
    </div>
  </div>

  <div class="modal-overlay hidden" id="productModal">
    <div class="modal-sheet">
      <div class="modal-header">
        <h2 id="pmTitle">Tùy chọn món</h2>
        <button class="close-btn" data-close="productModal" aria-label="Đóng">✕</button>
      </div>
      <div class="modal-body">
        <img id="pmImg" class="pm-img" src="" alt="" onerror="this.src='logo-joyboy.jpg'" />
        <p id="pmDesc" class="pm-desc"></p>
        <div id="pmNutritionRow" class="nutrition-bar"></div>
        <div class="option-block" id="pmSizeBlock"></div>
        <div class="option-block" id="pmToppingBlock"></div>
        <div class="form-group">
          <label for="pmNote">Ghi chú riêng cho món này</label>
          <input type="text" id="pmNote" placeholder="Vd: Không hành, ít cay, ít đá..." />
        </div>
        <div class="pm-footer-bar">
          <div class="qty-control pm-qty">
            <button type="button" class="qty-btn" id="pmQtyMinus">-</button>
            <strong id="pmQtyVal">1</strong>
            <button type="button" class="qty-btn" id="pmQtyPlus">+</button>
          </div>
          <button type="button" class="btn btn-primary" style="flex:1;" id="pmAddBtn">Thêm vào giỏ • 0đ</button>
        </div>
      </div>
    </div>
  </div>

  <div class="modal-overlay hidden" id="cartModal">
    <div class="modal-sheet">
      <div class="modal-header">
        <h2 id="cartModalTitle">Giỏ hàng JoyBoy</h2>
        <button class="close-btn" data-close="cartModal" aria-label="Đóng">✕</button>
      </div>
      <div class="modal-body">
        <div id="kitchenStatusNotice" class="peak-notice hidden"></div>
        <div id="freeshipBanner" class="freeship-banner hidden"></div>
        <div class="cart-list-toolbar hidden" id="cartListToolbar">
          <span>Danh sách món đã chọn</span>
          <button type="button" class="btn-link-danger inline-icon-text" id="clearCartBtn"><i data-lucide="trash-2" class="icon-sm"></i> Xóa hết giỏ</button>
        </div>
        <div id="cartItemsContainer" class="cart-items"></div>
        <div id="cartUpsellBox" class="upsell-box hidden"></div>
        <form id="checkoutForm" class="checkout-form" novalidate>
          <div class="quick-vouchers">
            <button type="button" class="qv-chip" data-code="JOYBOY15">JOYBOY15 (-15%)</button>
            <button type="button" class="qv-chip" data-code="COMBO20K">COMBO20K (-20K)</button>
            <button type="button" class="qv-chip" data-code="FREESHIP">FREESHIP</button>
          </div>
          <div class="voucher-box">
            <input type="text" id="voucherInput" placeholder="Nhập mã ưu đãi (JOYBOY15, COMBO20K, FREESHIP)" />
            <button type="button" class="btn btn-outline btn-sm" id="applyVoucherBtn">Áp dụng</button>
            <button type="button" class="btn btn-outline btn-sm hidden" id="removeVoucherBtn" title="Gỡ mã ưu đãi">✕</button>
          </div>
          <div id="voucherMsg" class="voucher-msg"></div>

          <h3>Thông tin giao hàng (TP. Nha Trang)</h3>
          <div class="form-row">
            <div class="form-group">
              <label for="customerName">Họ và tên *</label>
              <input type="text" id="customerName" required placeholder="Nguyễn Văn A" />
            </div>
            <div class="form-group">
              <label for="customerPhone">Số điện thoại (10 số) *</label>
              <input type="tel" id="customerPhone" required placeholder="0905 123 456" />
              <small class="field-error hidden" id="phoneError">Nhập đúng SĐT Việt Nam (10 số, đầu 03/05/07/08/09).</small>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="deliveryWard">Khu vực giao hàng *</label>
              <select id="deliveryWard" required>
                <option value="10000">P. Vĩnh Thọ / ĐH Nha Trang (10.000đ)</option>
                <option value="15000">P. Vĩnh Hải / Vĩnh Phước (15.000đ)</option>
                <option value="15000">P. Lộc Thọ / Trung tâm (15.000đ)</option>
                <option value="20000">P. Phước Long / Vĩnh Nguyên (20.000đ)</option>
              </select>
            </div>
            <div class="form-group">
              <label for="deliveryTime">Thời gian giao hàng *</label>
              <select id="deliveryTime">
                <option value="Giao ngay (20–25 phút)">Giao ngay (20–25 phút)</option>
                <option value="Hẹn giao 11:30 trưa nay">Hẹn giao 11:30 trưa nay</option>
                <option value="Hẹn giao 12:15 trưa nay">Hẹn giao 12:15 trưa nay</option>
                <option value="Hẹn giao 18:30 tối nay">Hẹn giao 18:30 tối nay</option>
                <option value="Hẹn giao 20:00 tối nay">Hẹn giao 20:00 tối nay</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label for="customerAddress">Địa chỉ chi tiết *</label>
            <input type="text" id="customerAddress" required placeholder="Số nhà, tên đường, KTX / tòa nhà..." />
          </div>
          <label class="cutlery-toggle">
            <input type="checkbox" id="noCutleryCheck" />
            <span><strong>Không lấy dụng cụ ăn uống nhựa</strong> (muỗng, nĩa, ống hút dùng 1 lần) – Chung tay bảo vệ môi trường</span>
          </label>
          <div class="form-group">
            <label for="orderNote">Ghi chú cho bếp / tài xế</label>
            <input type="text" id="orderNote" placeholder="Gọi trước khi giao, xin thêm tương ớt..." />
          </div>

          <h3>Phương thức thanh toán</h3>
          <div class="payment-options">
            <label class="payment-card selected">
              <input type="radio" name="paymentMethod" value="QR" checked />
              <div>
                <strong class="inline-icon-text"><i data-lucide="qr-code"></i> Thanh toán QR Code (VietQR)</strong>
                <small>Khuyên dùng trên Mobile • Tự điền số tiền & mã đơn</small>
              </div>
            </label>
            <label class="payment-card">
              <input type="radio" name="paymentMethod" value="COD" />
              <div>
                <strong class="inline-icon-text"><i data-lucide="banknote"></i> Tiền mặt khi nhận hàng (COD)</strong>
                <small>Thanh toán trực tiếp cho tài xế khi giao món</small>
              </div>
            </label>
          </div>

          <div class="order-summary">
            <div class="summary-row"><span>Tạm tính</span><span id="subtotalText">0đ</span></div>
            <div class="summary-row hidden" id="discountRow"><span>Giảm giá mã ưu đãi</span><span class="discount-val" id="discountText">-0đ</span></div>
            <div class="summary-row"><span>Phí giao hàng nội thành</span><span id="shippingText">10.000đ</span></div>
            <div class="summary-row total"><span>Tổng thanh toán</span><span id="grandTotalText">0đ</span></div>
          </div>

          <label class="privacy-consent">
            <input type="checkbox" id="rememberInfoCheck" checked />
            <span>Ghi nhớ Tên, SĐT và Địa chỉ trên thiết bị này cho lần đặt sau.</span>
          </label>
          <label class="privacy-consent">
            <input type="checkbox" id="privacyCheck" required checked />
            <span>Tôi đã đọc và đồng ý với <a href="chinh-sach-bao-mat.html" target="_blank">Chính sách bảo mật thông tin</a> của JoyBoy Nha Trang.</span>
          </label>
          <button type="submit" class="btn btn-primary btn-block">Tiến hành thanh toán</button>
        </form>
      </div>
    </div>
  </div>

  <div class="modal-overlay hidden" id="qrModal">
    <div class="modal-sheet qr-sheet">
      <div class="modal-header">
        <h2 class="inline-icon-text"><i data-lucide="qr-code"></i> Quét mã QR thanh toán</h2>
        <button class="close-btn" data-close="qrModal" aria-label="Đóng">✕</button>
      </div>
      <div class="modal-body qr-body">
        <div class="qr-timer inline-icon-text" style="width:100%;justify-content:center;"><i data-lucide="clock" class="icon-sm"></i> Phiên thanh toán QR hết hạn sau: <strong id="qrCountdown">10:00</strong></div>
        <div class="qr-image-wrap"><img id="vietQrImg" src="" alt="Mã VietQR thanh toán JoyBoy" onerror="this.src='logo-joyboy.jpg'" /></div>
        <div class="qr-details">
          <div class="qr-row"><span>Ngân hàng</span><strong id="qrBankName">VietinBank (Tài khoản Demo)</strong></div>
          <div class="qr-row"><span>Đơn vị nhận</span><strong id="qrAccountName">JOYBOY NHA TRANG</strong></div>
          <div class="qr-row">
            <span>Số tài khoản</span>
            <div class="copy-wrap">
              <strong id="qrAccountNo">888866669999</strong>
              <button type="button" class="btn-copy" id="copyAccBtn">Sao chép</button>
            </div>
          </div>
          <div class="qr-row"><span>Số tiền</span><strong class="highlight-price" id="qrAmountText">0đ</strong></div>
          <div class="qr-row">
            <span>Nội dung CK</span>
            <div class="copy-wrap">
              <strong id="qrMemoText">JOYBOY JB0000</strong>
              <button type="button" class="btn-copy" id="copyMemoBtn">Sao chép</button>
            </div>
          </div>
        </div>
        <div id="qrVerifyingBox" class="qr-verifying hidden">
          <span class="spinner"></span>
          <span>Đang đối soát giao dịch VietQR với VietinBank...</span>
        </div>
        <div class="qr-actions">
          <button type="button" id="downloadQrBtn" class="btn btn-outline btn-block"><i data-lucide="download" class="icon-sm"></i> Lưu ảnh mã QR về điện thoại</button>
          <button type="button" id="refreshQrBtn" class="btn btn-outline btn-block hidden"><i data-lucide="refresh-cw" class="icon-sm"></i> Tạo lại mã QR mới (hết hạn)</button>
          <button type="button" class="btn btn-primary btn-block" id="confirmPaidBtn"><i data-lucide="check-circle-2" class="icon-sm"></i> Tôi đã chuyển khoản thành công</button>
        </div>
        <p class="qr-hint">Mẹo trên Mobile: Bấm "Lưu ảnh mã QR", sau đó mở app Ngân hàng / MoMo / VNPAY chọn "Quét mã từ thư viện ảnh". <a href="huong-dan-thanh-toan.html" target="_blank" style="color:var(--brand);text-decoration:underline;font-weight:600;">Xem hướng dẫn chi tiết</a></p>
      </div>
    </div>
  </div>

  <div class="modal-overlay hidden" id="successModal">
    <div class="modal-sheet">
      <div class="modal-header">
        <h2 class="inline-icon-text"><i data-lucide="check-circle-2"></i> Đặt hàng thành công</h2>
        <button class="close-btn" data-close="successModal" aria-label="Đóng">✕</button>
      </div>
      <div class="modal-body success-body">
        <div class="success-code">Mã đơn hàng: <strong id="successOrderCode">#JB000000</strong></div>
        <p class="success-sub" id="successOrderMeta">Dự kiến giao trong 20–25 phút</p>
        <div class="tracking-steps" id="liveTrackingSteps">
          <div class="step done" data-step="1"><span class="step-dot"><i data-lucide="check"></i></span><div><strong>Đã tiếp nhận & Xác nhận đơn</strong><small>Bếp JoyBoy đã nhận danh sách món</small></div></div>
          <div class="step active" data-step="2"><span class="step-dot"><i data-lucide="flame"></i></span><div><strong>Bếp đang chế biến nóng giòn</strong><small>Đang chiên gà & đóng gói giữ nhiệt</small></div></div>
          <div class="step" data-step="3"><span class="step-dot"><i data-lucide="bike"></i></span><div><strong>Tài xế JoyBoy đang trên đường giao</strong><small>Tài xế: Nguyễn Minh Tuấn • Biển số 79C1-458.92</small></div></div>
          <div class="step" data-step="4"><span class="step-dot"><i data-lucide="package-check"></i></span><div><strong>Giao hàng thành công</strong><small>Chúc bạn ngon miệng cùng JoyBoy!</small></div></div>
        </div>
        <div id="successOrderDetails" class="order-summary"></div>
        <div class="qr-actions">
          <button type="button" class="btn btn-outline btn-block" id="printReceiptBtn"><i data-lucide="printer" class="icon-sm"></i> In / Lưu hóa đơn</button>
          <button type="button" class="btn btn-primary btn-block" data-close="successModal">Đóng & Tiếp tục</button>
        </div>
      </div>
    </div>
  </div>

  <div class="modal-overlay hidden" id="ordersModal">
    <div class="modal-sheet">
      <div class="modal-header">
        <h2 class="inline-icon-text"><i data-lucide="receipt-text"></i> Lịch sử & Theo dõi đơn hàng</h2>
        <button class="close-btn" data-close="ordersModal" aria-label="Đóng">✕</button>
      </div>
      <div class="modal-body">
        <div class="order-search-box">
          <input type="text" id="orderSearchInput" placeholder="Tra cứu nhanh theo mã đơn (#JB...) hoặc SĐT..." />
        </div>
        <div id="ordersListContainer"></div>
      </div>
    </div>
  </div>

  <div class="privacy-banner hidden" id="privacyBanner">
    <div>
      <strong>Quyền riêng tư của bạn:</strong> JoyBoy chỉ dùng bộ nhớ thiết bị để lưu giỏ hàng & không lưu thông tin thẻ ngân hàng (tuân thủ Nghị định 13/2023/NĐ-CP).
    </div>
    <div class="privacy-banner-actions">
      <a href="chinh-sach-bao-mat.html" class="btn btn-outline-light btn-sm">Xem chính sách</a>
      <button type="button" class="btn btn-primary btn-sm" id="acceptPrivacyBannerBtn">Đã hiểu & Đồng ý</button>
    </div>
  </div>

  <button type="button" class="back-to-top hidden" id="backToTopBtn" aria-label="Lên đầu trang" title="Lên đầu trang"><i data-lucide="arrow-up"></i></button>

  <!-- JoyBoy Smart Virtual Assistant -->
  <button type="button" class="chat-launcher" id="chatLauncherBtn" aria-label="Mở Trợ lý ảo JoyBoy">
    <span class="chat-online-dot"></span>
    <i data-lucide="message-square"></i>
    <span class="chat-launcher-text">Trợ lý JoyBoy</span>
  </button>

  <section class="chat-widget hidden" id="chatWidget" aria-label="Trợ lý ảo JoyBoy Nha Trang">
    <div class="chat-header">
      <div class="chat-header-info">
        <img src="logo-joyboy.jpg" alt="Trợ lý JoyBoy" class="chat-avatar" />
        <div>
          <strong>Trợ lý JoyBoy</strong>
          <small><span class="chat-status-dot"></span> Trực tuyến • Hỗ trợ đặt món & VietQR</small>
        </div>
      </div>
      <div class="chat-header-actions">
        <button type="button" class="chat-icon-btn" id="chatResetBtn" title="Làm mới cuộc trò chuyện" aria-label="Làm mới"><i data-lucide="rotate-ccw" class="icon-sm"></i></button>
        <button type="button" class="chat-icon-btn" id="chatCloseBtn" title="Thu gọn" aria-label="Đóng"><i data-lucide="x" class="icon-sm"></i></button>
      </div>
    </div>
    <div class="chat-messages" id="chatMessages"></div>
    <div class="chat-quick-replies" id="chatQuickReplies">
      <button type="button" class="chat-chip" data-q="Gợi ý món ngon dưới 60K">Món dưới 60K</button>
      <button type="button" class="chat-chip" data-q="Gợi ý thực đơn cho bé không cay">Món cho bé</button>
      <button type="button" class="chat-chip" data-q="Có mã giảm giá nào hôm nay?">Mã giảm giá</button>
      <button type="button" class="chat-chip" data-q="Hướng dẫn thanh toán VietQR trên điện thoại">Quét VietQR</button>
      <button type="button" class="chat-chip" data-q="Phí ship và địa chỉ 3 chi nhánh Nha Trang">Ship & Chi nhánh</button>
      <button type="button" class="chat-chip" data-q="Kiểm tra giỏ hàng và tra cứu đơn hàng">Tra cứu đơn & Giỏ</button>
      <button type="button" class="chat-chip" data-q="Chính sách bảo mật thông tin khách hàng">Bảo mật</button>
    </div>
    <form class="chat-input-form" id="chatInputForm">
      <input type="text" id="chatInput" placeholder="Hỏi món ăn, mã giảm giá, VietQR..." autocomplete="off" />
      <button type="submit" class="chat-send-btn" aria-label="Gửi tin nhắn"><i data-lucide="send" class="icon-sm"></i></button>
    </form>
  </section>

  <div class="toast hidden" id="toast"></div>
  `;
}

// Product Card Template (reused across Home, Menu, Promo)
function buildProductCardHtml(p) {
  const isFav = favorites.includes(p.id);
  return `
    <article class="product-card">
      <div class="product-img-wrap" onclick="openProductModal('${p.id}')">
        <img class="product-img" src="${p.img}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.src='logo-joyboy.jpg'" />
        ${p.tag ? `<span class="tag-hot">${escapeHtml(p.tag)}</span>` : ""}
        <button type="button" class="fav-heart ${isFav ? "is-fav" : ""}" onclick="event.stopPropagation(); toggleFavorite('${p.id}')" aria-label="Yêu thích"><i data-lucide="heart"></i></button>
      </div>
      <div class="product-info">
        <div>
          <div class="product-meta"><strong>★ ${p.rating}</strong> • Đã bán ${p.sold}+</div>
          <h3 class="product-title" onclick="openProductModal('${p.id}')">${escapeHtml(p.name)}</h3>
          ${p.audBadges ? `<div class="aud-badges">${p.audBadges.map((b) => `<span class="aud-tag">${escapeHtml(b)}</span>`).join("")}</div>` : ""}
          <p class="product-desc">${escapeHtml(p.desc)}</p>
        </div>
        <div class="product-footer">
          <div>
            <span class="product-price">${formatVND(p.price)}</span>
            ${p.oldPrice ? `<span class="price-old" style="margin-left:4px;">${formatVND(p.oldPrice)}</span>` : ""}
          </div>
          <div class="card-actions">
            <button class="opt-btn" onclick="openProductModal('${p.id}')">Tùy chọn</button>
            <button class="add-btn" onclick="quickAddToCart('${p.id}')">+ Thêm</button>
          </div>
        </div>
      </div>
    </article>`;
}

function renderAllProductGrids() {
  // Home Top 6 Best Sellers
  const homeGrid = document.getElementById("homeBestSellerGrid");
  if (homeGrid) {
    const top6 = [...PRODUCTS].sort((a, b) => b.sold - a.sold).slice(0, 6);
    homeGrid.innerHTML = top6.map(buildProductCardHtml).join("");
  }

  // Full Menu Grid (thuc-don.html)
  const menuGrid = document.getElementById("productGrid");
  if (menuGrid) {
    const searchEl = document.getElementById("searchInput");
    const keyword = searchEl ? searchEl.value.trim().toLowerCase() : "";
    let filtered = PRODUCTS.filter((p) => {
      const matchCat = currentCategory === "all" || p.category === currentCategory;
      const matchAud = currentAudience === "all" || (p.audiences && p.audiences.includes(currentAudience));
      const matchKey = p.name.toLowerCase().includes(keyword) || p.desc.toLowerCase().includes(keyword);
      return matchCat && matchAud && matchKey;
    });
    if (currentSort === "price_asc") filtered.sort((a, b) => a.price - b.price);
    else if (currentSort === "price_desc") filtered.sort((a, b) => b.price - a.price);
    else if (currentSort === "rating") filtered.sort((a, b) => b.rating - a.rating);
    else filtered.sort((a, b) => b.sold - a.sold);

    const countEl = document.getElementById("menuResultCount");
    const resetInlineBtn = document.getElementById("resetFiltersInlineBtn");
    if (countEl) countEl.textContent = `Hiển thị ${filtered.length} / ${PRODUCTS.length} món ăn phù hợp`;
    if (resetInlineBtn) {
      const hasFilter = currentCategory !== "all" || currentAudience !== "all" || keyword.length > 0;
      resetInlineBtn.classList.toggle("hidden", !hasFilter);
    }

    const emptyMsg = keyword
      ? `Không tìm thấy món ăn phù hợp với từ khóa "${escapeHtml(keyword)}".`
      : `Chưa có món nào khớp đồng thời cả Loại món và Nhóm đối tượng bạn đang chọn.`;

    menuGrid.innerHTML =
      filtered.length === 0
        ? `<div style="color:#64748b;grid-column:1/-1;text-align:center;padding:32px 0;">
            <p style="margin-bottom:12px;">${emptyMsg}</p>
            <button type="button" class="btn btn-outline btn-sm" onclick="resetMenuFilters()">✕ Xóa bộ lọc & Xem tất cả</button>
           </div>`
        : filtered.map(buildProductCardHtml).join("");
  }

  // Promo Combos Grid (khuyen-mai.html)
  const promoGrid = document.getElementById("promoComboGrid");
  if (promoGrid) {
    const combos = PRODUCTS.filter((p) => p.category === "combo" || p.oldPrice);
    promoGrid.innerHTML = combos.map(buildProductCardHtml).join("");
  }
  refreshIcons();
}

function renderFlashSale() {
  const grid = document.getElementById("flashSaleGrid");
  if (!grid) return;
  const items = PRODUCTS.filter((p) => p.flashSale);
  grid.innerHTML = items
    .map((p) => {
      const pct = Math.round((p.flashSold / p.flashTotal) * 100);
      return `
      <div class="flash-card">
        <img src="${p.img}" alt="${escapeHtml(p.name)}" loading="lazy" onerror="this.src='logo-joyboy.jpg'" />
        <div class="flash-info">
          <h3>${escapeHtml(p.name)}</h3>
          <div class="flash-prices">
            <span class="price-now">${formatVND(p.price)}</span>
            <span class="price-old">${formatVND(p.oldPrice)}</span>
          </div>
          <div class="progress-wrap">
            <div class="progress-fill" style="width:${pct}%"></div>
            <div class="progress-text">Đã bán ${p.flashSold}/${p.flashTotal} suất</div>
          </div>
          <button class="add-btn" onclick="quickAddToCart('${p.id}')">Săn ngay</button>
        </div>
      </div>`;
    })
    .join("");
}

function startFlashSaleClock() {
  const hEl = document.getElementById("fsHours");
  if (!hEl) return;
  let secsLeft = 1 * 3600 + 45 * 60 + 22;
  setInterval(() => {
    secsLeft = secsLeft > 0 ? secsLeft - 1 : 3600;
    document.getElementById("fsHours").textContent = String(Math.floor(secsLeft / 3600)).padStart(2, "0");
    document.getElementById("fsMins").textContent = String(Math.floor((secsLeft % 3600) / 60)).padStart(2, "0");
    document.getElementById("fsSecs").textContent = String(secsLeft % 60).padStart(2, "0");
  }, 1000);
}

function renderVoucherWallet() {
  const grid = document.getElementById("voucherWalletGrid");
  if (!grid) return;
  grid.innerHTML = VOUCHERS.map(
    (v) => `
    <div class="voucher-ticket">
      <div>
        <span class="voucher-code-badge">${v.code}</span>
        <h4>${v.title}</h4>
        <p>${v.desc}</p>
      </div>
      <button type="button" class="btn btn-primary btn-sm" onclick="applyVoucherCode('${v.code}', true)">Dùng ngay</button>
    </div>`
  ).join("");
}

function buildStoreCardHtml(s, activeId = selectedStoreId, clickFn = "chooseStore") {
  const isActive = s.id === activeId;
  return `
    <div class="store-card ${isActive ? "active" : ""}" onclick="${clickFn}('${s.id}')">
      <div class="store-card-top">
        <div class="store-card-title-wrap">
          <span class="store-radio ${isActive ? "checked" : ""}"></span>
          <h4>${escapeHtml(s.shortName)}</h4>
        </div>
        ${isActive ? `<span class="store-selected-badge"><i data-lucide="check" class="icon-sm"></i> Đang chọn</span>` : `<span class="store-pick-hint">Chọn bếp</span>`}
      </div>
      <p class="store-card-addr inline-icon-text"><i data-lucide="map-pin" class="icon-sm"></i> ${escapeHtml(s.address)}</p>
      <div class="store-meta-chips">
        <span class="store-chip is-open">● Đang mở cửa</span>
        <span class="store-chip"><i data-lucide="clock" class="icon-sm"></i> ${escapeHtml(s.openTime)}</span>
        <span class="store-chip"><i data-lucide="bike" class="icon-sm"></i> ~${escapeHtml(s.eta)}</span>
        <span class="store-chip is-fee">Ship ${escapeHtml(s.shipFee)}</span>
      </div>
    </div>`;
}

function renderPageStoreCards() {
  const container = document.getElementById("pageStoreCards");
  if (!container) return;
  container.innerHTML = STORES.map((s) => buildStoreCardHtml(s, selectedStoreId, "chooseStore")).join("");
  refreshIcons();
}

function updateStoreUI() {
  const store = STORES.find((s) => s.id === selectedStoreId) || STORES[0];
  const hText = document.getElementById("headerStoreText");
  const mText = document.getElementById("mobileStoreText");
  const mapEl = document.getElementById("storeMapIframe");
  if (hText) hText.textContent = store.shortName;
  if (mText) mText.textContent = store.mobileName;
  if (mapEl && store.mapSrc && mapEl.src !== store.mapSrc) mapEl.src = store.mapSrc;

  // Sync homepage delivery checker with active store
  const homeWardEl = document.getElementById("homeWardChecker");
  const homeWardRes = document.getElementById("homeWardResult");
  if (homeWardEl && homeWardRes) {
    const [curStoreId, curEta, curFee] = homeWardEl.value.split("|");
    if (curStoreId !== store.id && store.wardIndex !== undefined) {
      homeWardEl.selectedIndex = store.wardIndex;
      homeWardRes.innerHTML = `<strong style="color:var(--success);">${escapeHtml(store.mobileName)}</strong> • Giao ~${escapeHtml(store.eta)} • Ship ${escapeHtml(store.shipFee)} (Freeship ≥ 150K)`;
    } else {
      homeWardRes.innerHTML = `<strong style="color:var(--success);">${escapeHtml(store.mobileName)}</strong> • Giao ~${escapeHtml(curEta)} • Ship ${escapeHtml(curFee)} (Freeship ≥ 150K)`;
    }
  }

  renderPageStoreCards();
}

function renderModalStoreCards() {
  const container = document.getElementById("storeListContainer");
  if (!container) return;
  container.innerHTML = STORES.map((s) => buildStoreCardHtml(s, draftStoreId, "previewStoreInModal")).join("");
  const confirmBtn = document.getElementById("confirmStoreBtn");
  const picked = STORES.find((s) => s.id === draftStoreId);
  if (confirmBtn && picked) {
    confirmBtn.textContent = `Xác nhận: ${picked.mobileName}`;
  }
  refreshIcons();
}

window.previewStoreInModal = function (storeId) {
  draftStoreId = storeId;
  renderModalStoreCards();
};

function openStoreModal() {
  draftStoreId = selectedStoreId;
  const wf = document.getElementById("wardFinderSelect");
  if (wf) wf.value = "";
  renderModalStoreCards();
  document.getElementById("storeModal").classList.remove("hidden");
}

window.chooseStore = function (storeId) {
  selectedStoreId = storeId;
  localStorage.setItem("joyboy_store", storeId);
  const store = STORES.find((s) => s.id === storeId);
  const wardEl = document.getElementById("deliveryWard");
  if (store && wardEl) wardEl.selectedIndex = store.wardIndex;
  updateStoreUI();
  updateCartUI();
  document.getElementById("storeModal").classList.add("hidden");
  showToast(`Đã chọn chi nhánh giao hàng: ${store.mobileName}`);
};

// Favorites
window.toggleFavorite = function (productId) {
  if (!requireLogin("lưu món ăn yêu thích")) return;
  if (favorites.includes(productId)) {
    favorites = favorites.filter((id) => id !== productId);
    showToast("Đã bỏ khỏi danh sách yêu thích");
  } else {
    favorites.push(productId);
    showToast("Đã thêm vào danh sách yêu thích");
  }
  localStorage.setItem(userKey("favs"), JSON.stringify(favorites));
  updateBadges();
  renderAllProductGrids();
};

function openFavoritesModal() {
  if (!requireLogin("xem danh sách món yêu thích")) return;
  const container = document.getElementById("favListContainer");
  const favItems = PRODUCTS.filter((p) => favorites.includes(p.id));
  container.innerHTML =
    favItems.length === 0
      ? `<p style="text-align:center;color:#64748b;padding:24px 0;">Bạn chưa lưu món yêu thích nào. Hãy bấm biểu tượng trái tim trên món ăn nhé!</p>`
      : favItems
          .map(
            (p) => `
        <div class="cart-item">
          <div>
            <div class="cart-item-title">${escapeHtml(p.name)}</div>
            <div class="cart-item-price">${formatVND(p.price)}</div>
          </div>
          <div class="card-actions">
            <button class="opt-btn" onclick="toggleFavorite('${p.id}'); openFavoritesModal();">Bỏ thích</button>
            <button class="add-btn" onclick="quickAddToCart('${p.id}')">+ Đặt ngay</button>
          </div>
        </div>`
          )
          .join("");
  document.getElementById("favModal").classList.remove("hidden");
}

// Nutrition & Allergen metadata generator for all 28 dishes
function getDishNutrition(product) {
  const byCat = {
    chicken: { kcal: 480, prep: "12–15 phút", allergen: "Chứa: Gluten" },
    pasta: { kcal: 510, prep: "10–12 phút", allergen: "Chứa: Gluten, Sữa/Phô mai" },
    burger: { kcal: 540, prep: "10–12 phút", allergen: "Chứa: Gluten, Phô mai" },
    pizza: { kcal: 680, prep: "15–18 phút", allergen: "Chứa: Gluten, Phô mai" },
    side: { kcal: 310, prep: "8–10 phút", allergen: "Ít gây dị ứng" },
    combo: { kcal: 820, prep: "15–20 phút", allergen: "Chứa: Gluten, Sữa" },
    drink: { kcal: 160, prep: "3–5 phút", allergen: "Không chứa Gluten" }
  };
  const info = { ...(byCat[product.category] || { kcal: 420, prep: "12 phút", allergen: "Chuẩn VSATTP" }) };
  if (product.id === "pz1" || product.id === "ps3" || product.id === "bg5") info.allergen = "Cảnh báo dị ứng: Hải sản (Tôm / Mực)";
  if (product.id === "sd2") { info.kcal = 275; info.allergen = "Ít dầu mỡ • Chứa: Mè rang"; }
  if (product.id === "cb4") { info.kcal = 590; info.allergen = "Combo Healthy ít dầu mỡ"; }
  if (product.id === "ck4") { info.kcal = 360; info.allergen = "Nướng không dầu • Tiêu đen"; }
  if (product.id === "dr4") { info.kcal = 110; info.allergen = "100% cam tươi nguyên chất"; }
  if (product.id === "dr3" || product.id === "dr5") { info.kcal = 240; info.allergen = "Chứa: Sữa tươi"; }
  if (product.audiences && product.audiences.includes("kids")) info.allergen += " • Không cay";
  return info;
}

// Product Customization
window.openProductModal = function (productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  activeProductForModal = product;
  modalQty = 1;

  document.getElementById("pmTitle").textContent = product.name;
  document.getElementById("pmImg").src = product.img;
  document.getElementById("pmImg").alt = product.name;
  document.getElementById("pmDesc").textContent = product.desc;
  document.getElementById("pmNote").value = "";
  document.getElementById("pmQtyVal").textContent = modalQty;

  const nutri = getDishNutrition(product);
  const nutriEl = document.getElementById("pmNutritionRow");
  if (nutriEl) {
    nutriEl.innerHTML = `
      <span class="nutri-chip"><i data-lucide="flame" class="icon-sm"></i> ~${nutri.kcal} kcal</span>
      <span class="nutri-chip"><i data-lucide="clock" class="icon-sm"></i> Chế biến ${nutri.prep}</span>
      <span class="nutri-chip allergen"><i data-lucide="info" class="icon-sm"></i> ${escapeHtml(nutri.allergen)}</span>`;
  }

  const optSet = product.category === "drink" ? OPTION_SETS.drink : OPTION_SETS.food;
  document.getElementById("pmSizeBlock").innerHTML = `
    <h4>${optSet.sizeTitle}</h4>
    ${optSet.sizes
      .map(
        (s, idx) => `
      <label class="option-row">
        <span><input type="radio" name="pmSize" value="${s.price}" data-label="${escapeHtml(s.label)}" ${idx === 0 ? "checked" : ""} /> ${escapeHtml(s.label)}</span>
        <strong>+${formatVND(s.price)}</strong>
      </label>`
      )
      .join("")}`;

  document.getElementById("pmToppingBlock").innerHTML = `
    <h4>${optSet.toppingTitle}</h4>
    ${optSet.toppings
      .map(
        (t) => `
      <label class="option-row">
        <span><input type="checkbox" class="pm-topping" value="${t.price}" data-label="${escapeHtml(t.label)}" /> ${escapeHtml(t.label)}</span>
        <strong>+${formatVND(t.price)}</strong>
      </label>`
      )
      .join("")}`;

  document.querySelectorAll('input[name="pmSize"], .pm-topping').forEach((el) => {
    el.addEventListener("change", updateProductModalPrice);
  });

  updateProductModalPrice();
  refreshIcons();
  document.getElementById("productModal").classList.remove("hidden");
};

function getProductModalSelection() {
  const sizeRadio = document.querySelector('input[name="pmSize"]:checked');
  const sizePrice = sizeRadio ? Number(sizeRadio.value) : 0;
  const sizeLabel = sizeRadio ? sizeRadio.dataset.label : "Tiêu chuẩn";
  const toppings = [];
  let toppingPrice = 0;
  document.querySelectorAll(".pm-topping:checked").forEach((cb) => {
    toppingPrice += Number(cb.value);
    toppings.push(cb.dataset.label);
  });
  const note = document.getElementById("pmNote").value.trim();
  const unitPrice = activeProductForModal.price + sizePrice + toppingPrice;
  const optsParts = [sizeLabel, ...toppings];
  if (note) optsParts.push(`Ghi chú: ${note}`);
  return { unitPrice, optionsText: optsParts.join(" • ") };
}

function updateProductModalPrice() {
  if (!activeProductForModal) return;
  const { unitPrice } = getProductModalSelection();
  document.getElementById("pmAddBtn").textContent = `Thêm vào giỏ • ${formatVND(unitPrice * modalQty)}`;
}

window.quickAddToCart = function (productId) {
  if (!requireLogin("thêm món vào giỏ hàng")) return;
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const defaultLabel = product.category === "drink" ? "Ly Tiêu chuẩn (M)" : "Phần Tiêu chuẩn";
  const cartKey = `${product.id}__${defaultLabel}`;
  const existing = cart.find((c) => c.cartKey === cartKey);
  if (existing) existing.qty += 1;
  else cart.push({ cartKey, id: product.id, name: product.name, optionsText: defaultLabel, price: product.price, qty: 1 });
  saveCart();
  showToast(`Đã thêm "${product.name}" vào giỏ!`);
};

function saveCart() {
  localStorage.setItem(userKey("cart"), JSON.stringify(cart));
  updateCartUI();
  const cartBtn = document.getElementById("openCartBtn");
  if (cartBtn) {
    cartBtn.classList.remove("cart-bump");
    void cartBtn.offsetWidth;
    cartBtn.classList.add("cart-bump");
  }
}

function calculateTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const wardEl = document.getElementById("deliveryWard");
  const baseShipping = cart.length > 0 && wardEl ? Number(wardEl.value) : 0;
  let discount = 0;
  let shipping = subtotal >= FREESHIP_THRESHOLD ? 0 : baseShipping;

  if (activeVoucher) {
    if (subtotal < (activeVoucher.minOrder || 0)) discount = 0;
    else if (activeVoucher.type === "percent") discount = Math.round((subtotal * activeVoucher.value) / 100);
    else if (activeVoucher.type === "fixed") discount = activeVoucher.value;
    else if (activeVoucher.type === "freeship") shipping = 0;
  }
  return { subtotal, discount, shipping, grandTotal: Math.max(0, subtotal - discount + shipping) };
}

function updateBadges() {
  const ob = document.getElementById("ordersBadge");
  const fb = document.getElementById("favBadge");
  const pb = document.getElementById("pointsBadge");
  if (ob) ob.textContent = orders.length;
  if (fb) fb.textContent = favorites.length;
  if (pb) pb.textContent = joyPoints;
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const { subtotal, discount, shipping, grandTotal } = calculateTotals();

  const cartCount = document.getElementById("cartCount");
  if (cartCount) cartCount.textContent = totalQty;

  const mobileBar = document.getElementById("mobileCartBar");
  const pBanner = document.getElementById("privacyBanner");
  const chatBtn = document.getElementById("chatLauncherBtn");
  const bttBtn = document.getElementById("backToTopBtn");
  if (mobileBar) {
    if (totalQty > 0) {
      mobileBar.classList.remove("hidden");
      document.getElementById("mobileCartQty").textContent = `${totalQty} món trong giỏ`;
      document.getElementById("mobileCartTotal").textContent = formatVND(grandTotal);
      pBanner?.classList.add("lift-above-cart");
      chatBtn?.classList.add("lift-above-cart");
      bttBtn?.classList.add("lift-above-cart");
    } else {
      mobileBar.classList.add("hidden");
      pBanner?.classList.remove("lift-above-cart");
      chatBtn?.classList.remove("lift-above-cart");
      bttBtn?.classList.remove("lift-above-cart");
    }
  }

  const subtotalEl = document.getElementById("subtotalText");
  if (!subtotalEl) return;

  const cartModalTitle = document.getElementById("cartModalTitle");
  if (cartModalTitle) cartModalTitle.textContent = totalQty > 0 ? `Giỏ hàng JoyBoy (${totalQty} món)` : "Giỏ hàng JoyBoy";

  const cartToolbar = document.getElementById("cartListToolbar");
  if (cartToolbar) cartToolbar.classList.toggle("hidden", cart.length === 0);

  // Sync activeVoucher UI across pages
  const voucherInput = document.getElementById("voucherInput");
  const voucherMsg = document.getElementById("voucherMsg");
  const removeVoucherBtn = document.getElementById("removeVoucherBtn");
  if (activeVoucher && voucherInput && voucherMsg && removeVoucherBtn) {
    voucherInput.value = activeVoucher.code;
    removeVoucherBtn.classList.remove("hidden");
    if (cart.length > 0 && subtotal < (activeVoucher.minOrder || 0)) {
      voucherMsg.style.color = "#d97706";
      voucherMsg.textContent = `Mã ${activeVoucher.code} đã lưu – cần mua thêm ${formatVND(activeVoucher.minOrder - subtotal)} để kích hoạt.`;
    } else {
      voucherMsg.style.color = "#16a34a";
      voucherMsg.textContent = `✓ Đang áp dụng mã ${activeVoucher.code}: ${activeVoucher.title}`;
    }
  } else if (removeVoucherBtn) {
    removeVoucherBtn.classList.add("hidden");
    if (voucherInput && voucherInput.value && !document.activeElement?.isSameNode(voucherInput)) {
      voucherInput.value = "";
    }
    if (voucherMsg && voucherMsg.textContent.startsWith("✓")) {
      voucherMsg.textContent = "";
    }
  }

  subtotalEl.textContent = formatVND(subtotal);
  document.getElementById("shippingText").textContent = shipping === 0 && totalQty > 0 ? "Miễn phí (0đ)" : formatVND(shipping);
  document.getElementById("grandTotalText").textContent = formatVND(grandTotal);

  const discountRow = document.getElementById("discountRow");
  if (discount > 0) {
    discountRow.classList.remove("hidden");
    document.getElementById("discountText").textContent = `-${formatVND(discount)}`;
  } else {
    discountRow.classList.add("hidden");
  }

  const freeshipBanner = document.getElementById("freeshipBanner");
  if (totalQty > 0) {
    freeshipBanner.classList.remove("hidden");
    if (subtotal >= FREESHIP_THRESHOLD || (activeVoucher && activeVoucher.type === "freeship")) {
      freeshipBanner.innerHTML = `Đơn hàng của bạn đã được <strong>Miễn phí giao hàng</strong> nội thành Nha Trang!`;
    } else {
      freeshipBanner.innerHTML = `Mua thêm <strong>${formatVND(FREESHIP_THRESHOLD - subtotal)}</strong> để được <strong>Miễn phí giao hàng</strong>!`;
    }
  } else {
    freeshipBanner.classList.add("hidden");
  }

  // Live Kitchen Open/Closed & Peak Hour Notice
  const kitchenNotice = document.getElementById("kitchenStatusNotice");
  if (kitchenNotice && totalQty > 0) {
    const now = new Date();
    const minsNow = now.getHours() * 60 + now.getMinutes();
    const isClosed = minsNow < 8 * 60 || minsNow > 22 * 60 + 30;
    const isPeak = (minsNow >= 11 * 60 + 30 && minsNow <= 13 * 60) || (minsNow >= 18 * 60 && minsNow <= 20 * 60);
    if (isClosed) {
      kitchenNotice.textContent = "Ngoài giờ mở cửa (08:00 – 22:30): Đơn hàng sẽ được lên lịch giao vào sáng mai.";
      kitchenNotice.classList.remove("hidden");
    } else if (isPeak) {
      kitchenNotice.textContent = "Khung giờ cao điểm ăn trưa/tối: Thời gian giao dự kiến có thể cộng thêm 5–10 phút.";
      kitchenNotice.classList.remove("hidden");
    } else {
      kitchenNotice.classList.add("hidden");
    }
  } else if (kitchenNotice) {
    kitchenNotice.classList.add("hidden");
  }

  // Cart Upsell / Cross-sell Strip ("Gọi thêm cho trọn vị")
  const upsellBox = document.getElementById("cartUpsellBox");
  if (upsellBox) {
    if (cart.length === 0) {
      upsellBox.classList.add("hidden");
    } else {
      const inCartIds = new Set(cart.map((c) => c.id));
      const candidates = ["sd1", "dr1", "dr2", "dr4", "sd2"]
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p) => p && !inCartIds.has(p.id))
        .slice(0, 3);
      if (candidates.length === 0) {
        upsellBox.classList.add("hidden");
      } else {
        upsellBox.classList.remove("hidden");
        upsellBox.innerHTML = `
          <div class="upsell-title">Gọi thêm cho trọn vị (Giao cùng đơn)</div>
          <div class="upsell-strip">
            ${candidates
              .map(
                (p) => `
              <div class="upsell-card">
                <img src="${p.img}" alt="${escapeHtml(p.name)}" onerror="this.src='logo-joyboy.jpg'" />
                <div class="upsell-card-info">
                  <div class="upsell-card-name" title="${escapeHtml(p.name)}">${escapeHtml(p.name)}</div>
                  <div class="upsell-card-price">${formatVND(p.price)}</div>
                </div>
                <button type="button" class="upsell-add-btn" onclick="quickAddToCart('${p.id}')" title="Thêm nhanh">+</button>
              </div>`
              )
              .join("")}
          </div>`;
      }
    }
  }

  const container = document.getElementById("cartItemsContainer");
  const checkoutForm = document.getElementById("checkoutForm");
  if (cart.length === 0) {
    container.innerHTML = `<p style="text-align:center;color:#64748b;padding:24px 0;">Giỏ hàng đang trống. Hãy chọn món ăn tại <a href="thuc-don.html" style="color:#e05a00;font-weight:700;text-decoration:underline;">Thực đơn JoyBoy</a> nhé!</p>`;
    checkoutForm.classList.add("hidden");
  } else {
    checkoutForm.classList.remove("hidden");
    container.innerHTML = cart
      .map(
        (item, idx) => `
        <div class="cart-item">
          <div>
            <div class="cart-item-title">${escapeHtml(item.name)}</div>
            <div class="cart-item-opts">${escapeHtml(item.optionsText || "Tiêu chuẩn")}</div>
            <div class="cart-item-price">${formatVND(item.price)}</div>
          </div>
          <div class="qty-control">
            <button type="button" class="qty-btn" data-cart-idx="${idx}" data-delta="-1">-</button>
            <strong>${item.qty}</strong>
            <button type="button" class="qty-btn" data-cart-idx="${idx}" data-delta="1">+</button>
          </div>
        </div>`
      )
      .join("");
  }
}

window.applyVoucherCode = function (code, openCartAfter = false) {
  if (!requireLogin("áp dụng mã giảm giá")) return;
  const normalized = code.trim().toUpperCase();
  const msg = document.getElementById("voucherMsg");
  const input = document.getElementById("voucherInput");
  if (input) input.value = normalized;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const found =
    VOUCHERS.find((v) => v.code === normalized) ||
    (normalized === "NTUSV" ? { code: "NTUSV", type: "percent", value: 15, minOrder: 0, title: "Giảm 15% sinh viên" } : null) ||
    (normalized === "JOYPOINT15K" ? { code: "JOYPOINT15K", type: "fixed", value: 15000, minOrder: 0, title: "Đổi điểm thưởng giảm 15.000đ" } : null);

  if (!found) {
    activeVoucher = null;
    localStorage.removeItem(userKey("voucher"));
    if (msg) {
      msg.style.color = "#dc2626";
      msg.textContent = "Mã không hợp lệ. Thử: JOYBOY15, COMBO20K, NTUSV hoặc FREESHIP.";
    }
  } else {
    activeVoucher = found;
    localStorage.setItem(userKey("voucher"), JSON.stringify(found));
    if (cart.length > 0 && subtotal < found.minOrder) {
      showToast(`Đã lưu mã ${found.code}! Mua thêm ${formatVND(found.minOrder - subtotal)} để kích hoạt.`);
    } else {
      showToast(cart.length > 0 ? `Đã áp dụng mã ${found.code} vào giỏ hàng!` : `Đã lưu mã ${found.code}! Hãy chọn món vào giỏ để giảm giá.`);
    }
  }
  updateCartUI();
  if (openCartAfter && cart.length > 0) {
    document.getElementById("cartModal").classList.remove("hidden");
  }
};

function loadSavedCustomerInfo() {
  const wardEl = document.getElementById("deliveryWard");
  const saved = currentUser || JSON.parse(localStorage.getItem("joyboy_customer") || "null");
  if (saved) {
    const n = document.getElementById("customerName");
    if (n) n.value = saved.name || "";
    const p = document.getElementById("customerPhone");
    if (p) p.value = saved.phone || "";
    const a = document.getElementById("customerAddress");
    if (a) a.value = saved.address || "";
    if (saved.wardIndex !== undefined && wardEl) wardEl.selectedIndex = saved.wardIndex;
  } else if (wardEl) {
    // Sync ward with currently selected store branch across pages
    const currentStore = STORES.find((s) => s.id === selectedStoreId);
    if (currentStore) wardEl.selectedIndex = currentStore.wardIndex;
  }
}

function updateAccountHeaderUI() {
  const btn = document.getElementById("openAccountBtn");
  if (!btn) return;
  if (currentUser) {
    const parts = currentUser.name.trim().split(/\s+/);
    const shortName = parts[parts.length - 1] || "Tài khoản";
    btn.classList.add("is-logged-in");
    btn.title = `Tài khoản: ${currentUser.name} (${currentUser.phone})`;
    btn.innerHTML = `<span class="account-online-dot"></span><i data-lucide="user"></i><span class="account-btn-text">${escapeHtml(shortName)}</span>`;
  } else {
    btn.classList.remove("is-logged-in");
    btn.title = "Đăng nhập / Đăng ký thành viên JoyBoy";
    btn.innerHTML = `<i data-lucide="user"></i><span class="account-btn-text">Đăng nhập</span>`;
  }
  refreshIcons();
}

window.openAccountModal = function (defaultTab = "login") {
  const modal = document.getElementById("accountModal");
  if (!modal) return;
  const authSec = document.getElementById("authSection");
  const profSec = document.getElementById("profileSection");
  const authFb = document.getElementById("authFeedback");
  const profFb = document.getElementById("profileFeedback");
  authFb?.classList.add("hidden");
  profFb?.classList.add("hidden");

  if (currentUser) {
    authSec?.classList.add("hidden");
    profSec?.classList.remove("hidden");
    const initials = currentUser.name
      .trim()
      .split(/\s+/)
      .slice(-2)
      .map((w) => w[0])
      .join("")
      .toUpperCase();
    document.getElementById("profileAvatar").textContent = initials || "JB";
    document.getElementById("profileNameText").textContent = currentUser.name;
    document.getElementById("profilePhoneText").textContent = currentUser.phone;
    const tier = joyPoints >= 80 ? "Hạng Vàng" : joyPoints >= 30 ? "Hạng Bạc" : "Thành viên Mới";
    document.getElementById("profileTierText").textContent = tier;
    document.getElementById("profilePtsText").textContent = `${joyPoints} điểm JoyPoints`;
    const pfc = document.getElementById("profFavCount");
    if (pfc) pfc.textContent = favorites.length;
    document.getElementById("profName").value = currentUser.name;
    document.getElementById("profAddress").value = currentUser.address || "";
  } else {
    authSec?.classList.remove("hidden");
    profSec?.classList.add("hidden");
    document.querySelectorAll(".auth-tab").forEach((t) => t.classList.toggle("active", t.dataset.authTab === defaultTab));
    document.getElementById("loginForm")?.classList.toggle("hidden", defaultTab !== "login");
    document.getElementById("registerForm")?.classList.toggle("hidden", defaultTab !== "register");
  }
  refreshIcons();
  modal.classList.remove("hidden");
};

function syncPaymentCardUI() {
  const checkedRadio = document.querySelector('input[name="paymentMethod"]:checked');
  document.querySelectorAll(".payment-card").forEach((card) => card.classList.remove("selected"));
  if (checkedRadio) checkedRadio.closest(".payment-card").classList.add("selected");
}

function openQrPaymentModal(order) {
  pendingOrder = order;
  const memo = `JOYBOY ${order.orderCode}`;
  currentQrUrl = `https://img.vietqr.io/image/${VIETQR_CONFIG.bankId}-${VIETQR_CONFIG.accountNo}-${VIETQR_CONFIG.template}.png?amount=${order.total}&addInfo=${encodeURIComponent(memo)}&accountName=${encodeURIComponent(VIETQR_CONFIG.accountName)}`;

  document.getElementById("vietQrImg").src = currentQrUrl;
  const bankNameEl = document.getElementById("qrBankName");
  if (bankNameEl) bankNameEl.textContent = VIETQR_CONFIG.bankName;
  const accNameEl = document.getElementById("qrAccountName");
  if (accNameEl) accNameEl.textContent = VIETQR_CONFIG.accountName;
  document.getElementById("qrAccountNo").textContent = VIETQR_CONFIG.accountNo;
  document.getElementById("qrAmountText").textContent = formatVND(order.total);
  document.getElementById("qrMemoText").textContent = memo;
  document.getElementById("confirmPaidBtn").disabled = false;
  document.getElementById("refreshQrBtn").classList.add("hidden");

  document.getElementById("cartModal").classList.add("hidden");
  document.getElementById("qrModal").classList.remove("hidden");
  startQrCountdown(600);
}

function startQrCountdown(seconds) {
  clearInterval(countdownTimer);
  let remaining = seconds;
  const el = document.getElementById("qrCountdown");
  const timerBox = el ? el.closest(".qr-timer") : null;
  const confirmBtn = document.getElementById("confirmPaidBtn");
  const refreshBtn = document.getElementById("refreshQrBtn");

  timerBox?.classList.remove("expired");

  function tick() {
    el.textContent = `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`;
    if (remaining <= 0) {
      clearInterval(countdownTimer);
      el.textContent = "Đã hết hạn";
      timerBox?.classList.add("expired");
      confirmBtn.disabled = true;
      refreshBtn.classList.remove("hidden");
    }
    remaining -= 1;
  }
  tick();
  countdownTimer = setInterval(tick, 1000);
}

function startLiveTrackingSimulation() {
  clearInterval(trackingTimer);
  const steps = document.querySelectorAll("#liveTrackingSteps .step");
  let current = 2;
  function applyStep(n) {
    steps.forEach((el) => {
      const idx = Number(el.dataset.step);
      el.classList.remove("done", "active");
      if (idx < n) el.classList.add("done");
      else if (idx === n) el.classList.add("active");
    });
  }
  applyStep(current);
  trackingTimer = setInterval(() => {
    if (current < 4) {
      current += 1;
      applyStep(current);
    } else clearInterval(trackingTimer);
  }, 5000);
}

function completeOrder(order, statusText) {
  order.status = statusText;
  const earnedPts = Math.max(1, Math.floor(order.total / 10000));
  order.earnedPoints = earnedPts;
  joyPoints += earnedPts;
  localStorage.setItem(userKey("points"), String(joyPoints));
  orders.unshift(order);
  localStorage.setItem(userKey("orders"), JSON.stringify(orders));
  cart = [];
  activeVoucher = null;
  localStorage.removeItem(userKey("voucher"));
  saveCart();
  updateBadges();

  document.getElementById("checkoutForm").reset();
  document.getElementById("voucherMsg").textContent = "";
  loadSavedCustomerInfo();
  syncPaymentCardUI();

  document.getElementById("cartModal").classList.add("hidden");
  document.getElementById("qrModal").classList.add("hidden");
  clearInterval(countdownTimer);

  document.getElementById("successOrderCode").textContent = `#${order.orderCode}`;
  document.getElementById("successOrderMeta").textContent = `${statusText} • ${order.deliveryTime}`;
  document.getElementById("successOrderDetails").innerHTML = `
    <div class="ereceipt-head">
      <div style="display:flex;align-items:center;gap:8px;">
        <img src="logo-joyboy.jpg" alt="JoyBoy" style="width:34px;height:34px;border-radius:50%;border:1.5px solid var(--brand);" />
        <div>
          <strong style="font-size:13.5px;color:var(--navy);display:block;">BIÊN LAI ĐIỆN TỬ JOYBOY NHA TRANG</strong>
          <small style="font-size:11px;color:var(--muted);">Chủ cơ sở: Nguyễn Văn Tĩnh • Hotline: 0905 123 456</small>
        </div>
      </div>
      <span class="ereceipt-stamp ${order.paymentMethod === "QR" ? "is-qr" : "is-cod"}">${order.paymentMethod === "QR" ? "ĐÃ ĐỐI SOÁT VIETQR" : "XÁC NHẬN COD"}</span>
    </div>
    <div class="summary-row"><span>Chi nhánh phục vụ</span><strong>${escapeHtml(order.storeName)}</strong></div>
    <div class="summary-row"><span>Người nhận</span><strong>${escapeHtml(order.customerName)} (${escapeHtml(order.customerPhone)})</strong></div>
    <div class="summary-row"><span>Địa chỉ</span><strong>${escapeHtml(order.address)}</strong></div>
    <div class="order-items-mini" style="margin:8px 0;">
      <strong>Chi tiết món đã đặt:</strong><br/>
      ${(order.items || []).map((it) => `• ${it.qty}x ${escapeHtml(it.name)} (${escapeHtml(it.optionsText || "Tiêu chuẩn")}) – ${formatVND(it.price * it.qty)}`).join("<br/>")}
    </div>
    ${order.noCutlery ? `<div class="summary-row"><span>Dụng cụ ăn uống</span><strong style="color:#16a34a;">Không lấy đồ nhựa (Sống xanh)</strong></div>` : ""}
    ${order.bankRef ? `<div class="summary-row"><span>Mã đối soát VietQR (VietinBank)</span><strong>${escapeHtml(order.bankRef)}</strong></div>` : ""}
    <div class="summary-row"><span>Tích điểm JoyPoints</span><strong style="color:#d97706;">+${order.earnedPoints || 1} điểm (Tổng: ${joyPoints} điểm)</strong></div>
    <div class="summary-row total"><span>Tổng cộng</span><span>${formatVND(order.total)}</span></div>`;
  document.getElementById("successModal").classList.remove("hidden");
  startLiveTrackingSimulation();
}

function renderOrdersHistory() {
  const container = document.getElementById("ordersListContainer");
  const searchEl = document.getElementById("orderSearchInput");
  const kw = searchEl ? searchEl.value.trim().toLowerCase().replace("#", "") : "";

  if (orders.length === 0) {
    container.innerHTML = `<p style="text-align:center;color:#64748b;padding:24px 0;">Bạn chưa có đơn hàng nào.</p>`;
    return;
  }

  const filteredOrders = orders.filter(
    (o) =>
      !kw ||
      o.orderCode.toLowerCase().includes(kw) ||
      (o.customerPhone && o.customerPhone.includes(kw)) ||
      (o.customerName && o.customerName.toLowerCase().includes(kw))
  );

  if (filteredOrders.length === 0) {
    container.innerHTML = `<p style="text-align:center;color:#64748b;padding:20px 0;">Không tìm thấy đơn hàng khớp với "${escapeHtml(kw)}".</p>`;
    return;
  }

  container.innerHTML = filteredOrders
    .map((o) => {
      const realIdx = orders.indexOf(o);
      return `
      <div class="order-history-card">
        <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
          <strong>#${escapeHtml(o.orderCode)}</strong>
          <span class="order-status">${escapeHtml(o.status)}</span>
        </div>
        <div>Khách hàng: ${escapeHtml(o.customerName)} – ${escapeHtml(o.customerPhone)}</div>
        <div>Giao tới: ${escapeHtml(o.address)} (${escapeHtml(o.deliveryTime || "Giao ngay")})</div>
        <div class="order-items-mini">
          ${(o.items || []).map((it) => `• ${it.qty}x ${escapeHtml(it.name)} (${escapeHtml(it.optionsText || "Tiêu chuẩn")})`).join("<br/>")}
        </div>
        <div>Thanh toán: <strong>${o.paymentMethod === "QR" ? "QR Code (VietQR)" : "Tiền mặt (COD)"}</strong>${o.bankRef ? ` • Mã GD: <strong>${escapeHtml(o.bankRef)}</strong>` : ""} • Tổng: <strong style="color:#ea580c;">${formatVND(o.total)}</strong></div>
        ${o.noCutlery ? `<div style="color:#16a34a;font-size:12px;font-weight:600;">✓ Không lấy dụng cụ nhựa dùng 1 lần</div>` : ""}
        <div style="color:#64748b;font-size:12px;margin-top:4px;">Thời gian đặt: ${escapeHtml(o.createdAt)}</div>
        <div class="order-card-actions">
          <button type="button" class="btn btn-primary btn-sm" onclick="reorderFromHistory(${realIdx})"><i data-lucide="rotate-ccw" class="icon-sm"></i> Đặt lại</button>
          <button type="button" class="btn btn-outline btn-sm" onclick="openQuickReviewForOrder(${realIdx})"><i data-lucide="star" class="icon-sm"></i> Đánh giá</button>
          ${!String(o.status).includes("Đã hủy") ? `<button type="button" class="btn btn-outline btn-sm btn-cancel-order" onclick="cancelOrderFromHistory(${realIdx})">Hủy đơn</button>` : ""}
        </div>
      </div>`;
    })
    .join("");
  refreshIcons();
}

window.reorderFromHistory = function (idx) {
  const o = orders[idx];
  if (!o || !o.items) return;
  cart = o.items.map((it) => ({ ...it }));
  saveCart();
  document.getElementById("ordersModal").classList.add("hidden");
  document.getElementById("cartModal").classList.remove("hidden");
  showToast(`Đã nạp lại đơn #${o.orderCode} vào giỏ!`);
};

window.cancelOrderFromHistory = function (idx) {
  const o = orders[idx];
  if (!o) return;
  o.status = "Đã hủy bởi khách hàng";
  localStorage.setItem(userKey("orders"), JSON.stringify(orders));
  renderOrdersHistory();
  showToast(`Đã hủy đơn hàng #${o.orderCode}`);
};

window.openQuickReviewForOrder = function (idx) {
  const o = orders[idx];
  if (!o) return;
  const dishNames = (o.items || []).map((i) => i.name).slice(0, 2).join(", ");
  document.getElementById("qrvName").value = o.customerName || "";
  document.getElementById("qrvDish").value = dishNames || "Đơn #" + o.orderCode;
  document.getElementById("qrvComment").value = "";
  document.getElementById("ordersModal").classList.add("hidden");
  document.getElementById("quickReviewModal").classList.remove("hidden");
};

function renderReviews() {
  const list = document.getElementById("reviewsList");
  if (!list) return;
  const avg = (reviews.reduce((s, r) => s + Number(r.stars), 0) / reviews.length).toFixed(1);
  document.getElementById("avgRatingText").textContent = avg;
  document.getElementById("totalReviewsText").textContent = `Dựa trên ${reviews.length} đánh giá mới nhất tại TP. Nha Trang`;

  const filtered = reviews.filter((r) => {
    const s = Number(r.stars);
    if (currentReviewFilter === "5") return s === 5;
    if (currentReviewFilter === "4") return s === 4;
    if (currentReviewFilter === "low") return s <= 3;
    return true;
  });

  if (filtered.length === 0) {
    list.innerHTML = `<div class="review-card"><p style="color:var(--muted);text-align:center;">Chưa có đánh giá nào ở mức sao này.</p></div>`;
    return;
  }

  list.innerHTML = filtered
    .slice(0, 6)
    .map(
      (r) => `
      <div class="review-card">
        <div class="review-top">
          <strong>${escapeHtml(r.name)}</strong>
          <span class="stars-gold">${"★".repeat(Number(r.stars))}${"☆".repeat(5 - Number(r.stars))}</span>
        </div>
        ${r.dish ? `<div class="review-dish">Đã đặt: ${escapeHtml(r.dish)}</div>` : ""}
        <p>${escapeHtml(r.comment)}</p>
      </div>`
    )
    .join("");
}

function bindSharedEvents() {
  function closeModalById(id) {
    document.getElementById(id).classList.add("hidden");
    if (id === "qrModal") {
      clearInterval(countdownTimer);
      clearTimeout(qrVerifyTimer);
      document.getElementById("qrVerifyingBox")?.classList.add("hidden");
      const paidBtn = document.getElementById("confirmPaidBtn");
      if (paidBtn) paidBtn.disabled = false;
      if (pendingOrder) showToast("Chưa hoàn tất thanh toán QR – mở Giỏ hàng để tạo lại.");
    }
    if (id === "successModal") clearInterval(trackingTimer);
  }
  window.closeModalById = closeModalById;

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openGlobalSearchModal();
    }
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-overlay:not(.hidden)").forEach((m) => closeModalById(m.id));
      document.getElementById("chatWidget")?.classList.add("hidden");
    }
  });

  // Global Search Modal (Header + Ctrl+K)
  function renderGlobalSearchResults(rawKw) {
    const resEl = document.getElementById("globalSearchResults");
    const clearBtn = document.getElementById("clearGlobalSearchBtn");
    const recentWrap = document.getElementById("recentSearchesWrap");
    if (!resEl) return;
    const kw = normalizeVi(rawKw);
    clearBtn?.classList.toggle("hidden", !kw);

    if (recentWrap) {
      if (!kw && recentSearches.length > 0) {
        recentWrap.classList.remove("hidden");
        recentWrap.innerHTML = `<small style="color:var(--muted);">Tìm kiếm gần đây:</small>
          <div class="quick-vouchers" style="margin-top:4px;">${recentSearches
            .slice(0, 5)
            .map((s) => `<button type="button" class="qv-chip" data-sq="${escapeHtml(s)}">${escapeHtml(s)}</button>`)
            .join("")}</div>`;
      } else {
        recentWrap.classList.add("hidden");
      }
    }

    let matches = PRODUCTS;
    if (kw) {
      matches = PRODUCTS.filter(
        (p) =>
          normalizeVi(p.name).includes(kw) ||
          normalizeVi(p.desc).includes(kw) ||
          (p.audBadges || []).some((b) => normalizeVi(b).includes(kw))
      );
    } else {
      matches = [...PRODUCTS].sort((a, b) => b.sold - a.sold).slice(0, 6);
    }

    if (matches.length === 0) {
      resEl.innerHTML = `<p style="text-align:center;color:var(--muted);padding:20px 0;">Không tìm thấy món phù hợp với "${escapeHtml(rawKw)}". Thử từ khóa khác nhé!</p>`;
      return;
    }

    resEl.innerHTML = matches
      .slice(0, 10)
      .map(
        (p) => `
      <div class="chat-dish-card" style="padding:8px 10px;">
        <img src="${p.img}" alt="${escapeHtml(p.name)}" onerror="this.src='logo-joyboy.jpg'" style="width:48px;height:48px;cursor:pointer;" onclick="closeModalById('globalSearchModal'); openProductModal('${p.id}')" />
        <div class="chat-dish-info" style="cursor:pointer;" onclick="closeModalById('globalSearchModal'); openProductModal('${p.id}')">
          <div class="chat-dish-name" style="font-size:13.5px;">${escapeHtml(p.name)}</div>
          <div style="font-size:11.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(p.desc)}</div>
          <div class="chat-dish-price" style="font-size:13px;">${formatVND(p.price)}</div>
        </div>
        <button type="button" class="add-btn" onclick="quickAddToCart('${p.id}')">+ Thêm</button>
      </div>`
      )
      .join("");
  }

  function openGlobalSearchModal() {
    const modal = document.getElementById("globalSearchModal");
    const inp = document.getElementById("globalSearchInput");
    if (!modal) return;
    modal.classList.remove("hidden");
    renderGlobalSearchResults(inp?.value || "");
    setTimeout(() => inp?.focus(), 60);
  }

  document.getElementById("openSearchBtn")?.addEventListener("click", openGlobalSearchModal);
  document.getElementById("globalSearchInput")?.addEventListener("input", (e) => {
    renderGlobalSearchResults(e.target.value);
  });
  document.getElementById("globalSearchInput")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const val = e.target.value.trim();
      if (val && !recentSearches.includes(val)) {
        recentSearches.unshift(val);
        recentSearches = recentSearches.slice(0, 6);
        localStorage.setItem("joyboy_recent_searches", JSON.stringify(recentSearches));
      }
    }
  });
  document.getElementById("clearGlobalSearchBtn")?.addEventListener("click", () => {
    const inp = document.getElementById("globalSearchInput");
    if (inp) {
      inp.value = "";
      renderGlobalSearchResults("");
      inp.focus();
    }
  });
  document.getElementById("globalSearchModal")?.addEventListener("click", (e) => {
    const tagBtn = e.target.closest("[data-sq]");
    if (!tagBtn) return;
    const inp = document.getElementById("globalSearchInput");
    if (inp) {
      inp.value = tagBtn.dataset.sq;
      renderGlobalSearchResults(inp.value);
    }
  });

  // Account Modal Events (Login / Register / Profile)
  document.getElementById("openAccountBtn")?.addEventListener("click", () => openAccountModal("login"));
  document.getElementById("profileOpenPointsBtn")?.addEventListener("click", () => {
    closeModalById("accountModal");
    openPointsModal();
  });
  document.getElementById("profileOpenFavBtn")?.addEventListener("click", () => {
    closeModalById("accountModal");
    openFavoritesModal();
  });
  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.authTab;
      document.querySelectorAll(".auth-tab").forEach((t) => t.classList.toggle("active", t === tab));
      document.getElementById("loginForm")?.classList.toggle("hidden", target !== "login");
      document.getElementById("registerForm")?.classList.toggle("hidden", target !== "register");
      document.getElementById("authFeedback")?.classList.add("hidden");
    });
  });

  function showAuthMsg(text, isErr = true) {
    const fb = document.getElementById("authFeedback");
    if (!fb) return;
    fb.style.background = isErr ? "#fee2e2" : "#dcfce7";
    fb.style.color = isErr ? "#b91c1c" : "#166534";
    fb.textContent = text;
    fb.classList.remove("hidden");
  }

  document.getElementById("demoLoginBtn")?.addEventListener("click", () => {
    let demo = usersDb.find((u) => u.phone === "0912345678");
    if (!demo) {
      demo = {
        name: "Nguyễn Văn Tĩnh",
        phone: "0912345678",
        address: "02 Nguyễn Đình Chiểu, KTX ĐH Nha Trang",
        wardIndex: 0,
        pass: "123456"
      };
      usersDb.push(demo);
      localStorage.setItem("joyboy_users", JSON.stringify(usersDb));
    }
    currentUser = { ...demo };
    localStorage.setItem("joyboy_current_user", JSON.stringify(currentUser));
    loadUserScopedState();
    updateAccountHeaderUI();
    loadSavedCustomerInfo();
    updateCartUI();
    updateBadges();
    renderAllProductGrids();
    closeModalById("accountModal");
    showToast(`Chào mừng ${currentUser.name} đã đăng nhập!`);
  });

  document.getElementById("loginForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const rawPhone = document.getElementById("loginPhone").value.replace(/\s+/g, "");
    const pass = document.getElementById("loginPass").value;
    const found = usersDb.find((u) => u.phone === rawPhone && u.pass === pass);
    if (!found) {
      showAuthMsg("Số điện thoại hoặc mật khẩu chưa đúng. Bạn có thể bấm 'Dùng nhanh tài khoản Demo' để thử ngay!");
      return;
    }
    currentUser = { ...found };
    localStorage.setItem("joyboy_current_user", JSON.stringify(currentUser));
    loadUserScopedState();
    updateAccountHeaderUI();
    loadSavedCustomerInfo();
    updateCartUI();
    updateBadges();
    renderAllProductGrids();
    e.target.reset();
    closeModalById("accountModal");
    showToast(`Đăng nhập thành công! Xin chào ${currentUser.name}`);
  });

  document.getElementById("registerForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("regName").value.trim();
    const rawPhone = document.getElementById("regPhone").value.replace(/\s+/g, "");
    const address = document.getElementById("regAddress").value.trim();
    const pass = document.getElementById("regPass").value;
    if (!name || !address) {
      showAuthMsg("Vui lòng nhập đầy đủ họ tên và địa chỉ giao hàng mặc định.");
      return;
    }
    if (!/^(0[35789])[0-9]{8}$/.test(rawPhone)) {
      showAuthMsg("Vui lòng nhập đúng số điện thoại Việt Nam (10 số, đầu 03/05/07/08/09).");
      return;
    }
    if (pass.length < 6) {
      showAuthMsg("Mật khẩu cần tối thiểu 6 ký tự để bảo mật tài khoản.");
      return;
    }
    if (usersDb.some((u) => u.phone === rawPhone)) {
      showAuthMsg("Số điện thoại này đã được đăng ký. Vui lòng chuyển sang tab Đăng nhập!");
      return;
    }
    const newUser = { name, phone: rawPhone, address, wardIndex: 0, pass };
    usersDb.push(newUser);
    localStorage.setItem("joyboy_users", JSON.stringify(usersDb));
    currentUser = { ...newUser };
    localStorage.setItem("joyboy_current_user", JSON.stringify(currentUser));
    // Tài khoản mới khởi tạo sạch: 0 giỏ hàng, 0 yêu thích, 0 đơn hàng, +20 điểm chào mừng
    cart = [];
    orders = [];
    favorites = [];
    joyPoints = 20;
    localStorage.setItem(userKey("cart"), "[]");
    localStorage.setItem(userKey("orders"), "[]");
    localStorage.setItem(userKey("favs"), "[]");
    localStorage.setItem(userKey("points"), "20");
    updateCartUI();
    updateBadges();
    renderAllProductGrids();
    updateAccountHeaderUI();
    loadSavedCustomerInfo();
    e.target.reset();
    closeModalById("accountModal");
    showToast(`Đăng ký thành công! Tặng ${name} +20 điểm JoyPoints chào mừng.`);
  });

  document.getElementById("profileUpdateForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!currentUser) return;
    currentUser.name = document.getElementById("profName").value.trim();
    currentUser.address = document.getElementById("profAddress").value.trim();
    usersDb = usersDb.map((u) => (u.phone === currentUser.phone ? { ...u, name: currentUser.name, address: currentUser.address } : u));
    localStorage.setItem("joyboy_users", JSON.stringify(usersDb));
    localStorage.setItem("joyboy_current_user", JSON.stringify(currentUser));
    updateAccountHeaderUI();
    loadSavedCustomerInfo();
    document.getElementById("profileNameText").textContent = currentUser.name;
    const newInitials = currentUser.name.trim().split(/\s+/).slice(-2).map((w) => w[0]).join("").toUpperCase();
    document.getElementById("profileAvatar").textContent = newInitials || "JB";
    const fb = document.getElementById("profileFeedback");
    if (fb) {
      fb.style.background = "#dcfce7";
      fb.style.color = "#166534";
      fb.textContent = "✓ Đã cập nhật hồ sơ thành viên & đồng bộ vào Giỏ hàng.";
      fb.classList.remove("hidden");
    }
  });

  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    currentUser = null;
    localStorage.removeItem("joyboy_current_user");
    loadUserScopedState();
    const n = document.getElementById("customerName");
    const p = document.getElementById("customerPhone");
    const a = document.getElementById("customerAddress");
    if (n) n.value = "";
    if (p) p.value = "";
    if (a) a.value = "";
    loadSavedCustomerInfo();
    updateAccountHeaderUI();
    updateCartUI();
    updateBadges();
    renderAllProductGrids();
    closeModalById("accountModal");
    showToast("Bạn đã đăng xuất tài khoản JoyBoy.");
  });

  document.getElementById("deleteAccountBtn")?.addEventListener("click", () => {
    if (!currentUser) return;
    const delPhone = currentUser.phone;
    usersDb = usersDb.filter((u) => u.phone !== delPhone);
    localStorage.setItem("joyboy_users", JSON.stringify(usersDb));
    localStorage.removeItem(`joyboy_cart_${delPhone}`);
    localStorage.removeItem(`joyboy_orders_${delPhone}`);
    localStorage.removeItem(`joyboy_favs_${delPhone}`);
    localStorage.removeItem(`joyboy_points_${delPhone}`);
    localStorage.removeItem(`joyboy_voucher_${delPhone}`);
    currentUser = null;
    localStorage.removeItem("joyboy_current_user");
    localStorage.removeItem("joyboy_customer");
    loadUserScopedState();
    const n = document.getElementById("customerName");
    const p = document.getElementById("customerPhone");
    const a = document.getElementById("customerAddress");
    if (n) n.value = "";
    if (p) p.value = "";
    if (a) a.value = "";
    updateAccountHeaderUI();
    updateCartUI();
    updateBadges();
    renderAllProductGrids();
    closeModalById("accountModal");
    showToast("Đã xóa vĩnh viễn tài khoản & toàn bộ dữ liệu liên quan của bạn.");
  });

  // JoyPoints Modal
  function openPointsModal() {
    if (!requireLogin("xem và đổi điểm thưởng JoyPoints")) return;
    const modal = document.getElementById("pointsModal");
    if (!modal) return;
    document.getElementById("pointsBalanceBig").textContent = `${joyPoints} điểm`;
    const btn = document.getElementById("redeemPointsBtn");
    if (btn) btn.disabled = joyPoints < 20;
    document.getElementById("pointsFeedback")?.classList.add("hidden");
    modal.classList.remove("hidden");
  }
  document.getElementById("openPointsBtn")?.addEventListener("click", openPointsModal);
  document.getElementById("redeemPointsBtn")?.addEventListener("click", () => {
    const fb = document.getElementById("pointsFeedback");
    if (joyPoints < 20) {
      showToast("Bạn cần đủ 20 điểm JoyPoints để đổi mã giảm 15.000đ!");
      return;
    }
    joyPoints -= 20;
    localStorage.setItem(userKey("points"), String(joyPoints));
    updateBadges();
    document.getElementById("pointsBalanceBig").textContent = `${joyPoints} điểm`;
    document.getElementById("redeemPointsBtn").disabled = joyPoints < 20;
    applyVoucherCode("JOYPOINT15K", false);
    if (fb) {
      fb.textContent = "✓ Đổi thành công! Mã JOYPOINT15K (-15.000đ) đã được tự động áp vào giỏ hàng của bạn.";
      fb.classList.remove("hidden");
    }
  });

  // Smart Ward Branch Finder & Confirm Button inside Store Modal
  document.getElementById("wardFinderSelect")?.addEventListener("change", (e) => {
    if (e.target.value) {
      draftStoreId = e.target.value;
      renderModalStoreCards();
    }
  });
  document.getElementById("confirmStoreBtn")?.addEventListener("click", () => {
    chooseStore(draftStoreId);
  });

  // Quick Review from Order History
  document.getElementById("quickReviewForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("qrvName").value.trim();
    const stars = Number(document.getElementById("qrvStars").value);
    const dish = document.getElementById("qrvDish").value.trim();
    const comment = document.getElementById("qrvComment").value.trim();
    if (!name || !comment) return;
    reviews.unshift({ name, stars, dish, comment });
    localStorage.setItem("joyboy_reviews", JSON.stringify(reviews));
    renderReviews();
    closeModalById("quickReviewModal");
    showToast("Cảm ơn bạn đã đánh giá đơn hàng! Nhận xét đã được ghi nhận.");
  });

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => closeModalById(btn.dataset.close));
  });
  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeModalById(overlay.id);
    });
  });

  // Privacy consent banner on first visit
  const pBanner = document.getElementById("privacyBanner");
  const pAcceptBtn = document.getElementById("acceptPrivacyBannerBtn");
  if (pBanner && !localStorage.getItem("joyboy_privacy_ack")) {
    pBanner.classList.remove("hidden");
  }
  pAcceptBtn?.addEventListener("click", () => {
    localStorage.setItem("joyboy_privacy_ack", "1");
    pBanner.classList.add("hidden");
    showToast("Cảm ơn bạn đã xác nhận chính sách bảo mật!");
  });

  // Back to Top floating button
  const bttBtn = document.getElementById("backToTopBtn");
  if (bttBtn) {
    window.addEventListener("scroll", () => {
      bttBtn.classList.toggle("hidden", window.scrollY < 400);
    });
    bttBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  document.getElementById("openStoreBtn")?.addEventListener("click", openStoreModal);
  document.getElementById("mobileStoreBtn")?.addEventListener("click", openStoreModal);
  document.getElementById("openFavBtn")?.addEventListener("click", openFavoritesModal);

  const openCart = () => {
    if (!requireLogin("mở giỏ hàng và đặt món")) return;
    updateCartUI();
    document.getElementById("cartModal").classList.remove("hidden");
  };
  document.getElementById("openCartBtn")?.addEventListener("click", openCart);
  document.getElementById("mobileCheckoutBtn")?.addEventListener("click", openCart);

  const openOrders = (e) => {
    if (e) e.preventDefault();
    if (!requireLogin("tra cứu lịch sử đơn hàng")) return;
    renderOrdersHistory();
    document.getElementById("ordersModal").classList.remove("hidden");
  };
  document.getElementById("openOrdersBtn")?.addEventListener("click", openOrders);
  document.getElementById("footerOrdersLink")?.addEventListener("click", openOrders);
  document.getElementById("orderSearchInput")?.addEventListener("input", renderOrdersHistory);

  document.getElementById("printReceiptBtn")?.addEventListener("click", () => {
    document.body.classList.add("printing-receipt");
    window.print();
    setTimeout(() => document.body.classList.remove("printing-receipt"), 500);
  });

  // Product modal qty & add
  document.getElementById("pmQtyMinus")?.addEventListener("click", () => {
    if (modalQty > 1) {
      modalQty -= 1;
      document.getElementById("pmQtyVal").textContent = modalQty;
      updateProductModalPrice();
    }
  });
  document.getElementById("pmQtyPlus")?.addEventListener("click", () => {
    modalQty += 1;
    document.getElementById("pmQtyVal").textContent = modalQty;
    updateProductModalPrice();
  });
  document.getElementById("pmAddBtn")?.addEventListener("click", () => {
    if (!requireLogin("thêm món vào giỏ hàng")) {
      document.getElementById("productModal")?.classList.add("hidden");
      return;
    }
    if (!activeProductForModal) return;
    const { unitPrice, optionsText } = getProductModalSelection();
    const cartKey = `${activeProductForModal.id}__${optionsText}`;
    const existing = cart.find((c) => c.cartKey === cartKey);
    if (existing) existing.qty += modalQty;
    else cart.push({ cartKey, id: activeProductForModal.id, name: activeProductForModal.name, optionsText, price: unitPrice, qty: modalQty });
    saveCart();
    document.getElementById("productModal").classList.add("hidden");
    showToast(`Đã thêm ${modalQty}x "${activeProductForModal.name}" vào giỏ!`);
  });

  // Cart qty delegation
  document.getElementById("cartItemsContainer")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cart-idx]");
    if (!btn) return;
    const idx = Number(btn.dataset.cartIdx);
    const delta = Number(btn.dataset.delta);
    if (!cart[idx]) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    saveCart();
  });

  document.querySelectorAll(".qv-chip").forEach((chip) => {
    chip.addEventListener("click", () => applyVoucherCode(chip.dataset.code, false));
  });
  document.getElementById("applyVoucherBtn")?.addEventListener("click", () => {
    applyVoucherCode(document.getElementById("voucherInput").value, false);
  });
  document.getElementById("removeVoucherBtn")?.addEventListener("click", () => {
    activeVoucher = null;
    localStorage.removeItem(userKey("voucher"));
    document.getElementById("voucherInput").value = "";
    document.getElementById("voucherMsg").textContent = "";
    updateCartUI();
    showToast("Đã gỡ mã ưu đãi");
  });
  document.getElementById("clearCartBtn")?.addEventListener("click", () => {
    cart = [];
    saveCart();
    showToast("Đã xóa toàn bộ món trong giỏ hàng");
  });
  document.getElementById("deliveryWard")?.addEventListener("change", updateCartUI);
  document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
    radio.addEventListener("change", syncPaymentCardUI);
  });

  document.getElementById("checkoutForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const name = document.getElementById("customerName").value.trim();
    const rawPhone = document.getElementById("customerPhone").value.replace(/\s+/g, "");
    const address = document.getElementById("customerAddress").value.trim();
    const privacyChecked = document.getElementById("privacyCheck").checked;
    const rememberChecked = document.getElementById("rememberInfoCheck").checked;
    const phoneError = document.getElementById("phoneError");

    if (!name || !address) {
      showAuthMsg("Vui lòng nhập đầy đủ họ tên và địa chỉ giao hàng mặc định.");
      return;
    }
    if (!/^(0[35789])[0-9]{8}$/.test(rawPhone)) {
      phoneError.classList.remove("hidden");
      document.getElementById("customerPhone").focus();
      return;
    } else phoneError.classList.add("hidden");

    if (!name || !address) {
      showToast("Vui lòng nhập đầy đủ họ tên và địa chỉ giao hàng!");
      return;
    }
    if (!privacyChecked) {
      showToast("Vui lòng đồng ý với Chính sách bảo mật thông tin!");
      return;
    }

    if (rememberChecked) {
      localStorage.setItem(
        "joyboy_customer",
        JSON.stringify({ name, phone: rawPhone, address, wardIndex: document.getElementById("deliveryWard").selectedIndex })
      );
    } else localStorage.removeItem("joyboy_customer");

    const { grandTotal } = calculateTotals();
    const wardText = document.getElementById("deliveryWard").selectedOptions[0].text.split("(")[0].trim();
    const deliveryTime = document.getElementById("deliveryTime").value;
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
    const currentStore = STORES.find((s) => s.id === selectedStoreId) || STORES[0];

    const order = {
      orderCode: "JB" + Math.floor(100000 + Math.random() * 900000),
      storeName: currentStore.mobileName,
      customerName: name,
      customerPhone: rawPhone,
      address: `${address}, ${wardText}`,
      deliveryTime,
      noCutlery: document.getElementById("noCutleryCheck")?.checked || false,
      note: document.getElementById("orderNote").value.trim(),
      items: [...cart],
      total: grandTotal,
      paymentMethod,
      createdAt: new Date().toLocaleString("vi-VN")
    };

    if (paymentMethod === "QR") openQrPaymentModal(order);
    else completeOrder(order, "Đang chuẩn bị món (COD)");
  });

  document.getElementById("refreshQrBtn")?.addEventListener("click", () => {
    if (!pendingOrder) return;
    pendingOrder.orderCode = "JB" + Math.floor(100000 + Math.random() * 900000);
    openQrPaymentModal(pendingOrder);
    showToast("Đã tạo mã QR mới!");
  });

  document.getElementById("downloadQrBtn")?.addEventListener("click", async () => {
    const imgSrc = document.getElementById("vietQrImg")?.src || currentQrUrl;
    if (!imgSrc) return;
    try {
      const res = await fetch(imgSrc);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `VietQR-${pendingOrder ? pendingOrder.orderCode : "JoyBoy"}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast("Đã tải ảnh mã QR về máy!");
    } catch {
      window.open(imgSrc, "_blank");
    }
  });

  document.getElementById("confirmPaidBtn")?.addEventListener("click", () => {
    if (!pendingOrder) return;
    const btn = document.getElementById("confirmPaidBtn");
    const verifyBox = document.getElementById("qrVerifyingBox");
    btn.disabled = true;
    verifyBox?.classList.remove("hidden");

    clearTimeout(qrVerifyTimer);
    qrVerifyTimer = setTimeout(() => {
      verifyBox?.classList.add("hidden");
      btn.disabled = false;
      if (pendingOrder) {
        pendingOrder.bankRef = "FT26" + Math.floor(10000000 + Math.random() * 90000000);
        completeOrder(pendingOrder, "Đã thanh toán QR • Đang chuẩn bị");
        pendingOrder = null;
      }
    }, 1400);
  });

  document.getElementById("copyAccBtn")?.addEventListener("click", () => {
    navigator.clipboard?.writeText(VIETQR_CONFIG.accountNo);
    showToast("Đã sao chép số tài khoản!");
  });
  document.getElementById("copyMemoBtn")?.addEventListener("click", () => {
    navigator.clipboard?.writeText(document.getElementById("qrMemoText").textContent);
    showToast("Đã sao chép nội dung chuyển khoản!");
  });
}

function bindPageSpecificFeatures() {
  // Hero slider (index.html)
  const slides = document.querySelectorAll(".hero-slide");
  if (slides.length > 0) {
    let currentSlide = 0;
    const dots = document.querySelectorAll(".slider-dot");
    const showSlide = (i) => {
      currentSlide = (i + slides.length) % slides.length;
      slides.forEach((s, idx) => s.classList.toggle("active", idx === currentSlide));
      dots.forEach((d, idx) => d.classList.toggle("active", idx === currentSlide));
    };
    dots.forEach((d) => d.addEventListener("click", () => showSlide(Number(d.dataset.slide))));
    setInterval(() => showSlide(currentSlide + 1), 6500);
  }

  // Menu filters & URL ?cat= param (thuc-don.html)
  const catTabs = document.getElementById("categoryTabs");
  if (catTabs) {
    const urlCat = new URLSearchParams(window.location.search).get("cat");
    if (urlCat) {
      currentCategory = urlCat;
      document.querySelectorAll(".cat-card").forEach((b) => b.classList.toggle("active", b.dataset.category === urlCat));
    }
    catTabs.addEventListener("click", (e) => {
      const card = e.target.closest(".cat-card");
      if (!card) return;
      document.querySelectorAll(".cat-card").forEach((b) => b.classList.remove("active"));
      card.classList.add("active");
      currentCategory = card.dataset.category;
      renderAllProductGrids();
    });
  }

  // Audience filter pills (thuc-don.html)
  const audTabs = document.getElementById("audienceTabs");
  if (audTabs) {
    const urlAud = new URLSearchParams(window.location.search).get("aud");
    if (urlAud) {
      currentAudience = urlAud;
      document.querySelectorAll(".aud-pill").forEach((b) => b.classList.toggle("active", b.dataset.audience === urlAud));
    }
    audTabs.addEventListener("click", (e) => {
      const pill = e.target.closest(".aud-pill");
      if (!pill) return;
      document.querySelectorAll(".aud-pill").forEach((b) => b.classList.remove("active"));
      pill.classList.add("active");
      currentAudience = pill.dataset.audience;
      renderAllProductGrids();
    });
  }

  window.resetMenuFilters = function () {
    const s = document.getElementById("searchInput");
    if (s) s.value = "";
    currentCategory = "all";
    currentAudience = "all";
    document.querySelectorAll(".cat-card").forEach((b) => b.classList.toggle("active", b.dataset.category === "all"));
    document.querySelectorAll(".aud-pill").forEach((b) => b.classList.toggle("active", b.dataset.audience === "all"));
    renderAllProductGrids();
  };

  document.getElementById("resetFiltersInlineBtn")?.addEventListener("click", window.resetMenuFilters);

  document.getElementById("searchInput")?.addEventListener("input", (e) => {
    if (e.target.value.trim().length > 0) {
      if (currentCategory !== "all") {
        currentCategory = "all";
        document.querySelectorAll(".cat-card").forEach((b) => b.classList.toggle("active", b.dataset.category === "all"));
      }
      if (currentAudience !== "all") {
        currentAudience = "all";
        document.querySelectorAll(".aud-pill").forEach((b) => b.classList.toggle("active", b.dataset.audience === "all"));
      }
    }
    renderAllProductGrids();
  });
  document.getElementById("sortSelect")?.addEventListener("change", (e) => {
    currentSort = e.target.value;
    renderAllProductGrids();
  });

  // Homepage Local Delivery Ward Checker
  const homeWardEl = document.getElementById("homeWardChecker");
  const homeWardRes = document.getElementById("homeWardResult");
  if (homeWardEl && homeWardRes) {
    homeWardEl.addEventListener("change", () => {
      const [storeId, eta, fee] = homeWardEl.value.split("|");
      const st = STORES.find((s) => s.id === storeId) || STORES[0];
      selectedStoreId = st.id;
      localStorage.setItem("joyboy_store", st.id);
      const wardSel = document.getElementById("deliveryWard");
      if (wardSel) wardSel.selectedIndex = homeWardEl.selectedIndex;
      updateStoreUI();
      updateCartUI();
      homeWardRes.innerHTML = `<strong style="color:var(--success);">${escapeHtml(st.mobileName)}</strong> • Giao ~${eta} • Ship ${fee} (Freeship ≥ 150K)`;
      showToast(`Đã chọn ${st.mobileName} giao nhanh ${eta}`);
    });
  }

  // Review Star Filter Bar (index.html)
  document.getElementById("reviewFilterBar")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-rv-star]");
    if (!btn) return;
    document.querySelectorAll("#reviewFilterBar .aud-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentReviewFilter = btn.dataset.rvStar;
    renderReviews();
  });

  // Review form (index.html)
  document.getElementById("reviewForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!requireLogin("gửi đánh giá món ăn")) return;
    const name = document.getElementById("rvName").value.trim();
    const stars = Number(document.getElementById("rvStars").value);
    const dish = document.getElementById("rvDish").value.trim();
    const comment = document.getElementById("rvComment").value.trim();
    if (!name || !comment) return;
    reviews.unshift({ name, stars, dish, comment });
    localStorage.setItem("joyboy_reviews", JSON.stringify(reviews));
    currentReviewFilter = "all";
    document.querySelectorAll("#reviewFilterBar .aud-pill").forEach((b) => b.classList.toggle("active", b.dataset.rvStar === "all"));
    renderReviews();
    e.target.reset();
    showToast("Cảm ơn bạn đã gửi đánh giá cho JoyBoy!");
  });

  // Contact form (cua-hang.html) with VN phone validation
  document.getElementById("contactForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("ctName").value.trim();
    const rawPhone = document.getElementById("ctPhone").value.replace(/\s+/g, "");
    const fb = document.getElementById("ctFeedback");
    if (!name || !address) {
      showAuthMsg("Vui lòng nhập đầy đủ họ tên và địa chỉ giao hàng mặc định.");
      return;
    }
    if (!/^(0[35789])[0-9]{8}$/.test(rawPhone)) {
      fb.style.background = "#fee2e2";
      fb.style.color = "#b91c1c";
      fb.textContent = "Vui lòng nhập số điện thoại Việt Nam hợp lệ (10 số, bắt đầu bằng 03/05/07/08/09).";
      fb.classList.remove("hidden");
      return;
    }
    fb.style.background = "#dcfce7";
    fb.style.color = "#166534";
    fb.textContent = `✓ Cảm ơn ${name}! JoyBoy Nha Trang đã nhận tin nhắn và sẽ gọi lại số ${rawPhone} trong 15 phút.`;
    fb.classList.remove("hidden");
    e.target.reset();
  });

  // DSAR Privacy actions (chinh-sach-bao-mat.html) with VN phone validation
  document.getElementById("clearLocalDataBtn")?.addEventListener("click", () => {
    localStorage.removeItem("joyboy_customer");
    localStorage.removeItem(userKey("orders"));
    localStorage.removeItem("joyboy_orders");
    localStorage.removeItem("joyboy_recent_searches");
    localStorage.removeItem("joyboy_current_user");
    currentUser = null;
    loadUserScopedState();
    recentSearches = [];
    updateAccountHeaderUI();
    updateCartUI();
    const n = document.getElementById("customerName");
    const p = document.getElementById("customerPhone");
    const a = document.getElementById("customerAddress");
    if (n) n.value = "";
    if (p) p.value = "";
    if (a) a.value = "";
    updateBadges();
    const fb = document.getElementById("dsarFeedback");
    fb.style.background = "#dcfce7";
    fb.style.color = "#166534";
    fb.textContent = "✓ Đã xóa toàn bộ thông tin nhận hàng và lịch sử đơn lưu trên thiết bị của bạn.";
    fb.classList.remove("hidden");
  });

  document.getElementById("privacyRequestForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("dsarName").value.trim();
    const rawPhone = document.getElementById("dsarPhone").value.replace(/\s+/g, "");
    const type = document.getElementById("dsarType").value;
    const fb = document.getElementById("dsarFeedback");
    if (!name || !address) {
      showAuthMsg("Vui lòng nhập đầy đủ họ tên và địa chỉ giao hàng mặc định.");
      return;
    }
    if (!/^(0[35789])[0-9]{8}$/.test(rawPhone)) {
      fb.style.background = "#fee2e2";
      fb.style.color = "#b91c1c";
      fb.textContent = "Vui lòng nhập đúng số điện thoại Việt Nam (10 số) đã dùng đặt hàng để xác minh.";
      fb.classList.remove("hidden");
      return;
    }
    const ticket = "DSAR-" + Math.floor(10000 + Math.random() * 90000);
    fb.style.background = "#dcfce7";
    fb.style.color = "#166534";
    fb.textContent = `✓ Đã tiếp nhận yêu cầu "${type}" của ${name} (Mã hồ sơ: ${ticket}). Bộ phận bảo mật JoyBoy sẽ xử lý trong 24 giờ.`;
    fb.classList.remove("hidden");
    e.target.reset();
  });

  // Party Quote Calculator & Booking Form (dat-tiec.html)
  const partyPkgSel = document.getElementById("partyPkgSelect");
  const partyRange = document.getElementById("partyGuestRange");
  function updatePartyQuote() {
    if (!partyPkgSel || !partyRange) return;
    const unit = Number(partyPkgSel.value);
    const guests = Number(partyRange.value);
    const subtotal = unit * guests;
    const pct = guests >= 50 ? 15 : guests >= 30 ? 10 : guests >= 15 ? 5 : 0;
    const discount = Math.round((subtotal * pct) / 100);
    const total = subtotal - discount;
    document.getElementById("partyGuestLabel").textContent = `${guests} người`;
    document.getElementById("partyUnitText").textContent = formatVND(unit);
    document.getElementById("partySubtotalText").textContent = formatVND(subtotal);
    document.getElementById("partyDiscountPct").textContent = `${pct}%`;
    document.getElementById("partyDiscountText").textContent = `-${formatVND(discount)}`;
    document.getElementById("partyTotalText").textContent = formatVND(total);
  }
  if (partyPkgSel && partyRange) {
    const ptDateEl = document.getElementById("ptDate");
    if (ptDateEl) ptDateEl.min = new Date().toISOString().split("T")[0];
    partyPkgSel.addEventListener("change", updatePartyQuote);
    partyRange.addEventListener("input", updatePartyQuote);
    document.querySelectorAll(".party-select-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        partyPkgSel.value = btn.dataset.unit;
        updatePartyQuote();
        document.getElementById("partyCalculator")?.scrollIntoView({ behavior: "smooth" });
      });
    });
    updatePartyQuote();
  }

  document.getElementById("partyBookingForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!requireLogin("gửi yêu cầu đặt tiệc")) return;
    const name = document.getElementById("ptName").value.trim();
    const rawPhone = document.getElementById("ptPhone").value.replace(/\s+/g, "");
    const fb = document.getElementById("ptFeedback");
    if (!name || !address) {
      showAuthMsg("Vui lòng nhập đầy đủ họ tên và địa chỉ giao hàng mặc định.");
      return;
    }
    if (!/^(0[35789])[0-9]{8}$/.test(rawPhone)) {
      fb.style.background = "#fee2e2";
      fb.style.color = "#b91c1c";
      fb.textContent = "Vui lòng nhập số điện thoại Việt Nam hợp lệ (10 số) để nhân viên gọi xác nhận lịch tiệc.";
      fb.classList.remove("hidden");
      return;
    }
    const code = "PARTY-" + Math.floor(1000 + Math.random() * 9000);
    fb.style.background = "#dcfce7";
    fb.style.color = "#166534";
    fb.textContent = `✓ Đã ghi nhận lịch đặt tiệc (${code}) của ${name}! Quản lý chi nhánh sẽ gọi xác nhận số ${rawPhone} trong 15 phút.`;
    fb.classList.remove("hidden");
    e.target.reset();
  });

  // News Grid & Article Reader Modal (tin-tuc.html)
  const newsGrid = document.getElementById("newsGrid");
  if (newsGrid) {
    function renderNews(cat = "all") {
      const items = cat === "all" ? NEWS_ARTICLES : NEWS_ARTICLES.filter((a) => a.cat === cat);
      newsGrid.innerHTML = items
        .map(
          (a) => `
        <article class="news-card" onclick="openNewsArticle('${a.id}')">
          <img src="${a.img}" alt="${escapeHtml(a.title)}" loading="lazy" onerror="this.src='logo-joyboy.jpg'" />
          <div class="news-card-body">
            <div class="news-meta"><span class="badge-local-soft" style="margin:0;">${escapeHtml(a.catLabel)}</span><span>${a.date}</span></div>
            <h3>${escapeHtml(a.title)}</h3>
            <p>${escapeHtml(a.excerpt)}</p>
            <span class="news-read-more">Đọc chi tiết →</span>
          </div>
        </article>`
        )
        .join("");
    }
    window.openNewsArticle = function (id) {
      const a = NEWS_ARTICLES.find((x) => x.id === id);
      if (!a) return;
      document.getElementById("artModalCat").textContent = a.catLabel;
      document.getElementById("artModalBody").innerHTML = `
        <img src="${a.img}" alt="${escapeHtml(a.title)}" onerror="this.src='logo-joyboy.jpg'" style="width:100%;height:200px;object-fit:cover;border-radius:12px;margin-bottom:12px;" />
        <div style="font-size:12px;color:var(--muted);margin-bottom:6px;">Đăng ngày ${a.date} • Ban biên tập JoyBoy Nha Trang</div>
        <h3 style="font-size:18px;color:var(--navy);margin-bottom:12px;line-height:1.35;">${escapeHtml(a.title)}</h3>
        ${a.body.map((p) => `<p style="font-size:14px;color:var(--text);margin-bottom:10px;line-height:1.6;">${escapeHtml(p)}</p>`).join("")}
        <div style="margin-top:16px;text-align:right;">
          <a href="thuc-don.html" class="btn btn-primary btn-sm">Đặt món ngay</a>
        </div>`;
      document.getElementById("articleModal").classList.remove("hidden");
    };
    document.getElementById("newsFilterBar")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-news-cat]");
      if (!btn) return;
      document.querySelectorAll("#newsFilterBar .aud-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderNews(btn.dataset.newsCat);
    });
    renderNews("all");
  }
}

// ================= JOYBOY SMART VIRTUAL ASSISTANT =================
function normalizeVi(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .trim();
}

function buildChatDishListHtml(list) {
  return `<div class="chat-dish-list">
    ${list
      .slice(0, 3)
      .map(
        (p) => `
      <div class="chat-dish-card">
        <img src="${p.img}" alt="${escapeHtml(p.name)}" onerror="this.src='logo-joyboy.jpg'" onclick="closeChatForModal(); openProductModal('${p.id}')" style="cursor:pointer;" />
        <div class="chat-dish-info" onclick="closeChatForModal(); openProductModal('${p.id}')" style="cursor:pointer;">
          <div class="chat-dish-name">${escapeHtml(p.name)}</div>
          <div class="chat-dish-price">${formatVND(p.price)}</div>
        </div>
        <button type="button" class="chat-dish-btn" onclick="quickAddToCart('${p.id}')">+ Thêm</button>
      </div>`
      )
      .join("")}
  </div>`;
}

window.closeChatForModal = function () {
  document.getElementById("chatWidget")?.classList.add("hidden");
};

function generateAssistantReply(rawText) {
  const q = normalizeVi(rawText);

  // 1. Voucher / Khuyến mãi
  if (/(ma giam|voucher|khuyen mai|uu dai|giam gia|freeship|ntusv|combo20k|joyboy15)/.test(q)) {
    return `
      <p>JoyBoy Nha Trang đang có <strong>4 mã ưu đãi</strong> áp dụng ngay cho cả VietQR & COD:</p>
      <div class="chat-action-group">
        <button type="button" class="chat-action-btn" onclick="applyVoucherCode('JOYBOY15', true)">Dùng JOYBOY15 (-15%)</button>
        <button type="button" class="chat-action-btn" onclick="applyVoucherCode('COMBO20K', true)">Dùng COMBO20K (-20K)</button>
        <button type="button" class="chat-action-btn" onclick="applyVoucherCode('NTUSV', true)">Dùng NTUSV (-15% SV)</button>
        <button type="button" class="chat-action-btn" onclick="applyVoucherCode('FREESHIP', true)">Dùng FREESHIP</button>
      </div>
      <p style="margin-top:6px;font-size:12px;color:var(--muted);">Ngoài ra, đơn từ <strong>150.000đ</strong> tự động được miễn phí giao hàng nội thành.</p>`;
  }

  // 2. Hướng dẫn VietQR Mobile
  if (/(vietqr|quet qr|ma qr|qr|chuyen khoan|thanh toan|momo|vnpay|ngan hang|het han)/.test(q)) {
    return `
      <p>Thanh toán <strong>VietQR trên điện thoại</strong> chỉ mất 3 giây và hoàn toàn không cần nhập số thẻ:</p>
      <p>1. Chọn <strong>Thanh toán QR Code (VietQR)</strong> ở Giỏ hàng.<br/>
         2. Bấm <strong>Lưu ảnh mã QR</strong> về máy.<br/>
         3. Mở app Ngân hàng / MoMo / VNPAY → Quét QR từ thư viện ảnh (số tiền & mã đơn tự điền).<br/>
         4. Bấm <strong>Tôi đã chuyển khoản thành công</strong> để hệ thống đối soát.</p>
      <div class="chat-action-group">
        <a href="huong-dan-thanh-toan.html" class="chat-action-btn">Xem hướng dẫn chi tiết & FAQ</a>
      </div>`;
  }

  // 3. Chính sách bảo mật & Tài khoản
  if (/(tai khoan|dang nhap|dang ky)/.test(q)) {
    return `
      <p>Bạn cần đăng nhập <strong>Tài khoản thành viên JoyBoy</strong> để thêm món vào giỏ, đặt hàng, lưu sổ địa chỉ, tích hạng thành viên và nhận ngay <strong>+20 JoyPoints</strong> khi đăng ký mới.</p>
      <div class="chat-action-group">
        <button type="button" class="chat-action-btn" onclick="closeChatForModal(); openAccountModal('login')">Mở Đăng nhập / Đăng ký</button>
      </div>`;
  }

  if (/(bao mat|du lieu|xoa thong tin|nghi dinh|an toan|rieng tu)/.test(q)) {
    return `
      <p>JoyBoy tuân thủ nghiêm ngặt <strong>Nghị định 13/2023/NĐ-CP</strong> với cam kết <strong>3 KHÔNG</strong>:</p>
      <p>• Không lưu số thẻ / tài khoản ngân hàng.<br/>
         • Không bán hay chia sẻ SĐT, địa chỉ cho bên thứ ba.<br/>
         • Chỉ thu thập thông tin tối thiểu & cho phép tự xóa tài khoản vĩnh viễn bất cứ lúc nào.</p>
      <div class="chat-action-group">
        <a href="chinh-sach-bao-mat.html" class="chat-action-btn">Xem Chính sách bảo mật</a>
        <a href="chinh-sach-bao-mat.html#dsar-form" class="chat-action-btn">Xóa / Sửa dữ liệu</a>
      </div>`;
  }

  // 4. Đơn hàng / Giỏ hàng / Hủy đơn
  if (/(don hang|tra cuu|theo doi|gio hang|huy don|doi tra|hoan tien)/.test(q)) {
    const cartQty = cart.reduce((s, it) => s + it.qty, 0);
    return `
      <p>Hiện tại giỏ hàng của bạn đang có <strong>${cartQty} món</strong> và thiết bị đang lưu <strong>${orders.length} đơn hàng</strong>.</p>
      <p>Nếu cần hủy đơn hoặc đổi món bị nguội/sai, gọi ngay Hotline <strong>0905 123 456</strong> để được hỗ trợ miễn phí trong 30 phút.</p>
      <div class="chat-action-group">
        <button type="button" class="chat-action-btn" onclick="closeChatForModal(); document.getElementById('openCartBtn')?.click()">Mở Giỏ hàng (${cartQty})</button>
        <button type="button" class="chat-action-btn" onclick="closeChatForModal(); document.getElementById('openOrdersBtn')?.click()">Tra cứu đơn (${orders.length})</button>
      </div>`;
  }

  // 5. Ship / Chi nhánh / Địa chỉ / Giờ mở cửa / Hotline
  if (/(ship|giao hang|bao lau|chi nhanh|dia chi|cua hang|o dau|gio mo|mo cua|hotline|sdt|lien he)/.test(q)) {
    return `
      <p><strong>JoyBoy Nha Trang</strong> mở cửa <strong>08:00 – 22:30</strong> hằng ngày với 3 bếp giao nhanh 15–25 phút:</p>
      <p>• <strong>CS1:</strong> 02 Nguyễn Đình Chiểu, Vĩnh Thọ (Ship 10K)<br/>
         • <strong>CS2:</strong> 78 Trần Phú, Lộc Thọ (Ship 15K)<br/>
         • <strong>CS3:</strong> 152 Đường 2/4, Vĩnh Hải (Ship 15K)<br/>
         • <strong>Freeship</strong> đơn từ 150.000đ • Hotline: <strong>0905 123 456</strong></p>
      <div class="chat-action-group">
        <button type="button" class="chat-action-btn" onclick="closeChatForModal(); openStoreModal()">Đổi chi nhánh gần bạn</button>
        <a href="cua-hang.html" class="chat-action-btn">Xem bản đồ Google Maps</a>
      </div>`;
  }

  // 5b. Chủ cửa hàng / Người đại diện
  if (/(chu cua hang|chu quan|ai la chu|nguoi dai dien|nguyen van tinh|chu so huu)/.test(q)) {
    return `
      <p>Hệ thống đồ ăn nhanh <strong>JoyBoy Nha Trang</strong> do anh <strong>Nguyễn Văn Tĩnh</strong> làm Chủ cửa hàng & đại diện vận hành.</p>
      <p>• <strong>Tài khoản nhận VietQR (Demo):</strong> VietinBank – <code>888866669999</code> (JOYBOY NHA TRANG)<br/>
         • <strong>Trụ sở chính:</strong> 02 Nguyễn Đình Chiểu, P. Vĩnh Thọ, TP. Nha Trang<br/>
         • <strong>Hotline:</strong> 0905 123 456</p>
      <div class="chat-action-group">
        <a href="cua-hang.html" class="chat-action-btn">Xem thông tin cửa hàng</a>
      </div>`;
  }

  // 5c. Đặt tiệc & Tích điểm JoyPoints
  if (/(dat tiec|sinh nhat|tiec lop|van phong|su kien)/.test(q)) {
    return `
      <p>JoyBoy có <strong>3 gói đặt tiệc trọn gói</strong> (Sinh nhật bé 69K, Tiệc lớp ĐH Nha Trang 79K, Văn phòng 109K) với <strong>chiết khấu tự động 5% – 15%</strong> cho tiệc từ 15 khách và miễn phí giao tận nơi.</p>
      <div class="chat-action-group">
        <a href="dat-tiec.html" class="chat-action-btn">Tính báo giá đặt tiệc ngay</a>
      </div>`;
  }

  if (/(tich diem|joypoint|diem thuong|doi diem)/.test(q)) {
    return `
      <p>Bạn đang có <strong>${joyPoints} điểm JoyPoints</strong> trên thiết bị. Mỗi 10.000đ đặt hàng thành công được cộng 1 điểm — đủ <strong>20 điểm</strong> đổi ngay mã giảm <strong>15.000đ</strong> (JOYPOINT15K)!</p>
      <div class="chat-action-group">
        <button type="button" class="chat-action-btn" onclick="closeChatForModal(); document.getElementById('openPointsBtn')?.click()">Mở Ví điểm thưởng</button>
      </div>`;
  }

  // 6. Gợi ý món theo đối tượng & giá
  if (/(cho be|tre em|khong cay|em be)/.test(q)) {
    const kids = PRODUCTS.filter((p) => p.audiences?.includes("kids")).sort((a, b) => b.sold - a.sold);
    return `<p>Các món <strong>không cay, vừa miệng cho bé</strong> được phụ huynh đặt nhiều nhất:</p>${buildChatDishListHtml(kids)}<div class="chat-action-group"><a href="thuc-don.html?aud=kids" class="chat-action-btn">Xem tất cả món cho bé</a></div>`;
  }

  if (/(healthy|giam can|it dau|an nhe|salad|nuong)/.test(q)) {
    const healthy = PRODUCTS.filter((p) => p.audiences?.includes("healthy")).sort((a, b) => b.sold - a.sold);
    return `<p>Gợi ý thực đơn <strong>Healthy / ít dầu mỡ</strong> thanh nhẹ cho bạn:</p>${buildChatDishListHtml(healthy)}<div class="chat-action-group"><a href="thuc-don.html?aud=healthy" class="chat-action-btn">Xem toàn bộ món Healthy</a></div>`;
  }

  if (/(duoi 60|60k|50k|sinh vien|gia re|\bre\b|tiet kiem)/.test(q)) {
    const cheap = PRODUCTS.filter((p) => p.price <= 60000).sort((a, b) => b.sold - a.sold);
    return `<p>Top món ngon <strong>dưới 60.000đ</strong> chuẩn giá sinh viên Nha Trang:</p>${buildChatDishListHtml(cheap)}<div class="chat-action-group"><a href="thuc-don.html?aud=student" class="chat-action-btn">Xem thêm món Sinh viên</a></div>`;
  }

  if (/(cay|tokbokki)/.test(q)) {
    const spicy = PRODUCTS.filter((p) => p.audiences?.includes("spicy")).sort((a, b) => b.sold - a.sold);
    return `<p>Dành cho <strong>Team Ăn Cay</strong> kích thích vị giác:</p>${buildChatDishListHtml(spicy)}`;
  }

  if (/(gia dinh|nhom|combo|tiec|dong nguoi)/.test(q)) {
    const combos = PRODUCTS.filter((p) => p.category === "combo" || p.audiences?.includes("family")).sort((a, b) => b.sold - a.sold);
    return `<p>Các gói <strong>Combo tiết kiệm</strong> cho nhóm bạn & gia đình:</p>${buildChatDishListHtml(combos)}`;
  }

  // 7. Tìm trực tiếp theo tên món hoặc danh mục (gà, pizza, burger, mì ý, trà, nước, khoai...)
  const catMap = [
    { re: /(ga gion|canh ga|dui ga|ga pop|\bga\b)/, cat: "chicken", label: "Gà Giòn & Gà Nướng" },
    { re: /(mi y|pasta|spaghetti)/, cat: "pasta", label: "Mì Ý" },
    { re: /(burger|banh mi)/, cat: "burger", label: "Burger" },
    { re: /(pizza|hai san)/, cat: "pizza", label: "Pizza" },
    { re: /(khoai|an kem|wrap)/, cat: "side", label: "Món Ăn Kèm" },
    { re: /(tra dao|chanh day|sua tuoi|nuoc ep|do uong|nuoc|uong|khat)/, cat: "drink", label: "Đồ Uống" }
  ];
  for (const c of catMap) {
    if (c.re.test(q)) {
      const list = PRODUCTS.filter((p) => p.category === c.cat).sort((a, b) => b.sold - a.sold);
      return `<p>Mời bạn chọn nhanh nhóm <strong>${c.label}</strong> đang bán chạy tại JoyBoy:</p>${buildChatDishListHtml(list)}<div class="chat-action-group"><a href="thuc-don.html?cat=${c.cat}" class="chat-action-btn">Xem tất cả ${c.label}</a></div>`;
    }
  }

  // Tìm theo từ khóa chung trong tên hoặc mô tả món
  const matchedDishes = PRODUCTS.filter((p) => normalizeVi(p.name).includes(q) || normalizeVi(p.desc).includes(q));
  if (q.length >= 2 && matchedDishes.length > 0) {
    return `<p>Mình tìm thấy <strong>${matchedDishes.length} món</strong> phù hợp với yêu cầu của bạn:</p>${buildChatDishListHtml(matchedDishes)}`;
  }

  // 8. Chào hỏi / Cảm ơn / Gợi ý mặc định
  if (/(xin chao|chao|hello|hi\b|alo|helo)/.test(q)) {
    return `<p>Chào bạn! Mình là <strong>Trợ lý ảo JoyBoy Nha Trang</strong>. Bạn đang muốn tìm món ăn (Gà giòn, Mì Ý, Pizza, Món cho bé...), săn mã giảm giá hay xem hướng dẫn thanh toán VietQR ạ?</p>`;
  }
  if (/(cam on|thank|ok|tot qua|hay qua)/.test(q)) {
    return `<p>Rất vui được hỗ trợ bạn! Chúc bạn có bữa ăn thật nóng giòn cùng JoyBoy Nha Trang nhé.</p>`;
  }

  const top3 = [...PRODUCTS].sort((a, b) => b.sold - a.sold).slice(0, 3);
  return `
    <p>Mình chưa hiểu rõ câu hỏi này, nhưng bạn có thể chọn nhanh chủ đề bên dưới hoặc tham khảo <strong>3 món bán chạy nhất hôm nay</strong>:</p>
    ${buildChatDishListHtml(top3)}
    <p style="margin-top:6px;font-size:12px;color:var(--muted);">Cần nhân viên hỗ trợ gấp? Gọi Hotline <strong>0905 123 456</strong>.</p>`;
}

function initVirtualAssistant() {
  const launcher = document.getElementById("chatLauncherBtn");
  const widget = document.getElementById("chatWidget");
  const closeBtn = document.getElementById("chatCloseBtn");
  const resetBtn = document.getElementById("chatResetBtn");
  const messagesEl = document.getElementById("chatMessages");
  const form = document.getElementById("chatInputForm");
  const input = document.getElementById("chatInput");
  if (!launcher || !widget || !messagesEl) return;

  const CHAT_KEY = "joyboy_chat_history";
  let chatHistory = [];
  try {
    chatHistory = JSON.parse(sessionStorage.getItem(CHAT_KEY) || "[]");
  } catch {
    chatHistory = [];
  }

  function saveChatHistory() {
    try {
      sessionStorage.setItem(CHAT_KEY, JSON.stringify(chatHistory.slice(-16)));
    } catch {}
  }

  function appendMsg(role, htmlContent, persist = true) {
    const div = document.createElement("div");
    div.className = `chat-msg ${role}`;
    div.innerHTML = `<div class="chat-bubble">${htmlContent}</div>`;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    if (persist) {
      chatHistory.push({ role, html: htmlContent });
      saveChatHistory();
    }
  }

  function greetUser() {
    messagesEl.innerHTML = "";
    chatHistory = [];
    sessionStorage.removeItem(CHAT_KEY);
    appendMsg(
      "bot",
      `<p>Xin chào! Mình là <strong>Trợ lý ảo JoyBoy Nha Trang</strong>.</p>
       <p>Mình có thể gợi ý món ngon từ thực đơn 40 món, áp mã giảm giá, hướng dẫn quét <strong>VietQR Mobile</strong> hoặc giải đáp về <strong>Chính sách bảo mật</strong>. Bạn cần hỗ trợ gì nào?</p>`
    );
  }

  function handleUserQuery(text) {
    const clean = text.trim();
    if (!clean) return;
    appendMsg("user", escapeHtml(clean));

    const typing = document.createElement("div");
    typing.className = "chat-msg bot chat-typing-wrap";
    typing.innerHTML = `<div class="chat-bubble chat-typing"><span></span><span></span><span></span></div>`;
    messagesEl.appendChild(typing);
    messagesEl.scrollTop = messagesEl.scrollHeight;

    setTimeout(() => {
      typing.remove();
      appendMsg("bot", generateAssistantReply(clean));
    }, 350);
  }

  if (chatHistory.length > 0) {
    messagesEl.innerHTML = "";
    chatHistory.forEach((m) => appendMsg(m.role, m.html, false));
  } else {
    greetUser();
  }

  launcher.addEventListener("click", () => {
    widget.classList.toggle("hidden");
    if (!widget.classList.contains("hidden")) {
      input?.focus();
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }
  });
  closeBtn?.addEventListener("click", () => widget.classList.add("hidden"));
  resetBtn?.addEventListener("click", () => {
    greetUser();
    showToast("Đã làm mới cuộc trò chuyện với Trợ lý JoyBoy");
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    handleUserQuery(input.value);
    input.value = "";
  });

  document.querySelectorAll("#chatQuickReplies .chat-chip").forEach((chip) => {
    chip.addEventListener("click", () => handleUserQuery(chip.dataset.q));
  });
}

// Init App
injectSharedModals();
bindSharedEvents();
bindPageSpecificFeatures();
initVirtualAssistant();
updateStoreUI();
startFlashSaleClock();
renderFlashSale();
renderAllProductGrids();
renderVoucherWallet();
renderReviews();
loadSavedCustomerInfo();
updateAccountHeaderUI();
syncPaymentCardUI();
updateCartUI();
updateBadges();
refreshIcons();
