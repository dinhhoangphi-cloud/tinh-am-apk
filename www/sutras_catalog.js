/* ==========================================================================
   TỊNH ÂM — DANH MỤC 20 BỘ KINH TỤNG NIỆM CHUẨN (sutras_catalog.js · v1.6)
   Đã rà soát dịch giả & chuẩn hóa 20/20 bộ kinh Offline 100%
   ========================================================================== */

window.SUTRA_LIBRARY = window.SUTRA_LIBRARY || {};

window.registerSutra = function (id, sutraObj) {
  if (!id || !sutraObj) return;
  window.SUTRA_LIBRARY[id] = sutraObj;
};

window.SUTRA_CATALOG = [
  {
    "id": "a-di-da",
    "num": "01",
    "title": "Phật Thuyết A Di Đà Kinh",
    "cat": "tinh-do",
    "translator": "HT. Thích Trí Tịnh Việt dịch",
    "source": "Thư Viện Hoa Sen (HT. Thích Trí Tịnh dịch)",
    "fullReady": true,
    "bundle": "sutras_data.js",
    "meta": "HT. Thích Trí Tịnh dịch · Nguyên văn trọn bộ"
  },
  {
    "id": "vo-luong-tho",
    "num": "02",
    "title": "Kinh Đại Thừa Vô Lượng Thọ",
    "cat": "tinh-do",
    "translator": "HT. Thích Đức Niệm & Cư sĩ Minh Chánh Việt dịch",
    "source": "Tu Viện Quảng Đức (Hán bản hội tập: Ngài Hạ Liên Cư)",
    "fullReady": true,
    "bundle": "sutras_extra.js",
    "meta": "HT. Thích Đức Niệm & Cư sĩ Minh Chánh dịch · 48 Phẩm (Hội tập Hạ Liên Cư)"
  },
  {
    "id": "quan-vo-luong-tho",
    "num": "03",
    "title": "Kinh Quán Vô Lượng Thọ Phật",
    "cat": "tinh-do",
    "translator": "HT. Thích Trí Tịnh Việt dịch",
    "source": "Thư Viện Hoa Sen (HT. Thích Trí Tịnh dịch)",
    "fullReady": true,
    "bundle": "sutras_extra.js",
    "meta": "HT. Thích Trí Tịnh dịch · 16 Phép Quán & Cửu Phẩm Vãng Sanh"
  },
  {
    "id": "phap-hoa",
    "num": "04",
    "title": "Kinh Diệu Pháp Liên Hoa (28 Phẩm)",
    "cat": "bo-tat",
    "translator": "HT. Thích Trí Tịnh Việt dịch",
    "source": "Thư Viện Hoa Sen / Tu Viện Quảng Đức (HT. Thích Trí Tịnh dịch)",
    "fullReady": true,
    "bundle": "sutras_extra.js",
    "meta": "HT. Thích Trí Tịnh dịch · Trọn bộ 7 Quyển, 28 Phẩm"
  },
  {
    "id": "dia-tang",
    "num": "05",
    "title": "Kinh Địa Tạng Bồ Tát Bổn Nguyện (13 Phẩm)",
    "cat": "bo-tat",
    "translator": "HT. Thích Trí Tịnh Việt dịch",
    "source": "Thư Viện Hoa Sen (HT. Thích Trí Tịnh dịch)",
    "fullReady": true,
    "bundle": "sutras_data.js",
    "meta": "HT. Thích Trí Tịnh dịch · Trọn bộ 3 Quyển, 13 Phẩm"
  },
  {
    "id": "pho-mon",
    "num": "06",
    "title": "Kinh Phổ Môn (Quán Thế Âm Bồ Tát · Phẩm 25 Pháp Hoa)",
    "cat": "bo-tat",
    "translator": "HT. Thích Trí Tịnh Việt dịch",
    "source": "Thư Viện Hoa Sen / Tu Viện Quảng Đức (HT. Thích Trí Tịnh dịch)",
    "fullReady": true,
    "bundle": "sutras_data.js",
    "meta": "HT. Thích Trí Tịnh dịch · Phẩm 25 Pháp Hoa đầy đủ trường hàng & kệ"
  },
  {
    "id": "duoc-su",
    "num": "07",
    "title": "Kinh Dược Sư Lưu Ly Quang Như Lai",
    "cat": "bo-tat",
    "translator": "HT. Thích Trung Quán Việt dịch",
    "source": "Trang Nhà Quảng Đức (Nguyên văn chuẩn)",
    "fullReady": true,
    "bundle": "sutras_data.js",
    "meta": "HT. Thích Trung Quán dịch · 12 Đại Nguyện & Chú Dược Sư"
  },
  {
    "id": "vu-lan",
    "num": "08",
    "title": "Kinh Vu Lan Bồn & Báo Hiếu Phụ Mẫu",
    "cat": "bo-tat",
    "translator": "HT. Thích Trí Quang dịch giải",
    "source": "Thư Viện Hoa Sen / Trang Nhà Quảng Đức",
    "fullReady": true,
    "bundle": "sutras_extra.js",
    "meta": "HT. Thích Trí Quang dịch · Kinh Vu Lan Bồn & Báo Hiếu Phụ Mẫu"
  },
  {
    "id": "bat-nha",
    "num": "09",
    "title": "Bát Nhã Ba La Mật Đa Tâm Kinh",
    "cat": "tri-tue",
    "translator": "Bản tụng Hán–Việt cổ truyền",
    "source": "Kinh nhật tụng phổ thông",
    "fullReady": true,
    "bundle": "sutras_data.js",
    "meta": "Bản tụng Hán–Việt cổ truyền · Nguyên văn 260 chữ trọn vẹn"
  },
  {
    "id": "kim-cang",
    "num": "10",
    "title": "Kinh Kim Cang Bát Nhã Ba La Mật (32 Phẩm)",
    "cat": "tri-tue",
    "translator": "HT. Thích Trí Tịnh Việt dịch",
    "source": "Thư Viện Hoa Sen / Tu Viện Quảng Đức (HT. Thích Trí Tịnh dịch)",
    "fullReady": true,
    "bundle": "sutras_extra.js",
    "meta": "HT. Thích Trí Tịnh dịch · Nguyên văn Kinh Kim Cang Bát Nhã"
  },
  {
    "id": "bat-dai-nhan-giac",
    "num": "11",
    "title": "Kinh Bát Đại Nhân Giác",
    "cat": "tri-tue",
    "translator": "HT. Thích Nhất Hạnh Việt dịch",
    "source": "Thư Viện Hoa Sen (HT. Thích Nhất Hạnh dịch)",
    "fullReady": true,
    "bundle": "sutras_extra.js",
    "meta": "HT. Thích Nhất Hạnh dịch · Nguyên văn 8 Điều Giác Ngộ"
  },
  {
    "id": "phap-cu",
    "num": "12",
    "title": "Kinh Pháp Cú (Dhammapada · 26 Phẩm)",
    "cat": "nguyen-thuy",
    "translator": "HT. Thích Minh Châu Việt dịch",
    "source": "SuttaCentral (CC0)",
    "fullReady": true,
    "bundle": "sutras_extra.js",
    "meta": "HT. Thích Minh Châu dịch · Trọn bộ 26 Phẩm (423 kệ)"
  },
  {
    "id": "kinh-tu-tam",
    "num": "13",
    "title": "Kinh Từ Tâm (Kinh Từ Bi · Metta Sutta)",
    "cat": "nguyen-thuy",
    "translator": "HT. Thích Minh Châu Việt dịch",
    "source": "SuttaCentral (CC0)",
    "fullReady": true,
    "bundle": "sutras_extra.js",
    "meta": "HT. Thích Minh Châu dịch · Rải tâm từ bi hằng ngày"
  },
  {
    "id": "kinh-hanh-phuc",
    "num": "14",
    "title": "Kinh Hạnh Phúc (Maṅgala Sutta)",
    "cat": "nguyen-thuy",
    "translator": "HT. Thích Minh Châu Việt dịch",
    "source": "SuttaCentral (CC0)",
    "fullReady": true,
    "bundle": "sutras_extra.js",
    "meta": "HT. Thích Minh Châu dịch · 38 điều phước đức tối thượng"
  },
  {
    "id": "chuyen-phap-luan",
    "num": "15",
    "title": "Kinh Chuyển Pháp Luân (Vườn Lộc Uyển)",
    "cat": "nguyen-thuy",
    "translator": "HT. Thích Minh Châu Việt dịch",
    "source": "SuttaCentral (CC0)",
    "fullReady": true,
    "bundle": "sutras_extra.js",
    "meta": "HT. Thích Minh Châu dịch · Trung Đạo & Tứ Diệu Đế"
  },
  {
    "id": "vo-nga-tuong",
    "num": "16",
    "title": "Kinh Vô Ngã Tướng (Anattalakkhaṇa)",
    "cat": "nguyen-thuy",
    "translator": "HT. Thích Minh Châu Việt dịch",
    "source": "SuttaCentral (CC0)",
    "fullReady": true,
    "bundle": "sutras_extra.js",
    "meta": "HT. Thích Minh Châu dịch · Quán chiếu năm uẩn vô ngã"
  },
  {
    "id": "song-mot-minh",
    "num": "17",
    "title": "Kinh Người Biết Sống Một Mình (Nhất Dạ Hiền Giả)",
    "cat": "nguyen-thuy",
    "translator": "HT. Thích Minh Châu Việt dịch",
    "source": "SuttaCentral (CC0)",
    "fullReady": true,
    "bundle": "sutras_extra.js",
    "meta": "HT. Thích Minh Châu dịch · An trú chánh niệm hiện tại"
  },
  {
    "id": "chu-dai-bi",
    "num": "18",
    "title": "Chú Đại Bi (Thiên Thủ Thiên Nhãn)",
    "cat": "nghi-thuc",
    "translator": "Đại Bi Tâm Đà La Ni",
    "source": "Nghi thức nhật tụng chuẩn",
    "fullReady": true,
    "bundle": "sutras_data.js",
    "meta": "Nguyên văn 84 câu Đà-la-ni liền mạch chuẩn trì niệm"
  },
  {
    "id": "sam-hoi",
    "num": "19",
    "title": "Nghi Thức Sám Hối Hồng Danh (88 Đức Phật)",
    "cat": "nghi-thuc",
    "translator": "Hồng Danh Bửu Sám",
    "source": "Nghi thức nhật tụng chuẩn",
    "fullReady": true,
    "bundle": "sutras_data.js",
    "meta": "Đủ 88 Đức Phật · Nguyện hương, Sám hối sáu căn & Hồi hướng"
  },
  {
    "id": "cong-phu-som-toi",
    "num": "20",
    "title": "Khóa Lễ Công Phu Khuya & Công Phu Tối",
    "cat": "nghi-thuc",
    "translator": "Thiền Môn Nhật Tụng",
    "source": "Nghi thức công phu tại gia",
    "fullReady": true,
    "bundle": "sutras_extra.js",
    "meta": "Trình tự khóa lễ công phu sáng & tối trang nghiêm tại gia"
  }
];
