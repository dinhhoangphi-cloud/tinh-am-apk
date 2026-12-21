/* ==========================================================================
   TỊNH ÂM — MÁY PHÁT KINH & TU TẬP PHẬT PHÁP (app.js · v5.0.2 Tịnh Âm v1.9.2: Tab Niệm Kinh Thanh Thoát, Tôn Tượng 214px & Tự Chống Cache Lệch)
   - Kiến trúc tải rời từng quyển (Lazy Load) từ sutras/<id>.js (Offline 100%)
   - Bộ lọc bảo vệ hiển thị tinh khiết (chặn hộp mục lục, chuẩn lỗi font Kỷ Tỵ & chữ Đ)
   - Tràng Hạt 108 hỗ trợ nhiều vị Phật, Bồ Tát, Thần Chú & tự nhập câu niệm riêng
   ========================================================================== */

(() => {
  'use strict';

  const ICONS = {
    sun: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
    play: `<svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>`,
    pause: `<svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>`,
    loopSingle: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/><text x="12" y="14.5" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" stroke="none">1</text></svg>`,
    loopAll: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>`
  };

  const CAT_LABELS = {
    'tinh-do': 'Tịnh Độ',
    'bo-tat': 'Bồ Tát Hạnh',
    'tri-tue': 'Trí Tuệ',
    'nguyen-thuy': 'Nguyên Thủy',
    'nghi-thuc': 'Nghi Thức'
  };

  const FALLBACK_DAILY_QUOTES = [
    { text: '“Ý dẫn đầu các pháp, ý làm chủ, ý tạo. Nếu với ý thanh tịnh, nói lên hay hành động, an lạc bước theo sau, như bóng không rời hình.”', source: '— Kinh Pháp Cú, Phẩm Song Yếu (Kệ 2 · HT. Thích Minh Châu dịch)' },
    { text: '“Với hận diệt hận thù, đời này không có được. Không hận diệt hận thù, là định luật ngàn thu.”', source: '— Kinh Pháp Cú, Phẩm Song Yếu (Kệ 5)' },
    { text: '“Không làm mọi điều ác, thành tựu các hạnh lành, tâm ý giữ trong sạch, chính lời chư Phật dạy.”', source: '— Kinh Pháp Cú, Phẩm Phật Đà (Kệ 183)' },
    { text: '“Quá khứ không truy tìm, tương lai không ước vọng. Chỉ có pháp hiện tại, tuệ quán chính ở đây.”', source: '— Kinh Nhất Dạ Hiền Giả (Trung Bộ Kinh)' },
    { text: '“Không bệnh lợi tối thượng, biết đủ giàu tối thượng, thành tín bạn tối thượng, Niết-bàn lạc tối thượng.”', source: '— Kinh Pháp Cú, Phẩm An Lạc (Kệ 204)' },
    { text: '“Dầu tại chiến trường thắng ngàn ngàn quân, tự thắng mình mới là chiến công oanh liệt nhất.”', source: '— Kinh Pháp Cú, Phẩm Ngàn (Kệ 103)' },
    { text: '“Như tấm lòng người mẹ, đối với con của mình, trọn đời lo che chở. Cũng vậy, đối với tất cả chúng sanh, hãy tu tập tâm từ không hạn lượng.”', source: '— Kinh Từ Bi (Karaṇīya Metta Sutta)' },
    { text: '“Phàm sở hữu tướng giai thị hư vọng; nhược kiến chư tướng phi tướng, tức kiến Như Lai.”', source: '— Kinh Kim Cang Bát Nhã Ba La Mật' },
    { text: '“Hiếu dưỡng mẹ và cha, nuôi nấng vợ và con, làm nghề không rắc rối, là điềm lành tối thượng.”', source: '— Kinh Hạnh Phúc (Maṅgala Sutta)' },
    { text: '“Tâm tịnh thì cõi Phật tịnh.”', source: '— Kinh Duy Ma Cật Sở Thuyết' },
    { text: '“Không phóng dật là đường sống; phóng dật là đường chết. Người không phóng dật không chết; kẻ phóng dật như đã chết rồi.”', source: '— Kinh Pháp Cú, Phẩm Không Phóng Dật (Kệ 21)' },
    { text: '“Tâm này rất khó giữ, khinh động, thích dục lạc; lành thay điều phục tâm, tâm điều an lạc đến.”', source: '— Kinh Pháp Cú, Phẩm Tâm (Kệ 35)' },
    { text: '“Không nhìn lỗi người khác, người làm hay không làm; chỉ nhìn tự thân mình, có làm hay không làm.”', source: '— Kinh Pháp Cú, Phẩm Hoa (Kệ 50)' },
    { text: '“Như tảng đá kiên cố, không gió nào lay động; cũng vậy, giữa khen chê, người trí không dao động.”', source: '— Kinh Pháp Cú, Phẩm Hiền Trí (Kệ 81)' },
    { text: '“Tự mình làm điều ác, tự mình làm nhiễm ô; tự mình không làm ác, tự mình làm thanh tịnh. Tịnh, không tịnh tự mình, không ai thanh tịnh ai.”', source: '— Kinh Pháp Cú, Phẩm Tự Ngã (Kệ 165)' },
    { text: '“Lấy không giận thắng giận, lấy thiện thắng không thiện, lấy bố thí thắng tham, lấy chân thật thắng dối.”', source: '— Kinh Pháp Cú, Phẩm Phẫn Nộ (Kệ 223)' },
    { text: '“Chớ khinh điều ác nhỏ, cho rằng chưa đến mình; nước nhỏ giọt lâu ngày, bình lớn cũng đầy tràn.”', source: '— Kinh Pháp Cú, Phẩm Ác (Kệ 121)' },
    { text: '“Chớ khinh điều thiện nhỏ, cho rằng chưa đến mình; nước nhỏ giọt lâu ngày, người trí chứa đầy phước.”', source: '— Kinh Pháp Cú, Phẩm Ác (Kệ 122)' },
    { text: '“Nói ngàn lời vô ích, không bằng một lời hay; nghe xong lòng lắng dịu, dứt sạch mọi ưu phiền.”', source: '— Kinh Pháp Cú, Phẩm Ngàn (Kệ 100)' },
    { text: '“Hãy tự mình làm hòn đảo nương tựa cho chính mình, lấy Chánh pháp làm ngọn đèn soi sáng, chớ nương tựa một nơi nào khác.”', source: '— Kinh Đại Bát Niết-bàn (Trường Bộ Kinh)' },
    { text: '“Các hành là vô thường, hãy tinh tấn tu tập chớ có phóng dật.”', source: '— Kinh Đại Bát Niết-bàn (Lời di huấn cuối cùng của Đức Phật)' },
    { text: '“Người biết đủ, tuy nằm trên đất vẫn thấy an vui; kẻ không biết đủ, dù ở cõi trời cũng vẫn bất mãn.”', source: '— Kinh Phật Di Giáo' },
    { text: '“Chế ngự tâm tại một chỗ, thì không việc gì là không thành tựu.”', source: '— Kinh Phật Di Giáo' },
    { text: '“Đức nhẫn nhục thì dù trì giới hay khổ hạnh cũng không sánh bằng; người biết nhẫn mới gọi là bậc đại lực sĩ.”', source: '— Kinh Phật Di Giáo' },
    { text: '“Ít ham muốn thì không có sự cầu cạnh nịnh hót; biết đủ thì tâm thường an ổn, không bị năm dục lôi kéo.”', source: '— Kinh Bát Đại Nhân Giác' },
    { text: '“Người mắng chửi bậc hiền thiện cũng như ngửa mặt phun nước bọt lên trời, nước bọt chẳng đến trời mà rơi lại ngay mặt mình.”', source: '— Kinh Tứ Thập Nhị Chương' },
    { text: '“Bố thí và ái ngữ, lợi hành cùng đồng sự — bốn phép nhiếp hóa ấy nâng đỡ thế gian như trục nâng bánh xe.”', source: '— Kinh Tăng Chi Bộ (Tứ Nhiếp Pháp)' },
    { text: '“Không gần kẻ xấu ác, thân cận bậc hiền trí, kính lễ người đáng kính, là điềm lành tối thượng.”', source: '— Kinh Hạnh Phúc (Maṅgala Sutta)' },
    { text: '“Sống trong môi trường tốt, từng tạo phước thiện lành, tự hướng tâm chân chánh, là điềm lành tối thượng.”', source: '— Kinh Hạnh Phúc (Maṅgala Sutta)' },
    { text: '“Học rộng nghề tinh thông, giữ gìn giới hạnh đẹp, nói lời đầy ái ngữ, là điềm lành tối thượng.”', source: '— Kinh Hạnh Phúc (Maṅgala Sutta)' },
    { text: '“Biết khiêm cung nhẫn nhục, biết đủ và tri ân, đúng thời nghe Chánh pháp, là điềm lành tối thượng.”', source: '— Kinh Hạnh Phúc (Maṅgala Sutta)' },
    { text: '“Chạm việc đời thăng trầm, tâm không hề rúng động, không sầu, sạch, an ổn, là điềm lành tối thượng.”', source: '— Kinh Hạnh Phúc (Maṅgala Sutta)' },
    { text: '“Cũng như hoa sen sanh trong nước, lớn lên trong nước, vượt khỏi mặt nước mà không bị nước làm nhiễm ô; Đức Như Lai sanh ở đời nhưng vượt khỏi thế gian.”', source: '— Kinh Tương Ưng Bộ (Phẩm Hoa Sen)' },
    { text: '“Sống một ngày có trí tuệ và thiền định, còn quý hơn sống trăm năm không trí tuệ, không thiền định.”', source: '— Kinh Pháp Cú, Phẩm Ngàn (Kệ 111)' },
    { text: '“Thận trọng trong lời nói, khéo phòng hộ tâm ý, thân chớ làm điều ác — làm sạch ba nghiệp ấy là chứng đạo bậc Thánh nhân.”', source: '— Kinh Pháp Cú, Phẩm Đạo (Kệ 281)' },
    { text: '“Cái này có nên cái kia có; cái này sanh nên cái kia sanh. Cái này không nên cái kia không; cái này diệt nên cái kia diệt.”', source: '— Kinh Tương Ưng Bộ & Kinh Tạp A-hàm (Lý Duyên Khởi)' },
    { text: '“Ai thấy Duyên khởi là thấy Pháp; ai thấy Pháp là thấy Như Lai.”', source: '— Kinh Trung Bộ (Kinh Đại Ví Dụ Dấu Chân Voi)' },
    { text: '“Hương các loài hoa thơm không bay ngược chiều gió; nhưng hương của người đức hạnh tỏa ngát khắp mười phương.”', source: '— Kinh Pháp Cú, Phẩm Hoa (Kệ 54)' },
    { text: '“Ta là chủ nhân của nghiệp, là kẻ thừa tự của nghiệp; nghiệp là thai tạng, nghiệp là quyến thuộc, nghiệp là điểm tựa.”', source: '— Kinh Tăng Chi Bộ (Năm Pháp Quán Tưởng)' },
    { text: '“Các ngươi hãy tự mình tinh tấn lên; các Đức Như Lai chỉ là bậc Đạo Sư chỉ đường.”', source: '— Kinh Pháp Cú, Phẩm Đạo (Kệ 276)' },
    { text: '“Không có lửa nào bằng lửa tham, không có ác nào bằng sân hận, không có lưới nào bằng si mê.”', source: '— Kinh Pháp Cú, Phẩm Cấu Uế (Kệ 251)' },
    { text: '“Lành thay phòng hộ mắt, lành thay phòng hộ tai, lành thay phòng hộ mũi, lưỡi, thân, ý — phòng hộ tất cả thì thoát mọi khổ đau.”', source: '— Kinh Pháp Cú, Phẩm Tỳ-kheo (Kệ 361)' },
    { text: '“Khéo điều phục thân này, khéo điều phục lời nói, khéo điều phục tâm ý — bậc hiền trí phòng hộ ba nghiệp ấy sẽ giải thoát mọi khổ đau.”', source: '— Kinh Pháp Cú, Phẩm Phẫn Nộ (Kệ 234)' },
    { text: '“Nói lời đúng thời, đúng sự thật, dịu dàng, có lợi ích và xuất phát từ tâm từ — ấy là năm đặc tính của lời nói khéo.”', source: '— Kinh Tăng Chi Bộ (Năm Pháp Ái Ngữ)' },
    { text: '“Nếu tìm được bạn lành, cùng đi đường chân chánh, hãy hoan hỷ chánh niệm đồng hành; nếu không, thà sống một mình như voi chúa giữa rừng thanh vắng.”', source: '— Kinh Pháp Cú, Phẩm Voi (Kệ 328–329)' },
    { text: '“Cũng như hồ nước sâu, trong sáng và không gợn đục; người trí nghe Chánh pháp, tâm liền trở nên thanh tịnh.”', source: '— Kinh Pháp Cú, Phẩm Hiền Trí (Kệ 82)' },
    { text: '“Tất cả các pháp hữu vi đều như mộng, huyễn, bọt, bóng; như sương sớm, như điện chớp; hãy quán chiếu như vậy.”', source: '— Kinh Kim Cang Bát Nhã Ba La Mật' },
    { text: '“Quán chiếu thế gian vô thường, quốc độ mong manh; bốn đại khổ không, năm ấm vô ngã, sanh diệt biến dị hư ngụy không chủ.”', source: '— Kinh Bát Đại Nhân Giác (Điều Giác Thứ Nhất)' },
    { text: '“Tất cả các hành đều vô thường; tất cả các hành đều khổ; tất cả các pháp đều vô ngã — khi dùng tuệ quán thấy như vậy, hành giả nhàm lìa khổ đau.”', source: '— Kinh Pháp Cú, Phẩm Đạo (Tổng hợp ý Kệ 277–279 · HT. Thích Minh Châu dịch)' },
    { text: '“Phàm nghiệp đã tạo không tự mất; khi nhân duyên hội đủ, quả báo tự mình lãnh thọ.”', source: '— Kinh Đại Bảo Tích (Tụng Nhân Quả · Ý dịch gọn)' },
    { text: '“Kẻ phàm phu khi gặp cảm thọ khổ, liền sầu muộn, than khóc, tự bắn thêm mũi tên thứ hai vào tâm mình; còn bậc Thánh đệ tử chỉ chịu một thọ nơi thân chứ không chịu thêm khổ nơi tâm.”', source: '— Kinh Mũi Tên (Salla Sutta · Tương Ưng Bộ)' },
    { text: '“Tâm từ bi hỷ xả rộng lớn, vô lượng, không oán kết, không sân hận — hãy biến mãn khắp bốn phương thế giới.”', source: '— Kinh Trường Bộ (Tứ Vô Lượng Tâm)' },
    { text: '“Kho tàng thế gian có thể mất vì nước, lửa hay trộm cướp; chỉ có kho tàng bố thí, trì giới, điều phục và trí tuệ là đi theo ta mãi mãi.”', source: '— Kinh Kho Tàng (Nidhikaṇḍa Sutta · Tiểu Bộ Kinh)' },
    { text: '“Khổ thọ, lạc thọ hay bất khổ bất lạc thọ đều là vô thường, hữu vi, duyên sanh, có tánh biến hoại, tánh ly tham, tánh đoạn diệt.”', source: '— Kinh Tương Ưng Bộ (Tương Ưng Thọ)' },
    { text: '“Sắc như chùm bọt nước, thọ như bong bóng nước, tưởng như quáng nắng, hành như thân cây chuối, thức như trò ảo thuật.”', source: '— Kinh Tương Ưng Bộ (Kinh Bọt Nước)' },
    { text: '“Người giữ giới thanh tịnh được năm lợi ích: tài sản tăng trưởng, tiếng lành đồn xa, vào chúng không sợ hãi, lâm chung không mê loạn, sau khi mạng chung sanh cõi lành.”', source: '— Kinh Trường Bộ (Kinh Đại Bát Niết-bàn)' },
    { text: '“Này các Tỳ-kheo, ai biết sống với tâm không phóng dật, phòng hộ các căn, tiết độ ăn uống, tinh tấn chánh niệm — người ấy tiến gần đến Niết-bàn.”', source: '— Kinh Pháp Cú, Phẩm Không Phóng Dật (Kệ 32)' },
    { text: '“Không gì mang lại bất hạnh lớn bằng tâm không được tu tập; không gì mang lại hạnh phúc lớn bằng tâm được khéo tu tập và phòng hộ.”', source: '— Kinh Tăng Chi Bộ (Chương Một Pháp)' },
    { text: '“Khéo thay bố thí Pháp, thắng mọi thứ bố thí; vị Pháp thắng mọi vị; niềm vui trong Chánh pháp thắng mọi niềm vui.”', source: '— Kinh Pháp Cú, Phẩm Tham Ái (Kệ 354)' },
    { text: '“Nguyện cho tất cả chúng sanh không oan trái, không sân hận, không khổ thân, không khổ tâm, luôn giữ gìn mình được an vui.”', source: '— Kinh Từ Bi (Karaṇīya Metta Sutta)' }
  ];
  const DAILY_QUOTES = (Array.isArray(window.DAILY_QUOTES_365) && window.DAILY_QUOTES_365.length) ? window.DAILY_QUOTES_365 : FALLBACK_DAILY_QUOTES;


  // 45 Bài Thơ Thiền & Lời Khai Thị Của Chư Vị Tổ Sư, Thiền Sư Phật Giáo
  const ZEN_POEMS_AND_SAYINGS = [
    { type: 'poem', lines: ['Ở đời vui đạo hãy tùy duyên,', 'Đói đến thì ăn, mệt ngủ liền.', 'Trong nhà có báu thôi tìm kiếm,', 'Đối cảnh vô tâm chớ hỏi thiền.'], author: '— Phật Hoàng Trần Nhân Tông (Cư Trần Lạc Đạo Phú)' },
    { type: 'poem', lines: ['Xuân đi trăm hoa rụng,', 'Xuân đến trăm hoa cười.', 'Trước mắt việc đi mãi,', 'Trên đầu già đến rồi.', 'Chớ bảo xuân tàn hoa rụng hết,', 'Đêm qua sân trước một cành mai.'], author: '— Thiền sư Mãn Giác (Cáo Tật Thị Chúng)' },
    { type: 'poem', lines: ['Thân như bóng chớp có rồi không,', 'Cây cối xuân tươi, thu não nùng.', 'Mặc cuộc thịnh suy đừng sợ hãi,', 'Kìa kìa ngọn cỏ giọt sương đông.'], author: '— Thiền sư Vạn Hạnh (Thị Đệ Tử)' },
    { type: 'poem', lines: ['Bồ-đề vốn không cây,', 'Gương sáng cũng chẳng đài.', 'Xưa nay không một vật,', 'Nào chỗ dính trần ai?'], author: '— Lục Tổ Huệ Năng (Pháp Bảo Đàn Kinh)' },
    { type: 'poem', lines: ['Mây trắng bay ngang núi,', 'Suối trong chảy xuống khe.', 'Đạo ngay trong bước nhỏ,', 'Cần gì hỏi đi về?'], author: '— Kệ Thiền Cổ Đức' },
    { type: 'poem', lines: ['Trăm năm trong cõi vô thường,', 'Biết buông một chút, nhẹ đường thảnh thơi.', 'Giữ lòng trong sáng giữa đời,', 'Sóng xô chẳng động, hoa cười nắng mai.'], author: '— Thiền Ngôn Tịnh Tâm' },
    { type: 'prose', text: '“Hạnh phúc không nằm ở nơi ta sẽ đến trong tương lai, mà có mặt ngay trong từng hơi thở vào, hơi thở ra và từng bước chân chánh niệm của giây phút hiện tại.”', author: '— Thiền sư Thích Nhất Hạnh' },
    { type: 'prose', text: '“Biết vọng không theo là tu. Mỗi khi vọng tưởng dấy lên, chỉ cần nhận ra nó là hư vọng rồi mỉm cười buông xuống, tâm tự khắc sáng trong.”', author: '— Hòa thượng Thích Thanh Từ' },
    { type: 'poem', lines: ['Lòng trần dứt sạch không vương bận,', 'Một tiếng chuông ngân rộn cõi thiền.', 'Gió mát trăng thanh đâu phải kiếm,', 'Tâm bình thế giới tự bình yên.'], author: '— Kệ Thiền Tĩnh Lặng' },
    { type: 'prose', text: '“Dù bận rộn đến đâu, mỗi ngày hãy dành mười lăm phút lắng lòng niệm Phật hoặc nhìn lại hơi thở — ấy là tư lương quý báu nhất giữ cho tâm không đánh mất mình.”', author: '— Tổ Ấn Quang (Ấn Quang Đại Sư Văn Sao)' },
    { type: 'poem', lines: ['Trúc biếc hoa vàng đâu chẳng phải,', 'Chân như hiện hữu khắp mười phương.', 'Nhìn hoa thấy rõ hoa không trụ,', 'Nghe gió lòng thanh nhẹ vấn vương.'], author: '— Ý Thiền Vô Môn Quan' },
    { type: 'poem', lines: ['Xuân có trăm hoa, thu có trăng,', 'Hạ có gió mát, đông có tuyết.', 'Nếu chẳng việc thừa bận lòng người,', 'Chính là mùa đẹp nhất nhân gian.'], author: '— Thiền sư Vô Môn Huệ Khai' },
    { type: 'prose', text: '“Sống một đời thiểu dục tri túc: ít ham muốn thì tâm tự do, biết đủ thì thân thường an lạc. Sự giàu có đích thực là lòng không còn thiếu thốn.”', author: '— Đại sư Hoằng Nhất (Lý Thúc Đồng)' },
    { type: 'poem', lines: ['Đói ăn khát uống lẽ thường thôi,', 'Sáng ngắm mây bay, tối ngắm trời.', 'Chẳng luận hơn thua cùng thế sự,', 'Giữ tâm thanh tịnh giữa dòng đời.'], author: '— Cảm tác theo tinh thần Thiền sư Tuệ Trung Thượng Sĩ' },
    { type: 'prose', text: '“Làm điều lành chớ mong người biết, gặp chuyện nghịch chớ vội oán trời; nhân quả rành rành như bóng theo hình, cứ bền tâm mà đi.”', author: '— Đại sư Liên Trì (Trúc Song Tùy Bút)' },
    { type: 'poem', lines: ['Đêm thanh trăng sáng chiếu bên thềm,', 'Hơi thở đi về nhẹ dịu êm.', 'Quá khứ qua rồi không giữ lại,', 'Tương lai chưa đến chẳng ưu phiền.'], author: '— Kệ Quán Niệm Hiện Tại' },
    { type: 'prose', text: '“Một ngày không làm thì một ngày không ăn — tu hành không tách rời lao động và bổn phận hằng ngày, mà chính là đem chánh niệm vào từng việc tay làm.”', author: '— Thiền sư Bách Trượng Hoài Hải' },
    { type: 'poem', lines: ['Thuyền từ lặng lẽ vượt sông mê,', 'Một niệm quay đầu thấy bến quê.', 'Sóng gió ngoài kia dầu dậy sóng,', 'Lòng sen bất nhiễm vẫn hương về.'], author: '— Kệ Tịnh Độ Tông' },
    { type: 'prose', text: '“Thấy lỗi mình là bậc trí, chỉ thấy lỗi người là mê lầm. Sửa được một tật xấu nơi thân tâm mình còn quý hơn tranh thắng ngàn lời với thế gian.”', author: '— Lục Tổ Huệ Năng' },
    { type: 'poem', lines: ['Núi xanh vốn chẳng đổi thay,', 'Mây trắng tự đến, tự bay ngang trời.', 'Tâm ta như núi giữa đời,', 'Vui buồn như áng mây trôi thoáng qua.'], author: '— Thiền Ngôn Phương Đông' },
    { type: 'prose', text: '“Niệm Phật cốt ở tâm chí thành và câu niệm rõ ràng: miệng niệm rành rẽ, tai nghe phân minh, tâm ghi từng chữ, lâu ngày tự nhiên nhiếp phục được tán loạn.”', author: '— Tổ Ấn Quang' },
    { type: 'poem', lines: ['Đường tu chẳng ở chốn non cao,', 'Ngay giữa gia đình, giữa ngọt ngào.', 'Một lời ái ngữ xoa dịu khổ,', 'Một niệm bao dung sáng tựa sao.'], author: '— Thiền Trong Đời Thường' },
    { type: 'prose', text: '“Khi cơn giận dấy lên, đừng vội nói cũng đừng vội làm; hãy quay về hít thở sâu ba hơi và quán sát ngọn lửa ấy đang tự thiêu đốt chính mình trước tiên.”', author: '— Thiền sư Thích Nhất Hạnh' },
    { type: 'poem', lines: ['Hạt sương đọng lá sớm mai,', 'Lung linh phản chiếu cả đài nắng lên.', 'Đời người tuy ngắn tựa tên,', 'Sống sâu từng phút hóa nên vĩnh hằng.'], author: '— Kệ Vô Thường' },
    { type: 'prose', text: '“Đạo Phật không phải là tôn giáo của sự cầu xin, mà là con đường của sự hiểu biết và thương yêu — hiểu càng sâu thì thương càng rộng.”', author: '— Hòa thượng Thích Thiện Hoa' },
    { type: 'poem', lines: ['Sông dài chảy mãi chẳng quay đầu,', 'Người trí nhìn đời chẳng lụy sầu.', 'Lấy giới làm thuyền, định làm lái,', 'Bờ kia giải thoát há còn đâu.'], author: '— Kệ Giới Định Tuệ' },
    { type: 'prose', text: '“Chỉ cần làm chủ được chính mình ngay tại chỗ đang đứng, thì nơi nào ta đứng cũng đều là đạo tràng chân thật.”', author: '— Thiền sư Lâm Tế Nghĩa Huyền' },
    { type: 'poem', lines: ['Trà nóng hương thơm quyện sớm mai,', 'Chén đầy hay vơi chẳng phân hai.', 'Uống trà chỉ biết đang uống trà,', 'Phút ấy an nhiên vượt tháng ngày.'], author: '— Ý Thiền Triệu Châu (Khiết Trà Khứ)' },
    { type: 'prose', text: '“Đừng đợi đến lúc rảnh rỗi mới tu, cũng đừng đợi đến lúc hết phiền não mới sống an vui; chính trong lúc bận rộn và khó khăn là lúc công phu chánh niệm thiết thực nhất.”', author: '— Hòa thượng Thích Thanh Từ' },
    { type: 'poem', lines: ['Một đóa sen vàng nở giữa bùn,', 'Chẳng chê bùn đục, chẳng phô hương.', 'Người tu giữa chốn nhân gian khổ,', 'Mượn cảnh rèn tâm tỏ đạo trường.'], author: '— Kệ Hoa Sen' },
    { type: 'prose', text: '“Muốn gia đình hòa thuận, trước hết mỗi người bớt đi một câu trách móc và thêm vào một phút lắng nghe bằng tâm từ ái.”', author: '— Lời Khuyên Hành Trì Tại Gia' },
    { type: 'poem', lines: ['Gió thổi qua rừng trúc,', 'Gió qua, trúc chẳng lưu.', 'Chim bay qua mặt nước,', 'Chim đi, nước chẳng sầu.'], author: '— Thái Căn Đàm (Hồng Ứng Minh)' },
    { type: 'prose', text: '“Học Phật là học nhìn lại chính mình; nhìn lại chính mình là quên đi cái ngã chấp hẹp hòi; quên đi ngã chấp là hòa điệu với vạn vật.”', author: '— Thiền sư Đạo Nguyên (Dōgen)' },
    { type: 'poem', lines: ['Sáng thỉnh chuông ngân tỉnh giấc nồng,', 'Chiều lần hạt chuỗi lắng tơ lòng.', 'Mỗi ngày gieo một mầm nhân thiện,', 'Phước huệ âm thầm tự trổ bông.'], author: '— Kệ Công Phu Nhật Dụng' },
    { type: 'prose', text: '“Đức nhẫn nhục không phải là yếu đuối cam chịu, mà là sức mạnh nội tâm vững chãi giúp ta không bị lời nói hay hoàn cảnh bên ngoài điều khiển.”', author: '— Hòa thượng Thích Minh Châu' },
    { type: 'poem', lines: ['Đèn trí tuệ thắp giữa đêm trường,', 'Xua tan sương khói chốn vô thường.', 'Mỗi bước đi qua đều tỉnh thức,', 'Cỏ hoa bên lối cũng tỏa hương.'], author: '— Kệ Trí Tuệ' },
    { type: 'prose', text: '“Có ba việc không thể xem nhẹ: một niệm thiện nhỏ có thể mở ra vận lành, một lời nói dịu dàng có thể cứu một tâm hồn, và một phút tĩnh tâm có thể đổi cả một ngày.”', author: '— Đại sư Hoằng Nhất' },
    { type: 'poem', lines: ['Trăng in đáy nước nước không động,', 'Nước chảy trăng còn mãi sáng trong.', 'Tâm giữ định tĩnh giữa muôn sự,', 'Dẫu đổi thay nhiều chẳng ngại ngùng.'], author: '— Thiền sư Vĩnh Gia Huyền Giác (Chứng Đạo Ca)' },
    { type: 'prose', text: '“Hãy biết ơn cả những người thuận duyên giúp đỡ ta và những nghịch cảnh thử thách ta — thuận duyên nuôi lớn lòng từ, nghịch duyên rèn luyện sức nhẫn.”', author: '— Đại sư Ngẫu Ích' },
    { type: 'poem', lines: ['Non cao nước biếc vốn không lời,', 'Chỉ kẻ lặng tâm mới thấu thôi.', 'Buông bớt lo toan nghe tiếng gió,', 'Thấy cả mùa xuân ở trong người.'], author: '— Kệ An Nhiên' },
    { type: 'prose', text: '“Khi ta bớt đòi hỏi người khác phải giống ý mình, lòng tự nhiên rộng mở như bầu trời — mây đen có kéo đến rồi cũng lặng lẽ tan đi.”', author: '— Thiền sư Ajahn Chah' },
    { type: 'poem', lines: ['Chuông khuya thong thả điểm canh tàn,', 'Gột sạch bụi trần, nhẹ thế gian.', 'Một niệm quay về nương Tam Bảo,', 'Bình minh bừng sáng cõi tâm an.'], author: '— Thiền sư Huyền Quang (Cảm tác)' },
    { type: 'prose', text: '“Cúng dường lớn nhất không phải mâm cao cỗ đầy, mà là giữ gìn năm giới thanh tịnh, hiếu thảo với cha mẹ và sống chân thật không hại chúng sanh.”', author: '— Lời Dạy Chư Tôn Đức' },
    { type: 'poem', lines: ['Tay nắm chặt thì trong tay chẳng có,', 'Tay mở ra là cả cõi trời cao.', 'Biết buông xả những điều không giữ được,', 'Lòng nhẹ tênh như cánh hạc bay vào.'], author: '— Kệ Buông Xả' },
    { type: 'prose', text: '“Mỗi sáng thức dậy là một ngày mới tinh khôi: hãy mỉm cười tri ân vì mình còn đủ sức khỏe để sống tử tế, làm việc chân chính và nuôi dưỡng tâm lành.”', author: '— Thiền sư Thích Nhất Hạnh' }
  ];

  const DEFAULT_MALA_MANTRAS = [
    { id: 'a-di-da-6', title: 'Nam Mô A Di Đà Phật', cat: 'phat-bo-tat', desc: 'Pháp môn Tịnh Độ · Cầu vãng sanh Tây Phương Cực Lạc' },
    { id: 'a-di-da-4', title: 'A Di Đà Phật', cat: 'phat-bo-tat', desc: 'Niệm 4 chữ · Nhiếp tâm gọn nhẹ, dễ trì niệm' },
    { id: 'thich-ca', title: 'Nam Mô Bổn Sư Thích Ca Mâu Ni Phật', cat: 'phat-bo-tat', desc: 'Đức Phật Bổn Sư giáo chủ cõi Ta Bà' },
    { id: 'quan-the-am', title: 'Nam Mô Quán Thế Âm Bồ Tát', cat: 'phat-bo-tat', desc: 'Đại Từ Đại Bi · Cứu khổ cứu nạn, gia đạo bình an' },
    { id: 'dai-the-chi', title: 'Nam Mô Đại Thế Chí Bồ Tát', cat: 'phat-bo-tat', desc: 'Nhiếp trọn sáu căn · Tịnh niệm tương tục' },
    { id: 'dia-tang', title: 'Nam Mô Địa Tạng Vương Bồ Tát', cat: 'phat-bo-tat', desc: 'Đại Nguyện · Báo hiếu cha mẹ, tiêu trừ nghiệp chướng' },
    { id: 'duoc-su', title: 'Nam Mô Dược Sư Lưu Ly Quang Vương Phật', cat: 'phat-bo-tat', desc: 'Tiêu tai diên thọ · Cầu sức khỏe, thân tâm an lạc' },
    { id: 'di-lac', title: 'Nam Mô Đương Lai Hạ Sanh Di Lặc Tôn Phật', cat: 'phat-bo-tat', desc: 'Từ Thị Bồ Tát · Nuôi dưỡng tâm hoan hỷ, bao dung' },
    { id: 'van-thu', title: 'Nam Mô Đại Trí Văn Thù Sư Lợi Bồ Tát', cat: 'phat-bo-tat', desc: 'Đại Trí Tuệ · Khai mở sáng suốt, học hành hanh thông' },
    { id: 'pho-hien', title: 'Nam Mô Đại Hạnh Phổ Hiền Bồ Tát', cat: 'phat-bo-tat', desc: 'Đại Hạnh · Thực hành mười đại nguyện rộng lớn' },
    { id: 'chuan-de', title: 'Nam Mô Thất Câu Chi Phật Mẫu Chuẩn Đề', cat: 'phat-bo-tat', desc: 'Thanh tịnh thân tâm · Thành tựu thiện nguyện' },
    { id: 'om-mani', title: 'Om Mani Padme Hum', cat: 'than-chu', desc: 'Lục Tự Đại Minh Chân Ngôn · Lòng từ bi rộng lớn' },
    { id: 'chu-duoc-su', title: 'Tayatha Om Bekanze Bekanze Maha Bekanze Radza Samudgate Soha', cat: 'than-chu', desc: 'Tâm Chú Phật Dược Sư · Tiêu trừ bệnh khổ' },
    { id: 'chu-bat-nha', title: 'Gate Gate Pāragate Pārasaṃgate Bodhi Svāhā', cat: 'than-chu', desc: 'Tâm Chú Bát Nhã Ba La Mật Đa · Trí tuệ giải thoát' },
    { id: 'chu-tara', title: 'Om Tare Tuttare Ture Svaha', cat: 'than-chu', desc: 'Tâm Chú Lục Độ Phật Mẫu Tara Xanh · Vượt qua lo âu' },
    { id: 'chu-van-thu', title: 'Om Ah Ra Pa Tsa Na Dhi', cat: 'than-chu', desc: 'Tâm Chú Văn Thù Sư Lợi · Tăng trưởng trí tuệ' },
    { id: 'chu-chuan-de', title: 'Om Cale Cule Cundi Svaha', cat: 'than-chu', desc: 'Tâm Chú Phật Mẫu Chuẩn Đề · Hộ trì thanh tịnh' },
    { id: 'chu-dia-tang', title: 'Om Pramardane Svaha', cat: 'than-chu', desc: 'Tâm Chú Diệt Định Nghiệp Địa Tạng Bồ Tát' }
  ];

  window.SUTRA_LIBRARY = window.SUTRA_LIBRARY || {};
  const SUTRA_DATA = window.SUTRA_LIBRARY;
  const CATALOG = Array.isArray(window.SUTRA_CATALOG) ? window.SUTRA_CATALOG : [];
  const LOADED_SCRIPTS = new Set();

  const DEITY_MAP = {
    'a-di-da': { file: 'images/deities/a-di-da.png', name: 'Đức Phật A Di Đà' },
    'thich-ca': { file: 'images/deities/thich-ca.png', name: 'Đức Phật Thích Ca Mâu Ni' },
    'duoc-su': { file: 'images/deities/duoc-su.png', name: 'Đức Phật Dược Sư' },
    'quan-the-am': { file: 'images/deities/quan-the-am.png', name: 'Quán Thế Âm Bồ Tát' },
    'dia-tang': { file: 'images/deities/dia-tang.png', name: 'Địa Tạng Vương Bồ Tát' },
    'lien-hoa-sinh': { file: 'images/deities/lien-hoa-sinh.png', name: 'Đức Liên Hoa Sinh' },
    'di-lac': { file: 'images/deities/di-lac.png', name: 'Đức Phật Di Lặc' },
    'dai-the-chi': { file: 'images/deities/dai-the-chi.png', name: 'Đại Thế Chí Bồ Tát' },
    'van-thu': { file: 'images/deities/van-thu.png', name: 'Văn Thù Sư Lợi Bồ Tát' },
    'pho-hien': { file: 'images/deities/pho-hien.png', name: 'Phổ Hiền Bồ Tát' },
    'chuan-de': { file: 'images/deities/chuan-de.png', name: 'Phật Mẫu Chuẩn Đề' },
    'tara-xanh': { file: 'images/deities/tara-xanh.png', name: 'Lục Độ Phật Mẫu Tara Xanh' }
  };

  function resolveTrackDeityKey(track) {
    if (!track) return 'lotus';
    if (track.deity && DEITY_MAP[track.deity]) return track.deity;
    if (track.deity === 'lotus') return 'lotus';
    const id = String(track.id || '').toLowerCase();
    if (id.includes('a-di-da') || id.includes('vang-sanh')) return 'a-di-da';
    if (id.includes('thich-ca') || id.includes('bat-nha') || id.includes('lang-nghiem') || id.includes('phap-hoa')) return 'thich-ca';
    if (id.includes('duoc-su')) return 'duoc-su';
    if (id.includes('quan-am') || id.includes('dai-bi') || id.includes('om-mani') || id.includes('pho-mon')) return 'quan-the-am';
    if (id.includes('dia-tang')) return 'dia-tang';
    if (id.includes('lien-hoa-sinh')) return 'lien-hoa-sinh';
    if (id.includes('di-lac')) return 'di-lac';
    if (id.includes('dai-the-chi')) return 'dai-the-chi';
    if (id.includes('van-thu')) return 'van-thu';
    if (id.includes('pho-hien')) return 'pho-hien';
    if (id.includes('chuan-de')) return 'chuan-de';
    if (id.includes('tara')) return 'tara-xanh';
    return 'lotus';
  }

  function resolveTrackLang(track) {
    if (!track) return '';
    if (track.lang) return track.lang;
    const lbl = String(track.catLabel || '').toLowerCase();
    const id = String(track.id || '').toLowerCase();
    if (lbl.includes('hoa') || id.endsWith('-hoa')) return 'Hoa';
    if (lbl.includes('phạn') || id.endsWith('-phan') || id.includes('om-mani') || id.includes('tara') || id.includes('dai-bi-thap-nhat-dien')) return 'Phạn';
    if (lbl.includes('việt') || id.endsWith('-viet')) return 'Việt';
    return '';
  }

  const DEFAULT_TRACKS = [
    { num: '01', id: 'a-di-da-6-chu', file: 'audio/01-a-di-da-6-chu.mp3', short: 'A Di Đà 6 chữ', title: 'Nam Mô A Di Đà Phật (6 Chữ · Thầy Thích Trí Thoát)', cat: 'niem-phat', catLabel: 'Niệm Danh Hiệu Phật', artist: 'TT. Thích Trí Thoát · Điệu niệm chậm rãi lặp 24/24', duration: 900, freq: 220, tempo: 1.4, ready: false },
    { num: '02', id: 'a-di-da-4-chu', file: 'audio/02-a-di-da-4-chu.mp3', short: 'A Di Đà 4 chữ', title: 'A Di Đà Phật (4 Chữ · Nhịp Kinh Hành)', cat: 'niem-phat', catLabel: 'Niệm Danh Hiệu Phật', artist: 'TT. Thích Trí Thoát · Nhịp đều dễ nhiếp tâm', duration: 900, freq: 246.94, tempo: 1.0, ready: false }
  ];
  const TRACKS = (Array.isArray(window.AUDIO_CATALOG) && window.AUDIO_CATALOG.length) ? window.AUDIO_CATALOG : DEFAULT_TRACKS;

  const FOUR_NOBLE_TRUTHS = [
    {
      step: 1,
      short: 'Khổ Đế',
      title: 'Khổ Đế (Sự thật về khổ — Quả thế gian)',
      desc: 'Chân lý thứ nhất chỉ rõ bản chất bất toàn, vô thường của đời sống trong sanh tử luân hồi. Kinh điển phân làm Tam khổ (Khổ khổ, Hoại khổ, Hành khổ) và Bát khổ: Sanh, Lão, Bệnh, Tử, Ái biệt ly (xa người thương), Oán tắng hội (gặp kẻ ghét), Cầu bất đắc (mong cầu không toại) và Ngũ ấm xí thạnh (năm uẩn nung nấu).',
      extraLabel: 'Chuyển Pháp Luân (Tri khổ)',
      extra: 'Khổ Đế là sự thật cần phải nhận biết rõ ràng, trung thực — không trốn tránh cũng không bi quan chán đời.',
      practice: 'Quán sát tính vô thường, bất toàn nơi thân tâm ngũ uẩn để sanh tâm tỉnh giác, không đắm chấp vào cảnh giới tạm bợ và phát khởi chí nguyện tu học.'
    },
    {
      step: 2,
      short: 'Tập Đế',
      title: 'Tập Đế (Nguyên nhân sanh khổ — Nhân thế gian)',
      desc: '“Tập” là sự tích tụ, chiêu cảm. Gốc rễ dẫn đến khổ đau và luân hồi là Vô minh (không thấy rõ Tứ Đế, vô thường, vô ngã) cùng các Phiền não (căn bản là Tham, Sân, Si, Mạn, Nghi, Ác kiến — đặc biệt là ba thứ Ái dục: Dục ái, Hữu ái, Phi hữu ái) thúc đẩy thân, khẩu, ý tạo tác nghiệp lực.',
      extraLabel: 'Chuyển Pháp Luân (Đoạn tập)',
      extra: 'Tập Đế là nguyên nhân sanh tử cần phải từng bước đoạn trừ ngay từ gốc phiền não và nghiệp bất thiện.',
      practice: 'Nhận diện rõ tham ái, sân hận và chấp ngã ngay khi vừa khởi tâm; kiên quyết không nuôi dưỡng phiền não để chặn đứng nhân sanh khổ.'
    },
    {
      step: 3,
      short: 'Diệt Đế',
      title: 'Diệt Đế (Sự diệt khổ — Niết-bàn tịch tịnh)',
      desc: '“Diệt” là đoạn tận hoàn toàn vô minh, tham ái và mọi phiền não, chấm dứt luân hồi sanh tử, chứng đắc cảnh giới Niết-bàn an lạc tuyệt đối. Kinh điển chia làm hai bậc: Hữu dư y Niết-bàn (đã dứt sạch phiền não nhưng vẫn còn thân báo ngũ uẩn) và Vô dư y Niết-bàn (đã xả bỏ cả thân ngũ uẩn, hoàn toàn giải thoát).',
      extraLabel: 'Chuyển Pháp Luân (Chứng diệt)',
      extra: 'Diệt Đế là quả vị thanh tịnh xuất thế gian cần phải tự mình tu chứng, không phải sự hư vô mà là tâm hoàn toàn vắng lặng phiền não.',
      practice: 'Xác lập chánh kiến về mục tiêu giải thoát: lấy sự ly dục, đoạn trừ tham – sân – si làm thước đo tiến bộ trên đường tu.'
    },
    {
      step: 4,
      short: 'Đạo Đế',
      title: 'Đạo Đế (Con đường diệt khổ — Nhân xuất thế gian)',
      desc: 'Con đường Trung Đạo do Đức Phật chứng ngộ và truyền dạy, xa lìa hai cực đoan là đắm say dục lạc và ép xác khổ hạnh. Đạo Đế bao gồm 37 Phẩm Trợ Đạo (Tứ Niệm Xứ, Tứ Chánh Cần, Tứ Như Ý Túc, Ngũ Căn, Ngũ Lực, Thất Giác Chi và Bát Chánh Đạo), quy tụ trong Tam Vô Lậu Học: Giới – Định – Tuệ.',
      extraLabel: 'Chuyển Pháp Luân (Tu đạo)',
      extra: 'Đạo Đế là phương pháp hành trì chân chánh cần phải thực tập bền bỉ để chuyển hóa từ phàm phu đến Thánh quả.',
      practice: 'Tu tập tuần tự Giới – Định – Tuệ qua tám chi phần Bát Chánh Đạo (mục kế bên) trong sinh hoạt, công việc và thời khóa hằng ngày.'
    }
  ];

  const EIGHTFOLD_PATH = [
    {
      step: 1,
      short: 'Chánh Kiến',
      group: 'Tuệ học',
      title: '1. Chánh Kiến (Thấy biết chân chánh)',
      desc: 'Nhận thức sáng suốt đúng như thật về Tứ Diệu Đế, lý Duyên Khởi, Luật Nhân Quả – Nghiệp Báo và Tam Pháp Ấn (Vô thường, Khổ, Vô ngã); xa lìa các tà kiến như chấp thường, chấp đoạn hay phủ nhận nhân quả.',
      practice: 'Học hỏi Chánh pháp từ kinh điển và thiện tri thức; quán chiếu mọi sự việc dưới ánh sáng nhân duyên và nhân quả, không tin theo mê tín dị đoan.'
    },
    {
      step: 2,
      short: 'Chánh Tư Duy',
      group: 'Tuệ học',
      title: '2. Chánh Tư Duy (Suy nghĩ chân chánh)',
      desc: 'Hướng tâm tư duy theo ba phương diện thanh tịnh: Ly dục tư duy (suy nghĩ xuất ly, buông xả tham đắm), Vô sân tư duy (suy nghĩ từ bi, không oán hận) và Bất hại tư duy (suy nghĩ không làm tổn hại chúng sanh).',
      practice: 'Thường xuyên quán chiếu ý niệm của mình; khi khởi tâm tham dục, sân giận hay muốn hại người liền chuyển hướng sang tâm buông xả và từ bi.'
    },
    {
      step: 3,
      short: 'Chánh Ngữ',
      group: 'Giới học',
      title: '3. Chánh Ngữ (Lời nói chân thật, hòa nhã)',
      desc: 'Xa lìa bốn ác nghiệp về miệng: không nói dối (vọng ngữ), không nói hai chiều gây chia rẽ (lưỡng thiệt), không nói lời thô ác chửi rủa (ác khẩu) và không nói lời thêu dệt vô ích (ỷ ngữ).',
      practice: 'Giữ lời nói chân thật, đúng lúc, hòa nhã và đem lại lợi ích; thận trọng kiểm soát khẩu nghiệp trong giao tiếp gia đình và xã hội.'
    },
    {
      step: 4,
      short: 'Chánh Nghiệp',
      group: 'Giới học',
      title: '4. Chánh Nghiệp (Hành động chân chánh)',
      desc: 'Giữ gìn thân nghiệp trong sạch, hợp đạo lý; xa lìa ba ác nghiệp về thân là sát sanh, trộm cắp và tà dâm; đồng thời siêng làm các việc thiện lành hộ trì sự sống và lợi ích cho tha nhân.',
      practice: 'Giữ gìn ngũ giới nơi thân, tôn trọng mạng sống, tài sản và hạnh phúc của mọi người, mọi loài trong từng hành động hằng ngày.'
    },
    {
      step: 5,
      short: 'Chánh Mạng',
      group: 'Giới học',
      title: '5. Chánh Mạng (Nghề nghiệp chân chính)',
      desc: 'Nuôi sống bản thân và gia đình bằng nghề nghiệp lương thiện, trong sạch; xa lìa tà mạng như buôn bán vũ khí, buôn bán người, sát sanh, buôn bán chất say nghiện, chất độc, gian lận hay hành nghề mê tín.',
      practice: 'Hành nghề trung thực, không vì lợi riêng mà gây tổn hại cho chúng sanh và xã hội; nuôi dưỡng đời sống thiểu dục tri túc.'
    },
    {
      step: 6,
      short: 'Chánh Tinh Tấn',
      group: 'Định học',
      title: '6. Chánh Tinh Tấn (Siêng năng đúng Chánh pháp)',
      desc: 'Nỗ lực bền bỉ thực hành Tứ Chánh Cần: ngăn ngừa các pháp ác chưa sanh không cho sanh; đoạn trừ các pháp ác đã sanh; phát khởi các pháp thiện chưa sanh; và duy trì, tăng trưởng các pháp thiện đã sanh.',
      practice: 'Giữ thời khóa tu tập đều đặn mỗi ngày, tinh tấn nhưng điều hòa, không nóng vội thái quá cũng không giải đãi buông lung.'
    },
    {
      step: 7,
      short: 'Chánh Niệm',
      group: 'Định học',
      title: '7. Chánh Niệm (Tỉnh giác trên Tứ Niệm Xứ)',
      desc: 'Ghi nhận rõ ràng, liên tục và không quên mất trên bốn lãnh vực (Tứ Niệm Xứ): quán thân (thân thể, hơi thở), quán thọ (cảm giác khổ, lạc, xả), quán tâm (trạng thái tâm) và quán pháp (các pháp thiện, bất thiện).',
      practice: 'Sống tỉnh thức trong từng hơi thở, bước đi và việc làm hiện tại để điều phục tham ưu, không để tâm phóng dật chạy theo quá khứ hay vị lai.'
    },
    {
      step: 8,
      short: 'Chánh Định',
      group: 'Định học',
      title: '8. Chánh Định (Tâm chuyên nhất thanh tịnh)',
      desc: 'Ly dục, ly các pháp bất thiện, nhiếp tâm an trú vững vàng vào một đối tượng thanh tịnh (như hơi thở, đề mục quán chiếu hoặc danh hiệu Phật), tuần tự thành tựu bốn bậc Thiền định (Tứ Thiền) để phát sanh trí tuệ giải thoát.',
      practice: 'Dành thời gian tĩnh tọa, niệm Phật hoặc quán niệm hơi thở mỗi ngày để tâm lắng dịu, định tĩnh và sáng suốt.'
    }
  ];

  const FIVE_AGGREGATES = [
    {
      step: 1,
      short: 'Sắc',
      title: '1. Sắc Uẩn (Rūpa — Nhóm yếu tố vật chất)',
      desc: 'Toàn bộ phần vật chất do Tứ đại chủng (Đất, Nước, Gió, Lửa) hòa hợp tạo thành, gồm Ngũ căn (mắt, tai, mũi, lưỡi, thân — nội sắc) và Ngũ trần (sắc, thanh, hương, vị, xúc — ngoại sắc). Bản chất của sắc là luôn bị biến hoại theo duyên nóng lạnh, đói khát, già bệnh.',
      extraLabel: 'Kinh Tương Ưng Bộ (Kinh Bọt Nước)',
      extra: '“Sắc như chùm bọt nước” — do duyên tụ họp mà hiện tướng, rồi tan vỡ nhanh chóng, không có tự thể bền vững.',
      practice: 'Quán chiếu thân tứ đại là duyên sanh, vô thường và vô ngã; chăm sóc thân khỏe mạnh để tu học nhưng không đắm chấp vào hình sắc.'
    },
    {
      step: 2,
      short: 'Thọ',
      title: '2. Thọ Uẩn (Vedanā — Nhóm cảm thọ)',
      desc: 'Sự lãnh nạp, cảm giác sinh khởi khi sáu căn tiếp xúc với sáu trần, gồm ba loại: Lạc thọ (cảm giác dễ chịu), Khổ thọ (cảm giác khó chịu) và Xả thọ (cảm giác bất khổ bất lạc — trung tính). Thọ uẩn là duyên sanh, vô thường và vô ngã.',
      extraLabel: 'Kinh Tương Ưng Bộ (Kinh Bọt Nước)',
      extra: '“Thọ như bong bóng nước” — vừa nổi lên trên mặt nước dưới cơn mưa đã vỡ tan ngay tức khắc.',
      practice: 'Khi cảm thọ khởi lên, chánh niệm nhận biết rõ “đây là lạc thọ, khổ thọ hay xả thọ đang sanh diệt”, không chạy theo tham đắm hay sân hận.'
    },
    {
      step: 3,
      short: 'Tưởng',
      title: '3. Tưởng Uẩn (Saññā — Nhóm tri giác & ghi nhớ)',
      desc: 'Chức năng nhận biết tướng trạng và đặc điểm của đối tượng (như phân biệt màu sắc, hình dáng, âm thanh, mùi vị...), đặt tên, lưu giữ ấn tượng và hồi tưởng quá khứ hoặc hình dung tương lai.',
      extraLabel: 'Kinh Tương Ưng Bộ (Kinh Bọt Nước)',
      extra: '“Tưởng như ánh nắng quáng (ảo ảnh)” — khiến kẻ khát tưởng lầm là mặt nước, cũng như vọng tưởng dễ che mờ thực tướng.',
      practice: 'Nhận rõ tưởng chỉ là sự ghi nhận tướng trạng theo tập quán, tránh đồng hóa các suy diễn chủ quan với sự thật khách quan.'
    },
    {
      step: 4,
      short: 'Hành',
      title: '4. Hành Uẩn (Saṅkhāra — Nhóm tâm sở tạo tác)',
      desc: 'Bao gồm toàn bộ các tâm sở chuyển biến và tạo tác của tâm (50 tâm sở trừ Thọ và Tưởng, trong đó Tác ý — Cetanā giữ vai trò chủ đạo), gồm các tâm hành thiện, bất thiện và vô ký. Hành uẩn trực tiếp dẫn dắt thân, khẩu, ý tạo tác nghiệp lực.',
      extraLabel: 'Kinh Tương Ưng Bộ (Kinh Bọt Nước)',
      extra: '“Hành như thân cây chuối” — lột hết từng lớp bẹ thì bên trong trống rỗng, không tìm thấy lõi gỗ thật.',
      practice: 'Tỉnh giác quan sát tác ý trước khi hành động và phát ngôn; đoạn trừ các tâm hành bất thiện (tham, sân, si) và vun bồi các thiện tâm sở.'
    },
    {
      step: 5,
      short: 'Thức',
      title: '5. Thức Uẩn (Viññāṇa — Nhóm nhận thức phân biệt)',
      desc: 'Sự nhận biết phân biệt sanh khởi khi căn tiếp xúc trần, gồm 6 thức (Nhãn thức, Nhĩ thức, Tỷ thức, Thiệt thức, Thân thức và Ý thức; trong Duy Thức học khai triển thành 8 thức, thêm Mạt-na thức và A-lại-da thức). Thức cũng do duyên sanh, sanh diệt từng sát-na.',
      extraLabel: 'Kinh Tương Ưng Bộ (Kinh Bọt Nước)',
      extra: '“Thức như trò ảo thuật” — biến hiện tùy duyên căn và trần, không phải một linh hồn thường hằng bất biến.',
      practice: 'Quán chiếu năm uẩn đều vô thường, khổ, vô ngã; tập buông xả chấp thủ “đây là ta, đây là tự ngã của ta” (theo Kinh Vô Ngã Tướng).'
    }
  ];

  const TWELVE_LINKS = [
    {
      step: 1,
      short: 'Vô minh',
      group: 'Quá khứ nhân (Hoặc)',
      title: '1. Vô Minh (Avijjā — Mê mờ không thấy chân lý)',
      desc: 'Chiều Lưu chuyển (sanh tử): Không thấy biết như thật về Tứ Diệu Đế, lý Duyên Khởi, vô thường và vô ngã — là gốc mê mờ che lấp trí tuệ, làm duyên cho Hành sanh khởi. · Chiều Hoàn diệt (giải thoát): Nhờ trí tuệ đoạn trừ Vô minh thì Hành diệt.',
      practice: 'Học tập và quán chiếu Chánh pháp (Tứ Diệu Đế, Tam Pháp Ấn) để phá trừ si ám từ căn bản.'
    },
    {
      step: 2,
      short: 'Hành',
      group: 'Quá khứ nhân (Nghiệp)',
      title: '2. Hành (Saṅkhāra — Tạo tác nghiệp lực)',
      desc: 'Chiều Lưu chuyển: Do Vô minh làm duyên mà thân, khẩu, ý tạo tác các nghiệp thiện (phước nghiệp), bất thiện (phi phước nghiệp) và thiền định (bất động nghiệp), dẫn dắt dòng thức đi tái sanh. · Chiều Hoàn diệt: Hành diệt thì Thức diệt.',
      practice: 'Giữ chánh niệm và giới hạnh trong ba nghiệp thân, khẩu, ý để chuyển hóa tập khí tạo ác nghiệp.'
    },
    {
      step: 3,
      short: 'Thức',
      group: 'Hiện tại quả',
      title: '3. Thức (Viññāṇa — Nghiệp thức thọ sanh)',
      desc: 'Chiều Lưu chuyển: Do nghiệp lực của Hành dẫn dắt mà Thức (kiết sanh thức / thần thức) gá vào bào thai hình thành đời sống mới, đồng thời vận hành sáu thức nhận biết. · Chiều Hoàn diệt: Thức diệt (không còn nghiệp thức tái sanh) thì Danh sắc diệt.',
      practice: 'Quán chiếu thức chỉ là dòng tâm thức duyên sanh tương tục theo nghiệp lực, không phải tự ngã cố định.'
    },
    {
      step: 4,
      short: 'Danh sắc',
      group: 'Hiện tại quả',
      title: '4. Danh Sắc (Nāmarūpa — Tâm lý & Thể chất)',
      desc: 'Chiều Lưu chuyển: Nhờ có Thức làm duyên, phần tinh thần (Danh: Thọ, Tưởng, Hành) và phần vật chất (Sắc: thân tứ đại trong bào thai) nương tựa nhau hình thành và lớn lên. · Chiều Hoàn diệt: Danh sắc diệt thì Lục nhập diệt.',
      practice: 'Hiểu rõ thân và tâm nương tựa lẫn nhau mà hiện hữu, cùng chịu sự chi phối của luật vô thường.'
    },
    {
      step: 5,
      short: 'Lục nhập',
      group: 'Hiện tại quả',
      title: '5. Lục Nhập (Saḷāyatana — Sáu căn hoàn thiện)',
      desc: 'Chiều Lưu chuyển: Từ Danh sắc phát triển thành sáu căn (Mắt, Tai, Mũi, Lưỡi, Thân, Ý) — sáu cửa tiếp nhận sáu trần bên ngoài. · Chiều Hoàn diệt: Lục nhập diệt thì Xúc diệt.',
      practice: 'Thực hành hộ trì sáu căn (phòng hộ mắt, tai, mũi, lưỡi, thân, ý), không để tâm buông lung chạy theo trần cảnh.'
    },
    {
      step: 6,
      short: 'Xúc',
      group: 'Hiện tại quả',
      title: '6. Xúc (Phassa — Căn · Trần · Thức hòa hợp)',
      desc: 'Chiều Lưu chuyển: Khi sáu căn, sáu trần và sáu thức gặp gỡ hòa hợp với nhau thì sinh ra sự tiếp xúc (Xúc). · Chiều Hoàn diệt: Xúc diệt thì Thọ diệt.',
      practice: 'Tập chánh niệm ngay nơi sự tiếp xúc: mắt thấy sắc chỉ biết đang thấy sắc, tai nghe tiếng chỉ biết đang nghe tiếng.'
    },
    {
      step: 7,
      short: 'Thọ',
      group: 'Hiện tại quả · Điểm chuyển hóa ★',
      pivot: true,
      title: '7. Thọ (Vedanā — Cảm thọ Khổ · Lạc · Xả)',
      desc: 'Chiều Lưu chuyển: Do Xúc làm duyên nên phát sanh cảm thọ dễ chịu (Lạc), khó chịu (Khổ) hoặc trung tính (Xả). Đây là mắt xích cuối của năm quả hiện tại và là điểm bản lề để hành giả cắt đứt vòng sanh tử. · Chiều Hoàn diệt: Quán Thọ bằng chánh niệm trí tuệ thì Ái không sanh.',
      practice: 'ĐIỂM BẢN LỀ TU TẬP: Quan sát cảm thọ sanh diệt như thật bằng Tứ Niệm Xứ — không khởi tâm tham đắm lạc thọ hay sân hận khổ thọ.'
    },
    {
      step: 8,
      short: 'Ái',
      group: 'Hiện tại nhân (Hoặc) ★',
      pivot: true,
      title: '8. Ái (Taṇhā — Khát ái & Tham cầu)',
      desc: 'Chiều Lưu chuyển: Do Vô minh chi phối, gặp cảm thọ dễ chịu liền sanh tâm tham đắm muốn giữ mãi, gặp thọ khổ muốn xua đuổi (gồm Dục ái, Hữu ái, Phi hữu ái). · Chiều Hoàn diệt: Ái diệt tận hoàn toàn thì Thủ diệt.',
      practice: 'Thực hành thiểu dục tri túc (ít muốn biết đủ) và quán bất tịnh, vô thường để làm suy yếu tâm tham ái.'
    },
    {
      step: 9,
      short: 'Thủ',
      group: 'Hiện tại nhân (Hoặc)',
      title: '9. Thủ (Upādāna — Chấp thủ bám chặt)',
      desc: 'Chiều Lưu chuyển: Ái tăng trưởng mạnh thành Thủ — sự nắm giữ, bám chấp sâu dày gồm bốn loại: Dục thủ (chấp ngũ dục), Kiến thủ (chấp tà kiến), Giới cấm thủ (chấp nghi lễ sai lầm) và Ngã ngữ thủ (chấp có tự ngã). · Chiều Hoàn diệt: Thủ diệt thì Hữu diệt.',
      practice: 'Quán chiếu lý vô ngã và duyên khởi để buông xả dần bốn món chấp thủ, không cố chấp vào cái “ta” và “của ta”.'
    },
    {
      step: 10,
      short: 'Hữu',
      group: 'Hiện tại nhân (Nghiệp)',
      title: '10. Hữu (Bhava — Nghiệp hữu & Hiện hữu)',
      desc: 'Chiều Lưu chuyển: Do chấp thủ mà thân, khẩu, ý tiếp tục tạo tác nghiệp mới (Nghiệp hữu), làm nhân duyên quyết định sự tái sanh trong ba cõi Dục giới, Sắc giới và Vô sắc giới (Sanh hữu). · Chiều Hoàn diệt: Hữu diệt thì Sanh diệt.',
      practice: 'Chấm dứt tạo tác các nghiệp bất thiện, chuyên tâm vun bồi giới – định – tuệ hướng về giải thoát.'
    },
    {
      step: 11,
      short: 'Sanh',
      group: 'Vị lai quả',
      title: '11. Sanh (Jāti — Sự thọ sanh ngũ uẩn mới)',
      desc: 'Chiều Lưu chuyển: Do Nghiệp hữu làm duyên mà chúng sanh tiếp tục thọ sanh, hiện khởi năm uẩn mới trong vòng luân hồi lục đạo. · Chiều Hoàn diệt: Sanh diệt thì Lão tử diệt.',
      practice: 'Thấy rõ mối liên hệ giữa nhân hiện tại (Ái – Thủ – Hữu) và quả vị lai để tinh tấn tu tập ngay trong đời sống hiện tiền.'
    },
    {
      step: 12,
      short: 'Lão tử',
      group: 'Vị lai quả',
      title: '12. Lão Tử (Jarāmaraṇa — Già · Chết · Sầu bi khổ ưu)',
      desc: 'Chiều Lưu chuyển: Hễ có Sanh tất yếu phải đi đến Già, Bệnh, Chết cùng sầu, bi, khổ, ưu, não — khép kín vòng luân hồi sanh tử. · Chiều Hoàn diệt: Đoạn trừ từ gốc Vô minh và Ái thì toàn bộ khối khổ uẩn này hoàn toàn đoạn diệt.',
      practice: 'Quán chiếu sanh lão bệnh tử là lẽ tất yếu của pháp hữu vi để không phóng dật, chuyên cần hành trì Chánh pháp.'
    }
  ];

  // 16 Ngày Vía Phật & Bồ Tát truyền thống tại Việt Nam (theo Âm lịch)
  const BUDDHIST_VIA_DAYS = [
    { m: 1, d: 1, short: 'Vía Phật Di Lặc', name: 'Vía Đức Phật Di Lặc (Mùng 1 Tết)' },
    { m: 2, d: 8, short: 'Phật Xuất Gia', name: 'Kỷ niệm Đức Phật Thích Ca Xuất Gia' },
    { m: 2, d: 15, short: 'Phật Niết Bàn', name: 'Kỷ niệm Đức Phật Thích Ca Nhập Niết Bàn' },
    { m: 2, d: 19, short: 'Vía Quán Âm', name: 'Vía Quán Thế Âm Bồ Tát Đản Sanh' },
    { m: 2, d: 21, short: 'Vía Phổ Hiền', name: 'Vía Đại Hạnh Phổ Hiền Bồ Tát' },
    { m: 3, d: 16, short: 'Vía Chuẩn Đề', name: 'Vía Phật Mẫu Chuẩn Đề Bồ Tát' },
    { m: 4, d: 4, short: 'Vía Văn Thù', name: 'Vía Đại Trí Văn Thù Sư Lợi Bồ Tát' },
    { m: 4, d: 15, short: 'Đại Lễ Phật Đản', name: 'Đại Lễ Phật Đản (Phật Thích Ca Mâu Ni)' },
    { m: 6, d: 19, short: 'Quán Âm Thành Đạo', name: 'Vía Quán Thế Âm Bồ Tát Thành Đạo' },
    { m: 7, d: 13, short: 'Vía Đại Thế Chí', name: 'Vía Đại Thế Chí Bồ Tát' },
    { m: 7, d: 15, short: 'Đại Lễ Vu Lan', name: 'Đại Lễ Vu Lan Báo Hiếu · Tự Tứ' },
    { m: 7, d: 30, short: 'Vía Địa Tạng', name: 'Vía Địa Tạng Vương Bồ Tát', lastDayFallback: true },
    { m: 9, d: 19, short: 'Quán Âm Xuất Gia', name: 'Vía Quán Thế Âm Bồ Tát Xuất Gia' },
    { m: 9, d: 30, short: 'Vía Phật Dược Sư', name: 'Vía Đức Phật Dược Sư Lưu Ly Quang', lastDayFallback: true },
    { m: 11, d: 17, short: 'Vía Phật A Di Đà', name: 'Vía Đức Phật A Di Đà' },
    { m: 12, d: 8, short: 'Phật Thành Đạo', name: 'Kỷ niệm Đức Phật Thích Ca Thành Đạo' }
  ];

  // Bộ chuyển đổi Dương lịch -> Âm lịch Việt Nam (UTC+7 · Thuật toán Hồ Ngọc Đức · Offline 100%)
  const VN_LUNAR = (() => {
    const PI = Math.PI;
    function jdFromDate(dd, mm, yy) {
      const a = Math.floor((14 - mm) / 12);
      const y = yy + 4800 - a;
      const m = mm + 12 * a - 3;
      return dd + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
    }
    function jdToDate(jd) {
      const a = jd + 32044;
      const b = Math.floor((4 * a + 3) / 146097);
      const c = a - Math.floor((b * 146097) / 4);
      const d = Math.floor((4 * c + 3) / 1461);
      const e = c - Math.floor((1461 * d) / 4);
      const m = Math.floor((5 * e + 2) / 153);
      const day = e - Math.floor((153 * m + 2) / 5) + 1;
      const month = m + 3 - 12 * Math.floor(m / 10);
      const year = b * 100 + d - 4800 + Math.floor(m / 10);
      return { day, month, year };
    }
    function newMoon(k) {
      const T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = PI / 180;
      let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
      Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
      const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
      const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
      const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
      let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
      C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr) - 0.0004 * Math.sin(dr * 3 * Mpr);
      C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
      C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
      C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
      C1 = C1 + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
      const deltat = T < -11
        ? (0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3)
        : (-0.000278 + 0.000265 * T + 0.000262 * T2);
      return Jd1 + C1 - deltat;
    }
    function getNewMoonDay(k, tz) {
      return Math.floor(newMoon(k) + 0.5 + tz / 24);
    }
    function sunLongitude(jdn) {
      const T = (jdn - 2451545.0) / 36525, T2 = T * T, dr = PI / 180;
      const M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
      const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
      let DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
      DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
      let L = (L0 + DL) * dr;
      L -= PI * 2 * Math.floor(L / (PI * 2));
      return L;
    }
    function getSunLongitude(dayNumber, tz) {
      return Math.floor(sunLongitude(dayNumber - 0.5 - tz / 24) / PI * 6);
    }
    function getLunarMonth11(yy, tz) {
      const off = jdFromDate(31, 12, yy) - 2415021;
      const k = Math.floor(off / 29.530588853);
      let nm = getNewMoonDay(k, tz);
      if (getSunLongitude(nm, tz) >= 9) nm = getNewMoonDay(k - 1, tz);
      return nm;
    }
    function getLeapMonthOffset(a11, tz) {
      const k = Math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5);
      let last = 0, i = 1;
      let arc = getSunLongitude(getNewMoonDay(k + i, tz), tz);
      do {
        last = arc;
        i++;
        arc = getSunLongitude(getNewMoonDay(k + i, tz), tz);
      } while (arc !== last && i < 14);
      return i - 1;
    }
    function fromJd(dayNumber, tz = 7) {
      const k = Math.floor((dayNumber - 2415021.076998695) / 29.530588853);
      let monthStart = getNewMoonDay(k + 1, tz);
      if (monthStart > dayNumber) monthStart = getNewMoonDay(k, tz);
      let a11 = getLunarMonth11(jdToDate(dayNumber).year, tz);
      let b11 = a11;
      let lunarYear;
      if (a11 >= monthStart) {
        lunarYear = jdToDate(dayNumber).year;
        a11 = getLunarMonth11(lunarYear - 1, tz);
      } else {
        lunarYear = jdToDate(dayNumber).year + 1;
        b11 = getLunarMonth11(lunarYear, tz);
      }
      const lunarDay = dayNumber - monthStart + 1;
      const diff = Math.floor((monthStart - a11) / 29);
      let lunarLeap = 0;
      let lunarMonth = diff + 11;
      if (b11 - a11 > 365) {
        const leapMonthDiff = getLeapMonthOffset(a11, tz);
        if (diff >= leapMonthDiff) {
          lunarMonth = diff + 10;
          if (diff === leapMonthDiff) lunarLeap = 1;
        }
      }
      if (lunarMonth > 12) lunarMonth -= 12;
      if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
      return { day: lunarDay, month: lunarMonth, year: lunarYear, leap: Boolean(lunarLeap) };
    }
    function solarToLunar(dd, mm, yy, tz = 7) {
      return fromJd(jdFromDate(dd, mm, yy), tz);
    }
    function getSunLongitudeDeg(dayNumber, tz = 7) {
      return (sunLongitude(dayNumber + 0.5 - tz / 24) * 180) / PI;
    }
    function getLeapMonthOfYear(lunarYear, tz = 7) {
      const a11Prev = getLunarMonth11(lunarYear - 1, tz);
      const b11Cur = getLunarMonth11(lunarYear, tz);
      if (b11Cur - a11Prev > 365) {
        const leapOff = getLeapMonthOffset(a11Prev, tz);
        let lm = leapOff - 2;
        if (lm <= 0) lm += 12;
        if (lm >= 1 && lm <= 10) return lm;
      }
      const b11Next = getLunarMonth11(lunarYear + 1, tz);
      if (b11Next - b11Cur > 365) {
        const leapOff = getLeapMonthOffset(b11Cur, tz);
        let lm = leapOff - 2;
        if (lm <= 0) lm += 12;
        if (lm >= 11 && lm <= 12) return lm;
      }
      return 0;
    }
    function lunarToSolar(lunarDay, lunarMonth, lunarYear, lunarLeap = false, tz = 7) {
      let a11, b11;
      if (lunarMonth < 11) {
        a11 = getLunarMonth11(lunarYear - 1, tz);
        b11 = getLunarMonth11(lunarYear, tz);
      } else {
        a11 = getLunarMonth11(lunarYear, tz);
        b11 = getLunarMonth11(lunarYear + 1, tz);
      }
      const k = Math.floor(0.5 + (a11 - 2415021.076998695) / 29.530588853);
      let off = lunarMonth - 11;
      if (off < 0) off += 12;
      if (b11 - a11 > 365) {
        const leapOff = getLeapMonthOffset(a11, tz);
        let leapMonth = leapOff - 2;
        if (leapMonth <= 0) leapMonth += 12;
        if (lunarLeap && lunarMonth !== leapMonth) {
          return { error: `Năm ${lunarYear} Âm lịch không có tháng ${lunarMonth} nhuận.` };
        }
        if (lunarLeap || off >= leapOff) {
          off += 1;
        }
      } else if (lunarLeap) {
        return { error: `Năm ${lunarYear} Âm lịch là năm thường, không có tháng nhuận.` };
      }
      const monthStart = getNewMoonDay(k + off, tz);
      const nextMonthStart = getNewMoonDay(k + off + 1, tz);
      const monthDays = nextMonthStart - monthStart;
      if (lunarDay < 1 || lunarDay > monthDays) {
        return { error: `Tháng ${lunarMonth}${lunarLeap ? ' Nhuận' : ''} năm ${lunarYear} ÂL chỉ có ${monthDays} ngày.` };
      }
      const jd = monthStart + lunarDay - 1;
      return { ...jdToDate(jd), jd, monthDays };
    }
    return { jdFromDate, jdToDate, fromJd, solarToLunar, lunarToSolar, getLeapMonthOfYear, getSunLongitudeDeg };
  })();

  // Nạp dữ liệu Tràng Hạt 108 theo từng danh hiệu (có di trú dữ liệu cũ sang a-di-da-6)
  function loadCustomMantras() {
    try {
      const raw = JSON.parse(localStorage.getItem('tinh_am_custom_mantras') || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch (_e) {
      return [];
    }
  }

  function loadMalaRecords() {
    let records = {};
    try {
      const raw = JSON.parse(localStorage.getItem('tinh_am_mala_records') || '{}');
      if (raw && typeof raw === 'object') records = raw;
    } catch (_e) {}

    // Di trú dữ liệu bản cũ nếu chưa có bản ghi theo danh hiệu
    if (!Object.keys(records).length) {
      const oldCur = parseInt(localStorage.getItem('tinh_am_mala_cur') || '0', 10);
      const oldRounds = parseInt(localStorage.getItem('tinh_am_mala_rounds') || '0', 10);
      const oldTotal = parseInt(localStorage.getItem('tinh_am_mala_total') || '0', 10);
      if (oldCur > 0 || oldRounds > 0 || oldTotal > 0) {
        records['a-di-da-6'] = { cur: oldCur, rounds: oldRounds, total: oldTotal };
      }
    }
    return records;
  }

  const customMantras = loadCustomMantras();
  const malaRecords = loadMalaRecords();

  function getAllMalaMantras() {
    return [...DEFAULT_MALA_MANTRAS, ...customMantras];
  }

  const savedMantraId = localStorage.getItem('tinh_am_active_mantra') || 'a-di-da-6';
  const validMantraId = getAllMalaMantras().some(m => m.id === savedMantraId) ? savedMantraId : 'a-di-da-6';
  const initMalaRec = malaRecords[validMantraId] || { cur: 0, rounds: 0, total: 0 };

  const storedLastSutra = localStorage.getItem('tinh_am_last_sutra');
  const validInitialSutra = CATALOG.some(c => c.id === storedLastSutra) ? storedLastSutra : 'bat-nha';
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);

  const state = {
    theme: localStorage.getItem('tinh_am_theme') || 'dark',
    uiFontPx: Math.min(21, Math.max(13.5, parseFloat(localStorage.getItem('tinh_am_ui_font_px') || '15.8'))),
    lichViewYear: new Date().getFullYear(),
    lichViewMonth: new Date().getMonth() + 1,
    lichSelectedSolar: { day: new Date().getDate(), month: new Date().getMonth() + 1, year: new Date().getFullYear() },
    convMode: 's2l',
    convDate: { day: new Date().getDate(), month: new Date().getMonth() + 1, year: new Date().getFullYear(), leap: false },
    lastConvJumpSolar: null,
    fontSize: parseInt(localStorage.getItem('tinh_am_font_size') || '19', 10),
    activeSutraId: validInitialSutra,
    activeChapterIdx: parseInt(localStorage.getItem('tinh_am_last_chapter') || '0', 10),
    viewingSutraId: null,
    currentCategory: 'all',
    searchQuery: '',
    autoScrollTimer: null,
    readerMokugyoActive: false,
    readerMokugyoTimer: null,
    readerMokugyoResumeTimer: null,
    readerBpm: Math.min(120, Math.max(30, parseInt(localStorage.getItem('tinh_am_reader_bpm') || '60', 10))),
    wakeLockSentinel: null,
    quoteIdx: dayOfYear % DAILY_QUOTES.length,

    currentTrackIdx: Math.min(Math.max(0, parseInt(localStorage.getItem('tinh_am_last_track') || '0', 10)), Math.max(0, TRACKS.length - 1)),
    trackCatFilter: 'all',
    chuLangFilter: 'all',
    isPlaying: false,
    usingRealAudio: false,
    loopSingle: true,
    elapsedSec: 0,
    currentDuration: (TRACKS[0] && TRACKS[0].duration) || 900,
    playerTickTimer: null,
    droneTimer: null,
    sleepMode: 'off',       // 'off' | 'timer' | 'end-of-track'
    sleepEndAt: 0,          // Timestamp ms (chính xác tuyệt đối ngay cả khi tắt màn hình)
    sleepTargetMin: 0,
    customSleepHr: 1,
    customSleepMin: 0,
    sleepCountdownTimer: null,

    activeDiagram: 'tu-dieu-de',
    activeSpokeIdx: 0,

    mokugyoCount: 0,
    autoBeatActive: false,
    autoBeatTimer: null,
    autoBeatResumeTimer: null,
    activeMantraId: validMantraId,
    malaCatFilter: 'all',
    malaCurrent: initMalaRec.cur || 0,
    malaTotalSteps: initMalaRec.cur || 0,
    malaRounds: initMalaRec.rounds || 0,
    malaTotal: initMalaRec.total || 0
  };

  let audioCtx = null;
  let masterOut = null;
  let templeReverbNode = null;
  let woodNoiseBuffer = null;

  function createSoftClipCurve() {
    const samples = 1024;
    const curve = new Float32Array(samples);
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / samples - 1;
      // Đường cong tanh mượt giúp đẩy âm lượng to dày mà không bị rè vỡ trên loa điện thoại
      curve[i] = Math.tanh(x * 1.45) / Math.tanh(1.45);
    }
    return curve;
  }

  function ensureAudioCtx() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
        // Giới hạn mềm (Soft Limiter) giữ âm lượng đầu ra lớn, chắc tiếng và sạch không rè
        const shaper = audioCtx.createWaveShaper();
        shaper.curve = createSoftClipCurve();
        shaper.oversample = '2x';

        const comp = audioCtx.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-3.5, audioCtx.currentTime);
        comp.knee.setValueAtTime(10, audioCtx.currentTime);
        comp.ratio.setValueAtTime(6, audioCtx.currentTime);
        comp.attack.setValueAtTime(0.002, audioCtx.currentTime);
        comp.release.setValueAtTime(0.14, audioCtx.currentTime);

        shaper.connect(comp);
        comp.connect(audioCtx.destination);
        masterOut = shaper;
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function getMasterOut(ctx) {
    return masterOut || ctx.destination;
  }

  function getTempleReverb(ctx) {
    if (templeReverbNode && templeReverbNode.context === ctx) return templeReverbNode;
    try {
      const sr = ctx.sampleRate;
      const duration = 0.78;
      const len = Math.floor(sr * duration);
      const ir = ctx.createBuffer(2, len, sr);
      // Phản xạ sớm đặc trưng của không gian chánh điện bằng gỗ ấm
      const earlyTaps = [
        { t: 0.016, g: 0.42 },
        { t: 0.031, g: 0.30 },
        { t: 0.052, g: 0.22 },
        { t: 0.079, g: 0.15 }
      ];
      for (let ch = 0; ch < 2; ch++) {
        const d = ir.getChannelData(ch);
        let lp = 0;
        for (let i = 0; i < len; i++) {
          const t = i / sr;
          // Hấp thụ tần cao tự nhiên theo thời gian để tiếng vang ấm, không bị xì
          const damp = Math.exp(-t * 4.8);
          const raw = (Math.random() * 2 - 1) * damp;
          lp = lp * 0.68 + raw * 0.32;
          d[i] = lp * 0.55;
        }
        earlyTaps.forEach((tap, idx) => {
          const pos = Math.floor((tap.t + (ch === 1 ? 0.0035 * (idx + 1) : 0)) * sr);
          if (pos > 0 && pos < len) {
            d[pos] += tap.g * (idx % 2 === 0 ? 1 : -1);
          }
        });
      }
      const conv = ctx.createConvolver();
      conv.buffer = ir;
      const revFilter = ctx.createBiquadFilter();
      revFilter.type = 'lowpass';
      revFilter.frequency.setValueAtTime(2100, ctx.currentTime);
      const revGain = ctx.createGain();
      revGain.gain.setValueAtTime(0.42, ctx.currentTime);

      conv.connect(revFilter);
      revFilter.connect(revGain);
      revGain.connect(getMasterOut(ctx));
      templeReverbNode = conv;
      return conv;
    } catch (_e) {
      return null;
    }
  }

  function getWoodNoiseBuffer(ctx) {
    if (woodNoiseBuffer && woodNoiseBuffer.sampleRate === ctx.sampleRate) return woodNoiseBuffer;
    const len = Math.max(1, Math.floor(ctx.sampleRate * 0.05));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const env = Math.pow(1 - i / len, 2.1);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    woodNoiseBuffer = buf;
    return buf;
  }

  // Mở khóa Web Audio trên iPhone / iPad Safari ngay cú chạm đầu tiên
  let iosAudioUnlocked = false;
  function unlockIosAudioOnce() {
    if (iosAudioUnlocked) return;
    try {
      const ctx = ensureAudioCtx();
      if (ctx) {
        if (ctx.state === 'suspended') ctx.resume().catch(() => {});
        const silentBuf = ctx.createBuffer(1, 1, 22050);
        const src = ctx.createBufferSource();
        src.buffer = silentBuf;
        src.connect(ctx.destination);
        src.start(0);
        iosAudioUnlocked = true;
      }
    } catch (_e) {}
  }
  ['touchstart', 'pointerdown', 'click'].forEach(ev => {
    window.addEventListener(ev, unlockIosAudioOnce, { passive: true, once: true });
  });

  function triggerHaptic(ms = 18) {
    if (navigator.vibrate) navigator.vibrate(ms);
  }

  async function requestWakeLock() {
    try {
      if ('wakeLock' in navigator && !state.wakeLockSentinel) {
        state.wakeLockSentinel = await navigator.wakeLock.request('screen');
        state.wakeLockSentinel.addEventListener('release', () => {
          state.wakeLockSentinel = null;
        });
      }
    } catch (_err) { /* Trình duyệt không hỗ trợ hoặc đang chạy nền */ }
  }

  function releaseWakeLock() {
    try {
      if (state.wakeLockSentinel) {
        state.wakeLockSentinel.release();
        state.wakeLockSentinel = null;
      }
    } catch (_err) {}
  }

  function calcBellPauseMs(bpm) {
    const safeBpm = Math.min(120, Math.max(30, Number(bpm) || 60));
    const beatMs = 60000 / safeBpm;
    return Math.min(3800, Math.max(2800, Math.round(beatMs * 2.7)));
  }

  function playBellSound() {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const out = getMasterOut(ctx);
    const now = ctx.currentTime;
    const drift = 0.996 + Math.random() * 0.008;

    // 1. Âm trầm nhẹ lúc dùi bọc vải chạm vành chuông đồng
    const thudOsc = ctx.createOscillator();
    const thudGain = ctx.createGain();
    thudOsc.type = 'sine';
    thudOsc.frequency.setValueAtTime(215 * drift, now);
    thudOsc.frequency.exponentialRampToValueAtTime(135 * drift, now + 0.14);
    thudGain.gain.setValueAtTime(0.0001, now);
    thudGain.gain.exponentialRampToValueAtTime(0.24, now + 0.008);
    thudGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    thudOsc.connect(thudGain);
    thudGain.connect(out);
    thudOsc.start(now);
    thudOsc.stop(now + 0.25);

    // 2. Các cặp họa âm lệch tần số nhỏ (doublet beating) + LFO rung nhẹ tạo tiếng ngân rung chuông đồng thật
    const bellMaster = ctx.createGain();
    bellMaster.gain.setValueAtTime(0.95, now);

    // Tạo gợn rung tự nhiên (vibrato biên độ ~2.6Hz) cho thân âm chuông
    const lfo = ctx.createOscillator();
    const lfoDepth = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(2.65, now);
    lfoDepth.gain.setValueAtTime(0.11, now);
    lfoDepth.gain.exponentialRampToValueAtTime(0.03, now + 5.8);
    lfo.connect(lfoDepth);
    lfoDepth.connect(bellMaster.gain);
    lfo.start(now);
    lfo.stop(now + 6.5);

    bellMaster.connect(out);

    const partials = [
      // Âm nền chính (432Hz + cặp lệch 1.8Hz tạo độ rung trầm ngân dài)
      { freq: 432.0, gain: 0.34, decay: 6.2, attack: 0.014 },
      { freq: 433.8, gain: 0.26, decay: 5.9, attack: 0.018 },
      // Bội âm thành đồng đặc trưng (~2.76x, cặp lệch 2.7Hz tạo tiếng ngân rung sáng ấm)
      { freq: 1192.0, gain: 0.17, decay: 4.3, attack: 0.009 },
      { freq: 1194.7, gain: 0.13, decay: 4.0, attack: 0.011 },
      // Họa âm giữa tạo độ đầy ấm
      { freq: 865.5, gain: 0.075, decay: 3.4, attack: 0.012 },
      // Họa âm kim khí cao (~3.98x, cặp lệch 3.5Hz ngân lấp lánh)
      { freq: 1718.0, gain: 0.075, decay: 2.6, attack: 0.006 },
      { freq: 1721.5, gain: 0.055, decay: 2.3, attack: 0.007 },
      // Tiếng chạm kim loại sắc gọn lúc mới thỉnh
      { freq: 2740.0, gain: 0.042, decay: 0.85, attack: 0.004 }
    ];

    partials.forEach(p => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq * drift, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(p.gain, now + p.attack);
      g.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);
      osc.connect(g);
      g.connect(bellMaster);
      osc.start(now);
      osc.stop(now + p.decay + 0.06);
    });
  }

  function playMokugyoSound() {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const out = getMasterOut(ctx);
    const rev = getTempleReverb(ctx);
    const now = ctx.currentTime;
    // Biến thiên cao độ rất nhẹ (±1.4%) tạo cảm giác gõ tay sống động tự nhiên
    const pitchVar = 0.986 + Math.random() * 0.028;

    // Kênh tổng mõ gỗ mít: nâng lực âm rõ ràng + gửi độ vang chánh điện
    const mokuBus = ctx.createGain();
    mokuBus.gain.setValueAtTime(1.85, now);

    // EQ cộng hưởng khoang gỗ ấm (~500Hz & ~920Hz) giúp loa điện thoại vang tròn tiếng
    const bodyBoost = ctx.createBiquadFilter();
    bodyBoost.type = 'peaking';
    bodyBoost.frequency.setValueAtTime(500 * pitchVar, now);
    bodyBoost.Q.setValueAtTime(1.3, now);
    bodyBoost.gain.setValueAtTime(4.5, now);

    mokuBus.connect(bodyBoost);
    bodyBoost.connect(out);
    if (rev) {
      const revSend = ctx.createGain();
      revSend.gain.setValueAtTime(0.68, now);
      bodyBoost.connect(revSend);
      revSend.connect(rev);
    }

    // 1. Tiếng dùi gỗ bọc nỉ chạm thân mõ (đanh, dứt khoát, rõ lực gõ)
    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = getWoodNoiseBuffer(ctx);
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(1620 * pitchVar, now);
    noiseFilter.Q.setValueAtTime(1.35, now);
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.0001, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.85, now + 0.002);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
    noiseSrc.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(mokuBus);
    noiseSrc.start(now);
    noiseSrc.stop(now + 0.045);

    // 2. Cộng hưởng khoang rỗng chính (tiếng "CỐC — ôôk" tròn đầy, ngân dài ~0.36s)
    const bodyOsc = ctx.createOscillator();
    const bodyGain = ctx.createGain();
    bodyOsc.type = 'sine';
    bodyOsc.frequency.setValueAtTime(585 * pitchVar, now);
    bodyOsc.frequency.exponentialRampToValueAtTime(462 * pitchVar, now + 0.02);
    bodyGain.gain.setValueAtTime(0.0001, now);
    bodyGain.gain.exponentialRampToValueAtTime(0.92, now + 0.003);
    bodyGain.gain.exponentialRampToValueAtTime(0.28, now + 0.095);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);
    bodyOsc.connect(bodyGain);
    bodyGain.connect(mokuBus);
    bodyOsc.start(now);
    bodyOsc.stop(now + 0.38);

    // 3. Họa âm khoang rỗng đặc trưng mõ chùa (~1.84x tạo màu gỗ rỗng vang rất thật)
    const hollowOsc = ctx.createOscillator();
    const hollowGain = ctx.createGain();
    hollowOsc.type = 'sine';
    hollowOsc.frequency.setValueAtTime(935 * pitchVar, now);
    hollowOsc.frequency.exponentialRampToValueAtTime(848 * pitchVar, now + 0.018);
    hollowGain.gain.setValueAtTime(0.0001, now);
    hollowGain.gain.exponentialRampToValueAtTime(0.56, now + 0.0025);
    hollowGain.gain.exponentialRampToValueAtTime(0.14, now + 0.075);
    hollowGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    hollowOsc.connect(hollowGain);
    hollowGain.connect(mokuBus);
    hollowOsc.start(now);
    hollowOsc.stop(now + 0.26);

    // 4. Âm nền trầm ấm thân gỗ mít (tạo độ dày, uy nghi khi nghe trên loa điện thoại)
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(252 * pitchVar, now);
    subOsc.frequency.exponentialRampToValueAtTime(226 * pitchVar, now + 0.03);
    subGain.gain.setValueAtTime(0.0001, now);
    subGain.gain.exponentialRampToValueAtTime(0.36, now + 0.005);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.20);
    subOsc.connect(subGain);
    subGain.connect(mokuBus);
    subOsc.start(now);
    subOsc.stop(now + 0.22);

    // 5. Họa âm vỏ gỗ sắc gọn (~3.15x tạo độ vang thoát tiếng lúc mới chạm dùi)
    const knockOsc = ctx.createOscillator();
    const knockGain = ctx.createGain();
    knockOsc.type = 'triangle';
    knockOsc.frequency.setValueAtTime(1510 * pitchVar, now);
    knockOsc.frequency.exponentialRampToValueAtTime(1415 * pitchVar, now + 0.015);
    knockGain.gain.setValueAtTime(0.0001, now);
    knockGain.gain.exponentialRampToValueAtTime(0.30, now + 0.002);
    knockGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
    knockOsc.connect(knockGain);
    knockGain.connect(mokuBus);
    knockOsc.start(now);
    knockOsc.stop(now + 0.075);
  }

  function playBeadClick() {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(680, now);
    osc.frequency.exponentialRampToValueAtTime(310, now + 0.045);
    gainNode.gain.setValueAtTime(0.001, now);
    gainNode.gain.exponentialRampToValueAtTime(0.22, now + 0.004);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  function playChantPulse(baseFreq) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [baseFreq, baseFreq * 1.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      const peak = idx === 0 ? 0.14 : 0.06;
      gainNode.gain.setValueAtTime(0.0001, now);
      gainNode.gain.exponentialRampToValueAtTime(peak, now + 0.25);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 1.25);
      osc.connect(gainNode);
      gainNode.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.3);
    });
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    const iconEl = document.getElementById('theme-icon');
    if (iconEl) iconEl.innerHTML = theme === 'dark' ? ICONS.sun : ICONS.moon;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#110d0b' : '#f8f3e8');
    localStorage.setItem('tinh_am_theme', theme);
    try {
      if (window.TinhAmNative && typeof window.TinhAmNative.setSystemBars === 'function') {
        window.TinhAmNative.setSystemBars(theme === 'dark');
      }
    } catch (_e) {}
  }

  document.getElementById('btn-theme')?.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  const navItems = document.querySelectorAll('.nav-item');
  const tabPanels = document.querySelectorAll('.tab-panel');
  const appMain = document.getElementById('app-main');
  const TAB_ORDER = ['tab-kinh', 'tab-niem-kinh', 'tab-phap', 'tab-lich', 'tab-chuong-mo'];

  function activateTab(targetId, withHaptic = true) {
    if (!targetId || !TAB_ORDER.includes(targetId)) return;
    const currentActive = document.querySelector('.tab-panel.active')?.id;
    if (currentActive === targetId) return;

    if (withHaptic) triggerHaptic(18);
    navItems.forEach(n => n.classList.toggle('active', n.getAttribute('data-target') === targetId));
    tabPanels.forEach(p => p.classList.toggle('active', p.id === targetId));
    if (targetId !== 'tab-kinh') {
      stopAutoScroll();
      stopReaderMokugyo();
      if (typeof medState === 'undefined' || medState.status !== 'running') releaseWakeLock();
    }
    if (appMain) appMain.scrollTop = 0;
  }

  navItems.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      activateTab(targetId, true);
    });
  });

  // Cử chỉ vuốt trái / phải trên màn hình để chuyển tab liền mạch
  let swipeStartX = 0;
  let swipeStartY = 0;
  let swipeIgnore = false;

  appMain?.addEventListener('touchstart', e => {
    if (!e.touches || e.touches.length !== 1) {
      swipeIgnore = true;
      return;
    }
    const targetEl = e.target;
    if (
      targetEl.closest('input[type="range"], select, input, #btn-mala-bead, .via-year-panel, .inreader-vertical-drawer') ||
      (lockOverlay && !lockOverlay.classList.contains('hidden')) ||
      (keypadBackdrop && !keypadBackdrop.classList.contains('hidden')) ||
      (sleepBackdrop && !sleepBackdrop.classList.contains('hidden')) ||
      (malaSheetBackdrop && !malaSheetBackdrop.classList.contains('hidden')) ||
      (malaEditBackdrop && !malaEditBackdrop.classList.contains('hidden')) ||
      (fontsizeBackdrop && !fontsizeBackdrop.classList.contains('hidden')) ||
      (datewheelBackdrop && !datewheelBackdrop.classList.contains('hidden'))
    ) {
      swipeIgnore = true;
      return;
    }
    swipeIgnore = false;
    swipeStartX = e.touches[0].clientX;
    swipeStartY = e.touches[0].clientY;
  }, { passive: true });

  appMain?.addEventListener('touchend', e => {
    if (swipeIgnore || !e.changedTouches || !e.changedTouches[0]) return;
    const dx = e.changedTouches[0].clientX - swipeStartX;
    const dy = e.changedTouches[0].clientY - swipeStartY;
    if (Math.abs(dx) >= 65 && Math.abs(dx) > Math.abs(dy) * 1.6) {
      const activePanel = document.querySelector('.tab-panel.active');
      const curIdx = TAB_ORDER.indexOf(activePanel ? activePanel.id : 'tab-kinh');
      if (curIdx !== -1) {
        if (dx < 0 && curIdx < TAB_ORDER.length - 1) {
          activateTab(TAB_ORDER[curIdx + 1], true);
        } else if (dx > 0 && curIdx > 0) {
          activateTab(TAB_ORDER[curIdx - 1], true);
        }
      }
    }
  }, { passive: true });

  // ==================== BỘ NẠP ĐỘNG TỪNG QUYỂN (LAZY LOADER) ====================
  function loadScriptOnce(src) {
    return new Promise((resolve, reject) => {
      if (LOADED_SCRIPTS.has(src)) {
        resolve();
        return;
      }
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.onload = () => {
        LOADED_SCRIPTS.add(src);
        resolve();
      };
      script.onerror = () => {
        script.remove();
        reject(new Error('Không tìm thấy tệp: ' + src));
      };
      document.body.appendChild(script);
    });
  }

  const loadingBanner = document.getElementById('lazy-loading-banner');
  const loadingText = document.getElementById('lazy-loading-text');

  function setLoading(show, msg) {
    if (!loadingBanner) return;
    if (msg && loadingText) loadingText.textContent = msg;
    loadingBanner.classList.toggle('hidden', !show);
  }

  async function ensureSutraLoaded(sutraId) {
    if (SUTRA_DATA[sutraId] && SUTRA_DATA[sutraId]._fromStandalone) {
      return SUTRA_DATA[sutraId];
    }

    const entry = CATALOG.find(item => item.id === sutraId);
    const displayTitle = entry ? entry.title : sutraId;
    setLoading(true, `Đang thỉnh kinh văn: ${displayTitle}...`);

    try {
      try {
        await loadScriptOnce(`sutras/${sutraId}.js`);
        if (SUTRA_DATA[sutraId]) {
          SUTRA_DATA[sutraId]._fromStandalone = true;
          if (entry) entry.fullReady = true;
          setLoading(false);
          return SUTRA_DATA[sutraId];
        }
      } catch (_errSingle) {
        // Fallback sang bundle tích hợp sẵn
      }

      if (!SUTRA_DATA[sutraId] && entry && entry.bundle) {
        await loadScriptOnce(entry.bundle);
      }

      setLoading(false);
      return SUTRA_DATA[sutraId] || null;
    } catch (_err) {
      setLoading(false);
      return null;
    }
  }

  // ==================== BỘ LỌC BẢO VỆ HIỂN THỊ KINH VĂN TINH KHIẾT ====================
  const HARD_TAIL_STOP = /^(In Trang|Tạo bài viết|Trang sau|Trang cuối|Trang trước|Từ khóa\s*:|Lời Tiền Nhân|TIN TỨC|Giới Thiệu Kinh|Kinh Pali|Kinh Sanskrit\/Hán Tạng|Giảng Giải Kinh|Bài viết liên quan|Ý kiến bạn đọc|Bình luận)$/i;
  const NOISE_EXACT = new Set(['TrướcSau', 'Trước', 'Sau', 'Tác giả :', 'Tác giả:', ',', 'Đọc thêm', 'Toggle', 'TÓM TẮT']);
  const TOC_LINE_RE = /^(?:Quyển\s+[IVX0-9]+|Thay Lời Tựa|\d{1,2}\.\s*Phẩm\b.*|Phẩm\s+Thứ\s+\S+.*|Phẩm\s+\d{1,2}\s*[-–]\s*\d{1,2}.*)$/i;
  const PROSE_TOC_RE = /^(?:Quyển\s+[IVX0-9]+|Thay Lời Tựa|\d{1,2}\.\s*Phẩm\b.*|Phẩm\s+\d{1,2}\s*[-–]\s*\d{1,2})$/i;

  function cleanDisplayMeta(rawMeta) {
    return String(rawMeta || '')
      .replace(/\s*\([\d,.]+\s*ký tự\)/gi, '')
      .replace(/\s*Trọn bộ 1 Phẩm\/Phần/gi, 'Nguyên văn đầy đủ')
      .replace(/Phẩm\/Phần/gi, 'Phẩm')
      .trim();
  }

  function fixDisplayTypos(str) {
    return String(str || '')
      .replace(/Kỷ Tî/g, 'Kỷ Tỵ')
      .replace(/Tôn gỉa/g, 'Tôn giả')
      .replace(/\u00D0/g, 'Đ')
      .replace(/\uf822/g, '');
  }

  function sanitizeBlocksForDisplay(blocks, sutraTitle, chapName) {
    if (!Array.isArray(blocks)) return [];
    const out = [];
    const normTitle = normalizeText(sutraTitle);
    const normChap = normalizeText(chapName);
    let accChars = 0;

    for (let i = 0; i < blocks.length; i++) {
      const b = blocks[i];
      if (!b) continue;

      if (b.type === 'verse') {
        const lines = (Array.isArray(b.lines) ? b.lines : String(b.text || '').split('\n'))
          .map(l => fixDisplayTypos(l).trim())
          .filter(Boolean);
        if (!lines.length) continue;
        const tocHits = lines.filter(l => TOC_LINE_RE.test(l)).length;
        if (out.length < 6 && tocHits >= Math.max(2, Math.floor(lines.length * 0.5))) continue;
        if (lines.some(l => HARD_TAIL_STOP.test(l))) {
          if (accChars >= 500) break;
          continue;
        }
        accChars += lines.reduce((s, l) => s + l.length, 0);
        out.push({ type: 'verse', lines });
        continue;
      }

      const txt = fixDisplayTypos(b.text || '').replace(/\s+/g, ' ').trim();
      if (!txt || NOISE_EXACT.has(txt)) continue;
      if (HARD_TAIL_STOP.test(txt)) {
        if (accChars >= 500) break;
        continue;
      }

      if (out.length < 3 && (b.type === 'heading' || txt.length < 110)) {
        const nt = normalizeText(txt);
        if (nt === normTitle || nt === normChap || (normTitle.length > 10 && nt.includes(normTitle) && txt.length < normTitle.length + 28)) {
          continue;
        }
      }
      if (out.length < 4 && PROSE_TOC_RE.test(txt)) continue;

      accChars += txt.length;
      out.push({ type: b.type || 'prose', text: txt });
    }
    return out;
  }

  // ==================== PHẦN 1: KINH CHỮ & TRÌNH ĐỌC 4 LỚP ====================
  const sutraListEl = document.getElementById('sutra-list');
  const sutraCountDesc = document.getElementById('sutra-count-desc');
  const searchInput = document.getElementById('sutra-search-input');
  const libraryView = document.getElementById('sutra-library-view');
  const tocView = document.getElementById('sutra-toc-view');
  const tocTitleEl = document.getElementById('toc-sutra-title');
  const tocMetaEl = document.getElementById('toc-sutra-meta');
  const tocCreditEl = document.getElementById('toc-sutra-credit');
  const tocDraftNotice = document.getElementById('toc-draft-notice');
  const tocTotalBadge = document.getElementById('toc-total-chapters');
  const tocListEl = document.getElementById('toc-vertical-list');

  const readerView = document.getElementById('sutra-reader-view');
  const btnCloseReader = document.getElementById('btn-close-reader');
  const btnToggleInreaderToc = document.getElementById('btn-toggle-inreader-toc');
  const inreaderTocDrawer = document.getElementById('inreader-toc-drawer');
  const inreaderTocList = document.getElementById('inreader-toc-list');
  const readerProgressFill = document.getElementById('reading-progress-fill');
  const readerChapProgress = document.getElementById('reader-chapter-progress');
  const readerTitle = document.getElementById('reader-sutra-title');
  const readerChapterSub = document.getElementById('reader-chapter-subtitle');
  const readerCreditLine = document.getElementById('reader-credit-line');
  const readerContent = document.getElementById('reader-sutra-content');
  const chapterBottomNav = document.getElementById('chapter-bottom-nav');
  const btnPrevChapter = document.getElementById('btn-prev-chapter');
  const btnNextChapter = document.getElementById('btn-next-chapter');

  const resumeTitle = document.getElementById('resume-title');
  const resumeMeta = document.getElementById('resume-meta');

  function applySutraFontSize(size) {
    state.fontSize = Math.max(16, Math.min(34, size));
    document.documentElement.style.setProperty('--sutra-font-size', `${state.fontSize}px`);
    localStorage.setItem('tinh_am_font_size', String(state.fontSize));
  }

  function normalizeText(str) {
    return String(str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function renderSutraList() {
    if (!sutraListEl) return;
    const q = normalizeText(state.searchQuery.trim());
    const filtered = CATALOG.filter(item => {
      const catMatch = state.currentCategory === 'all' || item.cat === state.currentCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return normalizeText(`${item.title} ${item.meta} ${item.translator || ''}`).includes(q);
    });

    const fullCount = CATALOG.filter(i => i.fullReady).length;
    if (sutraCountDesc) {
      sutraCountDesc.textContent = fullCount === CATALOG.length
        ? `${CATALOG.length} bộ kinh tụng niệm chuẩn · Nguyên văn Offline 100%`
        : `${CATALOG.length} bộ kinh tụng niệm chuẩn (${fullCount}/${CATALOG.length} nguyên văn đầy đủ)`;
    }

    if (!filtered.length) {
      sutraListEl.innerHTML = `<p style="text-align:center; color:var(--text-muted); padding:28px 0;">Không tìm thấy quyển kinh nào khớp từ khóa.</p>`;
      return;
    }

    sutraListEl.innerHTML = filtered.map(item => {
      const catLabel = CAT_LABELS[item.cat] || 'Kinh Điển';
      const niceMeta = cleanDisplayMeta(item.meta);
      const statusHtml = item.fullReady
        ? `<span class="sutra-tag cat-pill">${catLabel}</span><span class="sutra-tag ready">✓ Nguyên văn</span>`
        : `<span class="sutra-tag cat-pill">${catLabel}</span><span class="sutra-tag draft">○ Bản rút gọn</span>`;

      return `
        <article class="sutra-row" data-sutra-id="${item.id}" data-cat="${item.cat}">
          <span class="sutra-index">${item.num}</span>
          <div class="sutra-row-text">
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(niceMeta)}</p>
            <div class="sutra-status-tags">${statusHtml}</div>
          </div>
          <span class="row-arrow">›</span>
        </article>
      `;
    }).join('');

    sutraListEl.querySelectorAll('.sutra-row').forEach(row => {
      row.addEventListener('click', () => {
        const id = row.getAttribute('data-sutra-id');
        handleSutraClick(id);
      });
    });
  }

  function updateResumeCard() {
    const entry = CATALOG.find(c => c.id === state.activeSutraId) || CATALOG[0];
    const loaded = SUTRA_DATA[state.activeSutraId];
    if (!entry && !loaded) return;
    if (resumeTitle) resumeTitle.textContent = (loaded && loaded.title) || entry.title;
    if (resumeMeta) {
      if (loaded && loaded.chapters && loaded.chapters.length > 1) {
        const chap = loaded.chapters[state.activeChapterIdx] || loaded.chapters[0];
        resumeMeta.textContent = `${chap.name} · ${(entry && entry.translator) || cleanDisplayMeta(loaded.meta)}`;
      } else {
        resumeMeta.textContent = cleanDisplayMeta((entry && entry.meta) || (loaded && loaded.meta) || '');
      }
    }
  }

  async function handleSutraClick(sutraId) {
    const sutra = await ensureSutraLoaded(sutraId);
    if (!sutra) {
      alert('Chưa có dữ liệu của bộ kinh này. Vui lòng chạy tệp tai_kinh_chuan.py để nạp nguyên văn.');
      return;
    }

    renderSutraList();
    state.viewingSutraId = sutraId;
    const chapters = sutra.chapters || [];
    if (chapters.length > 1) {
      openSutraToc(sutraId);
    } else {
      openSutraReader(sutraId, 0, false);
    }
  }

  function openSutraToc(sutraId) {
    const sutra = SUTRA_DATA[sutraId];
    const entry = CATALOG.find(c => c.id === sutraId);
    if (!sutra) return;
    state.viewingSutraId = sutraId;
    const chapters = sutra.chapters || [];

    if (tocTitleEl) tocTitleEl.textContent = sutra.title;
    if (tocMetaEl) tocMetaEl.textContent = cleanDisplayMeta((entry && entry.meta) || sutra.meta || '');
    if (tocCreditEl) {
      const creditParts = [sutra.translator || (entry && entry.translator), sutra.source || (entry && entry.source)].filter(Boolean);
      tocCreditEl.textContent = creditParts.join(' · ');
    }
    if (tocTotalBadge) tocTotalBadge.textContent = `${chapters.length} Phẩm`;
    if (tocDraftNotice) {
      const isFull = Boolean((entry && entry.fullReady) || sutra._fromStandalone);
      tocDraftNotice.classList.toggle('hidden', isFull);
    }

    if (tocListEl) {
      tocListEl.innerHTML = chapters.map((chap, idx) => {
        const isCurrent = sutraId === state.activeSutraId && idx === state.activeChapterIdx;
        const numLabel = chap.num || String(idx + 1).padStart(2, '0');
        return `
          <div class="toc-chapter-row ${isCurrent ? 'current' : ''}" data-chap-idx="${idx}">
            <span class="toc-chap-num">${numLabel}</span>
            <div class="toc-chap-info">
              <h4>${escapeHtml(chap.name)}</h4>
              ${isCurrent ? '<small>● Đang tụng dở phẩm này</small>' : ''}
            </div>
            <span class="row-arrow">›</span>
          </div>
        `;
      }).join('');

      tocListEl.querySelectorAll('.toc-chapter-row').forEach(row => {
        row.addEventListener('click', () => {
          const idx = parseInt(row.getAttribute('data-chap-idx'), 10);
          openSutraReader(sutraId, idx, false);
        });
      });
    }

    releaseWakeLock();
    libraryView?.classList.add('hidden');
    readerView?.classList.add('hidden');
    tocView?.classList.remove('hidden');
    if (appMain) appMain.scrollTop = 0;
  }

  function renderInreaderToc(sutra, activeIdx) {
    const chapters = sutra.chapters || [];
    if (!btnToggleInreaderToc || !inreaderTocList) return;
    if (chapters.length > 1) {
      btnToggleInreaderToc.classList.remove('hidden');
      inreaderTocList.innerHTML = chapters.map((chap, idx) => {
        const numLabel = chap.num || String(idx + 1).padStart(2, '0');
        return `
          <div class="inreader-toc-item ${idx === activeIdx ? 'active' : ''}" data-chap-idx="${idx}">
            <span class="num">${numLabel}</span>
            <span>${escapeHtml(chap.name)}</span>
          </div>
        `;
      }).join('');

      inreaderTocList.querySelectorAll('.inreader-toc-item').forEach(item => {
        item.addEventListener('click', () => {
          const idx = parseInt(item.getAttribute('data-chap-idx'), 10);
          inreaderTocDrawer?.classList.add('hidden');
          btnToggleInreaderToc.classList.remove('active');
          renderSutraChapter(sutra, idx);
          if (appMain) appMain.scrollTop = 0;
          updateReadingProgress();
        });
      });
    } else {
      btnToggleInreaderToc.classList.add('hidden');
      inreaderTocDrawer?.classList.add('hidden');
    }
  }

  function renderChapterContentHtml(sutra, chap) {
    let html = '';
    if (Array.isArray(chap.blocks) && chap.blocks.length) {
      const cleanBlocks = sanitizeBlocksForDisplay(chap.blocks, sutra.title, chap.name);
      html = cleanBlocks.map(block => {
        if (block.type === 'heading') {
          return `<h3 class="sutra-subheading">${escapeHtml(block.text)}</h3>`;
        }
        if (block.type === 'verse') {
          const lines = Array.isArray(block.lines) ? block.lines : String(block.text || '').split('\n');
          return `<div class="sutra-verse">${lines.map(l => `<span>${escapeHtml(l)}</span>`).join('')}</div>`;
        }
        if (block.type === 'mantra') {
          return `<p class="mantra-highlight">${escapeHtml(block.text)}</p>`;
        }
        return `<p>${escapeHtml(block.text)}</p>`;
      }).join('');
    } else if (Array.isArray(chap.paragraphs)) {
      html = chap.paragraphs.map(p => `<p>${escapeHtml(fixDisplayTypos(p))}</p>`).join('');
    }

    if (chap.mantra) {
      html += `<p class="mantra-highlight">${escapeHtml(fixDisplayTypos(chap.mantra))}</p>`;
    }
    return html;
  }

  function updateReadingProgress() {
    if (!appMain || !readerProgressFill || readerView?.classList.contains('hidden')) return;
    const maxScroll = Math.max(1, appMain.scrollHeight - appMain.clientHeight);
    const pct = Math.min(100, Math.max(0, (appMain.scrollTop / maxScroll) * 100));
    readerProgressFill.style.width = `${pct.toFixed(1)}%`;
    if (state.activeSutraId) {
      localStorage.setItem(`tinh_am_scroll_${state.activeSutraId}_${state.activeChapterIdx}`, String(Math.round(appMain.scrollTop)));
    }
  }

  let scrollSaveRaf = null;
  appMain?.addEventListener('scroll', () => {
    if (readerView?.classList.contains('hidden')) return;
    if (scrollSaveRaf) return;
    scrollSaveRaf = requestAnimationFrame(() => {
      updateReadingProgress();
      scrollSaveRaf = null;
    });
  }, { passive: true });

  function renderSutraChapter(sutra, chapterIdx) {
    const chapters = sutra.chapters || [];
    const safeIdx = Math.max(0, Math.min(chapters.length - 1, chapterIdx));
    state.activeChapterIdx = safeIdx;
    localStorage.setItem('tinh_am_last_chapter', String(safeIdx));
    updateResumeCard();

    const chap = chapters[safeIdx] || { name: '', paragraphs: [], blocks: [], mantra: '' };
    if (btnCloseReader) btnCloseReader.textContent = chapters.length > 1 ? '‹ Mục lục' : '‹ Tàng Kinh';
    renderInreaderToc(sutra, safeIdx);

    if (readerChapProgress) {
      if (chapters.length > 1) {
        readerChapProgress.textContent = `Phẩm ${safeIdx + 1} / ${chapters.length}`;
        readerChapProgress.classList.remove('hidden');
      } else {
        readerChapProgress.classList.add('hidden');
      }
    }

    if (readerChapterSub) {
      if (chapters.length > 1 && chap.name) {
        readerChapterSub.textContent = chap.name;
        readerChapterSub.classList.remove('hidden');
      } else {
        readerChapterSub.classList.add('hidden');
      }
    }

    if (readerCreditLine) {
      const entry = CATALOG.find(c => c.id === state.activeSutraId);
      const translator = sutra.translator || (entry && entry.translator) || '';
      if (translator) {
        readerCreditLine.textContent = translator;
        readerCreditLine.classList.remove('hidden');
      } else {
        readerCreditLine.classList.add('hidden');
      }
    }

    if (readerContent) {
      readerContent.innerHTML = renderChapterContentHtml(sutra, chap);
    }

    if (chapterBottomNav && btnPrevChapter && btnNextChapter) {
      if (chapters.length > 1) {
        chapterBottomNav.classList.remove('hidden');
        btnPrevChapter.disabled = safeIdx <= 0;
        btnNextChapter.disabled = safeIdx >= chapters.length - 1;
      } else {
        chapterBottomNav.classList.add('hidden');
      }
    }
  }

  function openSutraReader(sutraId, chapterIdx = 0, restoreScroll = false) {
    const sutra = SUTRA_DATA[sutraId];
    if (!sutra) return;
    state.activeSutraId = sutraId;
    state.viewingSutraId = sutraId;
    localStorage.setItem('tinh_am_last_sutra', sutraId);

    inreaderTocDrawer?.classList.add('hidden');
    btnToggleInreaderToc?.classList.remove('active');
    if (readerTitle) readerTitle.textContent = sutra.title;
    renderSutraChapter(sutra, chapterIdx);

    libraryView?.classList.add('hidden');
    tocView?.classList.add('hidden');
    readerView?.classList.remove('hidden');
    requestWakeLock();

    if (appMain) {
      if (restoreScroll) {
        const savedY = parseInt(localStorage.getItem(`tinh_am_scroll_${sutraId}_${state.activeChapterIdx}`) || '0', 10);
        requestAnimationFrame(() => {
          appMain.scrollTop = savedY > 40 ? savedY : 0;
          updateReadingProgress();
        });
      } else {
        appMain.scrollTop = 0;
        updateReadingProgress();
      }
    }
  }

  function closeSutraReader() {
    stopAutoScroll();
    stopReaderMokugyo();
    releaseWakeLock();
    inreaderTocDrawer?.classList.add('hidden');
    btnToggleInreaderToc?.classList.remove('active');
    readerView?.classList.add('hidden');

    const sutra = SUTRA_DATA[state.viewingSutraId || state.activeSutraId];
    if (sutra && (sutra.chapters || []).length > 1) {
      openSutraToc(state.viewingSutraId || state.activeSutraId);
    } else {
      tocView?.classList.add('hidden');
      libraryView?.classList.remove('hidden');
    }
  }

  searchInput?.addEventListener('input', e => {
    state.searchQuery = e.target.value || '';
    renderSutraList();
  });

  btnToggleInreaderToc?.addEventListener('click', () => {
    const isHidden = inreaderTocDrawer?.classList.contains('hidden');
    inreaderTocDrawer?.classList.toggle('hidden', !isHidden);
    btnToggleInreaderToc.classList.toggle('active', isHidden);
  });

  document.getElementById('btn-close-inreader-toc')?.addEventListener('click', () => {
    inreaderTocDrawer?.classList.add('hidden');
    btnToggleInreaderToc?.classList.remove('active');
  });

  document.getElementById('btn-toc-back')?.addEventListener('click', () => {
    tocView?.classList.add('hidden');
    libraryView?.classList.remove('hidden');
    if (appMain) appMain.scrollTop = 0;
  });

  btnPrevChapter?.addEventListener('click', () => {
    const sutra = SUTRA_DATA[state.activeSutraId];
    if (!sutra) return;
    renderSutraChapter(sutra, state.activeChapterIdx - 1);
    if (appMain) appMain.scrollTop = 0;
    updateReadingProgress();
  });

  btnNextChapter?.addEventListener('click', () => {
    const sutra = SUTRA_DATA[state.activeSutraId];
    if (!sutra) return;
    renderSutraChapter(sutra, state.activeChapterIdx + 1);
    if (appMain) appMain.scrollTop = 0;
    updateReadingProgress();
  });

  document.querySelectorAll('#sutra-filters .pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-cat');
      if (!cat) return;
      document.querySelectorAll('#sutra-filters .pill-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.currentCategory = cat;
      renderSutraList();
    });
  });

  document.getElementById('btn-resume-sutra')?.addEventListener('click', async () => {
    const sutra = await ensureSutraLoaded(state.activeSutraId);
    if (sutra) openSutraReader(state.activeSutraId, state.activeChapterIdx, true);
    else handleSutraClick(state.activeSutraId);
  });

  btnCloseReader?.addEventListener('click', closeSutraReader);
  document.getElementById('btn-font-dec')?.addEventListener('click', () => applySutraFontSize(state.fontSize - 2));
  document.getElementById('btn-font-inc')?.addEventListener('click', () => applySutraFontSize(state.fontSize + 2));

  const btnAutoScroll = document.getElementById('btn-auto-scroll');
  const scrollSpeedPanel = document.getElementById('scroll-speed-panel');
  const scrollSpeedRange = document.getElementById('scroll-speed-range');
  const scrollSpeedVal = document.getElementById('scroll-speed-val');
  const SPEED_LABELS = { 1: 'Rất chậm', 2: 'Vừa', 3: 'Đều', 4: 'Khá nhanh', 5: 'Nhanh' };

  scrollSpeedRange?.addEventListener('input', () => {
    if (scrollSpeedVal) scrollSpeedVal.textContent = SPEED_LABELS[scrollSpeedRange.value] || 'Vừa';
  });

  function stopAutoScroll() {
    if (state.autoScrollTimer) { clearInterval(state.autoScrollTimer); state.autoScrollTimer = null; }
    btnAutoScroll?.classList.remove('active');
    scrollSpeedPanel?.classList.add('hidden');
  }

  btnAutoScroll?.addEventListener('click', () => {
    if (state.autoScrollTimer) {
      stopAutoScroll();
    } else {
      btnAutoScroll.classList.add('active');
      scrollSpeedPanel?.classList.remove('hidden');
      state.autoScrollTimer = setInterval(() => {
        if (!appMain) return;
        const speed = parseInt(scrollSpeedRange?.value || '2', 10);
        appMain.scrollTop += speed * 0.65;
      }, 40);
    }
  });

  const btnReaderMokugyo = document.getElementById('btn-reader-mokugyo');
  const btnReaderBell = document.getElementById('btn-reader-bell');
  const readerMokugyoPanel = document.getElementById('reader-mokugyo-panel');
  const readerBpmRange = document.getElementById('reader-bpm-range');
  const readerBpmVal = document.getElementById('reader-bpm-val');

  function updateReaderBpmUI(isPausingForBell = false) {
    if (readerBpmRange) readerBpmRange.value = String(state.readerBpm);
    if (readerBpmVal) {
      readerBpmVal.classList.toggle('pausing', isPausingForBell);
      readerBpmVal.textContent = isPausingForBell ? 'Ngân chuông...' : `${state.readerBpm} nhịp/p`;
    }
  }

  function clearReaderMokugyoTimers() {
    if (state.readerMokugyoTimer) { clearInterval(state.readerMokugyoTimer); state.readerMokugyoTimer = null; }
    if (state.readerMokugyoResumeTimer) { clearTimeout(state.readerMokugyoResumeTimer); state.readerMokugyoResumeTimer = null; }
  }

  function startReaderMokugyoInterval(hitNow = true) {
    clearReaderMokugyoTimers();
    if (!state.readerMokugyoActive) return;
    updateReaderBpmUI(false);
    if (hitNow) playMokugyoSound();
    state.readerMokugyoTimer = setInterval(() => {
      if (state.readerMokugyoActive) playMokugyoSound();
    }, Math.round(60000 / state.readerBpm));
  }

  function stopReaderMokugyo() {
    state.readerMokugyoActive = false;
    clearReaderMokugyoTimers();
    btnReaderMokugyo?.classList.remove('active');
    readerMokugyoPanel?.classList.add('hidden');
    updateReaderBpmUI(false);
  }

  btnReaderMokugyo?.addEventListener('click', () => {
    triggerHaptic(16);
    if (state.readerMokugyoActive) {
      stopReaderMokugyo();
    } else {
      state.readerMokugyoActive = true;
      btnReaderMokugyo.classList.add('active');
      readerMokugyoPanel?.classList.remove('hidden');
      startReaderMokugyoInterval(true);
    }
  });

  readerBpmRange?.addEventListener('input', () => {
    state.readerBpm = Math.min(120, Math.max(30, parseInt(readerBpmRange.value || '60', 10)));
    localStorage.setItem('tinh_am_reader_bpm', String(state.readerBpm));
    if (state.readerMokugyoActive && !state.readerMokugyoResumeTimer) {
      startReaderMokugyoInterval(false);
    } else {
      updateReaderBpmUI(Boolean(state.readerMokugyoResumeTimer));
    }
  });

  btnReaderBell?.addEventListener('click', () => {
    playBellSound();
    triggerHaptic(24);
    btnReaderBell.classList.add('bell-ringing');
    setTimeout(() => btnReaderBell.classList.remove('bell-ringing'), 520);

    // Nếu mõ đọc kinh đang bật: tạm ngưng mõ để tiếng chuông ngân vang, sau đó tự gõ lại
    if (state.readerMokugyoActive) {
      clearReaderMokugyoTimers();
      updateReaderBpmUI(true);
      const pauseMs = calcBellPauseMs(state.readerBpm);
      state.readerMokugyoResumeTimer = setTimeout(() => {
        state.readerMokugyoResumeTimer = null;
        if (state.readerMokugyoActive) startReaderMokugyoInterval(true);
      }, pauseMs);
    }
  });

  // ==================== PHẦN 2-GUARD (v1.9.2): TỰ CHỐNG CACHE LỆCH HTML & CSS ====================
  (function ensureTinhAmV192Sanctuary() {
    try {
      const nkSec = document.getElementById('tab-niem-kinh');
      if (nkSec && !nkSec.querySelector('.zen-player-v192')) {
        nkSec.innerHTML = "        <div class=\"sanctuary-player zen-player-v192\" id=\"sanctuary-player\">\n\n          <!-- 1. KHỐI TÔN TƯỢNG PHẬT LỚN TRANG NGHIÊM (214px · KHÔNG ĐÓNG HỘP · KHÔNG NÚT THỪA) -->\n          <div class=\"zen-hero-stage\">\n            <div class=\"zen-source-line\" id=\"audio-source-badge\">\n              <span class=\"gold-dot\"></span>\n              <span id=\"audio-source-label\">Offline 24/24</span>\n            </div>\n\n            <div class=\"lotus-art-stage\" id=\"lotus-art-stage\">\n              <div class=\"aura-ring aura-outer\"></div>\n              <div class=\"aura-ring aura-inner\"></div>\n              <div class=\"lotus-medallion\" id=\"lotus-medallion\">\n                <div class=\"medallion-art-clip\">\n                  <svg viewBox=\"0 0 220 220\" width=\"206\" height=\"206\" class=\"lotus-artwork\" id=\"lotus-artwork-svg\" aria-hidden=\"true\">\n                    <defs>\n                      <radialGradient id=\"lotusGlow\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n                        <stop offset=\"0%\" stop-color=\"#f6d57e\" stop-opacity=\"0.34\" />\n                        <stop offset=\"65%\" stop-color=\"#b88328\" stop-opacity=\"0.10\" />\n                        <stop offset=\"100%\" stop-color=\"#7c5216\" stop-opacity=\"0\" />\n                      </radialGradient>\n                      <linearGradient id=\"petalGold\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n                        <stop offset=\"0%\" stop-color=\"#fbe29c\" stop-opacity=\"0.94\" />\n                        <stop offset=\"55%\" stop-color=\"#d9a53b\" stop-opacity=\"0.68\" />\n                        <stop offset=\"100%\" stop-color=\"#7c5216\" stop-opacity=\"0.38\" />\n                      </linearGradient>\n                      <linearGradient id=\"petalBronze\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n                        <stop offset=\"0%\" stop-color=\"#d8a454\" stop-opacity=\"0.78\" />\n                        <stop offset=\"60%\" stop-color=\"#8b5722\" stop-opacity=\"0.52\" />\n                        <stop offset=\"100%\" stop-color=\"#3b2009\" stop-opacity=\"0.32\" />\n                      </linearGradient>\n                    </defs>\n                    <circle cx=\"110\" cy=\"110\" r=\"102\" fill=\"url(#lotusGlow)\" />\n                    <circle cx=\"110\" cy=\"110\" r=\"88\" fill=\"none\" stroke=\"url(#petalGold)\" stroke-width=\"0.9\" stroke-dasharray=\"3 5\" opacity=\"0.65\" />\n                    <path d=\"M110 154 C62 152 34 128 32 98 C58 98 84 118 110 154 Z\" fill=\"url(#petalBronze)\" stroke=\"#e6be6a\" stroke-width=\"0.95\" />\n                    <path d=\"M110 154 C158 152 186 128 188 98 C162 98 136 118 110 154 Z\" fill=\"url(#petalBronze)\" stroke=\"#e6be6a\" stroke-width=\"0.95\" />\n                    <path d=\"M110 150 C72 132 54 100 58 68 C82 78 98 108 110 150 Z\" fill=\"url(#petalGold)\" stroke=\"#f3d282\" stroke-width=\"1.1\" />\n                    <path d=\"M110 150 C148 132 166 100 162 68 C138 78 122 108 110 150 Z\" fill=\"url(#petalGold)\" stroke=\"#f3d282\" stroke-width=\"1.1\" />\n                    <path d=\"M110 42 C91 74 90 112 110 150 C130 112 129 74 110 42 Z\" fill=\"url(#petalGold)\" stroke=\"#fff0c2\" stroke-width=\"1.3\" />\n                    <ellipse cx=\"110\" cy=\"164\" rx=\"52\" ry=\"7\" fill=\"none\" stroke=\"#e6be6a\" stroke-width=\"1\" opacity=\"0.7\" />\n                    <ellipse cx=\"110\" cy=\"173\" rx=\"34\" ry=\"4.5\" fill=\"none\" stroke=\"#e6be6a\" stroke-width=\"0.8\" opacity=\"0.45\" />\n                  </svg>\n                  <img class=\"deity-artwork hidden\" id=\"deity-artwork-img\" alt=\"Tôn tượng Phật\" decoding=\"async\" />\n                </div>\n                <div class=\"medallion-number\" id=\"current-track-num\">01</div>\n              </div>\n            </div>\n\n            <div class=\"sanctuary-track-info\">\n              <span class=\"track-category\" id=\"current-track-cat\">Niệm Danh Hiệu Phật</span>\n              <h2 class=\"track-name\" id=\"current-track-title\">Nam Mô A Di Đà Phật (6 Chữ · Thầy Thích Trí Thoát)</h2>\n              <p class=\"track-sub\" id=\"current-track-artist\">TT. Thích Trí Thoát · Điệu niệm chậm rãi lặp 24/24</p>\n              <p class=\"audio-status-note hidden\" id=\"audio-status-note\"></p>\n            </div>\n\n            <div class=\"player-download-card hidden\" id=\"player-download-card\">\n              <p id=\"player-dl-desc\">Bài tụng kinh trọn bộ chưa tải về máy — tải 1 lần để nghe Offline mãi mãi</p>\n              <div class=\"player-dl-progress-track hidden\" id=\"player-dl-progress-track\">\n                <div class=\"player-dl-progress-fill\" id=\"player-dl-progress-fill\"></div>\n              </div>\n              <button type=\"button\" class=\"btn-gold-pill\" id=\"btn-download-current-track\">↓ Tải về nghe Offline</button>\n            </div>\n\n            <div class=\"progress-wrap\">\n              <input type=\"range\" id=\"audio-progress\" min=\"0\" max=\"100\" step=\"0.1\" value=\"0\" aria-label=\"Tiến trình bài tụng\" />\n              <div class=\"time-row\">\n                <span id=\"time-current\">00:00</span>\n                <span id=\"sleep-timer-display\"></span>\n                <span id=\"time-total\">15:00</span>\n              </div>\n            </div>\n\n            <div class=\"main-controls\">\n              <button type=\"button\" class=\"ctrl-round\" id=\"btn-prev\" title=\"Bài trước\" aria-label=\"Bài trước\">\n                <svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"currentColor\" aria-hidden=\"true\">\n                  <path d=\"M6 6h2v12H6zm3.5 6 8.5 6V6z\" />\n                </svg>\n              </button>\n              <button type=\"button\" class=\"ctrl-play\" id=\"btn-play-pause\" title=\"Phát / Tạm dừng\" aria-label=\"Phát hoặc Tạm dừng\">\n                <svg viewBox=\"0 0 24 24\" width=\"32\" height=\"32\" fill=\"currentColor\" aria-hidden=\"true\">\n                  <path d=\"M8 5.5v13l11-6.5z\" />\n                </svg>\n              </button>\n              <button type=\"button\" class=\"ctrl-round\" id=\"btn-next\" title=\"Bài tiếp theo\" aria-label=\"Bài tiếp theo\">\n                <svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" fill=\"currentColor\" aria-hidden=\"true\">\n                  <path d=\"M16 6h2v12h-2zM6 18l8.5-6L6 6z\" />\n                </svg>\n              </button>\n            </div>\n\n            <!-- Thanh 3 tiện ích mảnh không đóng hộp — thoáng mắt nhưng chữ & vùng chạm lớn cho người lớn tuổi -->\n            <div class=\"zen-utility-bar\">\n              <button type=\"button\" class=\"zen-util-btn active\" id=\"btn-loop-mode\">\n                <svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <path d=\"M17 2l4 4-4 4\" /><path d=\"M3 11v-1a4 4 0 0 1 4-4h14\" />\n                  <path d=\"M7 22l-4-4 4-4\" /><path d=\"M21 13v1a4 4 0 0 1-4 4H3\" />\n                  <text x=\"12\" y=\"14.5\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"700\" fill=\"currentColor\" stroke=\"none\">1</text>\n                </svg>\n                <span id=\"loop-mode-text\">Lặp 1 bài</span>\n              </button>\n              <span class=\"zen-util-sep\" aria-hidden=\"true\"></span>\n              <button type=\"button\" class=\"zen-util-btn\" id=\"btn-sleep-timer\">\n                <svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <circle cx=\"12\" cy=\"13\" r=\"8\" /><path d=\"M12 9v4l2.5 2.5\" /><path d=\"M9 2h6\" />\n                </svg>\n                <span id=\"sleep-btn-label\">Hẹn giờ</span>\n              </button>\n              <span class=\"zen-util-sep\" aria-hidden=\"true\"></span>\n              <button type=\"button\" class=\"zen-util-btn\" id=\"btn-screen-lock\">\n                <svg viewBox=\"0 0 24 24\" width=\"16\" height=\"16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                  <rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\" /><path d=\"M8 11V7a4 4 0 0 1 8 0v4\" />\n                </svg>\n                <span>Khóa</span>\n              </button>\n            </div>\n          </div>\n\n          <div class=\"zen-divider\" aria-hidden=\"true\"></div>\n\n          <!-- 2. MỤC LỤC BÀI NIỆM KINH TRỰC TIẾP (THANH THOÁT · SỐ LỚN RÕ NÉT · CHẠM PHÁT NGAY) -->\n          <div class=\"inline-playlist-section\" id=\"inline-playlist-section\">\n            <div class=\"inline-pl-header\">\n              <div class=\"inline-pl-title-wrap\">\n                <h3 class=\"inline-pl-heading\">Mục Lục <span class=\"inline-pl-count\" id=\"inline-track-summary\">43 bài</span></h3>\n              </div>\n              <div class=\"inline-view-switch\" id=\"inline-view-switch\" role=\"tablist\" aria-label=\"Kiểu hiển thị mục lục\">\n                <button type=\"button\" class=\"iv-btn active\" data-iview=\"list\" role=\"tab\" aria-selected=\"true\">Danh sách</button>\n                <button type=\"button\" class=\"iv-btn\" data-iview=\"grid\" role=\"tab\" aria-selected=\"false\">Ô số</button>\n              </div>\n            </div>\n\n            <div class=\"inline-cat-tabs\" id=\"inline-track-cat-filters\" role=\"tablist\" aria-label=\"Lọc nhóm bài niệm kinh\">\n              <button type=\"button\" class=\"cat-tab-btn active\" data-tcat=\"all\">Tất cả</button>\n              <button type=\"button\" class=\"cat-tab-btn\" data-tcat=\"niem-phat\">Niệm Phật</button>\n              <button type=\"button\" class=\"cat-tab-btn\" data-tcat=\"chu\">Chú</button>\n              <button type=\"button\" class=\"cat-tab-btn\" data-tcat=\"tung-kinh\">Tụng Kinh</button>\n            </div>\n\n            <div class=\"inline-lang-pills hidden\" id=\"inline-chu-lang-filters\" aria-label=\"Lọc ngôn ngữ bài chú\">\n              <button type=\"button\" class=\"lang-link-btn active\" data-lang=\"all\">Tất cả</button>\n              <button type=\"button\" class=\"lang-link-btn\" data-lang=\"Phạn\">Tiếng Phạn</button>\n              <button type=\"button\" class=\"lang-link-btn\" data-lang=\"Hoa\">Tiếng Hoa</button>\n              <button type=\"button\" class=\"lang-link-btn\" data-lang=\"Việt\">Tiếng Việt</button>\n            </div>\n\n            <div class=\"inline-track-list\" id=\"inline-track-list\"></div>\n            <div class=\"inline-keypad-grid hidden\" id=\"inline-keypad-grid\"></div>\n          </div>\n\n        </div>";
      }
      const cssVer = (getComputedStyle(document.documentElement).getPropertyValue('--tinh-am-css-ver') || '').trim();
      if (cssVer !== '4.2' && !document.getElementById('tinh-am-v42-hotfix')) {
        const st = document.createElement('style');
        st.id = 'tinh-am-v42-hotfix';
        st.textContent = "\n\n/* ==================== v4.2 (TỊNH ÂM v1.9.2): TAB NIỆM KINH THANH THOÁT · TÔN TƯỢNG 214px · CHỐNG GHI ĐÈ CACHE ==================== */\n:root {\n  --tinh-am-css-ver: 4.2;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 {\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 0;\n  width: 100%;\n  padding: 2px 0 8px;\n  background: transparent;\n  border: none;\n  box-shadow: none;\n}\n\n/* 1. Khối Tôn Tượng Lớn Trang Nghiêm (214px — lớn hơn bản gốc 210px, thoáng mắt, không đóng hộp) */\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-hero-stage {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  width: 100%;\n  padding: 2px 0 4px;\n  background: transparent;\n  border: none;\n  box-shadow: none;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-source-line {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  font-family: var(--font-body);\n  font-size: 0.74rem;\n  color: var(--text-muted);\n  letter-spacing: 0.35px;\n  margin-bottom: 12px;\n  padding: 0;\n  background: transparent;\n  border: none;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-hero-stage .lotus-art-stage {\n  position: relative;\n  width: 248px;\n  height: 248px;\n  display: grid;\n  place-items: center;\n  margin: 0 auto 18px;\n  flex-shrink: 0;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-hero-stage .aura-outer {\n  inset: 0;\n  opacity: 0.42;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-hero-stage .aura-inner {\n  inset: 14px;\n  opacity: 0.68;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-hero-stage .lotus-medallion {\n  width: 214px;\n  height: 214px;\n  border-radius: 50%;\n  border-width: 2px;\n  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.52), 0 0 28px var(--gold-dim);\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-hero-stage .lotus-artwork {\n  width: 206px;\n  height: 206px;\n  max-width: 96%;\n  max-height: 96%;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-hero-stage .medallion-number {\n  bottom: -11px;\n  font-family: var(--font-display);\n  font-size: 1.04rem;\n  font-weight: 700;\n  padding: 2px 15px;\n  letter-spacing: 0.9px;\n}\n\n@media (max-width: 340px) {\n  #tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-hero-stage .lotus-art-stage {\n    width: 216px;\n    height: 216px;\n  }\n  #tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-hero-stage .lotus-medallion {\n    width: 186px;\n    height: 186px;\n  }\n  #tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-hero-stage .lotus-artwork {\n    width: 178px;\n    height: 178px;\n  }\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-hero-stage .sanctuary-track-info {\n  width: 100%;\n  text-align: center;\n  padding: 0 6px;\n  margin-bottom: 14px;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-hero-stage .track-category {\n  display: block;\n  font-size: 0.72rem;\n  letter-spacing: 1.15px;\n  opacity: 0.9;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-hero-stage .track-name {\n  font-family: var(--font-display);\n  font-size: 1.36rem;\n  font-weight: 700;\n  line-height: 1.28;\n  margin: 4px 0 5px;\n  text-align: center;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-hero-stage .track-sub {\n  font-size: 0.8rem;\n  line-height: 1.42;\n  color: var(--text-muted);\n  text-align: center;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-hero-stage .player-download-card {\n  width: 100%;\n  margin: 0 0 12px;\n  padding: 11px 13px;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-hero-stage .progress-wrap {\n  width: 100%;\n  margin-bottom: 12px;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-hero-stage .time-row {\n  font-size: 0.76rem;\n  margin-top: 5px;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-hero-stage #sleep-timer-display {\n  color: var(--gold-primary);\n  font-weight: 600;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-hero-stage #sleep-timer-display:empty {\n  display: none;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-hero-stage .main-controls {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 28px;\n  margin: 2px 0 14px;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-hero-stage .ctrl-round {\n  width: 50px;\n  height: 50px;\n  border-radius: 50%;\n  background: transparent;\n  border: 1px solid var(--border-subtle);\n  box-shadow: none;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-hero-stage .ctrl-play {\n  width: 66px;\n  height: 66px;\n  border-radius: 50%;\n  box-shadow: 0 10px 28px var(--gold-glow);\n}\n\n/* Dải 3 tiện ích tối giản KHÔNG đóng hộp vuông — vùng chạm chuẩn 44px cho người lớn tuổi */\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-utility-bar {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  width: 100%;\n  padding: 2px 0;\n  background: transparent;\n  border: none;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-util-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  min-height: 44px;\n  padding: 8px 13px;\n  border: none;\n  border-radius: 999px;\n  background: transparent;\n  box-shadow: none;\n  color: var(--text-secondary);\n  font-family: var(--font-body);\n  font-size: clamp(12.5px, 0.82rem, 14.5px);\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: color 0.18s ease, background 0.18s ease, transform 0.12s ease;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-util-btn:active {\n  transform: scale(0.94);\n  background: var(--gold-dim);\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-util-btn.active {\n  color: var(--gold-bright);\n  font-weight: 600;\n}\n\nhtml[data-theme=\"light\"] #tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-util-btn.active {\n  color: #7c5107;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-util-sep {\n  width: 1px;\n  height: 15px;\n  background: var(--border-subtle);\n  opacity: 0.72;\n}\n\n/* Đường kẻ phân cách mảnh tinh tế giữa Tôn tượng & Mục lục */\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .zen-divider {\n  width: 100%;\n  height: 1px;\n  margin: 14px 0 16px;\n  background: linear-gradient(90deg, transparent 0%, var(--border-glass) 22%, var(--border-glass) 78%, transparent 100%);\n}\n\n/* 2. MỤC LỤC BÀI NIỆM KINH TRỰC TIẾP (SẠCH HỘP VIỀN · SỐ VÀNG LỚN · KHÔNG LẶP CHỮ) */\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-playlist-section {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  width: 100%;\n  background: transparent;\n  border: none;\n  box-shadow: none;\n  padding: 0;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-pl-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 0 2px;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-pl-title-wrap {\n  min-width: 0;\n  flex: 1;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-pl-heading {\n  font-family: var(--font-display);\n  font-size: 1.3rem;\n  font-weight: 700;\n  color: var(--gold-primary);\n  line-height: 1.2;\n  display: flex;\n  align-items: baseline;\n  gap: 8px;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-pl-count {\n  font-family: var(--font-body);\n  font-size: 0.78rem;\n  font-weight: 500;\n  color: var(--text-muted);\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-view-switch {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  padding: 3px;\n  border-radius: 999px;\n  background: var(--bg-surface);\n  border: 1px solid var(--border-subtle);\n  flex-shrink: 0;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .iv-btn {\n  padding: 5px 11px;\n  border-radius: 999px;\n  border: none;\n  background: transparent;\n  box-shadow: none;\n  color: var(--text-muted);\n  font-family: var(--font-body);\n  font-size: clamp(11.5px, 0.75rem, 13.5px);\n  font-weight: 600;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: all 0.18s ease;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .iv-btn.active {\n  background: var(--gold-dim);\n  color: var(--gold-bright);\n}\n\nhtml[data-theme=\"light\"] #tab-niem-kinh .sanctuary-player.zen-player-v192 .iv-btn.active {\n  color: #6b4506;\n}\n\n/* 4 tab lọc dạng gạch chân thanh thoát (đồng bộ font kinh sách --font-body) */\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-cat-tabs {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  border-bottom: 1px solid var(--border-subtle);\n  margin-bottom: 2px;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .cat-tab-btn {\n  position: relative;\n  min-height: 42px;\n  padding: 8px 2px 9px;\n  border: none;\n  border-radius: 0;\n  background: transparent;\n  box-shadow: none;\n  color: var(--text-muted);\n  font-family: var(--font-body);\n  font-size: clamp(12.5px, 0.82rem, 14px);\n  font-weight: 600;\n  cursor: pointer;\n  text-align: center;\n  white-space: nowrap;\n  transition: color 0.18s ease;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .cat-tab-btn.active {\n  color: var(--gold-bright);\n}\n\nhtml[data-theme=\"light\"] #tab-niem-kinh .sanctuary-player.zen-player-v192 .cat-tab-btn.active {\n  color: #7c5107;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .cat-tab-btn.active::after {\n  content: '';\n  position: absolute;\n  left: 16%;\n  right: 16%;\n  bottom: -1px;\n  height: 2px;\n  border-radius: 99px;\n  background: var(--gold-primary);\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-lang-pills {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 14px;\n  padding: 4px 4px 4px;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .lang-link-btn {\n  border: none;\n  background: transparent;\n  box-shadow: none;\n  color: var(--text-muted);\n  font-family: var(--font-body);\n  font-size: 0.8rem;\n  font-weight: 600;\n  padding: 3px 0;\n  cursor: pointer;\n  transition: color 0.16s ease;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .lang-link-btn.active {\n  color: var(--gold-bright);\n  text-decoration: underline;\n  text-underline-offset: 4px;\n}\n\nhtml[data-theme=\"light\"] #tab-niem-kinh .sanctuary-player.zen-player-v192 .lang-link-btn.active {\n  color: #7c5107;\n}\n\n/* Danh sách bài tối giản — reset sạch border/background/shadow của CSS v4.0 cũ */\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-track-list {\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-track-row {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-height: 64px;\n  padding: 12px 10px;\n  margin: 0;\n  border: none;\n  border-radius: 12px;\n  border-bottom: 1px solid var(--border-subtle);\n  background: transparent;\n  box-shadow: none;\n  cursor: pointer;\n  transition: background 0.18s ease, transform 0.12s ease;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-track-row:last-child {\n  border-bottom: none;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-track-row:active {\n  transform: scale(0.99);\n  background: var(--bg-surface);\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-track-row.active {\n  background: linear-gradient(90deg, var(--gold-dim) 0%, rgba(228, 186, 88, 0.02) 100%);\n  border: none;\n  border-bottom-color: transparent;\n  box-shadow: none;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-track-row.active::before {\n  content: '';\n  position: absolute;\n  left: 0;\n  top: 11px;\n  bottom: 11px;\n  width: 3px;\n  border-radius: 99px;\n  background: var(--gold-primary);\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .itr-num-text {\n  width: 38px;\n  font-family: var(--font-display);\n  font-size: 1.5rem;\n  font-weight: 700;\n  color: var(--gold-primary);\n  text-align: center;\n  flex-shrink: 0;\n  line-height: 1;\n  letter-spacing: 0.4px;\n  background: transparent;\n  border: none;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-track-row.active .itr-num-text {\n  color: var(--gold-bright);\n}\n\nhtml[data-theme=\"light\"] #tab-niem-kinh .sanctuary-player.zen-player-v192 .itr-num-text {\n  color: #8c5c0c;\n}\n\nhtml[data-theme=\"light\"] #tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-track-row.active .itr-num-text {\n  color: #6b4506;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .itr-info {\n  flex: 1;\n  min-width: 0;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .itr-title {\n  font-family: var(--font-display);\n  font-size: 1.12rem;\n  font-weight: 700;\n  color: var(--text-primary);\n  line-height: 1.28;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-track-row.active .itr-title {\n  color: var(--gold-bright);\n}\n\nhtml[data-theme=\"light\"] #tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-track-row.active .itr-title {\n  color: #6b4506;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .itr-sub {\n  margin-top: 2px;\n  font-size: 0.75rem;\n  color: var(--text-muted);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .itr-right {\n  flex-shrink: 0;\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  padding-left: 6px;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .itr-dur {\n  font-size: 0.78rem;\n  color: var(--text-muted);\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .itr-play-icon {\n  color: var(--gold-bright);\n  font-size: 0.86rem;\n  padding: 0 4px;\n}\n\nhtml[data-theme=\"light\"] #tab-niem-kinh .sanctuary-player.zen-player-v192 .itr-play-icon {\n  color: #7c5107;\n}\n\n/* Sóng nhạc vàng 3 cột chuyển động êm ái khi bài đang phát */\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .itr-eq-bars {\n  display: inline-flex;\n  align-items: flex-end;\n  justify-content: center;\n  gap: 3px;\n  width: 24px;\n  height: 20px;\n  padding-bottom: 2px;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .itr-eq-bars i {\n  display: block;\n  width: 3px;\n  height: 8px;\n  border-radius: 99px;\n  background: var(--gold-primary);\n  animation: eqPulse 0.9s ease-in-out infinite;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .itr-eq-bars i:nth-child(1) { animation-delay: 0s; height: 9px; }\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .itr-eq-bars i:nth-child(2) { animation-delay: 0.22s; height: 16px; }\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .itr-eq-bars i:nth-child(3) { animation-delay: 0.44s; height: 11px; }\n\n@keyframes eqPulse {\n  0%, 100% { transform: scaleY(0.4); opacity: 0.7; }\n  50% { transform: scaleY(1); opacity: 1; }\n}\n\n/* Lưới Ô Số Lớn trực tiếp (3 cột thanh thoát, số vàng lớn rất dễ bấm cho người lớn tuổi) */\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-keypad-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 9px;\n  padding-top: 6px;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-key-tile {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  min-height: 84px;\n  padding: 11px 6px;\n  border-radius: 16px;\n  background: var(--bg-surface);\n  border: 1px solid var(--border-subtle);\n  box-shadow: none;\n  color: var(--text-primary);\n  cursor: pointer;\n  text-align: center;\n  transition: transform 0.14s ease, border-color 0.2s, background 0.2s;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-key-tile:active {\n  transform: scale(0.95);\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-key-tile.active {\n  background: var(--gold-dim);\n  border-color: var(--gold-primary);\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-key-tile.needs-download {\n  border-style: dashed;\n  opacity: 0.88;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .ikt-num {\n  font-family: var(--font-display);\n  font-size: 1.58rem;\n  font-weight: 700;\n  color: var(--gold-bright);\n  line-height: 1.05;\n}\n\nhtml[data-theme=\"light\"] #tab-niem-kinh .sanctuary-player.zen-player-v192 .ikt-num {\n  color: #7c5107;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-key-tile.needs-download .ikt-num::after {\n  content: ' ↓';\n  font-size: 0.65em;\n  opacity: 0.82;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .ikt-name {\n  font-size: 0.76rem;\n  font-weight: 500;\n  color: var(--text-secondary);\n  line-height: 1.24;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n\n#tab-niem-kinh .sanctuary-player.zen-player-v192 .inline-key-tile.active .ikt-name {\n  color: var(--text-primary);\n  font-weight: 600;\n}\n";
        document.head.appendChild(st);
        const linkEl = document.querySelector('link[rel="stylesheet"][href*="style.css"]');
        if (linkEl && !String(linkEl.getAttribute('href') || '').includes('v=1.9.2')) {
          linkEl.setAttribute('href', 'style.css?v=1.9.2');
        }
      }
    } catch (_e) {}
  })();

  // ==================== PHẦN 2: TRÌNH PHÁT HOA SEN (MP3 128KBPS OFFLINE + MEDIA SESSION) ====================
  const lotusStageEl = document.getElementById('lotus-art-stage');
  const lotusMedallionEl = document.getElementById('lotus-medallion');
  const lotusSvgEl = document.getElementById('lotus-artwork-svg');
  const deityImgEl = document.getElementById('deity-artwork-img');
  const chuLangFiltersEl = document.getElementById('chu-lang-filters');
  const trackNumEl = document.getElementById('current-track-num');
  let activeRenderedDeity = null;
  const miniTrackCodeEl = document.getElementById('mini-track-code');
  const trackCatEl = document.getElementById('current-track-cat');
  const trackTitleEl = document.getElementById('current-track-title');
  const trackArtistEl = document.getElementById('current-track-artist');
  const audioStatusNoteEl = document.getElementById('audio-status-note');
  const audioSourceLabelEl = document.getElementById('audio-source-label');
  const progressInput = document.getElementById('audio-progress');
  const timeCurrentEl = document.getElementById('time-current');
  const timeTotalEl = document.getElementById('time-total');
  const btnPlayPause = document.getElementById('btn-play-pause');
  const keypadGridEl = document.getElementById('keypad-grid');
  const trackListEl = document.getElementById('track-list');
  const sheetTrackSummaryEl = document.getElementById('sheet-track-summary');
  const keypadBackdrop = document.getElementById('keypad-sheet-backdrop');

  // Trình phát MP3 thực thụ (tối ưu iPhone / iPad Safari & Android)
  const audioEl = new Audio();
  audioEl.preload = 'metadata';
  audioEl.setAttribute('playsinline', '');
  audioEl.setAttribute('webkit-playsinline', '');
  let pendingSeekSec = 0;

  // ==================== BỘ TẢI OFFLINE 5 BÀI TỤNG KINH DÀI (CAPACITOR ANDROID + WEB) ====================
  const playerDownloadCard = document.getElementById('player-download-card');
  const playerDlDesc = document.getElementById('player-dl-desc');
  const playerDlProgressTrack = document.getElementById('player-dl-progress-track');
  const playerDlProgressFill = document.getElementById('player-dl-progress-fill');
  const btnDownloadCurrent = document.getElementById('btn-download-current-track');

  const OFFLINE_AUDIO_DIR = 'tinh_am_audio';
  const OFFLINE_CACHE_NAME = 'tinh-am-offline-audio-v1';
  const downloadedMap = {};     // trackId -> { url, path, native }
  const downloadingState = {};  // trackId -> { pct, status }
  let nativeProgressListenerReady = false;

  function isNativeCapacitor() {
    return Boolean(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());
  }

  function isApkOnDemandMode() {
    // Chỉ kích hoạt chế độ tải lưu tệp rời trên App Android gốc (Capacitor);
    // Trên iPhone / iPad / Web phát trực tiếp tệp MP3 từ máy chủ GitHub Pages không dính lỗi CORS.
    return isNativeCapacitor();
  }

  function isWebStreamMode() {
    return !isNativeCapacitor() && Boolean(
      window.TINH_AM_WEB_STREAM_MODE ||
      (window.location && /^https?:/i.test(window.location.protocol))
    );
  }

  function getRemoteAudioBase() {
    const base = String(window.TINH_AM_REMOTE_AUDIO_BASE || '').trim();
    if (!base) return '';
    return base.endsWith('/') ? base : (base + '/');
  }

  function getTrackFilename(track) {
    if (!track) return '';
    if (track.remoteFile) return track.remoteFile;
    return String(track.file || '').split('/').pop();
  }

  function isTrackBundled(track) {
    if (!track) return true;
    if (!isApkOnDemandMode()) return true;
    return track.bundled !== false;
  }

  function isTrackLocallyAvailable(track) {
    if (!track) return false;
    if (isTrackBundled(track)) return Boolean(track.ready || track.file);
    return Boolean(downloadedMap[track.id]);
  }

  function getPlayableAudioSrc(track) {
    if (!track) return '';
    if (downloadedMap[track.id] && downloadedMap[track.id].url) {
      return downloadedMap[track.id].url;
    }
    return track.file || '';
  }

  function getTrackRemoteUrl(track) {
    const base = getRemoteAudioBase();
    const fn = getTrackFilename(track);
    if (!base || !fn) return '';
    return base + encodeURIComponent(fn);
  }

  async function initOfflineAudioStore() {
    if (!isApkOnDemandMode()) return;
    try {
      if (isNativeCapacitor() && window.Capacitor.Plugins && window.Capacitor.Plugins.Filesystem) {
        const { Filesystem } = window.Capacitor.Plugins;
        try {
          await Filesystem.mkdir({ path: OFFLINE_AUDIO_DIR, directory: 'DATA', recursive: true });
        } catch (_e) {}

        let listed = [];
        try {
          const res = await Filesystem.readdir({ path: OFFLINE_AUDIO_DIR, directory: 'DATA' });
          listed = (res && res.files) || [];
        } catch (_e) {}

        const nameSet = new Set(listed.map(f => (typeof f === 'string' ? f : f.name)));
        for (const t of TRACKS) {
          if (t.bundled === false) {
            const fn = getTrackFilename(t);
            if (nameSet.has(fn)) {
              try {
                const uriRes = await Filesystem.getUri({ path: `${OFFLINE_AUDIO_DIR}/${fn}`, directory: 'DATA' });
                if (uriRes && uriRes.uri) {
                  downloadedMap[t.id] = {
                    native: true,
                    path: `${OFFLINE_AUDIO_DIR}/${fn}`,
                    url: window.Capacitor.convertFileSrc(uriRes.uri)
                  };
                  t.ready = true;
                }
              } catch (_e) {}
            } else {
              t.ready = false;
            }
          }
        }
      } else if ('caches' in window) {
        const cache = await caches.open(OFFLINE_CACHE_NAME);
        for (const t of TRACKS) {
          if (t.bundled === false) {
            const remoteUrl = getTrackRemoteUrl(t) || t.file;
            const hit = remoteUrl ? await cache.match(remoteUrl) : null;
            if (hit) {
              const blob = await hit.blob();
              downloadedMap[t.id] = { native: false, cacheKey: remoteUrl, url: URL.createObjectURL(blob) };
              t.ready = true;
            } else {
              t.ready = false;
            }
          }
        }
      }
    } catch (_err) {}
    updatePlayerUI();
  }

  function updateDownloadCardForCurrent() {
    if (!playerDownloadCard) return;
    const t = TRACKS[state.currentTrackIdx] || TRACKS[0];
    if (!t || isTrackLocallyAvailable(t)) {
      playerDownloadCard.classList.add('hidden');
      return;
    }

    playerDownloadCard.classList.remove('hidden');
    const dlState = downloadingState[t.id];
    const szLabel = t.sizeMb ? `${t.sizeMb} MB` : 'MP3 128kbps';
    if (dlState) {
      if (playerDlDesc) playerDlDesc.textContent = `Đang tải bài kinh về bộ nhớ máy... ${dlState.pct}%`;
      playerDlProgressTrack?.classList.remove('hidden');
      if (playerDlProgressFill) playerDlProgressFill.style.width = `${dlState.pct}%`;
      if (btnDownloadCurrent) {
        btnDownloadCurrent.textContent = `Đang tải ${dlState.pct}%...`;
        btnDownloadCurrent.disabled = true;
      }
    } else {
      if (playerDlDesc) {
        playerDlDesc.textContent = `Bài tụng kinh trọn bộ (${szLabel}) — tải 1 lần lưu thẳng vào máy để nghe Offline 100%`;
      }
      playerDlProgressTrack?.classList.add('hidden');
      if (playerDlProgressFill) playerDlProgressFill.style.width = '0%';
      if (btnDownloadCurrent) {
        btnDownloadCurrent.textContent = `↓ Tải về nghe Offline (${szLabel})`;
        btnDownloadCurrent.disabled = false;
      }
    }
  }

  async function downloadTrackOffline(track, autoPlayAfter = false) {
    if (!track || downloadingState[track.id] || isTrackLocallyAvailable(track)) return;
    const url = getTrackRemoteUrl(track);
    if (!url) {
      setAudioNote('Chưa cấu hình địa chỉ máy chủ tải bài kinh (chạy chuan_bi_dong_goi_apk.py để gắn link GitHub Release).');
      return;
    }

    downloadingState[track.id] = { pct: 1 };
    setAudioNote('');
    updateDownloadCardForCurrent();
    renderTrackDrawer();

    const fn = getTrackFilename(track);

    try {
      if (isNativeCapacitor() && window.Capacitor.Plugins && window.Capacitor.Plugins.Filesystem) {
        const { Filesystem } = window.Capacitor.Plugins;
        try {
          await Filesystem.mkdir({ path: OFFLINE_AUDIO_DIR, directory: 'DATA', recursive: true });
        } catch (_e) {}

        if (!nativeProgressListenerReady && typeof Filesystem.addListener === 'function') {
          nativeProgressListenerReady = true;
          Filesystem.addListener('progress', p => {
            if (!p || !p.url) return;
            const matchTrack = TRACKS.find(tr => getTrackRemoteUrl(tr) === p.url);
            if (matchTrack && downloadingState[matchTrack.id] && p.contentLength > 0) {
              const pct = Math.min(99, Math.max(1, Math.round((p.bytes / p.contentLength) * 100)));
              if (downloadingState[matchTrack.id].pct !== pct) {
                downloadingState[matchTrack.id].pct = pct;
                updateDownloadCardForCurrent();
                document.querySelectorAll(`.track-dl-btn[data-dl-id="${matchTrack.id}"]`).forEach(el => { el.textContent = `${pct}%`; });
              }
            }
          });
        }

        const relPath = `${OFFLINE_AUDIO_DIR}/${fn}`;
        const res = await Filesystem.downloadFile({
          url,
          path: relPath,
          directory: 'DATA',
          progress: true
        });
        const uriRes = (res && res.path) ? { uri: res.path } : await Filesystem.getUri({ path: relPath, directory: 'DATA' });
        const finalUri = uriRes.uri || res.path;
        downloadedMap[track.id] = {
          native: true,
          path: relPath,
          url: window.Capacitor.convertFileSrc(finalUri)
        };
        track.ready = true;
      } else {
        const resp = await fetch(url);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const totalBytes = parseInt(resp.headers.get('content-length') || '0', 10);
        let blob;
        if (resp.body && typeof resp.body.getReader === 'function' && totalBytes > 0) {
          const reader = resp.body.getReader();
          const chunks = [];
          let received = 0;
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            chunks.push(value);
            received += value.length;
            const pct = Math.min(99, Math.max(1, Math.round((received / totalBytes) * 100)));
            if (downloadingState[track.id] && downloadingState[track.id].pct !== pct) {
              downloadingState[track.id].pct = pct;
              updateDownloadCardForCurrent();
              const btnEl = trackListEl?.querySelector(`.track-dl-btn[data-dl-id="${track.id}"]`);
              if (btnEl) btnEl.textContent = `${pct}%`;
            }
          }
          blob = new Blob(chunks, { type: 'audio/mpeg' });
        } else {
          blob = await resp.blob();
        }
        if ('caches' in window) {
          const cache = await caches.open(OFFLINE_CACHE_NAME);
          await cache.put(url, new Response(blob, { headers: { 'Content-Type': 'audio/mpeg' } }));
        }
        downloadedMap[track.id] = { native: false, cacheKey: url, url: URL.createObjectURL(blob) };
        track.ready = true;
      }

      delete downloadingState[track.id];
      triggerHaptic(30);
      updatePlayerUI();

      const curTrack = TRACKS[state.currentTrackIdx];
      if (autoPlayAfter && curTrack && curTrack.id === track.id) {
        startPlayback();
      }
    } catch (_err) {
      delete downloadingState[track.id];
      setAudioNote('Tải chưa thành công — vui lòng kiểm tra kết nối Wi-Fi/4G và thử lại.');
      updatePlayerUI();
    }
  }

  async function deleteDownloadedTrack(track) {
    if (!track || !downloadedMap[track.id]) return;
    const entry = downloadedMap[track.id];
    const curTrack = TRACKS[state.currentTrackIdx];
    if (curTrack && curTrack.id === track.id && state.isPlaying) {
      stopPlayback();
    }
    try {
      if (entry.native && isNativeCapacitor() && window.Capacitor.Plugins && window.Capacitor.Plugins.Filesystem) {
        await window.Capacitor.Plugins.Filesystem.deleteFile({ path: entry.path, directory: 'DATA' });
      } else if (entry.cacheKey && 'caches' in window) {
        const cache = await caches.open(OFFLINE_CACHE_NAME);
        await cache.delete(entry.cacheKey);
        if (entry.url && entry.url.startsWith('blob:')) URL.revokeObjectURL(entry.url);
      }
    } catch (_e) {}
    delete downloadedMap[track.id];
    if (isApkOnDemandMode() && track.bundled === false) track.ready = false;
    try { audioEl.removeAttribute('data-track-id'); } catch (_e) {}
    triggerHaptic(15);
    updatePlayerUI();
  }

  btnDownloadCurrent?.addEventListener('click', () => {
    const t = TRACKS[state.currentTrackIdx];
    if (t) downloadTrackOffline(t, true);
  });

  function openKeypadSheet() {
    renderTrackDrawer();
    keypadBackdrop?.classList.remove('hidden');
  }
  function closeKeypadSheet() { keypadBackdrop?.classList.add('hidden'); }

  document.getElementById('btn-open-keypad')?.addEventListener('click', openKeypadSheet);
  document.getElementById('btn-open-keypad-2')?.addEventListener('click', openKeypadSheet);
  document.getElementById('btn-close-keypad')?.addEventListener('click', closeKeypadSheet);
  document.getElementById('btn-close-keypad-x')?.addEventListener('click', closeKeypadSheet);
  keypadBackdrop?.addEventListener('click', e => { if (e.target === keypadBackdrop) closeKeypadSheet(); });

  document.querySelectorAll('#track-cat-filters .pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-tcat') || 'all';
      document.querySelectorAll('#track-cat-filters .pill-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.trackCatFilter = cat;
      if (cat !== 'chu') {
        state.chuLangFilter = 'all';
        document.querySelectorAll('#chu-lang-filters .pill-btn').forEach(lb => {
          lb.classList.toggle('active', lb.getAttribute('data-lang') === 'all');
        });
      }
      chuLangFiltersEl?.classList.toggle('hidden', cat !== 'chu');
      renderTrackDrawer();
    });
  });

  document.querySelectorAll('#chu-lang-filters .pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang') || 'all';
      document.querySelectorAll('#chu-lang-filters .pill-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.chuLangFilter = lang;
      renderTrackDrawer();
    });
  });

  function formatTime(sec) {
    const safe = Math.max(0, Math.floor(Number(sec) || 0));
    const h = Math.floor(safe / 3600);
    const m = Math.floor((safe % 3600) / 60);
    const s = safe % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function setAudioNote(msg) {
    if (!audioStatusNoteEl) return;
    if (msg) {
      audioStatusNoteEl.textContent = msg;
      audioStatusNoteEl.classList.remove('hidden');
    } else {
      audioStatusNoteEl.classList.add('hidden');
    }
  }

  function showDefaultLotusArtwork() {
    if (deityImgEl) {
      deityImgEl.classList.add('hidden');
      deityImgEl.classList.remove('loaded');
    }
    lotusSvgEl?.classList.remove('hidden');
    lotusMedallionEl?.classList.remove('has-deity');
  }

  function updateDeityArtwork(track) {
    const deityKey = resolveTrackDeityKey(track);
    const info = DEITY_MAP[deityKey];
    if (!info || !deityImgEl) {
      activeRenderedDeity = 'lotus';
      showDefaultLotusArtwork();
      return;
    }

    if (activeRenderedDeity === deityKey && deityImgEl.classList.contains('loaded') && !deityImgEl.classList.contains('hidden')) {
      return;
    }
    activeRenderedDeity = deityKey;

    deityImgEl.onload = () => {
      if (activeRenderedDeity !== deityKey) return;
      lotusSvgEl?.classList.add('hidden');
      deityImgEl.classList.remove('hidden');
      requestAnimationFrame(() => deityImgEl.classList.add('loaded'));
      lotusMedallionEl?.classList.add('has-deity');
    };
    deityImgEl.onerror = () => {
      if (activeRenderedDeity !== deityKey) return;
      showDefaultLotusArtwork();
    };

    deityImgEl.alt = info.name;
    deityImgEl.title = info.name;
    if (deityImgEl.getAttribute('data-deity-src') !== info.file) {
      deityImgEl.classList.remove('loaded');
      deityImgEl.setAttribute('data-deity-src', info.file);
      deityImgEl.src = info.file;
    } else if (deityImgEl.complete && deityImgEl.naturalWidth > 0) {
      lotusSvgEl?.classList.add('hidden');
      deityImgEl.classList.remove('hidden');
      deityImgEl.classList.add('loaded');
      lotusMedallionEl?.classList.add('has-deity');
    } else {
      showDefaultLotusArtwork();
    }
  }

  function updateMediaSession(track) {
    if (!('mediaSession' in navigator) || !track) return;
    try {
      const deityInfo = DEITY_MAP[resolveTrackDeityKey(track)];
      const metaInit = {
        title: `${track.num}. ${track.title}`,
        artist: track.artist || 'Tịnh Âm — Máy Phát Kinh',
        album: track.catLabel || 'Tịnh Âm Offline 128kbps'
      };
      if (deityInfo && window.location && window.location.protocol !== 'file:') {
        metaInit.artwork = [{ src: new URL(deityInfo.file, window.location.href).href, sizes: '512x512', type: 'image/png' }];
      }
      navigator.mediaSession.metadata = new MediaMetadata(metaInit);
      navigator.mediaSession.playbackState = state.isPlaying ? 'playing' : 'paused';
      navigator.mediaSession.setActionHandler('play', () => startPlayback());
      navigator.mediaSession.setActionHandler('pause', () => stopPlayback());
      navigator.mediaSession.setActionHandler('previoustrack', () => selectTrack(state.currentTrackIdx - 1, true));
      navigator.mediaSession.setActionHandler('nexttrack', () => selectTrack(state.currentTrackIdx + 1, true));
      if ('setPositionState' in navigator.mediaSession) {
        const dur = Number.isFinite(audioEl.duration) && audioEl.duration > 0 ? audioEl.duration : (track.duration || 900);
        const pos = Math.min(dur, Math.max(0, audioEl.currentTime || state.elapsedSec || 0));
        navigator.mediaSession.setPositionState({ duration: dur, playbackRate: 1, position: pos });
      }
    } catch (_err) {}
  }

  function renderTrackDrawer() {
    if (typeof renderInlineTrackDirectory === 'function') renderInlineTrackDirectory();
    const filtered = TRACKS.map((t, idx) => ({ ...t, _idx: idx }))
      .filter(t => {
        if (state.trackCatFilter === 'all') return true;
        if (state.trackCatFilter === 'chu') {
          if (t.cat !== 'chu-phan' && t.cat !== 'chu') return false;
          if (state.chuLangFilter === 'all') return true;
          return resolveTrackLang(t) === state.chuLangFilter;
        }
        return t.cat === state.trackCatFilter;
      });

    const readyTotal = TRACKS.filter(t => isTrackLocallyAvailable(t)).length;
    if (sheetTrackSummaryEl) {
      if (isApkOnDemandMode()) {
        const onDemandTotal = TRACKS.filter(tr => !isTrackBundled(tr)).length;
        sheetTrackSummaryEl.textContent = `${readyTotal}/${TRACKS.length} bài sẵn sàng Offline · ${onDemandTotal} bài Kinh dài tùy chọn tải về`;
      } else if (isWebStreamMode()) {
        sheetTrackSummaryEl.textContent = `${TRACKS.length} bài sẵn sàng nghe ngay trên iPhone · iPad · Web`;
      } else {
        sheetTrackSummaryEl.textContent = readyTotal > 0
          ? `${TRACKS.length} bài (${readyTotal} MP3 128kbps đã sẵn sàng Offline)`
          : `${TRACKS.length} bài chuẩn · Chạy tai_nhac_niem.py để tải MP3 128kbps`;
      }
    }

    if (keypadGridEl) {
      keypadGridEl.innerHTML = filtered.map(t => {
        const avail = isTrackLocallyAvailable(t);
        return `
        <button type="button" class="key-num ${t._idx === state.currentTrackIdx ? 'active' : ''} ${avail ? 'mp3-ready' : 'needs-download'}" data-index="${t._idx}">
          <strong>${escapeHtml(t.num)}</strong>
          <span>${escapeHtml(t.short)}</span>
        </button>
      `;
      }).join('');

      keypadGridEl.querySelectorAll('.key-num').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-index'), 10);
          const tr = TRACKS[idx];
          selectTrack(idx, isTrackLocallyAvailable(tr));
          closeKeypadSheet();
        });
      });
    }

    if (trackListEl) {
      trackListEl.innerHTML = filtered.map(t => {
        const bundled = isTrackBundled(t);
        const avail = isTrackLocallyAvailable(t);
        const dlInfo = downloadingState[t.id];
        let rightControl = `<span class="track-row-dur">${formatTime(t.duration)}</span>`;
        if (!bundled) {
          if (dlInfo) {
            rightControl = `<button type="button" class="track-dl-btn downloading" data-dl-id="${escapeHtml(t.id)}" disabled>${dlInfo.pct}%</button>`;
          } else if (avail) {
            rightControl = `<div class="track-row-right"><span class="track-dl-btn saved">Đã tải ✓</span><button type="button" class="track-del-btn" data-del-track-id="${escapeHtml(t.id)}" title="Xóa bài đã tải để giải phóng bộ nhớ">✕</button></div>`;
          } else {
            const szTxt = t.sizeMb ? `${t.sizeMb} MB` : 'Tải về';
            rightControl = `<button type="button" class="track-dl-btn" data-dl-id="${escapeHtml(t.id)}" title="Tải về lưu Offline trên máy">↓ ${szTxt}</button>`;
          }
        }

        const badgeHtml = avail
          ? (isWebStreamMode() ? '<span class="track-mp3-badge">Nghe ngay</span>' : '<span class="track-mp3-badge">Offline 128k</span>')
          : (!bundled ? '<span class="track-lang-badge">Tải trong App</span>' : '');

        return `
        <div class="track-row ${t._idx === state.currentTrackIdx ? 'active' : ''}" data-index="${t._idx}">
          <span class="track-row-num">${escapeHtml(t.num)}</span>
          <div class="track-row-info">
            <h4>${escapeHtml(t.title)}</h4>
            <div class="track-row-meta">
              <small>${escapeHtml(t.catLabel || t.cat)}</small>
              ${(t.cat === 'chu-phan' || t.cat === 'chu') && resolveTrackLang(t) ? `<span class="track-lang-badge">${escapeHtml(resolveTrackLang(t))}</span>` : ''}
              ${badgeHtml}
            </div>
          </div>
          ${rightControl}
        </div>
      `;
      }).join('');

      trackListEl.querySelectorAll('.track-dl-btn[data-dl-id]').forEach(btn => {
        btn.addEventListener('click', e => {
          e.stopPropagation();
          const tid = btn.getAttribute('data-dl-id');
          const tr = TRACKS.find(item => item.id === tid);
          if (tr) downloadTrackOffline(tr, false);
        });
      });

      trackListEl.querySelectorAll('.track-del-btn[data-del-track-id]').forEach(btn => {
        btn.addEventListener('click', e => {
          e.stopPropagation();
          const tid = btn.getAttribute('data-del-track-id');
          const tr = TRACKS.find(item => item.id === tid);
          if (tr) deleteDownloadedTrack(tr);
        });
      });

      trackListEl.querySelectorAll('.track-row').forEach(row => {
        row.addEventListener('click', e => {
          if (e.target && (e.target.closest('.track-dl-btn') || e.target.closest('.track-del-btn'))) return;
          const idx = parseInt(row.getAttribute('data-index'), 10);
          const tr = TRACKS[idx];
          selectTrack(idx, isTrackLocallyAvailable(tr));
          closeKeypadSheet();
        });
      });
    }
  }

  function updatePlayerUI() {
    const t = TRACKS[state.currentTrackIdx] || TRACKS[0];
    if (!t) return;
    const totalDur = (state.usingRealAudio && Number.isFinite(audioEl.duration) && audioEl.duration > 0)
      ? audioEl.duration
      : (t.duration || 900);
    state.currentDuration = totalDur;

    if (trackNumEl) trackNumEl.textContent = t.num;
    if (miniTrackCodeEl) miniTrackCodeEl.textContent = t.num;
    if (lotusStageEl) lotusStageEl.classList.toggle('playing', state.isPlaying);
    if (trackCatEl) trackCatEl.textContent = t.catLabel || t.cat;
    if (trackTitleEl) trackTitleEl.textContent = t.title;
    if (trackArtistEl) trackArtistEl.textContent = t.artist;
    if (timeTotalEl) timeTotalEl.textContent = formatTime(totalDur);
    if (timeCurrentEl) timeCurrentEl.textContent = formatTime(state.elapsedSec);
    if (progressInput) progressInput.value = String(Math.min(100, (state.elapsedSec / Math.max(1, totalDur)) * 100));
    if (btnPlayPause) btnPlayPause.innerHTML = state.isPlaying ? ICONS.pause : ICONS.play;
    if (audioSourceLabelEl) {
      if (!isTrackLocallyAvailable(t)) {
        audioSourceLabelEl.textContent = `Cần tải về (${t.sizeMb || '?'} MB)`;
      } else if (downloadedMap[t.id]) {
        audioSourceLabelEl.textContent = 'Đã tải Offline · 128kbps';
      } else if (isWebStreamMode()) {
        audioSourceLabelEl.textContent = (state.usingRealAudio || t.ready) ? 'Nghe trực tuyến · 43 bài' : 'Đang nạp âm thanh...';
      } else {
        audioSourceLabelEl.textContent = (state.usingRealAudio || t.ready) ? 'Offline 24/24' : 'Chuông thiền · Chờ MP3';
      }
    }
    updateDownloadCardForCurrent();
    updateDeityArtwork(t);
    updateMediaSession(t);
    renderTrackDrawer();
  }

  function clearFallbackTimers() {
    if (state.playerTickTimer) { clearInterval(state.playerTickTimer); state.playerTickTimer = null; }
    if (state.droneTimer) { clearInterval(state.droneTimer); state.droneTimer = null; }
  }

  function stopPlayback() {
    state.isPlaying = false;
    clearFallbackTimers();
    try { audioEl.pause(); } catch (_err) {}
    updatePlayerUI();
  }

  function startSynthFallback(t) {
    state.usingRealAudio = false;
    clearFallbackTimers();
    if (isWebStreamMode()) {
      setAudioNote('Đang chờ đồng bộ tệp MP3 lên trang Web (hoặc mạng yếu) — tạm phát âm chuông thiền nhẹ.');
    } else {
      setAudioNote('Chưa có tệp MP3 bài này — chạy tai_nhac_niem.py để tải bản 128kbps (đang phát âm thiền nhẹ)');
    }
    playBellSound();
    setTimeout(() => { if (state.isPlaying && !state.usingRealAudio) playChantPulse(t.freq || 220); }, 450);
    state.droneTimer = setInterval(() => {
      if (state.isPlaying && !state.usingRealAudio) playChantPulse(t.freq || 220);
    }, Math.round((t.tempo || 1.4) * 1300));
    state.playerTickTimer = setInterval(() => {
      if (!state.isPlaying || state.usingRealAudio) return;
      state.elapsedSec += 1;
      if (state.elapsedSec >= (t.duration || 900)) {
        state.elapsedSec = 0;
        if (state.sleepMode === 'end-of-track') {
          clearSleepTimer();
          stopPlayback();
          return;
        }
        if (!state.loopSingle) { selectTrack((state.currentTrackIdx + 1) % TRACKS.length, true); return; }
      }
      if (timeCurrentEl) timeCurrentEl.textContent = formatTime(state.elapsedSec);
      if (progressInput) progressInput.value = String(Math.min(100, (state.elapsedSec / Math.max(1, t.duration || 900)) * 100));
    }, 1000);
    updatePlayerUI();
  }

  function startPlayback() {
    const t = TRACKS[state.currentTrackIdx] || TRACKS[0];
    if (!t) return;

    // Nếu là bài Kinh dài chưa tải trong APK -> tự động kích hoạt tải về rồi phát
    if (!isTrackLocallyAvailable(t)) {
      state.isPlaying = false;
      updatePlayerUI();
      downloadTrackOffline(t, true);
      return;
    }

    clearFallbackTimers();
    state.isPlaying = true;
    localStorage.setItem('tinh_am_last_track', String(state.currentTrackIdx));

    const targetSrc = getPlayableAudioSrc(t);
    if (targetSrc) {
      const trackChanged = (audioEl.getAttribute('data-track-id') !== t.id || audioEl.getAttribute('data-track-src') !== targetSrc);
      if (trackChanged) {
        pendingSeekSec = state.elapsedSec > 1 ? state.elapsedSec : 0;
        audioEl.src = targetSrc;
        audioEl.setAttribute('data-track-id', t.id);
        audioEl.setAttribute('data-track-src', targetSrc);
        try { audioEl.load(); } catch (_e) {}
      }
      audioEl.loop = state.loopSingle && state.sleepMode !== 'end-of-track';
      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.then(() => {
          state.usingRealAudio = true;
          t.ready = true;
          setAudioNote('');
          if (pendingSeekSec > 1 && Number.isFinite(audioEl.duration) && audioEl.duration > pendingSeekSec) {
            try { audioEl.currentTime = pendingSeekSec; } catch (_e) {}
            pendingSeekSec = 0;
          }
          updatePlayerUI();
        }).catch(err => {
          // Trên Safari iOS, nếu người dùng chuyển bài liên tiếp rất nhanh (AbortError) thì không rơi về tiếng synth
          if (err && err.name === 'AbortError') return;
          if (state.isPlaying) startSynthFallback(t);
        });
      }
    } else {
      startSynthFallback(t);
    }
    updatePlayerUI();
  }

  audioEl.addEventListener('loadedmetadata', () => {
    const t = TRACKS[state.currentTrackIdx];
    if (t && Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
      t.duration = Math.round(audioEl.duration);
      t.ready = true;
      state.currentDuration = audioEl.duration;
      if (timeTotalEl) timeTotalEl.textContent = formatTime(audioEl.duration);
      if (pendingSeekSec > 1 && audioEl.duration > pendingSeekSec) {
        try { audioEl.currentTime = pendingSeekSec; } catch (_e) {}
        pendingSeekSec = 0;
      }
    }
  });

  audioEl.addEventListener('timeupdate', () => {
    if (!state.usingRealAudio || !state.isPlaying) return;
    state.elapsedSec = audioEl.currentTime || 0;
    const dur = (Number.isFinite(audioEl.duration) && audioEl.duration > 0) ? audioEl.duration : state.currentDuration;
    if (timeCurrentEl) timeCurrentEl.textContent = formatTime(state.elapsedSec);
    if (progressInput && dur > 0) progressInput.value = String(Math.min(100, (state.elapsedSec / dur) * 100));
  });

  audioEl.addEventListener('ended', () => {
    if (!state.usingRealAudio) return;
    if (state.sleepMode === 'end-of-track') {
      state.elapsedSec = 0;
      clearSleepTimer();
      stopPlayback();
      return;
    }
    if (state.loopSingle) {
      audioEl.currentTime = 0;
      audioEl.play().catch(() => {});
    } else {
      selectTrack((state.currentTrackIdx + 1) % TRACKS.length, true);
    }
  });

  audioEl.addEventListener('error', () => {
    if (state.isPlaying) {
      const t = TRACKS[state.currentTrackIdx];
      if (t) startSynthFallback(t);
    }
  });

  function selectTrack(index, autoPlay = false) {
    state.currentTrackIdx = (index + TRACKS.length) % TRACKS.length;
    state.elapsedSec = 0;
    state.usingRealAudio = false;
    clearFallbackTimers();
    try {
      audioEl.pause();
      audioEl.removeAttribute('data-track-id');
    } catch (_err) {}
    localStorage.setItem('tinh_am_last_track', String(state.currentTrackIdx));
    setAudioNote('');
    triggerHaptic(15);
    if (autoPlay || state.isPlaying) startPlayback();
    else updatePlayerUI();
  }

  btnPlayPause?.addEventListener('click', () => { triggerHaptic(20); if (state.isPlaying) stopPlayback(); else startPlayback(); });
  document.getElementById('btn-prev')?.addEventListener('click', () => selectTrack(state.currentTrackIdx - 1, state.isPlaying));
  document.getElementById('btn-next')?.addEventListener('click', () => selectTrack(state.currentTrackIdx + 1, state.isPlaying));

  progressInput?.addEventListener('input', () => {
    const dur = state.currentDuration || 900;
    const targetSec = dur * (parseFloat(progressInput.value) / 100);
    state.elapsedSec = targetSec;
    if (state.usingRealAudio && Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
      audioEl.currentTime = Math.min(audioEl.duration - 0.5, Math.max(0, targetSec));
    }
    if (timeCurrentEl) timeCurrentEl.textContent = formatTime(state.elapsedSec);
  });

  const btnLoopMode = document.getElementById('btn-loop-mode');
  btnLoopMode?.addEventListener('click', () => {
    state.loopSingle = !state.loopSingle;
    audioEl.loop = state.loopSingle && state.sleepMode !== 'end-of-track';
    btnLoopMode.innerHTML = state.loopSingle ? `${ICONS.loopSingle}<span>Lặp 1 bài</span>` : `${ICONS.loopAll}<span>Tuần tự</span>`;
    btnLoopMode.classList.toggle('active', state.loopSingle);
  });

  // --- HẸN GIỜ TẮT KINH (THEO GIỜ / PHÚT / HẾT BÀI · CHÍNH XÁC KHI TẮT MÀN HÌNH) ---
  const btnSleepTimer = document.getElementById('btn-sleep-timer');
  const sleepBtnLabel = document.getElementById('sleep-btn-label');
  const sleepDisplayEl = document.getElementById('sleep-timer-display');
  const sleepBackdrop = document.getElementById('sleep-sheet-backdrop');
  const sleepActiveBanner = document.getElementById('sleep-active-banner');
  const sleepCountdownBig = document.getElementById('sleep-countdown-big');
  const sleepEndClock = document.getElementById('sleep-end-clock');
  const sleepCustomHrEl = document.getElementById('sleep-custom-hr');
  const sleepCustomMinEl = document.getElementById('sleep-custom-min');
  const btnApplyCustomSleep = document.getElementById('btn-apply-custom-sleep');

  function formatShortDuration(totalSec) {
    const safe = Math.max(0, Math.ceil(totalSec));
    if (safe < 60) return `${safe}s`;
    const totalMin = Math.ceil(safe / 60);
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    if (h > 0 && m > 0) return `${h}g ${m}p`;
    if (h > 0) return `${h} giờ`;
    return `${m}p`;
  }

  function formatHms(totalSec) {
    const safe = Math.max(0, Math.ceil(totalSec));
    const h = Math.floor(safe / 3600);
    const m = Math.floor((safe % 3600) / 60);
    const s = safe % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function updateCustomSleepStepperUI() {
    if (sleepCustomHrEl) sleepCustomHrEl.textContent = String(state.customSleepHr);
    if (sleepCustomMinEl) sleepCustomMinEl.textContent = String(state.customSleepMin).padStart(2, '0');
    if (btnApplyCustomSleep) {
      const totalM = state.customSleepHr * 60 + state.customSleepMin;
      if (totalM <= 0) {
        btnApplyCustomSleep.textContent = 'Tắt Hẹn Giờ (Phát 24/24)';
      } else {
        btnApplyCustomSleep.textContent = `Đặt Hẹn Giờ Tắt (${formatShortDuration(totalM * 60)})`;
      }
    }
  }

  function highlightSleepPresets() {
    document.querySelectorAll('#sleep-preset-grid .sleep-preset-btn').forEach(btn => {
      const pMin = btn.getAttribute('data-sleep-min');
      const pMode = btn.getAttribute('data-sleep-mode');
      let isActive = false;
      if (state.sleepMode === 'off' && pMin === '0') isActive = true;
      if (state.sleepMode === 'end-of-track' && pMode === 'end-of-track') isActive = true;
      if (state.sleepMode === 'timer' && pMin !== null && parseInt(pMin, 10) === state.sleepTargetMin) isActive = true;
      btn.classList.toggle('active', isActive);
    });
  }

  function updateSleepDisplay() {
    if (state.sleepMode === 'off') {
      if (sleepDisplayEl) {
        sleepDisplayEl.textContent = '';
        sleepDisplayEl.classList.remove('active');
      }
      if (sleepBtnLabel) sleepBtnLabel.textContent = 'Hẹn giờ';
      btnSleepTimer?.classList.remove('active');
      sleepActiveBanner?.classList.add('hidden');
      highlightSleepPresets();
      return;
    }

    if (state.sleepMode === 'end-of-track') {
      if (sleepDisplayEl) {
        sleepDisplayEl.textContent = 'Tắt: Hết bài này';
        sleepDisplayEl.classList.add('active');
      }
      if (sleepBtnLabel) sleepBtnLabel.textContent = 'Hết bài';
      btnSleepTimer?.classList.add('active');
      if (sleepActiveBanner && sleepCountdownBig && sleepEndClock) {
        sleepActiveBanner.classList.remove('hidden');
        sleepCountdownBig.textContent = 'Tự tắt khi hết bài đang phát';
        sleepEndClock.textContent = 'Không lặp lại sau khi kết thúc bài này';
      }
      highlightSleepPresets();
      return;
    }

    const remSec = Math.max(0, Math.ceil((state.sleepEndAt - Date.now()) / 1000));
    const shortStr = formatShortDuration(remSec);
    if (sleepDisplayEl) {
      sleepDisplayEl.textContent = `Tắt sau: ${shortStr}`;
      sleepDisplayEl.classList.add('active');
    }
    if (sleepBtnLabel) sleepBtnLabel.textContent = shortStr;
    btnSleepTimer?.classList.add('active');

    if (sleepActiveBanner && sleepCountdownBig && sleepEndClock) {
      sleepActiveBanner.classList.remove('hidden');
      sleepCountdownBig.textContent = `Còn lại: ${formatHms(remSec)}`;
      const endDt = new Date(state.sleepEndAt);
      const hh = String(endDt.getHours()).padStart(2, '0');
      const mm = String(endDt.getMinutes()).padStart(2, '0');
      sleepEndClock.textContent = `Tự động dừng phát lúc ${hh}:${mm}`;
    }
    highlightSleepPresets();
  }

  function clearSleepTimer() {
    if (state.sleepCountdownTimer) {
      clearInterval(state.sleepCountdownTimer);
      state.sleepCountdownTimer = null;
    }
    state.sleepMode = 'off';
    state.sleepEndAt = 0;
    state.sleepTargetMin = 0;
    audioEl.loop = state.loopSingle;
    updateSleepDisplay();
  }

  function checkSleepDeadline() {
    if (state.sleepMode !== 'timer') return;
    if (Date.now() >= state.sleepEndAt) {
      clearSleepTimer();
      stopPlayback();
    } else {
      updateSleepDisplay();
    }
  }

  function setSleepMinutes(minutes) {
    if (state.sleepCountdownTimer) {
      clearInterval(state.sleepCountdownTimer);
      state.sleepCountdownTimer = null;
    }
    if (!minutes || minutes <= 0) {
      clearSleepTimer();
      return;
    }
    state.sleepMode = 'timer';
    state.sleepTargetMin = minutes;
    state.sleepEndAt = Date.now() + minutes * 60 * 1000;
    audioEl.loop = state.loopSingle;
    updateSleepDisplay();
    state.sleepCountdownTimer = setInterval(checkSleepDeadline, 1000);
  }

  function setSleepEndOfTrack() {
    if (state.sleepCountdownTimer) {
      clearInterval(state.sleepCountdownTimer);
      state.sleepCountdownTimer = null;
    }
    state.sleepMode = 'end-of-track';
    state.sleepEndAt = 0;
    state.sleepTargetMin = 0;
    audioEl.loop = false;
    updateSleepDisplay();
  }

  function openSleepSheet() {
    updateCustomSleepStepperUI();
    updateSleepDisplay();
    sleepBackdrop?.classList.remove('hidden');
  }

  function closeSleepSheet() {
    sleepBackdrop?.classList.add('hidden');
  }

  btnSleepTimer?.addEventListener('click', openSleepSheet);
  sleepDisplayEl?.addEventListener('click', openSleepSheet);
  document.getElementById('btn-close-sleep')?.addEventListener('click', closeSleepSheet);
  document.getElementById('btn-close-sleep-x')?.addEventListener('click', closeSleepSheet);
  sleepBackdrop?.addEventListener('click', e => { if (e.target === sleepBackdrop) closeSleepSheet(); });

  document.getElementById('btn-cancel-sleep')?.addEventListener('click', () => {
    clearSleepTimer();
    triggerHaptic(15);
  });

  document.querySelectorAll('#sleep-preset-grid .sleep-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-sleep-mode');
      const minAttr = btn.getAttribute('data-sleep-min');
      triggerHaptic(16);
      if (mode === 'end-of-track') {
        setSleepEndOfTrack();
      } else {
        setSleepMinutes(parseInt(minAttr || '0', 10));
      }
      closeSleepSheet();
    });
  });

  document.getElementById('btn-sleep-hr-dec')?.addEventListener('click', () => {
    state.customSleepHr = (state.customSleepHr + 12) % 13;
    updateCustomSleepStepperUI();
  });
  document.getElementById('btn-sleep-hr-inc')?.addEventListener('click', () => {
    state.customSleepHr = (state.customSleepHr + 1) % 13;
    updateCustomSleepStepperUI();
  });
  document.getElementById('btn-sleep-min-dec')?.addEventListener('click', () => {
    state.customSleepMin = (state.customSleepMin + 55) % 60;
    updateCustomSleepStepperUI();
  });
  document.getElementById('btn-sleep-min-inc')?.addEventListener('click', () => {
    state.customSleepMin = (state.customSleepMin + 5) % 60;
    updateCustomSleepStepperUI();
  });

  btnApplyCustomSleep?.addEventListener('click', () => {
    const totalM = state.customSleepHr * 60 + state.customSleepMin;
    triggerHaptic(18);
    setSleepMinutes(totalM);
    closeSleepSheet();
  });

  // Đồng bộ chính xác hẹn giờ & thanh tiến độ ngay khi mở sáng lại màn hình điện thoại
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      checkSleepDeadline();
      if (state.isPlaying && state.usingRealAudio && audioEl.paused) {
        audioEl.play().catch(() => {});
      }
    }
  });

  const lockOverlay = document.getElementById('lock-overlay');
  const btnUnlock = document.getElementById('btn-unlock-screen');
  let lastUnlockTap = 0;
  document.getElementById('btn-screen-lock')?.addEventListener('click', () => { lockOverlay?.classList.remove('hidden'); triggerHaptic(25); });
  btnUnlock?.addEventListener('click', () => {
    const now = Date.now();
    if (now - lastUnlockTap < 1500) {
      lockOverlay?.classList.add('hidden');
      btnUnlock.textContent = 'Bấm 2 lần để mở khóa';
      lastUnlockTap = 0;
      triggerHaptic(20);
    } else {
      lastUnlockTap = now;
      btnUnlock.textContent = 'Chạm thêm 1 lần nữa để mở';
    }
  });

  // ==================== PHẦN 3: LỜI PHẬT DẠY, LỊCH ÂM & 4 SƠ ĐỒ GIÁO LÝ ====================
  function renderDailyQuote() {
    const idx = ((state.quoteIdx % DAILY_QUOTES.length) + DAILY_QUOTES.length) % DAILY_QUOTES.length;
    const q = DAILY_QUOTES[idx];
    const txtEl = document.getElementById('daily-quote-text');
    const srcEl = document.getElementById('daily-quote-source');
    const badgeEl = document.getElementById('daily-quote-badge');
    if (txtEl) txtEl.textContent = q.text;
    if (srcEl) srcEl.textContent = q.source;
    if (badgeEl) badgeEl.textContent = `Lời Phật Dạy · ${idx + 1}/${DAILY_QUOTES.length}`;
  }

  document.getElementById('btn-next-quote')?.addEventListener('click', () => {
    state.quoteIdx = (state.quoteIdx + 1) % DAILY_QUOTES.length;
    playBeadClick();
    renderDailyQuote();
  });

  const btnCopyQuote = document.getElementById('btn-copy-quote');
  btnCopyQuote?.addEventListener('click', async () => {
    const q = DAILY_QUOTES[state.quoteIdx % DAILY_QUOTES.length];
    if (!q) return;
    const fullText = `${q.text}\n${q.source}\n(Tịnh Âm)`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(fullText);
      } else {
        const ta = document.createElement('textarea');
        ta.value = fullText;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      triggerHaptic(15);
      btnCopyQuote.textContent = 'Đã chép ✓';
      btnCopyQuote.classList.add('copied');
      setTimeout(() => {
        btnCopyQuote.textContent = 'Sao chép';
        btnCopyQuote.classList.remove('copied');
      }, 1800);
    } catch (_err) {}
  });

  // --- LỊCH ÂM · NGÀY TRAI GIỚI & 16 NGÀY VÍA PHẬT TỰ ĐỘNG (OFFLINE 100%) ---
  function pad2(n) { return String(n).padStart(2, '0'); }

  function renderLunarAndFastingCalendar() {
    const now = new Date();
    const sD = now.getDate(), sM = now.getMonth() + 1, sY = now.getFullYear();
    const todayJd = VN_LUNAR.jdFromDate(sD, sM, sY);
    const todayLunar = VN_LUNAR.fromJd(todayJd, 7);
    const tomorrowLunar = VN_LUNAR.fromJd(todayJd + 1, 7);
    const isLastDayOfMonth = tomorrowLunar.day === 1;

    const thapTraiSet = new Set([1, 8, 14, 15, 18, 23, 24, 28, 29, 30]);
    const isThapTrai = thapTraiSet.has(todayLunar.day) || (todayLunar.day === 27 && VN_LUNAR.fromJd(todayJd + 3, 7).day === 1);

    const CAN_LIST = ['Canh', 'Tân', 'Nhâm', 'Quý', 'Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ'];
    const CHI_LIST = ['Thân', 'Dậu', 'Tuất', 'Hợi', 'Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi'];
    const canChiYear = `${CAN_LIST[todayLunar.year % 10]} ${CHI_LIST[todayLunar.year % 12]}`;

    let todayStatus = 'Ngày thường · Bình an';
    let headerTag = 'Thanh tịnh mỗi ngày';
    if (todayLunar.day === 1) {
      todayStatus = 'Mùng Một · Trai Giới';
      headerTag = 'Mùng Một · Trai Giới';
    } else if (todayLunar.day === 15) {
      todayStatus = 'Ngày Rằm · Trai Giới';
      headerTag = 'Ngày Rằm · Trai Giới';
    } else if (isLastDayOfMonth) {
      todayStatus = 'Cuối tháng · Trai Giới';
      headerTag = 'Trai Giới cuối tháng';
    } else if (isThapTrai) {
      todayStatus = 'Ngày Thập Trai';
      headerTag = 'Ngày Thập Trai (Ăn chay)';
    }

    // Quét 366 ngày tới để tìm kỳ Mùng 1 / Rằm kế tiếp & 16 ngày Vía sắp tới
    let nextFast = null;
    const upcomingVias = [];
    const seenViaKeys = new Set();

    for (let offset = 0; offset <= 366; offset++) {
      const jd = todayJd + offset;
      const lun = VN_LUNAR.fromJd(jd, 7);
      const nxtLun = VN_LUNAR.fromJd(jd + 1, 7);
      const isMonthEnd = nxtLun.day === 1;
      const sol = VN_LUNAR.jdToDate(jd);

      if (!nextFast && (lun.day === 1 || lun.day === 15)) {
        if (offset > 0 || (todayLunar.day !== 1 && todayLunar.day !== 15)) {
          nextFast = {
            offset,
            lunarDay: lun.day,
            lunarMonth: lun.month,
            label: lun.day === 1 ? 'Mùng Một · Trai Giới' : 'Ngày Rằm · Trai Giới',
            solar: sol
          };
        }
      }

      if (!lun.leap) {
        BUDDHIST_VIA_DAYS.forEach(v => {
          const matchExact = (lun.month === v.m && lun.day === v.d);
          const matchShortMonth = Boolean(v.lastDayFallback && lun.month === v.m && lun.day === 29 && isMonthEnd);
          if (matchExact || matchShortMonth) {
            const key = `${v.m}-${v.d}`;
            if (!seenViaKeys.has(key)) {
              seenViaKeys.add(key);
              upcomingVias.push({
                ...v,
                actualLunarDay: lun.day,
                offset,
                solar: sol
              });
            }
          }
        });
      }
    }

    // Kiểm tra nếu hôm nay trùng ngày Vía Phật
    const todayVia = upcomingVias.find(v => v.offset === 0);
    if (todayVia) {
      todayStatus = todayVia.short;
      headerTag = `Hôm nay: ${todayVia.short}`;
    }

    const lunarStrShort = `${pad2(todayLunar.day)}/${pad2(todayLunar.month)}${todayLunar.leap ? 'N' : ''} ÂL`;
    const lunarFullHeader = `Ngày ${pad2(todayLunar.day)}/${pad2(todayLunar.month)}${todayLunar.leap ? ' Nhuận' : ''} ÂL (${canChiYear}) · ${headerTag}`;
    const headerSubEl = document.getElementById('lunar-status');
    if (headerSubEl) headerSubEl.textContent = lunarFullHeader;

    const elTodayLunar = document.getElementById('cal-today-lunar');
    const elTodayStatus = document.getElementById('cal-today-status');
    const elTodaySolar = document.getElementById('cal-today-solar');
    if (elTodayLunar) elTodayLunar.textContent = lunarStrShort;
    if (elTodayStatus) elTodayStatus.textContent = todayStatus;
    if (elTodaySolar) elTodaySolar.textContent = `DL: ${pad2(sD)}/${pad2(sM)}/${sY}`;

    const elFastDay = document.getElementById('cal-next-fast-day');
    const elFastLbl = document.getElementById('cal-next-fast-label');
    const elFastRem = document.getElementById('cal-next-fast-rem');
    if (nextFast) {
      if (elFastDay) elFastDay.textContent = `${pad2(nextFast.lunarDay)}/${pad2(nextFast.lunarMonth)} ÂL`;
      if (elFastLbl) elFastLbl.textContent = nextFast.label;
      if (elFastRem) elFastRem.textContent = `Còn ${nextFast.offset} ngày (${pad2(nextFast.solar.day)}/${pad2(nextFast.solar.month)})`;
    }

    const nextVia = upcomingVias[0];
    const elViaDay = document.getElementById('cal-next-via-day');
    const elViaLbl = document.getElementById('cal-next-via-label');
    const elViaRem = document.getElementById('cal-next-via-rem');
    if (nextVia) {
      if (elViaDay) elViaDay.textContent = `${pad2(nextVia.actualLunarDay)}/${pad2(nextVia.m)} ÂL`;
      if (elViaLbl) elViaLbl.textContent = nextVia.short;
      if (elViaRem) {
        elViaRem.textContent = nextVia.offset === 0
          ? `Hôm nay (${pad2(nextVia.solar.day)}/${pad2(nextVia.solar.month)})`
          : `Còn ${nextVia.offset} ngày (${pad2(nextVia.solar.day)}/${pad2(nextVia.solar.month)})`;
      }
    }

    const viaPanel = document.getElementById('via-year-panel');
    if (viaPanel && upcomingVias.length) {
      viaPanel.innerHTML = upcomingVias.map((v, idx) => `
        <div class="via-row ${idx === 0 ? 'is-next' : ''}">
          <div class="via-row-left">
            <span class="via-lunar-tag">${pad2(v.actualLunarDay)}/${pad2(v.m)} ÂL</span>
            <div class="via-name-wrap">
              <span class="via-name">${escapeHtml(v.name)}</span>
              <span class="via-solar">Dương lịch: ${pad2(v.solar.day)}/${pad2(v.solar.month)}/${v.solar.year}</span>
            </div>
          </div>
          <span class="via-countdown">${v.offset === 0 ? 'Hôm nay' : `Còn ${v.offset} ngày`}</span>
        </div>
      `).join('');
    }
  }

  let lastSolarDateKey = '';
  function getTodaySolarKey() {
    const d = new Date();
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }

  function refreshDailyLunarIfNeeded(force = false) {
    const todayKey = getTodaySolarKey();
    if (!force && todayKey === lastSolarDateKey) return;
    lastSolarDateKey = todayKey;
    const now = new Date();
    const doy = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
    state.quoteIdx = doy % DAILY_QUOTES.length;
    renderLunarAndFastingCalendar();
    renderDailyQuote();
    const dNow = new Date();
    state.lichViewYear = dNow.getFullYear();
    state.lichViewMonth = dNow.getMonth() + 1;
    state.lichSelectedSolar = { day: dNow.getDate(), month: dNow.getMonth() + 1, year: dNow.getFullYear() };
    renderLichMonthGrid();
    renderLichSelectedDetail(dNow.getDate(), dNow.getMonth() + 1, dNow.getFullYear());
  }

  // Tự động kiểm tra sang ngày mới mỗi phút & khi người dùng mở lại ứng dụng
  setInterval(() => refreshDailyLunarIfNeeded(false), 60000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refreshDailyLunarIfNeeded(false);
  });

  const btnToggleVia = document.getElementById('btn-toggle-via-list');
  const viaYearPanel = document.getElementById('via-year-panel');
  btnToggleVia?.addEventListener('click', () => {
    const isHidden = viaYearPanel?.classList.contains('hidden');
    viaYearPanel?.classList.toggle('hidden', !isHidden);
    btnToggleVia.classList.toggle('active', isHidden);
    btnToggleVia.innerHTML = isHidden
      ? '<span>Thu gọn lịch ngày Vía Phật &amp; Bồ Tát ▴</span>'
      : '<span>Xem lịch 16 ngày Vía Phật &amp; Bồ Tát trong năm ▾</span>';
  });

  // --- 4 SƠ ĐỒ GIÁO LÝ TƯƠNG TÁC (TỨ DIỆU ĐẾ · BÁT CHÁNH ĐẠO · NGŨ UẨN · 12 NHÂN DUYÊN) ---
  const DIAGRAM_META = {
    'tu-dieu-de': {
      heading: 'Tứ Diệu Đế · Gốc Rễ Đạo Phật',
      desc: 'Chạm vào từng cánh sen để thấu rõ 4 sự thật cao quý',
      hub: 'Tứ Đế',
      badgePrefix: 'Đế',
      items: FOUR_NOBLE_TRUTHS
    },
    'bat-chanh-dao': {
      heading: 'Bánh Xe Pháp Luân · Bát Chánh Đạo',
      desc: 'Chạm vào từng căm bánh xe để thực hành 8 nẻo chân chánh',
      hub: '8 Căm',
      badgePrefix: 'Chi phần',
      items: EIGHTFOLD_PATH
    },
    'ngu-uan': {
      heading: 'Ngũ Uẩn · Sắc · Thọ · Tưởng · Hành · Thức',
      desc: 'Chạm từng uẩn để thấy rõ tiến trình vận hành của thân tâm',
      hub: 'Ngũ Uẩn',
      badgePrefix: 'Uẩn',
      items: FIVE_AGGREGATES
    },
    'thap-nhi': {
      heading: 'Thập Nhị Nhân Duyên · 12 Mắt Xích',
      desc: 'Chạm từng số 1–12 để quán chiếu vòng Duyên Khởi (chú ý 7–8)',
      hub: 'Duyên Khởi',
      badgePrefix: 'Mắt xích',
      items: TWELVE_LINKS
    }
  };

  function makeSvgEl(tag, attrs = {}) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
    return el;
  }

  function buildActiveDharmaDiagram() {
    const group = document.getElementById('wheel-spokes-group');
    const headingEl = document.getElementById('diagram-heading');
    const descEl = document.getElementById('diagram-desc');
    if (!group) return;

    const meta = DIAGRAM_META[state.activeDiagram] || DIAGRAM_META['tu-dieu-de'];
    if (headingEl) headingEl.textContent = meta.heading;
    if (descEl) descEl.textContent = meta.desc;

    const cx = 140, cy = 140;
    group.innerHTML = '';

    // Hào quang nền chung
    group.appendChild(makeSvgEl('circle', { cx, cy, r: 128, fill: 'url(#diagramAura)' }));

    if (state.activeDiagram === 'tu-dieu-de') {
      // Sơ đồ 1: Vòng Pháp Tứ Diệu Đế (4 cánh sen + vòng cung chiều kim đồng hồ)
      group.appendChild(makeSvgEl('circle', { cx, cy, r: 114, fill: 'none', stroke: 'var(--gold-primary)', 'stroke-width': 2.2, opacity: 0.72 }));
      group.appendChild(makeSvgEl('circle', { cx, cy, r: 80, fill: 'none', stroke: 'var(--gold-primary)', 'stroke-width': 1.2, 'stroke-dasharray': '4 4', opacity: 0.5 }));

      // 4 cánh sen nền mềm mại ở 4 phương
      [0, 90, 180, 270].forEach(deg => {
        const petal = makeSvgEl('path', {
          d: 'M140 140 C114 102 118 52 140 28 C162 52 166 102 140 140 Z',
          fill: 'var(--gold-dim)',
          stroke: 'var(--gold-primary)',
          'stroke-width': 1.1,
          opacity: 0.65,
          transform: `rotate(${deg} ${cx} ${cy})`
        });
        group.appendChild(petal);
      });

      // 4 nút Tứ Đế tại 4 phương (12h, 3h, 6h, 9h)
      FOUR_NOBLE_TRUTHS.forEach((item, idx) => {
        const rad = ((-90 + idx * 90) * Math.PI) / 180;
        const nx = cx + 78 * Math.cos(rad);
        const ny = cy + 78 * Math.sin(rad);
        const nodeG = makeSvgEl('g', {
          class: `wheel-spoke-node ${idx === state.activeSpokeIdx ? 'active' : ''}`,
          'data-spoke-idx': idx
        });
        nodeG.appendChild(makeSvgEl('circle', { class: 'node-bg', cx: nx.toFixed(1), cy: ny.toFixed(1), r: 30 }));
        const numTxt = makeSvgEl('text', { x: nx.toFixed(1), y: (ny - 7).toFixed(1), style: 'font-size:11px; opacity:0.85;' });
        numTxt.textContent = String(item.step);
        const lblTxt = makeSvgEl('text', { x: nx.toFixed(1), y: (ny + 7).toFixed(1), style: 'font-size:12.5px;' });
        lblTxt.textContent = item.short;
        nodeG.appendChild(numTxt);
        nodeG.appendChild(lblTxt);
        nodeG.addEventListener('click', () => selectDharmaItem(idx));
        group.appendChild(nodeG);
      });

      // Tâm vòng tròn
      group.appendChild(makeSvgEl('circle', { cx, cy, r: 28, fill: 'url(#wheelHubGrad)', stroke: 'var(--gold-bright)', 'stroke-width': 1.4 }));
      const hubTxt = makeSvgEl('text', { x: cx, y: cy, class: 'diagram-hub-text' });
      hubTxt.textContent = meta.hub;
      group.appendChild(hubTxt);

    } else if (state.activeDiagram === 'bat-chanh-dao') {
      // Sơ đồ 2: Bánh Xe Pháp Luân 8 Căm kinh điển
      group.appendChild(makeSvgEl('circle', { cx, cy, r: 112, fill: 'none', stroke: 'var(--gold-primary)', 'stroke-width': 5, opacity: 0.85 }));
      group.appendChild(makeSvgEl('circle', { cx, cy, r: 102, fill: 'none', stroke: 'var(--gold-primary)', 'stroke-width': 1.2, opacity: 0.5 }));
      group.appendChild(makeSvgEl('circle', { cx, cy, r: 34, fill: 'none', stroke: 'var(--gold-primary)', 'stroke-width': 3 }));

      EIGHTFOLD_PATH.forEach((item, idx) => {
        const rad = ((-90 + idx * 45) * Math.PI) / 180;
        group.appendChild(makeSvgEl('line', {
          x1: (cx + 34 * Math.cos(rad)).toFixed(1),
          y1: (cy + 34 * Math.sin(rad)).toFixed(1),
          x2: (cx + 102 * Math.cos(rad)).toFixed(1),
          y2: (cy + 102 * Math.sin(rad)).toFixed(1),
          stroke: 'var(--gold-primary)', 'stroke-width': 2.5, opacity: 0.75
        }));
        const nx = cx + 72 * Math.cos(rad);
        const ny = cy + 72 * Math.sin(rad);
        const nodeG = makeSvgEl('g', {
          class: `wheel-spoke-node ${idx === state.activeSpokeIdx ? 'active' : ''}`,
          'data-spoke-idx': idx
        });
        nodeG.appendChild(makeSvgEl('circle', { class: 'node-bg', cx: nx.toFixed(1), cy: ny.toFixed(1), r: 15.5 }));
        const label = makeSvgEl('text', { x: nx.toFixed(1), y: ny.toFixed(1) });
        label.textContent = String(item.step);
        nodeG.appendChild(label);
        nodeG.addEventListener('click', () => selectDharmaItem(idx));
        group.appendChild(nodeG);
      });

      group.appendChild(makeSvgEl('circle', { cx, cy, r: 26, fill: 'url(#wheelHubGrad)' }));
      group.appendChild(makeSvgEl('circle', { cx, cy, r: 10.5, fill: 'var(--bg-app)' }));

    } else if (state.activeDiagram === 'ngu-uan') {
      // Sơ đồ 3: Ngũ Uẩn Liên Hoàn (5 Đỉnh Ngũ Giác + Liên kết tương tác)
      group.appendChild(makeSvgEl('circle', { cx, cy, r: 114, fill: 'none', stroke: 'var(--gold-primary)', 'stroke-width': 1.8, opacity: 0.55 }));
      group.appendChild(makeSvgEl('circle', { cx, cy, r: 84, fill: 'none', stroke: 'var(--gold-primary)', 'stroke-width': 1.3, 'stroke-dasharray': '3 4', opacity: 0.6 }));

      const pts = FIVE_AGGREGATES.map((_, idx) => {
        const rad = ((-90 + idx * 72) * Math.PI) / 180;
        return { x: cx + 84 * Math.cos(rad), y: cy + 84 * Math.sin(rad) };
      });

      // Ngũ giác ngoài (vòng chuyển tiếp Sắc -> Thọ -> Tưởng -> Hành -> Thức)
      const polyStr = pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
      group.appendChild(makeSvgEl('polygon', {
        points: polyStr, fill: 'var(--gold-dim)', stroke: 'var(--gold-primary)', 'stroke-width': 1.6, opacity: 0.7
      }));

      // Ngôi sao 5 cánh bên trong (thể hiện 5 uẩn nương tựa, tác động lẫn nhau)
      const starOrder = [0, 2, 4, 1, 3];
      const starStr = starOrder.map(i => `${pts[i].x.toFixed(1)},${pts[i].y.toFixed(1)}`).join(' ');
      group.appendChild(makeSvgEl('polygon', {
        points: starStr, fill: 'none', stroke: 'var(--gold-primary)', 'stroke-width': 0.9, opacity: 0.42
      }));

      FIVE_AGGREGATES.forEach((item, idx) => {
        const { x: nx, y: ny } = pts[idx];
        const nodeG = makeSvgEl('g', {
          class: `wheel-spoke-node ${idx === state.activeSpokeIdx ? 'active' : ''}`,
          'data-spoke-idx': idx
        });
        nodeG.appendChild(makeSvgEl('circle', { class: 'node-bg', cx: nx.toFixed(1), cy: ny.toFixed(1), r: 25 }));
        const numT = makeSvgEl('text', { x: nx.toFixed(1), y: (ny - 7).toFixed(1), style: 'font-size:10px; opacity:0.85;' });
        numT.textContent = String(item.step);
        const lblT = makeSvgEl('text', { x: nx.toFixed(1), y: (ny + 6.5).toFixed(1), style: 'font-size:13px;' });
        lblT.textContent = item.short;
        nodeG.appendChild(numT);
        nodeG.appendChild(lblT);
        nodeG.addEventListener('click', () => selectDharmaItem(idx));
        group.appendChild(nodeG);
      });

      group.appendChild(makeSvgEl('circle', { cx, cy, r: 27, fill: 'url(#wheelHubGrad)', stroke: 'var(--gold-bright)', 'stroke-width': 1.2 }));
      const hubTxt = makeSvgEl('text', { x: cx, y: cy, class: 'diagram-hub-text', style: 'font-size:11px;' });
      hubTxt.textContent = 'Ngũ Uẩn';
      group.appendChild(hubTxt);

    } else {
      // Sơ đồ 4: Thập Nhị Nhân Duyên (12 Mắt Xích Duyên Khởi vòng tròn đồng hồ)
      group.appendChild(makeSvgEl('circle', { cx, cy, r: 120, fill: 'none', stroke: 'var(--gold-primary)', 'stroke-width': 1.3, opacity: 0.45 }));
      group.appendChild(makeSvgEl('circle', { cx, cy, r: 94, fill: 'none', stroke: 'var(--gold-primary)', 'stroke-width': 2.2, opacity: 0.72 }));
      group.appendChild(makeSvgEl('circle', { cx, cy, r: 58, fill: 'none', stroke: 'var(--gold-primary)', 'stroke-width': 1, 'stroke-dasharray': '3 4', opacity: 0.45 }));

      TWELVE_LINKS.forEach((item, idx) => {
        const rad = ((-90 + idx * 30) * Math.PI) / 180;
        const nx = cx + 94 * Math.cos(rad);
        const ny = cy + 94 * Math.sin(rad);
        const ix = cx + 44 * Math.cos(rad);
        const iy = cy + 44 * Math.sin(rad);

        group.appendChild(makeSvgEl('line', {
          x1: ix.toFixed(1), y1: iy.toFixed(1),
          x2: nx.toFixed(1), y2: ny.toFixed(1),
          stroke: 'var(--gold-primary)', 'stroke-width': item.pivot ? 1.8 : 1.0, opacity: item.pivot ? 0.75 : 0.35
        }));

        const nodeG = makeSvgEl('g', {
          class: `wheel-spoke-node ${idx === state.activeSpokeIdx ? 'active' : ''} ${item.pivot ? 'highlight-pivot' : ''}`,
          'data-spoke-idx': idx
        });
        nodeG.appendChild(makeSvgEl('circle', { class: 'node-bg', cx: nx.toFixed(1), cy: ny.toFixed(1), r: 15.5 }));
        const numT = makeSvgEl('text', { x: nx.toFixed(1), y: ny.toFixed(1), style: 'font-size:12.5px;' });
        numT.textContent = String(item.step);
        nodeG.appendChild(numT);
        nodeG.addEventListener('click', () => selectDharmaItem(idx));
        group.appendChild(nodeG);
      });

      group.appendChild(makeSvgEl('circle', { cx, cy, r: 36, fill: 'url(#wheelHubGrad)', stroke: 'var(--gold-bright)', 'stroke-width': 1.2 }));
      const hub1 = makeSvgEl('text', { x: cx, y: cy - 6, class: 'diagram-hub-text', style: 'font-size:11px;' });
      hub1.textContent = '12 Nhân';
      const hub2 = makeSvgEl('text', { x: cx, y: cy + 8, class: 'diagram-hub-text', style: 'font-size:11px;' });
      hub2.textContent = 'Duyên';
      group.appendChild(hub1);
      group.appendChild(hub2);
    }

    selectDharmaItem(state.activeSpokeIdx, true);
  }

  function selectDharmaItem(idx, silent = false) {
    const meta = DIAGRAM_META[state.activeDiagram] || DIAGRAM_META['tu-dieu-de'];
    const items = meta.items || [];
    const safeIdx = Math.max(0, Math.min(items.length - 1, idx));
    state.activeSpokeIdx = safeIdx;
    const item = items[safeIdx];
    if (!item) return;

    if (!silent) {
      playBeadClick();
      triggerHaptic(14);
    }

    document.querySelectorAll('#wheel-spokes-group .wheel-spoke-node').forEach(node => {
      node.classList.toggle('active', parseInt(node.getAttribute('data-spoke-idx'), 10) === safeIdx);
    });

    const badgeEl = document.getElementById('spoke-step-badge');
    const titleEl = document.getElementById('spoke-title');
    const descEl = document.getElementById('spoke-desc');
    const extraEl = document.getElementById('spoke-extra');
    const practiceEl = document.getElementById('spoke-practice');

    if (badgeEl) {
      const grp = item.group ? ` · ${item.group}` : '';
      badgeEl.textContent = `${meta.badgePrefix} ${item.step} / ${items.length}${grp}`;
    }
    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.desc;

    if (extraEl) {
      if (item.extra) {
        extraEl.innerHTML = `<strong>${escapeHtml(item.extraLabel || 'Ghi chú')}:</strong> ${escapeHtml(item.extra)}`;
        extraEl.classList.remove('hidden');
      } else {
        extraEl.classList.add('hidden');
      }
    }

    if (practiceEl) {
      if (item.practice) {
        practiceEl.innerHTML = `<strong>Thực hành đời sống:</strong> ${escapeHtml(item.practice)}`;
        practiceEl.classList.remove('hidden');
      } else {
        practiceEl.classList.add('hidden');
      }
    }
  }

  document.querySelectorAll('#dharma-diagram-tabs .diagram-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-diagram');
      if (!key || !DIAGRAM_META[key]) return;
      document.querySelectorAll('#dharma-diagram-tabs .diagram-tab-btn').forEach(b => {
        const isAct = b === btn;
        b.classList.toggle('active', isAct);
        b.setAttribute('aria-selected', isAct ? 'true' : 'false');
      });
      state.activeDiagram = key;
      state.activeSpokeIdx = 0;
      playBeadClick();
      triggerHaptic(14);
      buildActiveDharmaDiagram();
    });
  });

  // ==================== PHẦN 4: CHUỖI 108 HẠT (ĐA DANH HIỆU) & CHUÔNG MÕ ====================
  document.querySelectorAll('.segmented-control .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.segmented-control .seg-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tool-pane').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`pane-${btn.getAttribute('data-tool')}`)?.classList.add('active');
    });
  });

  const malaBeadsGroup = document.getElementById('mala-beads-group');
  const malaSheetBackdrop = document.getElementById('mala-sheet-backdrop');
  const malaMantraListEl = document.getElementById('mala-mantra-list');
  const malaSheetTotalAllEl = document.getElementById('mala-sheet-total-all');
  const inputCustomMantra = document.getElementById('input-custom-mantra');

  function getActiveMalaMantra() {
    const all = getAllMalaMantras();
    return all.find(m => m.id === state.activeMantraId) || all[0];
  }

  function saveCurrentMalaRecord() {
    malaRecords[state.activeMantraId] = {
      cur: state.malaCurrent,
      rounds: state.malaRounds,
      total: state.malaTotal
    };
    localStorage.setItem('tinh_am_mala_records', JSON.stringify(malaRecords));
    localStorage.setItem('tinh_am_active_mantra', state.activeMantraId);
    // Giữ tương thích khóa cũ
    localStorage.setItem('tinh_am_mala_cur', String(state.malaCurrent));
    localStorage.setItem('tinh_am_mala_rounds', String(state.malaRounds));
    localStorage.setItem('tinh_am_mala_total', String(state.malaTotal));
  }

  function getGrandTotalMalaBeads() {
    return Object.values(malaRecords).reduce((sum, r) => sum + (Number(r && r.total) || 0), 0);
  }

  function selectMalaMantra(mantraId) {
    saveCurrentMalaRecord();
    const all = getAllMalaMantras();
    const target = all.find(m => m.id === mantraId);
    if (!target) return;
    state.activeMantraId = target.id;
    const rec = malaRecords[target.id] || { cur: 0, rounds: 0, total: 0 };
    state.malaCurrent = rec.cur || 0;
    state.malaTotalSteps = rec.cur || 0;
    state.malaRounds = rec.rounds || 0;
    state.malaTotal = rec.total || 0;
    saveCurrentMalaRecord();
    updateMalaUI();
  }

  function renderMalaMantraDrawer() {
    const all = getAllMalaMantras();
    const filtered = all.filter(m => state.malaCatFilter === 'all' || m.cat === state.malaCatFilter);
    if (malaSheetTotalAllEl) {
      const grandTotal = getGrandTotalMalaBeads();
      malaSheetTotalAllEl.textContent = `Tổng tất cả danh hiệu: ${grandTotal.toLocaleString('vi-VN')} hạt`;
    }
    if (!malaMantraListEl) return;

    if (!filtered.length) {
      malaMantraListEl.innerHTML = `<p style="text-align:center; color:var(--text-muted); padding:18px 0; font-size:0.86rem;">Chưa có danh hiệu nào trong mục này. Có thể tự thêm danh hiệu ở khung bên dưới.</p>`;
      return;
    }

    malaMantraListEl.innerHTML = filtered.map(m => {
      const isAct = m.id === state.activeMantraId;
      const rec = malaRecords[m.id] || { cur: 0, rounds: 0, total: 0 };
      const countText = rec.total > 0
        ? `${rec.rounds > 0 ? `${rec.rounds} biến · ` : ''}${rec.total} hạt`
        : (isAct ? 'Đang chọn' : 'Chưa niệm');
      const delBtn = m.cat === 'custom'
        ? `<button type="button" class="btn-del-mantra" data-del-id="${escapeHtml(m.id)}" title="Xóa danh hiệu tự thêm">✕</button>`
        : '';

      return `
        <div class="mala-mantra-item ${isAct ? 'active' : ''}" data-mantra-id="${escapeHtml(m.id)}">
          <div class="mala-mantra-text">
            <h4>${escapeHtml(m.title)}</h4>
            <small>${escapeHtml(m.desc || 'Danh hiệu tự thêm')}</small>
          </div>
          <div class="mala-mantra-right">
            <span class="mala-count-pill">${countText}</span>
            ${delBtn}
          </div>
        </div>
      `;
    }).join('');

    malaMantraListEl.querySelectorAll('.mala-mantra-item').forEach(item => {
      item.addEventListener('click', e => {
        if (e.target && e.target.closest('.btn-del-mantra')) return;
        const id = item.getAttribute('data-mantra-id');
        triggerHaptic(16);
        selectMalaMantra(id);
        closeMalaSheet();
      });
    });

    malaMantraListEl.querySelectorAll('.btn-del-mantra').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const delId = btn.getAttribute('data-del-id');
        const idx = customMantras.findIndex(cm => cm.id === delId);
        if (idx !== -1) {
          customMantras.splice(idx, 1);
          localStorage.setItem('tinh_am_custom_mantras', JSON.stringify(customMantras));
          if (state.activeMantraId === delId) selectMalaMantra('a-di-da-6');
          renderMalaMantraDrawer();
        }
      });
    });
  }

  function openMalaSheet() {
    renderMalaMantraDrawer();
    malaSheetBackdrop?.classList.remove('hidden');
  }

  function closeMalaSheet() {
    malaSheetBackdrop?.classList.add('hidden');
  }

  document.getElementById('btn-open-mala-mantra')?.addEventListener('click', openMalaSheet);
  document.getElementById('btn-open-mala-mantra-2')?.addEventListener('click', openMalaSheet);
  document.getElementById('btn-close-mala-sheet')?.addEventListener('click', closeMalaSheet);
  document.getElementById('btn-close-mala-sheet-x')?.addEventListener('click', closeMalaSheet);
  malaSheetBackdrop?.addEventListener('click', e => { if (e.target === malaSheetBackdrop) closeMalaSheet(); });

  document.querySelectorAll('#mala-cat-filters .pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-mcat') || 'all';
      document.querySelectorAll('#mala-cat-filters .pill-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.malaCatFilter = cat;
      renderMalaMantraDrawer();
    });
  });

  function addCustomMalaMantra() {
    const raw = (inputCustomMantra?.value || '').replace(/\s+/g, ' ').trim();
    if (!raw) return;
    const existing = getAllMalaMantras().find(m => m.title.toLowerCase() === raw.toLowerCase());
    if (existing) {
      if (inputCustomMantra) inputCustomMantra.value = '';
      selectMalaMantra(existing.id);
      closeMalaSheet();
      return;
    }
    const newId = 'custom-' + Date.now();
    customMantras.unshift({
      id: newId,
      title: raw,
      cat: 'custom',
      desc: 'Danh hiệu / Câu niệm tự thêm'
    });
    localStorage.setItem('tinh_am_custom_mantras', JSON.stringify(customMantras));
    if (inputCustomMantra) inputCustomMantra.value = '';
    triggerHaptic(18);
    selectMalaMantra(newId);
    closeMalaSheet();
  }

  document.getElementById('btn-add-custom-mantra')?.addEventListener('click', addCustomMalaMantra);
  inputCustomMantra?.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addCustomMalaMantra();
    }
  });

  function buildMala108Beads() {
    if (!malaBeadsGroup) return;
    const svgNS = 'http://www.w3.org/2000/svg';
    const cx = 160, cy = 160, radius = 126, totalBeads = 108;
    malaBeadsGroup.innerHTML = '';
    for (let i = 0; i < totalBeads; i++) {
      const rad = ((-90 + (i * 360) / totalBeads) * Math.PI) / 180;
      const bead = document.createElementNS(svgNS, 'circle');
      const isGuru = i === 0;
      const isQuarterMarker = i > 0 && i % 27 === 0;
      bead.setAttribute('cx', (cx + radius * Math.cos(rad)).toFixed(2));
      bead.setAttribute('cy', (cy + radius * Math.sin(rad)).toFixed(2));
      bead.setAttribute('r', isGuru ? '6.4' : isQuarterMarker ? '4.4' : '3.35');
      bead.setAttribute('fill', isGuru || isQuarterMarker ? 'url(#guruBeadGrad)' : 'url(#woodBeadGrad)');
      if (isGuru) { bead.setAttribute('stroke', '#fff3c4'); bead.setAttribute('stroke-width', '1.1'); }
      malaBeadsGroup.appendChild(bead);
    }
    updateMalaRotation();
  }

  function updateMalaRotation() {
    if (!malaBeadsGroup) return;
    malaBeadsGroup.style.transform = `rotate(${(-(state.malaTotalSteps * (360 / 108))).toFixed(2)}deg)`;
  }

  function updateMalaUI() {
    const activeMantra = getActiveMalaMantra();
    const malaSelectedTitleEl = document.getElementById('mala-selected-title');
    const malaCenterLabelEl = document.getElementById('mala-center-label');
    const malaCurEl = document.getElementById('mala-current');
    const malaRoundsEl = document.getElementById('mala-rounds');
    const malaTotalEl = document.getElementById('mala-total');
    const malaBigNumEl = document.getElementById('mala-big-num');

    if (activeMantra) {
      if (malaSelectedTitleEl) malaSelectedTitleEl.textContent = activeMantra.title;
      if (malaCenterLabelEl) {
        malaCenterLabelEl.textContent = activeMantra.title;
        malaCenterLabelEl.style.fontSize = activeMantra.title.length > 28 ? '0.82rem' : '0.96rem';
      }
    }
    if (malaCurEl) malaCurEl.textContent = String(state.malaCurrent);
    if (malaRoundsEl) malaRoundsEl.textContent = String(state.malaRounds);
    if (malaTotalEl) malaTotalEl.textContent = String(state.malaTotal);
    if (malaBigNumEl) malaBigNumEl.textContent = String(state.malaCurrent);
    updateMalaRotation();
    saveCurrentMalaRecord();
  }

  function countMalaBead() {
    state.malaCurrent += 1;
    state.malaTotalSteps += 1;
    state.malaTotal += 1;
    if (state.malaCurrent >= 108) {
      state.malaCurrent = 0;
      state.malaRounds += 1;
      playBellSound();
      triggerHaptic(45);
    } else {
      playBeadClick();
      triggerHaptic(14);
    }
    updateMalaUI();
  }

  const malaTouchArea = document.getElementById('btn-mala-bead');
  let touchStartY = 0, touchMoved = false;
  malaTouchArea?.addEventListener('touchstart', e => { if (e.touches && e.touches[0]) { touchStartY = e.touches[0].clientY; touchMoved = false; } }, { passive: true });
  malaTouchArea?.addEventListener('touchmove', e => { if (e.touches && e.touches[0] && Math.abs(e.touches[0].clientY - touchStartY) > 12) touchMoved = true; }, { passive: true });
  malaTouchArea?.addEventListener('touchend', e => { if (touchMoved) { e.preventDefault(); countMalaBead(); } });
  malaTouchArea?.addEventListener('click', countMalaBead);
  malaTouchArea?.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); countMalaBead(); } });
  document.getElementById('btn-mala-reset')?.addEventListener('click', () => { state.malaCurrent = 0; state.malaTotalSteps = 0; updateMalaUI(); triggerHaptic(15); });

  // Chỉnh sửa Hạt hiện tại, Số biến (Chuỗi) & Tổng danh hiệu này (xử lý khi lỡ bấm nhầm)
  const malaEditBackdrop = document.getElementById('mala-edit-backdrop');
  const malaEditMantraNameEl = document.getElementById('mala-edit-mantra-name');
  const inputEditCur = document.getElementById('input-edit-mala-cur');
  const inputEditRounds = document.getElementById('input-edit-mala-rounds');
  const inputEditTotal = document.getElementById('input-edit-mala-total');

  function clampInt(val, min, max) {
    const n = parseInt(String(val ?? '0'), 10);
    if (!Number.isFinite(n)) return min;
    return Math.min(max, Math.max(min, n));
  }

  function openMalaEditSheet(focusField = '') {
    const activeMantra = getActiveMalaMantra();
    if (malaEditMantraNameEl && activeMantra) {
      malaEditMantraNameEl.textContent = activeMantra.title;
    }
    if (inputEditCur) inputEditCur.value = String(state.malaCurrent);
    if (inputEditRounds) inputEditRounds.value = String(state.malaRounds);
    if (inputEditTotal) inputEditTotal.value = String(state.malaTotal);
    malaEditBackdrop?.classList.remove('hidden');
    triggerHaptic(14);
    if (focusField === 'rounds') inputEditRounds?.focus();
    else if (focusField === 'total') inputEditTotal?.focus();
    else if (focusField === 'cur') inputEditCur?.focus();
  }

  function closeMalaEditSheet() {
    malaEditBackdrop?.classList.add('hidden');
  }

  document.getElementById('btn-open-mala-edit')?.addEventListener('click', () => openMalaEditSheet('total'));
  document.querySelectorAll('[data-open-mala-edit]').forEach(el => {
    el.addEventListener('click', () => openMalaEditSheet(el.getAttribute('data-open-mala-edit') || ''));
  });
  document.getElementById('btn-close-mala-edit')?.addEventListener('click', closeMalaEditSheet);
  document.getElementById('btn-close-mala-edit-x')?.addEventListener('click', closeMalaEditSheet);
  malaEditBackdrop?.addEventListener('click', e => { if (e.target === malaEditBackdrop) closeMalaEditSheet(); });

  document.getElementById('btn-edit-cur-dec')?.addEventListener('click', () => {
    if (!inputEditCur) return;
    inputEditCur.value = String(clampInt(Number(inputEditCur.value) - 1, 0, 107));
    triggerHaptic(10);
  });
  document.getElementById('btn-edit-cur-inc')?.addEventListener('click', () => {
    if (!inputEditCur) return;
    inputEditCur.value = String(clampInt(Number(inputEditCur.value) + 1, 0, 107));
    triggerHaptic(10);
  });
  document.getElementById('btn-edit-rounds-dec')?.addEventListener('click', () => {
    if (!inputEditRounds) return;
    inputEditRounds.value = String(clampInt(Number(inputEditRounds.value) - 1, 0, 999999));
    triggerHaptic(10);
  });
  document.getElementById('btn-edit-rounds-inc')?.addEventListener('click', () => {
    if (!inputEditRounds) return;
    inputEditRounds.value = String(clampInt(Number(inputEditRounds.value) + 1, 0, 999999));
    triggerHaptic(10);
  });
  document.getElementById('btn-edit-total-dec')?.addEventListener('click', () => {
    if (!inputEditTotal) return;
    inputEditTotal.value = String(clampInt(Number(inputEditTotal.value) - 1, 0, 99999999));
    triggerHaptic(10);
  });
  document.getElementById('btn-edit-total-inc')?.addEventListener('click', () => {
    if (!inputEditTotal) return;
    inputEditTotal.value = String(clampInt(Number(inputEditTotal.value) + 1, 0, 99999999));
    triggerHaptic(10);
  });

  document.getElementById('btn-sync-mala-total')?.addEventListener('click', () => {
    const curVal = clampInt(inputEditCur?.value, 0, 107);
    const rndVal = clampInt(inputEditRounds?.value, 0, 999999);
    if (inputEditCur) inputEditCur.value = String(curVal);
    if (inputEditRounds) inputEditRounds.value = String(rndVal);
    if (inputEditTotal) inputEditTotal.value = String(rndVal * 108 + curVal);
    triggerHaptic(14);
  });

  document.getElementById('btn-zero-mala-all')?.addEventListener('click', () => {
    if (inputEditCur) inputEditCur.value = '0';
    if (inputEditRounds) inputEditRounds.value = '0';
    if (inputEditTotal) inputEditTotal.value = '0';
    triggerHaptic(14);
  });

  document.getElementById('btn-save-mala-edit')?.addEventListener('click', () => {
    state.malaCurrent = clampInt(inputEditCur?.value, 0, 107);
    state.malaTotalSteps = state.malaCurrent;
    state.malaRounds = clampInt(inputEditRounds?.value, 0, 999999);
    state.malaTotal = clampInt(inputEditTotal?.value, 0, 99999999);
    updateMalaUI();
    triggerHaptic(22);
    closeMalaEditSheet();
  });

  function triggerRipple(rippleId) {
    const el = document.getElementById(rippleId);
    if (!el) return;
    el.classList.remove('ripple-anim');
    void el.offsetWidth;
    el.classList.add('ripple-anim');
  }

  const mokugyoPad = document.getElementById('btn-tap-mokugyo');
  const mokugyoCountLabel = document.getElementById('mokugyo-count-label');
  function hitMokugyo() {
    state.mokugyoCount += 1;
    playMokugyoSound();
    triggerRipple('mokugyo-ripple');
    triggerHaptic(16);
    if (mokugyoPad) { mokugyoPad.classList.add('hit'); setTimeout(() => mokugyoPad.classList.remove('hit'), 110); }
    if (mokugyoCountLabel) mokugyoCountLabel.textContent = `Đã gõ: ${state.mokugyoCount} nhịp`;
  }
  mokugyoPad?.addEventListener('click', hitMokugyo);

  const btnAutoBeat = document.getElementById('btn-auto-beat');
  const bpmSlider = document.getElementById('bpm-slider');
  const bpmDisplay = document.getElementById('bpm-display');

  function updateBpmText() {
    const bpm = parseInt(bpmSlider?.value || '60', 10);
    const label = bpm < 50 ? 'Chậm · Hành thiền' : bpm <= 80 ? 'Vừa phải · Tụng kinh' : 'Nhanh · Niệm Phật';
    if (bpmDisplay) bpmDisplay.textContent = `Nhịp độ: ${bpm} nhịp / phút (${label})`;
  }
  function clearAutoBeatTimers() {
    if (state.autoBeatTimer) { clearInterval(state.autoBeatTimer); state.autoBeatTimer = null; }
    if (state.autoBeatResumeTimer) { clearTimeout(state.autoBeatResumeTimer); state.autoBeatResumeTimer = null; }
  }
  function stopAutoBeat() {
    state.autoBeatActive = false;
    clearAutoBeatTimers();
    if (btnAutoBeat) btnAutoBeat.textContent = 'Bắt đầu';
    updateBpmText();
  }
  function runAutoBeatInterval(hitNow = true) {
    clearAutoBeatTimers();
    if (!state.autoBeatActive) return;
    const bpm = parseInt(bpmSlider?.value || '60', 10);
    updateBpmText();
    if (hitNow) hitMokugyo();
    state.autoBeatTimer = setInterval(() => {
      if (state.autoBeatActive) hitMokugyo();
    }, Math.round(60000 / bpm));
  }
  function startAutoBeat() {
    state.autoBeatActive = true;
    if (btnAutoBeat) btnAutoBeat.textContent = 'Tạm dừng';
    runAutoBeatInterval(true);
  }
  btnAutoBeat?.addEventListener('click', () => {
    if (state.autoBeatActive) stopAutoBeat();
    else startAutoBeat();
  });
  bpmSlider?.addEventListener('input', () => {
    if (state.autoBeatActive && !state.autoBeatResumeTimer) {
      runAutoBeatInterval(false);
    } else if (!state.autoBeatResumeTimer) {
      updateBpmText();
    }
  });

  document.getElementById('btn-tap-bell')?.addEventListener('click', () => {
    playBellSound();
    triggerRipple('bell-ripple');
    triggerHaptic(25);

    // Khi thỉnh chuông lúc mõ tự động đang gõ: tạm ngưng mõ để chuông ngân vang rồi tự gõ lại
    if (state.autoBeatActive) {
      clearAutoBeatTimers();
      const bpm = parseInt(bpmSlider?.value || '60', 10);
      if (bpmDisplay) bpmDisplay.textContent = 'Đang ngân chuông · Mõ tạm dừng một nhịp...';
      const pauseMs = calcBellPauseMs(bpm);
      state.autoBeatResumeTimer = setTimeout(() => {
        state.autoBeatResumeTimer = null;
        if (state.autoBeatActive) runAutoBeatInterval(true);
      }, pauseMs);
    }
  });


  // ==================== ĐIỀU CHỈNH CỠ CHỮ TOÀN ỨNG DỤNG (CHUẨN OM MANI) ====================
  const fontsizeBackdrop = document.getElementById('fontsize-sheet-backdrop');
  const appFsRange = document.getElementById('app-fontsize-range');
  const appFsValEl = document.getElementById('app-fontsize-val');

  function getFontSizeLabel(px) {
    if (px <= 14.5) return `${px} px (Nhỏ)`;
    if (px <= 16.5) return `${px} px (Chuẩn)`;
    if (px <= 18.5) return `${px} px (Lớn)`;
    return `${px} px (Rất lớn)`;
  }

  function applyAppFontSize(px, save = true) {
    const safePx = Math.round(Math.min(21, Math.max(13.5, Number(px) || 15.8)) * 10) / 10;
    state.uiFontPx = safePx;
    document.documentElement.style.fontSize = `${safePx}px`;
    if (save) localStorage.setItem('tinh_am_ui_font_px', String(safePx));
    if (appFsRange) appFsRange.value = String(safePx);
    if (appFsValEl) appFsValEl.textContent = getFontSizeLabel(safePx);
    document.querySelectorAll('#app-fontsize-presets .fs-preset-btn').forEach(btn => {
      const target = parseFloat(btn.getAttribute('data-fs') || '0');
      btn.classList.toggle('active', Math.abs(target - safePx) < 0.35);
    });
  }

  function openFontsizeSheet() {
    applyAppFontSize(state.uiFontPx, false);
    fontsizeBackdrop?.classList.remove('hidden');
    triggerHaptic(14);
  }
  function closeFontsizeSheet() {
    fontsizeBackdrop?.classList.add('hidden');
  }

  document.getElementById('btn-app-fontsize')?.addEventListener('click', openFontsizeSheet);
  document.getElementById('btn-close-fontsize')?.addEventListener('click', closeFontsizeSheet);
  document.getElementById('btn-close-fontsize-x')?.addEventListener('click', closeFontsizeSheet);
  document.getElementById('btn-done-fontsize')?.addEventListener('click', () => {
    triggerHaptic(15);
    closeFontsizeSheet();
  });
  fontsizeBackdrop?.addEventListener('click', e => { if (e.target === fontsizeBackdrop) closeFontsizeSheet(); });

  document.querySelectorAll('#app-fontsize-presets .fs-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = parseFloat(btn.getAttribute('data-fs') || '15.8');
      triggerHaptic(14);
      applyAppFontSize(target, true);
    });
  });

  appFsRange?.addEventListener('input', () => {
    applyAppFontSize(parseFloat(appFsRange.value), true);
  });
  document.getElementById('btn-app-fs-dec')?.addEventListener('click', () => {
    triggerHaptic(10);
    applyAppFontSize(state.uiFontPx - 0.5, true);
  });
  document.getElementById('btn-app-fs-inc')?.addEventListener('click', () => {
    triggerHaptic(10);
    applyAppFontSize(state.uiFontPx + 0.5, true);
  });
  document.getElementById('btn-app-fs-reset')?.addEventListener('click', () => {
    triggerHaptic(15);
    applyAppFontSize(15.8, true);
  });

  // ==================== PHẦN 4 (MỚI): TAB LỊCH ÂM · CUNG CAN CHI · TỐT XẤU · ĐỔI NGÀY ====================
  const CAN_NAMES = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
  const CHI_NAMES = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
  const CHI_HOURS = ['23–1h', '1–3h', '3–5h', '5–7h', '7–9h', '9–11h', '11–13h', '13–15h', '15–17h', '17–19h', '19–21h', '21–23h'];
  const WEEKDAY_VN = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

  const NAP_AM_30 = [
    'Hải Trung Kim', 'Lư Trung Hỏa', 'Đại Lâm Mộc', 'Lộ Bàng Thổ', 'Kiếm Phong Kim',
    'Sơn Đầu Hỏa', 'Giản Hạ Thủy', 'Thành Đầu Thổ', 'Bạch Lạp Kim', 'Dương Liễu Mộc',
    'Tuyền Trung Thủy', 'Ốc Thượng Thổ', 'Tích Lịch Hỏa', 'Tùng Bách Mộc', 'Trường Lưu Thủy',
    'Sa Trung Kim', 'Sơn Hạ Hỏa', 'Bình Địa Mộc', 'Bích Thượng Thổ', 'Kim Bạch Kim',
    'Phúc Đăng Hỏa', 'Thiên Hà Thủy', 'Đại Trạch Thổ', 'Thoa Xuyến Kim', 'Tang Đố Mộc',
    'Đại Khê Thủy', 'Sa Trung Thổ', 'Thiên Thượng Hỏa', 'Thạch Lựu Mộc', 'Đại Hải Thủy'
  ];

  const TIET_KHI_24 = [
    'Xuân Phân', 'Thanh Minh', 'Cốc Vũ', 'Lập Hạ', 'Tiểu Mãn', 'Mang Chủng',
    'Hạ Chí', 'Tiểu Thử', 'Đại Thử', 'Lập Thu', 'Xử Thử', 'Bạch Lộ',
    'Thu Phân', 'Hàn Lộ', 'Sương Giáng', 'Lập Đông', 'Tiểu Tuyết', 'Đại Tuyết',
    'Đông Chí', 'Tiểu Hàn', 'Đại Hàn', 'Lập Xuân', 'Vũ Thủy', 'Kinh Trập'
  ];

  // 12 Cung Thần Sát (Hoàng Đạo / Hắc Đạo chuẩn cổ truyền Việt Nam)
  const CUNG_12 = [
    { name: 'Thanh Long', good: true, desc: 'Cung Thanh Long (Hoàng Đạo): Khí lành thanh thông, thuận lợi cho khởi đầu công việc thiện lành, học tập, lễ bái và gặp gỡ.' },
    { name: 'Minh Đường', good: true, desc: 'Cung Minh Đường (Hoàng Đạo): Quang minh sáng sủa, thích hợp bàn bạc công việc, ký kết, cầu học và hành thiện.' },
    { name: 'Thiên Hình', good: false, desc: 'Cung Thiên Hình (Hắc Đạo): Nên giữ tâm bình tĩnh, thận trọng lời nói và tránh tranh cãi nóng nảy.' },
    { name: 'Chu Tước', good: false, desc: 'Cung Chu Tước (Hắc Đạo): Dễ phát sinh thị phi khẩu nghiệp; thích hợp giữ im lặng chánh niệm, tĩnh tâm đọc kinh.' },
    { name: 'Kim Quỹ', good: true, desc: 'Cung Kim Quỹ (Hoàng Đạo): Tốt cho việc sắp xếp tài chính, chăm lo gia đình, lễ cưới hỏi và làm việc phước thiện.' },
    { name: 'Bảo Quang', good: true, desc: 'Cung Bảo Quang (Hoàng Đạo): Còn gọi Kim Đường, khí hòa cát lợi, thuận tiện cho việc thăm hỏi, khai mở kế hoạch mới.' },
    { name: 'Bạch Hổ', good: false, desc: 'Cung Bạch Hổ (Hắc Đạo): Cần cẩn trọng khi đi lại và giữ sức khỏe; thích hợp làm việc quen thuộc, tránh hấp tấp.' },
    { name: 'Ngọc Đường', good: true, desc: 'Cung Ngọc Đường (Hoàng Đạo): Hanh thông ôn hòa, tốt cho học hành, sửa sang nhà cửa, công phu tu tập và đoàn tụ.' },
    { name: 'Thiên Lao', good: false, desc: 'Cung Thiên Lao (Hắc Đạo): Công việc dễ chậm trễ; nên kiên nhẫn rà soát kỹ giấy tờ và tránh quyết định vội vàng.' },
    { name: 'Nguyên Vũ', good: false, desc: 'Cung Nguyên Vũ (Hắc Đạo): Cần cẩn thận giữ gìn tài sản, minh bạch giao dịch; rất hợp để tự quán chiếu và tu tập.' },
    { name: 'Tư Mệnh', good: true, desc: 'Cung Tư Mệnh (Hoàng Đạo): Cát tường vững chãi, rất tốt cho việc cúng dường, cầu an, bắt đầu thói quen tốt và giao dịch.' },
    { name: 'Câu Trần', good: false, desc: 'Cung Câu Trần (Hắc Đạo): Tránh ôm đồm nhiều việc lớn cùng lúc; giữ nhịp sống chậm rãi, thong dong sẽ hóa giải trở ngại.' }
  ];

  // 12 Trực (Kiến Trừ Thập Nhị Khách — diễn giải thực tiễn, không mê tín)
  const TRUC_12 = [
    { name: 'Kiến', good: 'Khởi đầu việc nhỏ, học hỏi điều mới, xuất hành, thăm hỏi người thân.', avoid: 'Không nên nóng vội quyết định các việc quá lớn khi chưa chuẩn bị kỹ.' },
    { name: 'Trừ', good: 'Dọn dẹp nhà cửa, buông bỏ thói quen xấu, sám hối, chăm sóc sức khỏe.', avoid: 'Hạn chế bắt đầu dự án dài hạn hoặc vay mượn thiếu kế hoạch.' },
    { name: 'Mãn', good: 'Cúng dường, lễ bái, sum họp gia đình, hoàn thiện công việc đang dở.', avoid: 'Tránh chủ quan, kiêu mạn hay chi tiêu quá tay.' },
    { name: 'Bình', good: 'Sửa sang đồ đạc, duy trì nếp sống điều độ, hòa giải bất đồng.', avoid: 'Không nên khởi sự tranh chấp hay thay đổi đột ngột.' },
    { name: 'Định', good: 'Bàn bạc chuyện gia đình, kết giao thiện hữu, lập kế hoạch lâu dài.', avoid: 'Tránh kiện tụng, tranh cãi hoặc xê dịch khi chưa chắc chắn.' },
    { name: 'Chấp', good: 'Giữ vững nếp công phu, hoàn thành cam kết, chăm sóc cây cối & nhà cửa.', avoid: 'Hạn chế đổi chỗ ở hoặc mở rộng chi tiêu rủi ro.' },
    { name: 'Phá', good: 'Thanh lọc đồ cũ không dùng, sửa chữa hư hỏng, chữa bệnh, tự tỉnh sửa mình.', avoid: 'Tránh ký kết hợp đồng quan trọng hoặc làm lễ cưới hỏi.' },
    { name: 'Nguy', good: 'Tĩnh tâm tụng kinh, lễ Phật cầu an, rà soát an toàn và phòng ngừa rủi ro.', avoid: 'Tránh mạo hiểm, đi xa gấp gáp hoặc đầu tư thiếu chắc chắn.' },
    { name: 'Thành', good: 'Khai trương, ký kết, học hành, cưới hỏi, kết thúc tốt đẹp các dự định.', avoid: 'Tránh tranh chấp khẩu nghiệp làm tổn phước lành.' },
    { name: 'Thu', good: 'Thu hoạch thành quả, tổng kết sổ sách, học tập, tích lũy thiện nghiệp.', avoid: 'Hạn chế khởi công đại sự mới nếu chưa đủ nhân duyên.' },
    { name: 'Khai', good: 'Mở đầu kế hoạch mới, xuất hành, cầu học, gặp gỡ đối tác và làm từ thiện.', avoid: 'Tránh thái độ khép kín hoặc cố chấp làm lỡ cơ hội tốt.' },
    { name: 'Bế', good: 'Nghỉ ngơi dưỡng sức, thu xếp gọn gàng việc cũ, thiền định và đọc sách.', avoid: 'Tránh khai trương hoặc khởi đầu các giao dịch lớn.' }
  ];

  // 6 Giờ Hoàng Đạo theo Chi ngày (dayChiIdx % 6)
  const GOOD_HOURS_BY_CHI = [
    [0, 1, 3, 6, 8, 9],   // Tý, Ngọ
    [2, 3, 5, 8, 10, 11], // Sửu, Mùi
    [0, 1, 4, 5, 7, 10],  // Dần, Thân
    [0, 2, 3, 6, 7, 9],   // Mão, Dậu
    [2, 4, 5, 8, 9, 11],  // Thìn, Tuất
    [1, 4, 6, 7, 10, 11]  // Tỵ, Hợi
  ];

  function getVietnameseDayDetails(dd, mm, yy) {
    const jd = VN_LUNAR.jdFromDate(dd, mm, yy);
    const lunar = VN_LUNAR.fromJd(jd, 7);
    const nextLunar = VN_LUNAR.fromJd(jd + 1, 7);
    const isMonthEnd = nextLunar.day === 1;
    const weekdayIdx = (jd + 1) % 7; // 0 = Chủ Nhật, 1 = Thứ Hai ... 6 = Thứ Bảy

    const yearCanIdx = ((lunar.year + 6) % 10 + 10) % 10;
    const yearChiIdx = ((lunar.year + 8) % 12 + 12) % 12;
    const monthCanIdx = (yearCanIdx * 2 + lunar.month + 1) % 10;
    const monthChiIdx = (lunar.month + 1) % 12;
    const dayCanIdx = ((jd + 9) % 10 + 10) % 10;
    const dayChiIdx = ((jd + 1) % 12 + 12) % 12;

    const sexIdx = ((dayCanIdx * 6 - dayChiIdx * 5) % 60 + 60) % 60;
    const napAm = NAP_AM_30[Math.floor(sexIdx / 2)];

    const startThanhLongChi = (((lunar.month - 1) % 6) * 2) % 12;
    const cungIdx = (dayChiIdx - startThanhLongChi + 12) % 12;
    const cung = CUNG_12[cungIdx];

    const trucIdx = (dayChiIdx - monthChiIdx + 12) % 12;
    const truc = TRUC_12[trucIdx];

    const sunDeg = VN_LUNAR.getSunLongitudeDeg(jd, 7);
    const tietKhi = TIET_KHI_24[Math.floor(sunDeg / 15) % 24];

    const goodHours = GOOD_HOURS_BY_CHI[dayChiIdx % 6].map(chiIdx => ({
      chi: CHI_NAMES[chiIdx],
      range: CHI_HOURS[chiIdx]
    }));

    // Kiểm tra ngày Trai giới & ngày Vía Phật
    const thapTraiSet = new Set([1, 8, 14, 15, 18, 23, 24, 28, 29, 30]);
    const lucTraiSet = new Set([8, 14, 15, 23, 29, 30]);
    const isThapTrai = thapTraiSet.has(lunar.day) || (lunar.day === 27 && VN_LUNAR.fromJd(jd + 3, 7).day === 1);
    const isLucTrai = lucTraiSet.has(lunar.day) || (lunar.day === 28 && VN_LUNAR.fromJd(jd + 2, 7).day === 1);
    const isNhiTrai = lunar.day === 1 || lunar.day === 15;

    let fastingLabel = '';
    if (lunar.day === 1) fastingLabel = 'Mùng Một · Nhị / Tứ / Thập Trai (Ăn chay)';
    else if (lunar.day === 15) fastingLabel = 'Ngày Rằm · Nhị / Tứ / Lục / Thập Trai (Ăn chay)';
    else if (isMonthEnd) fastingLabel = 'Cuối tháng · Tứ / Lục / Thập Trai (Ăn chay)';
    else if (isLucTrai) fastingLabel = 'Ngày Lục Trai & Thập Trai (Ăn chay)';
    else if (isThapTrai) fastingLabel = 'Ngày Thập Trai (Ăn chay)';

    let viaInfo = null;
    if (!lunar.leap) {
      viaInfo = BUDDHIST_VIA_DAYS.find(v =>
        (lunar.month === v.m && lunar.day === v.d) ||
        Boolean(v.lastDayFallback && lunar.month === v.m && lunar.day === 29 && isMonthEnd)
      ) || null;
    }

    const qIdx = ((jd % DAILY_QUOTES.length) + DAILY_QUOTES.length) % DAILY_QUOTES.length;
    const pIdx = (((jd * 7 + 3) % ZEN_POEMS_AND_SAYINGS.length) + ZEN_POEMS_AND_SAYINGS.length) % ZEN_POEMS_AND_SAYINGS.length;

    return {
      jd,
      solar: { day: dd, month: mm, year: yy, weekday: WEEKDAY_VN[weekdayIdx], weekdayIdx },
      lunar: { ...lunar, isMonthEnd },
      yearCanChi: `${CAN_NAMES[yearCanIdx]} ${CHI_NAMES[yearChiIdx]}`,
      monthCanChi: `${CAN_NAMES[monthCanIdx]} ${CHI_NAMES[monthChiIdx]}`,
      dayCanChi: `${CAN_NAMES[dayCanIdx]} ${CHI_NAMES[dayChiIdx]}`,
      napAm,
      cung,
      truc,
      tietKhi,
      goodHours,
      isSpecialLunar: isNhiTrai || Boolean(viaInfo),
      isFasting: Boolean(fastingLabel),
      fastingLabel,
      viaInfo,
      buddhaQuote: DAILY_QUOTES[qIdx],
      zenPoem: ZEN_POEMS_AND_SAYINGS[pIdx]
    };
  }

  let currentLichDetail = null;

  function renderLichSelectedDetail(dd, mm, yy) {
    const info = getVietnameseDayDetails(dd, mm, yy);
    currentLichDetail = info;

    const qualBadge = document.getElementById('lich-day-quality-badge');
    const cungPill = document.getElementById('lich-day-cung-pill');
    const lunarBig = document.getElementById('lich-detail-lunar-big');
    const solarSub = document.getElementById('lich-detail-solar-sub');
    const specBanner = document.getElementById('lich-special-banner');

    if (qualBadge) {
      qualBadge.textContent = info.cung.good ? '✦ Lịch dân gian: Hoàng Đạo' : '○ Lịch dân gian: Hắc Đạo';
      qualBadge.classList.toggle('hac-dao', !info.cung.good);
    }
    if (cungPill) cungPill.textContent = `Cung ${info.cung.name}`;
    if (lunarBig) {
      lunarBig.textContent = `Ngày ${pad2(info.lunar.day)} Tháng ${pad2(info.lunar.month)}${info.lunar.leap ? ' Nhuận' : ''} Âm Lịch`;
    }
    if (solarSub) {
      solarSub.textContent = `${info.solar.weekday}, ngày ${pad2(dd)} tháng ${pad2(mm)} năm ${yy} (Dương lịch)`;
    }

    if (specBanner) {
      const notes = [];
      if (info.viaInfo) notes.push(`✦ ${info.viaInfo.name}`);
      if (info.fastingLabel) notes.push(`❋ ${info.fastingLabel}`);
      if (notes.length) {
        specBanner.innerHTML = notes.map(n => `<div>${escapeHtml(n)}</div>`).join('');
        specBanner.classList.remove('hidden');
      } else {
        specBanner.classList.add('hidden');
      }
    }

    const elDayCc = document.getElementById('lich-meta-day-cc');
    const elNapAm = document.getElementById('lich-meta-nap-am');
    const elMyCc = document.getElementById('lich-meta-my-cc');
    const elYearCc = document.getElementById('lich-meta-year-cc');
    const elCungName = document.getElementById('lich-meta-cung-name');
    const elCungType = document.getElementById('lich-meta-cung-type');
    const elTruc = document.getElementById('lich-meta-truc');
    const elTietKhi = document.getElementById('lich-meta-tiet-khi');

    if (elDayCc) elDayCc.textContent = `Ngày ${info.dayCanChi}`;
    if (elNapAm) elNapAm.textContent = info.napAm;
    if (elMyCc) elMyCc.textContent = `Tháng ${info.monthCanChi}`;
    if (elYearCc) elYearCc.textContent = `Năm ${info.yearCanChi}`;
    if (elCungName) elCungName.textContent = info.cung.name;
    if (elCungType) elCungType.textContent = info.cung.good ? 'Hoàng Đạo (dân gian)' : 'Hắc Đạo (dân gian)';
    if (elTruc) elTruc.textContent = `Trực ${info.truc.name}`;
    if (elTietKhi) elTietKhi.textContent = `Tiết ${info.tietKhi}`;

    const hoursWrap = document.getElementById('lich-good-hours');
    if (hoursWrap) {
      hoursWrap.innerHTML = info.goodHours.map(h =>
        `<span class="lich-hour-chip"><strong>${h.chi}</strong> (${h.range})</span>`
      ).join('');
    }

    const elCungDesc = document.getElementById('lich-cung-desc');
    const elTrucGood = document.getElementById('lich-truc-good');
    const elTrucAvoid = document.getElementById('lich-truc-avoid');
    if (elCungDesc) elCungDesc.innerHTML = `<strong>Cung ngày:</strong> ${escapeHtml(info.cung.desc)}`;
    if (elTrucGood) elTrucGood.innerHTML = `<strong>Nên làm (Trực ${escapeHtml(info.truc.name)}):</strong> ${escapeHtml(info.truc.good)}`;
    if (elTrucAvoid) elTrucAvoid.innerHTML = `<strong>Nên tránh / Lưu ý:</strong> ${escapeHtml(info.truc.avoid)}`;

    const elBq = document.getElementById('lich-buddha-quote');
    const elBs = document.getElementById('lich-buddha-source');
    if (elBq && info.buddhaQuote) elBq.textContent = info.buddhaQuote.text;
    if (elBs && info.buddhaQuote) elBs.textContent = info.buddhaQuote.source;

    const elPoem = document.getElementById('lich-zen-poem');
    const elAuthor = document.getElementById('lich-zen-author');
    if (elPoem && info.zenPoem) {
      if (info.zenPoem.type === 'poem') {
        elPoem.className = 'lich-poem-body is-poem';
        elPoem.innerHTML = info.zenPoem.lines.map(l => `<span>${escapeHtml(l)}</span>`).join('');
      } else {
        elPoem.className = 'lich-poem-body is-prose';
        elPoem.textContent = info.zenPoem.text;
      }
    }
    if (elAuthor && info.zenPoem) elAuthor.textContent = info.zenPoem.author;
  }

  function renderLichMonthGrid() {
    const gridEl = document.getElementById('lich-days-grid');
    const titleEl = document.getElementById('lich-month-title');
    const subEl = document.getElementById('lich-month-lunar-sub');
    if (!gridEl) return;

    const y = state.lichViewYear;
    const m = state.lichViewMonth;
    if (titleEl) titleEl.textContent = `Tháng ${pad2(m)} · ${y}`;

    const firstDayOfMonth = new Date(y, m - 1, 1);
    const daysInMonth = new Date(y, m, 0).getDate();
    const firstDowMon = (firstDayOfMonth.getDay() + 6) % 7; // 0 = T2 .. 6 = CN

    const lunStart = VN_LUNAR.solarToLunar(1, m, y, 7);
    const lunEnd = VN_LUNAR.solarToLunar(daysInMonth, m, y, 7);
    const yearCanIdx = ((lunEnd.year + 6) % 10 + 10) % 10;
    const yearChiIdx = ((lunEnd.year + 8) % 12 + 12) % 12;
    if (subEl) {
      const mRange = lunStart.month === lunEnd.month
        ? `Tháng ${lunStart.month}${lunStart.leap ? ' Nhuận' : ''} ÂL`
        : `Tháng ${lunStart.month} – ${lunEnd.month} ÂL`;
      subEl.textContent = `${mRange} · Năm ${CAN_NAMES[yearCanIdx]} ${CHI_NAMES[yearChiIdx]}`;
    }

    const now = new Date();
    const todayD = now.getDate(), todayM = now.getMonth() + 1, todayY = now.getFullYear();
    const sel = state.lichSelectedSolar;

    const totalCells = Math.ceil((firstDowMon + daysInMonth) / 7) * 7;
    const prevMonthDays = new Date(y, m - 1, 0).getDate();
    const cellsHtml = [];

    for (let i = 0; i < totalCells; i++) {
      let cDay, cMonth = m, cYear = y, isOther = false;
      if (i < firstDowMon) {
        cDay = prevMonthDays - firstDowMon + i + 1;
        cMonth = m - 1;
        if (cMonth < 1) { cMonth = 12; cYear = y - 1; }
        isOther = true;
      } else if (i >= firstDowMon + daysInMonth) {
        cDay = i - (firstDowMon + daysInMonth) + 1;
        cMonth = m + 1;
        if (cMonth > 12) { cMonth = 1; cYear = y + 1; }
        isOther = true;
      } else {
        cDay = i - firstDowMon + 1;
      }

      const dInfo = getVietnameseDayDetails(cDay, cMonth, cYear);
      const isToday = (cDay === todayD && cMonth === todayM && cYear === todayY);
      const isSelected = (cDay === sel.day && cMonth === sel.month && cYear === sel.year);
      const isSun = (i % 7 === 6);
      const lunarLabel = dInfo.lunar.day === 1
        ? `1/${dInfo.lunar.month}${dInfo.lunar.leap ? 'N' : ''}`
        : String(dInfo.lunar.day);

      const classes = ['lich-day-cell'];
      if (isOther) classes.push('other-month');
      if (isSun) classes.push('is-sun');
      if (isToday) classes.push('is-today');
      if (isSelected) classes.push('is-selected');
      if (dInfo.isSpecialLunar) classes.push('is-special-lunar');

      const dotHtml = [
        `<i class="${dInfo.cung.good ? 'hd' : 'hac'}"></i>`,
        (dInfo.viaInfo || dInfo.lunar.day === 1 || dInfo.lunar.day === 15) ? '<i class="via"></i>' : ''
      ].join('');

      cellsHtml.push(`
        <button type="button" class="${classes.join(' ')}" data-sd="${cDay}" data-sm="${cMonth}" data-sy="${cYear}">
          <span class="lich-d-solar">${cDay}</span>
          <span class="lich-d-lunar">${lunarLabel}</span>
          <span class="lich-d-dots">${dotHtml}</span>
        </button>
      `);
    }

    gridEl.innerHTML = cellsHtml.join('');
    gridEl.querySelectorAll('.lich-day-cell').forEach(btn => {
      btn.addEventListener('click', () => {
        const d = parseInt(btn.getAttribute('data-sd'), 10);
        const mo = parseInt(btn.getAttribute('data-sm'), 10);
        const yr = parseInt(btn.getAttribute('data-sy'), 10);
        state.lichSelectedSolar = { day: d, month: mo, year: yr };
        state.lichViewYear = yr;
        state.lichViewMonth = mo;
        triggerHaptic(14);
        renderLichMonthGrid();
        renderLichSelectedDetail(d, mo, yr);
      });
    });
  }

  document.getElementById('btn-lich-prev-month')?.addEventListener('click', () => {
    state.lichViewMonth -= 1;
    if (state.lichViewMonth < 1) { state.lichViewMonth = 12; state.lichViewYear = Math.max(1900, state.lichViewYear - 1); }
    triggerHaptic(12);
    renderLichMonthGrid();
  });

  document.getElementById('btn-lich-next-month')?.addEventListener('click', () => {
    state.lichViewMonth += 1;
    if (state.lichViewMonth > 12) { state.lichViewMonth = 1; state.lichViewYear = Math.min(2100, state.lichViewYear + 1); }
    triggerHaptic(12);
    renderLichMonthGrid();
  });

  document.getElementById('btn-lich-today')?.addEventListener('click', () => {
    const now = new Date();
    const d = now.getDate(), mo = now.getMonth() + 1, yr = now.getFullYear();
    state.lichViewYear = yr;
    state.lichViewMonth = mo;
    state.lichSelectedSolar = { day: d, month: mo, year: yr };
    triggerHaptic(15);
    renderLichMonthGrid();
    renderLichSelectedDetail(d, mo, yr);
  });

  async function copyTextWithFeedback(text, btnEl) {
    if (!text || !btnEl) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      triggerHaptic(14);
      btnEl.textContent = 'Đã chép ✓';
      btnEl.classList.add('copied');
      setTimeout(() => {
        btnEl.textContent = 'Sao chép';
        btnEl.classList.remove('copied');
      }, 1700);
    } catch (_e) {}
  }

  document.getElementById('btn-copy-lich-buddha')?.addEventListener('click', e => {
    if (!currentLichDetail || !currentLichDetail.buddhaQuote) return;
    const bq = currentLichDetail.buddhaQuote;
    copyTextWithFeedback(`${bq.text}\n${bq.source}\n(Tịnh Âm)`, e.currentTarget);
  });

  document.getElementById('btn-copy-lich-poem')?.addEventListener('click', e => {
    if (!currentLichDetail || !currentLichDetail.zenPoem) return;
    const zp = currentLichDetail.zenPoem;
    const body = zp.type === 'poem' ? zp.lines.join('\n') : zp.text;
    copyTextWithFeedback(`${body}\n${zp.author}\n(Tịnh Âm)`, e.currentTarget);
  });

  // --- CÔNG CỤ ĐỔI NGÀY ÂM <-> DƯƠNG & BÁNH XE CUỘN KIỂU iPHONE (WHEEL PICKER) ---
  const convDayDispEl = document.getElementById('conv-day-disp');
  const convMonthDispEl = document.getElementById('conv-month-disp');
  const convYearDispEl = document.getElementById('conv-year-disp');
  const convLeapWrap = document.getElementById('conv-leap-wrap');
  const convIsLeapEl = document.getElementById('conv-is-leap');
  const convLeapLabelEl = document.getElementById('conv-leap-label');
  const convResultBox = document.getElementById('lich-conv-result');
  const convResMainEl = document.getElementById('lich-conv-res-main');
  const convResMetaEl = document.getElementById('lich-conv-res-meta');
  const btnConvJump = document.getElementById('btn-conv-jump-cal');

  const datewheelBackdrop = document.getElementById('datewheel-sheet-backdrop');
  const dwTitleEl = document.getElementById('dw-title');
  const dwPreviewEl = document.getElementById('dw-preview-text');
  const dwColHeadersEl = document.getElementById('dw-col-headers');
  const dwHdrDayEl = document.getElementById('dw-hdr-day');
  const dwWheelColsEl = document.getElementById('dw-wheel-cols');
  const dwColDay = document.getElementById('dw-col-day');
  const dwColMonth = document.getElementById('dw-col-month');
  const dwColYear = document.getElementById('dw-col-year');
  const dwLeapWrap = document.getElementById('dw-leap-wrap');
  const dwIsLeapEl = document.getElementById('dw-is-leap');
  const dwLeapLabelEl = document.getElementById('dw-leap-label');
  const dwConfirmBtn = document.getElementById('btn-dw-confirm');

  const DW_ITEM_H = 44;
  const DW_MIN_YEAR = 1900;
  const DW_MAX_YEAR = 2100;

  const dwState = {
    purpose: 'conv', // 'conv' | 'cal-month'
    calendarType: 'solar', // 'solar' | 'lunar'
    day: new Date().getDate(),
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    leap: false,
    dayCount: 31
  };

  function getMaxDaysForWheel(calType, month, year, isLeap) {
    if (calType === 'solar') {
      return new Date(year, month, 0).getDate();
    }
    // Tính chính xác số ngày thực tế (29 hay 30) của tháng Âm lịch
    const probe = VN_LUNAR.lunarToSolar(1, month, year, Boolean(isLeap), 7);
    if (probe && !probe.error && probe.monthDays) return probe.monthDays;
    return 30;
  }

  function updateConvDisplayButtons() {
    const cd = state.convDate;
    if (convDayDispEl) convDayDispEl.textContent = pad2(cd.day);
    if (convMonthDispEl) {
      convMonthDispEl.textContent = (state.convMode === 'l2s' && cd.leap)
        ? `${pad2(cd.month)}N`
        : pad2(cd.month);
    }
    if (convYearDispEl) convYearDispEl.textContent = String(cd.year);
    updateConvLeapHint();
  }

  function updateConvLeapHint() {
    if (!convLeapWrap) return;
    const isL2S = state.convMode === 'l2s';
    convLeapWrap.classList.toggle('hidden', !isL2S);
    if (!isL2S) return;
    const yr = clampInt(state.convDate.year, DW_MIN_YEAR, DW_MAX_YEAR);
    const leapM = VN_LUNAR.getLeapMonthOfYear(yr, 7);
    if (convLeapLabelEl) {
      if (leapM > 0) {
        convLeapLabelEl.textContent = `Tháng nhuận (Năm ${yr} ÂL nhuận Tháng ${pad2(leapM)})`;
      } else {
        convLeapLabelEl.textContent = `Tháng nhuận (Năm ${yr} ÂL không có tháng nhuận)`;
      }
    }
    if (leapM === 0 || state.convDate.month !== leapM) {
      state.convDate.leap = false;
    }
    if (convIsLeapEl) {
      convIsLeapEl.checked = Boolean(state.convDate.leap);
      convIsLeapEl.disabled = leapM === 0;
    }
  }

  convIsLeapEl?.addEventListener('change', () => {
    const yr = state.convDate.year;
    const leapM = VN_LUNAR.getLeapMonthOfYear(yr, 7);
    if (convIsLeapEl.checked && leapM > 0) {
      state.convDate.month = leapM;
      state.convDate.leap = true;
    } else {
      state.convDate.leap = false;
    }
    const maxD = getMaxDaysForWheel('lunar', state.convDate.month, state.convDate.year, state.convDate.leap);
    if (state.convDate.day > maxD) state.convDate.day = maxD;
    updateConvDisplayButtons();
    triggerHaptic(12);
  });

  // Động cơ Bánh Xe Vật Lý Quán Tính 120Hz chuẩn iPhone (UIPickerView)
  // Dùng GPU translate3d + giảm tốc hàm mũ + đàn hồi biên (rubber-band) — tuyệt đối không bị rít
  function createIosWheel(colEl, { onLiveChange, onSettled }) {
    if (!colEl) return null;

    let trackEl = colEl.querySelector('.dw-track');
    if (!trackEl) {
      trackEl = document.createElement('div');
      trackEl.className = 'dw-track';
      colEl.innerHTML = '';
      colEl.appendChild(trackEl);
    }

    let items = [];
    let itemEls = [];
    let offset = 0;       // px (index i nằm chính giữa khi offset = i * DW_ITEM_H)
    let currentIdx = 0;
    let rafId = null;
    let lastHapticAt = 0;
    let prevVisMin = 0;
    let prevVisMax = -1;

    // Trạng thái kéo cảm ứng / chuột
    let dragging = false;
    let activePointerId = null;
    let startY = 0;
    let startOffset = 0;
    let movedDist = 0;
    let samples = [];

    function maxOffset() {
      return Math.max(0, (items.length - 1) * DW_ITEM_H);
    }

    function stopAnim() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function applyCylinderVisuals() {
      const n = itemEls.length;
      if (!n) return;
      const floatIdx = offset / DW_ITEM_H;
      const centerInt = Math.min(n - 1, Math.max(0, Math.round(floatIdx)));
      const visMin = Math.max(0, centerInt - 4);
      const visMax = Math.min(n - 1, centerInt + 4);

      // Reset các phần tử vừa trượt ra khỏi vùng nhìn thấy
      for (let i = prevVisMin; i <= prevVisMax; i++) {
        if (i >= 0 && i < n && (i < visMin || i > visMax)) {
          const el = itemEls[i];
          el.classList.remove('is-selected');
          el.style.opacity = '0.24';
          el.style.transform = 'scale(0.84)';
        }
      }

      for (let i = visMin; i <= visMax; i++) {
        const el = itemEls[i];
        const dist = i - floatIdx;
        const absD = Math.abs(dist);
        const clamped = Math.min(3, absD);
        const scale = Math.max(0.84, 1.06 - clamped * 0.085);
        const opacity = Math.max(0.24, 1 - clamped * 0.27);
        const rotX = Math.max(-42, Math.min(42, dist * 16));
        el.classList.toggle('is-selected', absD < 0.45);
        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `rotateX(${rotX.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      }

      prevVisMin = visMin;
      prevVisMax = visMax;
    }

    function renderPosition(notifyLive = true) {
      trackEl.style.transform = `translate3d(0, ${(-offset).toFixed(2)}px, 0)`;
      applyCylinderVisuals();

      if (!items.length) return;
      const nearest = Math.min(items.length - 1, Math.max(0, Math.round(offset / DW_ITEM_H)));
      if (nearest !== currentIdx) {
        currentIdx = nearest;
        if (notifyLive) {
          const nowMs = performance.now();
          if (nowMs - lastHapticAt >= 36) {
            lastHapticAt = nowMs;
            triggerHaptic(5);
          }
          onLiveChange?.(items[nearest].val, nearest);
        }
      }
    }

    function animateTo(targetOffset, tauMs = 150, fireSettled = true) {
      stopAnim();
      const clampedTarget = Math.min(maxOffset(), Math.max(0, targetOffset));
      const startOff = offset;
      const delta = clampedTarget - startOff;

      if (Math.abs(delta) < 0.4) {
        offset = clampedTarget;
        renderPosition(true);
        if (fireSettled && items[currentIdx]) {
          onSettled?.(items[currentIdx].val, currentIdx);
        }
        return;
      }

      const t0 = performance.now();
      const tau = Math.max(75, Math.min(360, tauMs));

      function step(now) {
        const elapsed = Math.max(0, now - t0);
        const decay = Math.exp(-elapsed / tau);
        offset = clampedTarget - delta * decay;

        if (Math.abs(clampedTarget - offset) < 0.38 || elapsed > tau * 6.2) {
          offset = clampedTarget;
          renderPosition(true);
          rafId = null;
          if (fireSettled && items[currentIdx]) {
            onSettled?.(items[currentIdx].val, currentIdx);
          }
          return;
        }
        renderPosition(true);
        rafId = requestAnimationFrame(step);
      }
      rafId = requestAnimationFrame(step);
    }

    function setIndex(idx, smooth = false, notify = false) {
      if (!items.length) return;
      const safeIdx = Math.min(items.length - 1, Math.max(0, idx));
      const targetOff = safeIdx * DW_ITEM_H;
      if (smooth) {
        animateTo(targetOff, 130, notify);
      } else {
        stopAnim();
        offset = targetOff;
        currentIdx = safeIdx;
        renderPosition(false);
        if (notify && items[safeIdx]) {
          onLiveChange?.(items[safeIdx].val, safeIdx);
          onSettled?.(items[safeIdx].val, safeIdx);
        }
      }
    }

    function setItems(newItems, targetIdx = 0) {
      stopAnim();
      items = newItems;
      prevVisMin = 0;
      prevVisMax = -1;
      trackEl.innerHTML = items.map((it, idx) =>
        `<div class="dw-item" role="option" data-idx="${idx}" data-val="${it.val}">${escapeHtml(it.label)}</div>`
      ).join('');
      itemEls = Array.from(trackEl.children);
      setIndex(targetIdx, false, false);
    }

    function onDragStart(clientY) {
      stopAnim();
      dragging = true;
      startY = clientY;
      startOffset = offset;
      movedDist = 0;
      samples = [{ y: clientY, t: performance.now() }];
    }

    function onDragMove(clientY) {
      if (!dragging) return;
      const dy = clientY - startY;
      movedDist = Math.max(movedDist, Math.abs(dy));
      let raw = startOffset - dy;
      const hi = maxOffset();
      // Hiệu ứng dây thun đàn hồi ở hai đầu kiểu iOS
      if (raw < 0) raw = raw * 0.32;
      else if (raw > hi) raw = hi + (raw - hi) * 0.32;

      offset = raw;
      const now = performance.now();
      samples.push({ y: clientY, t: now });
      while (samples.length > 2 && now - samples[0].t > 95) {
        samples.shift();
      }
      renderPosition(true);
    }

    function onDragEnd(targetEl) {
      if (!dragging) return;
      dragging = false;

      // Chạm nhanh vào một dòng để lăn êm vào tâm
      if (movedDist < 6 && targetEl) {
        const itemNode = targetEl.closest('.dw-item');
        if (itemNode) {
          const idx = parseInt(itemNode.getAttribute('data-idx'), 10);
          if (Number.isFinite(idx)) {
            triggerHaptic(8);
            animateTo(idx * DW_ITEM_H, 115, true);
            return;
          }
        }
      }

      const hi = maxOffset();
      if (offset < 0) {
        animateTo(0, 105, true);
        return;
      }
      if (offset > hi) {
        animateTo(hi, 105, true);
        return;
      }

      // Tính vận tốc thả tay (px / ms) — dương là lăn xuống các mục lớn hơn
      let velocity = 0;
      if (samples.length >= 2) {
        const first = samples[0];
        const last = samples[samples.length - 1];
        const dt = last.t - first.t;
        if (dt > 4 && performance.now() - last.t < 65) {
          velocity = -(last.y - first.y) / dt;
          velocity = Math.max(-4.2, Math.min(4.2, velocity));
        }
      }

      // Chiếu điểm dừng tự nhiên theo quán tính mượt kiểu iPhone rồi khớp đúng tâm nấc
      const tauProj = 310;
      const projected = Math.abs(velocity) > 0.06 ? (offset + velocity * tauProj) : offset;
      const targetIdx = Math.min(items.length - 1, Math.max(0, Math.round(projected / DW_ITEM_H)));
      const targetOff = targetIdx * DW_ITEM_H;
      const dist = Math.abs(targetOff - offset);

      // Khớp vận tốc đầu (v0 = dist / tau) để quá trình thả tay -> lăn -> dừng liền mạch 100%
      const tau = Math.abs(velocity) > 0.14
        ? Math.max(105, Math.min(340, dist / Math.max(0.28, Math.abs(velocity))))
        : 95;

      animateTo(targetOff, tau, true);
    }

    // Hỗ trợ cảm ứng (Touch) & chuột (Pointer/Mouse) mượt trên cả Android WebView lẫn Windows
    colEl.addEventListener('pointerdown', e => {
      if (e.button !== undefined && e.button !== 0) return;
      activePointerId = e.pointerId;
      try { colEl.setPointerCapture(e.pointerId); } catch (_err) {}
      onDragStart(e.clientY);
    });

    colEl.addEventListener('pointermove', e => {
      if (!dragging || (activePointerId !== null && e.pointerId !== activePointerId)) return;
      e.preventDefault();
      onDragMove(e.clientY);
    });

    const finishPointer = e => {
      if (!dragging || (activePointerId !== null && e.pointerId !== activePointerId)) return;
      try { colEl.releasePointerCapture(e.pointerId); } catch (_err) {}
      activePointerId = null;
      const hitEl = document.elementFromPoint(e.clientX, e.clientY);
      onDragEnd(hitEl || e.target);
    };
    colEl.addEventListener('pointerup', finishPointer);
    colEl.addEventListener('pointercancel', finishPointer);

    // Hỗ trợ lăn con lăn chuột trên máy tính
    let wheelTargetIdx = null;
    let wheelResetTimer = null;
    colEl.addEventListener('wheel', e => {
      if (!items.length) return;
      e.preventDefault();
      const baseIdx = wheelTargetIdx !== null ? wheelTargetIdx : currentIdx;
      const step = e.deltaY > 0 ? 1 : -1;
      const nextIdx = Math.min(items.length - 1, Math.max(0, baseIdx + step));
      wheelTargetIdx = nextIdx;
      animateTo(nextIdx * DW_ITEM_H, 100, true);
      if (wheelResetTimer) clearTimeout(wheelResetTimer);
      wheelResetTimer = setTimeout(() => { wheelTargetIdx = null; }, 220);
    }, { passive: false });

    return {
      setItems,
      setIndex,
      stopAnim,
      getLength: () => items.length
    };
  }

  let wheelDay = null;
  let wheelMonth = null;
  let wheelYear = null;

  function updateDateWheelPreview() {
    if (dwState.purpose === 'cal-month') {
      if (dwTitleEl) dwTitleEl.textContent = 'Chọn Tháng & Năm Xem Lịch';
      if (dwPreviewEl) dwPreviewEl.textContent = `Tháng ${pad2(dwState.month)} / ${dwState.year} (Dương lịch)`;
      dwLeapWrap?.classList.add('hidden');
      if (dwConfirmBtn) dwConfirmBtn.textContent = `Xem Tháng ${pad2(dwState.month)}/${dwState.year}`;
      return;
    }

    const isLunar = dwState.calendarType === 'lunar';
    if (dwTitleEl) dwTitleEl.textContent = isLunar ? 'Chọn Ngày Âm Lịch' : 'Chọn Ngày Dương Lịch';
    if (dwLeapWrap) {
      if (isLunar) {
        const leapM = VN_LUNAR.getLeapMonthOfYear(dwState.year, 7);
        if (leapM > 0 && dwState.month === leapM) {
          dwLeapWrap.classList.remove('hidden');
          if (dwLeapLabelEl) dwLeapLabelEl.textContent = `Chọn Tháng ${pad2(leapM)} Nhuận năm ${dwState.year} ÂL`;
          if (dwIsLeapEl) dwIsLeapEl.checked = Boolean(dwState.leap);
        } else {
          dwState.leap = false;
          if (dwIsLeapEl) dwIsLeapEl.checked = false;
          dwLeapWrap.classList.add('hidden');
        }
      } else {
        dwState.leap = false;
        dwLeapWrap.classList.add('hidden');
      }
    }
    if (dwPreviewEl) {
      const tag = isLunar ? 'Âm lịch' : 'Dương lịch';
      const mText = (isLunar && dwState.leap) ? `${pad2(dwState.month)} Nhuận` : pad2(dwState.month);
      dwPreviewEl.textContent = `${tag} · Ngày ${pad2(dwState.day)} / Tháng ${mText} / ${dwState.year}`;
    }
    if (dwConfirmBtn) dwConfirmBtn.textContent = 'Xác Nhận & Chuyển Đổi';
  }

  function rebuildDayWheelIfNeeded() {
    if (dwState.purpose !== 'conv' || !wheelDay) return;
    const maxD = getMaxDaysForWheel(dwState.calendarType, dwState.month, dwState.year, dwState.leap);
    if (dwState.day > maxD) dwState.day = maxD;
    if (maxD !== dwState.dayCount || wheelDay.getLength() !== maxD) {
      dwState.dayCount = maxD;
      const dayItems = [];
      for (let d = 1; d <= maxD; d++) dayItems.push({ val: d, label: pad2(d) });
      wheelDay.setItems(dayItems, dwState.day - 1);
    } else {
      wheelDay.setIndex(dwState.day - 1, false, false);
    }
  }

  function initStaticDateWheelCols() {
    if (!wheelDay && dwColDay) {
      wheelDay = createIosWheel(dwColDay, {
        onLiveChange: val => {
          dwState.day = val;
          updateDateWheelPreview();
        },
        onSettled: val => {
          dwState.day = val;
          updateDateWheelPreview();
        }
      });
    }
    if (!wheelMonth && dwColMonth) {
      wheelMonth = createIosWheel(dwColMonth, {
        onLiveChange: val => {
          dwState.month = val;
          updateDateWheelPreview();
        },
        onSettled: val => {
          dwState.month = val;
          updateDateWheelPreview();
          rebuildDayWheelIfNeeded();
        }
      });
      const mItems = [];
      for (let m = 1; m <= 12; m++) mItems.push({ val: m, label: `Th.${pad2(m)}` });
      wheelMonth.setItems(mItems, dwState.month - 1);
    }
    if (!wheelYear && dwColYear) {
      wheelYear = createIosWheel(dwColYear, {
        onLiveChange: val => {
          dwState.year = val;
          updateDateWheelPreview();
        },
        onSettled: val => {
          dwState.year = val;
          updateDateWheelPreview();
          rebuildDayWheelIfNeeded();
        }
      });
      const yItems = [];
      for (let y = DW_MIN_YEAR; y <= DW_MAX_YEAR; y++) yItems.push({ val: y, label: String(y) });
      wheelYear.setItems(yItems, dwState.year - DW_MIN_YEAR);
    }
  }

  dwIsLeapEl?.addEventListener('change', () => {
    dwState.leap = Boolean(dwIsLeapEl.checked);
    updateDateWheelPreview();
    rebuildDayWheelIfNeeded();
    triggerHaptic(10);
  });

  function openDateWheel(purpose = 'conv') {
    initStaticDateWheelCols();
    dwState.purpose = purpose;

    const isTwoCol = purpose === 'cal-month';
    dwColHeadersEl?.classList.toggle('two-cols', isTwoCol);
    dwWheelColsEl?.classList.toggle('two-cols', isTwoCol);
    dwHdrDayEl?.classList.toggle('hidden', isTwoCol);
    dwColDay?.classList.toggle('hidden', isTwoCol);

    if (isTwoCol) {
      dwState.calendarType = 'solar';
      dwState.day = 1;
      dwState.month = state.lichViewMonth;
      dwState.year = state.lichViewYear;
      dwState.leap = false;
    } else {
      dwState.calendarType = state.convMode === 'l2s' ? 'lunar' : 'solar';
      dwState.day = state.convDate.day;
      dwState.month = state.convDate.month;
      dwState.year = state.convDate.year;
      dwState.leap = Boolean(state.convDate.leap);
    }

    dwState.dayCount = -1;
    datewheelBackdrop?.classList.remove('hidden');
    triggerHaptic(14);

    requestAnimationFrame(() => {
      updateDateWheelPreview();
      if (!isTwoCol) rebuildDayWheelIfNeeded();
      wheelMonth?.setIndex(dwState.month - 1, false, false);
      wheelYear?.setIndex(dwState.year - DW_MIN_YEAR, false, false);
    });
  }

  function closeDateWheel() {
    wheelDay?.stopAnim();
    wheelMonth?.stopAnim();
    wheelYear?.stopAnim();
    datewheelBackdrop?.classList.add('hidden');
  }

  function confirmDateWheel() {
    wheelDay?.stopAnim();
    wheelMonth?.stopAnim();
    wheelYear?.stopAnim();
    triggerHaptic(18);
    if (dwState.purpose === 'cal-month') {
      state.lichViewMonth = dwState.month;
      state.lichViewYear = dwState.year;
      const maxD = new Date(dwState.year, dwState.month, 0).getDate();
      const targetDay = Math.min(state.lichSelectedSolar.day || 1, maxD);
      state.lichSelectedSolar = { day: targetDay, month: dwState.month, year: dwState.year };
      renderLichMonthGrid();
      renderLichSelectedDetail(targetDay, dwState.month, dwState.year);
      closeDateWheel();
      return;
    }

    const maxD = getMaxDaysForWheel(dwState.calendarType, dwState.month, dwState.year, dwState.leap);
    if (dwState.day > maxD) dwState.day = maxD;
    state.convDate = {
      day: dwState.day,
      month: dwState.month,
      year: dwState.year,
      leap: dwState.calendarType === 'lunar' ? Boolean(dwState.leap) : false
    };
    updateConvDisplayButtons();
    closeDateWheel();
    runDateConversion();
  }

  document.getElementById('btn-lich-pick-month')?.addEventListener('click', () => openDateWheel('cal-month'));
  document.getElementById('btn-conv-pick-day')?.addEventListener('click', () => openDateWheel('conv'));
  document.getElementById('btn-conv-pick-month')?.addEventListener('click', () => openDateWheel('conv'));
  document.getElementById('btn-conv-pick-year')?.addEventListener('click', () => openDateWheel('conv'));

  document.getElementById('btn-close-datewheel')?.addEventListener('click', closeDateWheel);
  document.getElementById('btn-dw-cancel')?.addEventListener('click', closeDateWheel);
  document.getElementById('btn-dw-done')?.addEventListener('click', confirmDateWheel);
  document.getElementById('btn-dw-confirm')?.addEventListener('click', confirmDateWheel);
  datewheelBackdrop?.addEventListener('click', e => { if (e.target === datewheelBackdrop) closeDateWheel(); });

  document.getElementById('btn-dw-today')?.addEventListener('click', () => {
    const now = new Date();
    triggerHaptic(14);
    if (dwState.purpose === 'conv' && dwState.calendarType === 'lunar') {
      const lun = VN_LUNAR.solarToLunar(now.getDate(), now.getMonth() + 1, now.getFullYear(), 7);
      dwState.day = lun.day;
      dwState.month = lun.month;
      dwState.year = lun.year;
      dwState.leap = Boolean(lun.leap);
    } else {
      dwState.day = now.getDate();
      dwState.month = now.getMonth() + 1;
      dwState.year = now.getFullYear();
      dwState.leap = false;
    }
    updateDateWheelPreview();
    if (dwState.purpose === 'conv') {
      rebuildDayWheelIfNeeded();
      wheelDay?.setIndex(dwState.day - 1, true, false);
    }
    wheelMonth?.setIndex(dwState.month - 1, true, false);
    wheelYear?.setIndex(dwState.year - DW_MIN_YEAR, true, false);
  });

  function populateConvSelectors() {
    const now = new Date();
    state.convDate = {
      day: now.getDate(),
      month: now.getMonth() + 1,
      year: now.getFullYear(),
      leap: false
    };
    updateConvDisplayButtons();
  }

  document.querySelectorAll('#lich-conv-mode-tabs .lich-conv-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-conv-mode') || 's2l';
      state.convMode = mode;
      document.querySelectorAll('#lich-conv-mode-tabs .lich-conv-tab').forEach(b => b.classList.toggle('active', b === btn));
      triggerHaptic(12);
      const now = new Date();
      if (mode === 'l2s') {
        const lun = VN_LUNAR.solarToLunar(now.getDate(), now.getMonth() + 1, now.getFullYear(), 7);
        state.convDate = { day: lun.day, month: lun.month, year: lun.year, leap: Boolean(lun.leap) };
      } else {
        state.convDate = { day: now.getDate(), month: now.getMonth() + 1, year: now.getFullYear(), leap: false };
      }
      updateConvDisplayButtons();
      convResultBox?.classList.add('hidden');
    });
  });

  function runDateConversion() {
    const d = clampInt(state.convDate.day, 1, 31);
    const m = clampInt(state.convDate.month, 1, 12);
    const y = clampInt(state.convDate.year, DW_MIN_YEAR, DW_MAX_YEAR);
    triggerHaptic(16);

    if (state.convMode === 's2l') {
      const maxSolarD = new Date(y, m, 0).getDate();
      if (d > maxSolarD) {
        if (convResMainEl) convResMainEl.textContent = `Tháng ${pad2(m)}/${y} Dương lịch chỉ có ${maxSolarD} ngày.`;
        if (convResMetaEl) convResMetaEl.textContent = 'Vui lòng xoay chọn lại ngày hợp lệ.';
        btnConvJump?.classList.add('hidden');
        convResultBox?.classList.remove('hidden');
        return;
      }
      const info = getVietnameseDayDetails(d, m, y);
      state.lastConvJumpSolar = { day: d, month: m, year: y };
      if (convResMainEl) {
        convResMainEl.textContent = `Âm lịch: Ngày ${pad2(info.lunar.day)}/${pad2(info.lunar.month)}${info.lunar.leap ? ' Nhuận' : ''}/${info.lunar.year} (${info.yearCanChi})`;
      }
      if (convResMetaEl) {
        convResMetaEl.textContent = `${info.solar.weekday} · Ngày ${info.dayCanChi} (${info.napAm}) · Cung ${info.cung.name} (${info.cung.good ? 'Hoàng Đạo' : 'Hắc Đạo'})`;
      }
      btnConvJump?.classList.remove('hidden');
      convResultBox?.classList.remove('hidden');
    } else {
      const isLeap = Boolean(state.convDate.leap);
      const res = VN_LUNAR.lunarToSolar(d, m, y, isLeap, 7);
      if (!res || res.error) {
        if (convResMainEl) convResMainEl.textContent = (res && res.error) || 'Không tìm thấy ngày Âm lịch tương ứng.';
        if (convResMetaEl) convResMetaEl.textContent = 'Vui lòng kiểm tra lại ngày, tháng hoặc tùy chọn tháng nhuận.';
        btnConvJump?.classList.add('hidden');
        convResultBox?.classList.remove('hidden');
        return;
      }
      const info = getVietnameseDayDetails(res.day, res.month, res.year);
      state.lastConvJumpSolar = { day: res.day, month: res.month, year: res.year };
      if (convResMainEl) {
        convResMainEl.textContent = `Dương lịch: ${info.solar.weekday}, ${pad2(res.day)}/${pad2(res.month)}/${res.year}`;
      }
      if (convResMetaEl) {
        convResMetaEl.textContent = `Ngày ${info.dayCanChi} (${info.napAm}) · Tháng ${info.monthCanChi} · Cung ${info.cung.name} (${info.cung.good ? 'Hoàng Đạo' : 'Hắc Đạo'})`;
      }
      btnConvJump?.classList.remove('hidden');
      convResultBox?.classList.remove('hidden');
    }
  }

  document.getElementById('btn-run-date-conv')?.addEventListener('click', runDateConversion);
  btnConvJump?.addEventListener('click', () => {
    if (!state.lastConvJumpSolar) return;
    const { day, month, year } = state.lastConvJumpSolar;
    state.lichViewYear = year;
    state.lichViewMonth = month;
    state.lichSelectedSolar = { day, month, year };
    triggerHaptic(16);
    renderLichMonthGrid();
    renderLichSelectedDetail(day, month, year);
    document.getElementById('lich-detail-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // ==================== TRANG CHÀO MỞ ĐẦU (TỰ ĐÓNG SAU 3.5s HOẶC CHẠM VÀO NGAY) ====================
  const introSplashEl = document.getElementById('intro-splash-overlay');
  if (introSplashEl) {
    let introDismissed = false;
    let introTimer = null;

    const dismissIntroSplash = (fromTap = false) => {
      if (introDismissed) return;
      introDismissed = true;
      if (introTimer) { clearTimeout(introTimer); introTimer = null; }
      if (fromTap) triggerHaptic(14);
      introSplashEl.classList.add('fade-out');
      setTimeout(() => {
        introSplashEl.classList.add('hidden');
      }, 440);
    };

    introTimer = setTimeout(() => dismissIntroSplash(false), 3500);
    introSplashEl.addEventListener('click', () => dismissIntroSplash(true));
    introSplashEl.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        dismissIntroSplash(true);
      }
    });
  }


  // ==================== PHẦN 3B (v1.8): PHÂN NHÓM TAB PHÁP & ĐỒNG HỒ NGỒI THIỀN KÈM CHUÔNG ====================
  let phapHubInitialized = false;
  const medState = {
    activeCat: 'thien-quan',
    durationMin: 15,
    intervalMin: 0,
    status: 'idle', // 'idle' | 'running' | 'paused' | 'done'
    remainingMs: 15 * 60 * 1000,
    endAt: 0,
    lastChimeMin: 0,
    tickTimer: null,
    endBellTimers: []
  };

  function clearMedEndBells() {
    if (medState.endBellTimers.length) {
      medState.endBellTimers.forEach(tid => clearTimeout(tid));
      medState.endBellTimers = [];
    }
  }

  function clearMedTick() {
    if (medState.tickTimer) {
      clearInterval(medState.tickTimer);
      medState.tickTimer = null;
    }
  }

  function formatMedMmSs(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function updateMedTimerUI() {
    const timeEl = document.getElementById('med-clock-time');
    const fillEl = document.getElementById('med-progress-fill');
    const pillEl = document.getElementById('med-status-pill');
    const guideEl = document.getElementById('med-guide-line');
    const btnMain = document.getElementById('btn-med-start');
    const totalMs = Math.max(1, medState.durationMin * 60 * 1000);
    const curMs = medState.status === 'running'
      ? Math.max(0, medState.endAt - Date.now())
      : medState.remainingMs;

    if (timeEl) timeEl.textContent = formatMedMmSs(curMs);
    if (fillEl) {
      const pct = medState.status === 'idle'
        ? 0
        : medState.status === 'done'
          ? 100
          : Math.min(100, Math.max(0, ((totalMs - curMs) / totalMs) * 100));
      fillEl.style.width = `${pct.toFixed(1)}%`;
    }

    if (pillEl) {
      pillEl.classList.toggle('is-running', medState.status === 'running');
      pillEl.classList.toggle('is-done', medState.status === 'done');
      if (medState.status === 'running') pillEl.textContent = 'Đang tọa thiền';
      else if (medState.status === 'paused') pillEl.textContent = 'Tạm dừng';
      else if (medState.status === 'done') pillEl.textContent = 'Hoàn mãn';
      else pillEl.textContent = 'Sẵn sàng';
    }

    if (guideEl) {
      if (medState.status === 'running') {
        guideEl.textContent = 'Thở vào biết rõ thở vào · Thở ra biết rõ thở ra · Không gượng ép';
      } else if (medState.status === 'paused') {
        guideEl.textContent = 'Đang tạm dừng — chạm Tiếp tục để quay lại thời tọa thiền';
      } else if (medState.status === 'done') {
        guideEl.textContent = 'Thời tọa thiền hoàn mãn · Xoa ấm mặt, vai, gối rồi từ từ xả thiền';
      } else {
        const intText = medState.intervalMin > 0
          ? ` · Chuông nhắc mỗi ${medState.intervalMin}p`
          : '';
        guideEl.textContent = `1 tiếng chuông khai tọa · 3 tiếng chuông xả thiền${intText}`;
      }
    }

    if (btnMain) {
      if (medState.status === 'running') btnMain.textContent = 'Tạm dừng';
      else if (medState.status === 'paused') btnMain.textContent = 'Tiếp tục';
      else if (medState.status === 'done') btnMain.textContent = 'Ngồi thời mới';
      else btnMain.textContent = 'Bắt đầu ngồi thiền';
    }

    document.querySelectorAll('#med-preset-row .med-chip').forEach(btn => {
      const m = parseInt(btn.getAttribute('data-med-min') || '0', 10);
      btn.classList.toggle('active', m === medState.durationMin);
      btn.disabled = medState.status === 'running' || medState.status === 'paused';
    });

    document.querySelectorAll('#med-interval-row .med-int-btn').forEach(btn => {
      const iv = parseInt(btn.getAttribute('data-med-int') || '0', 10);
      btn.classList.toggle('active', iv === medState.intervalMin);
    });
  }

  function finishMeditationSession() {
    clearMedTick();
    clearMedEndBells();
    medState.status = 'done';
    medState.remainingMs = 0;
    updateMedTimerUI();
    triggerHaptic(35);
    // 3 tiếng Chuông Gia Trì khoan thai báo xả thiền (cách nhau 2.8 giây)
    playBellSound();
    medState.endBellTimers.push(setTimeout(() => {
      if (medState.status === 'done') playBellSound();
    }, 2800));
    medState.endBellTimers.push(setTimeout(() => {
      if (medState.status === 'done') {
        playBellSound();
        if (readerView?.classList.contains('hidden')) releaseWakeLock();
      }
    }, 5600));
  }

  function tickMeditationTimer() {
    if (medState.status !== 'running') return;
    const rem = medState.endAt - Date.now();
    if (rem <= 0) {
      finishMeditationSession();
      return;
    }
    medState.remainingMs = rem;
    if (medState.intervalMin > 0) {
      const totalMs = medState.durationMin * 60 * 1000;
      const elapsedMin = Math.floor((totalMs - rem) / 60000);
      if (
        elapsedMin > medState.lastChimeMin &&
        elapsedMin < medState.durationMin &&
        elapsedMin % medState.intervalMin === 0
      ) {
        medState.lastChimeMin = elapsedMin;
        playBellSound();
        triggerHaptic(18);
      }
    }
    updateMedTimerUI();
  }

  function startOrToggleMeditation() {
    if (medState.status === 'running') {
      medState.remainingMs = Math.max(0, medState.endAt - Date.now());
      medState.status = 'paused';
      clearMedTick();
      if (readerView?.classList.contains('hidden')) releaseWakeLock();
      triggerHaptic(16);
      updateMedTimerUI();
      return;
    }

    clearMedEndBells();
    const isFreshStart = medState.status === 'idle' || medState.status === 'done' || medState.remainingMs <= 0;
    if (isFreshStart) {
      medState.remainingMs = medState.durationMin * 60 * 1000;
      medState.lastChimeMin = 0;
      playBellSound();
      triggerHaptic(26);
    } else {
      triggerHaptic(16);
    }

    medState.status = 'running';
    medState.endAt = Date.now() + medState.remainingMs;
    requestWakeLock();
    clearMedTick();
    medState.tickTimer = setInterval(tickMeditationTimer, 250);
    updateMedTimerUI();
  }

  function resetMeditationTimer() {
    clearMedTick();
    clearMedEndBells();
    medState.status = 'idle';
    medState.remainingMs = medState.durationMin * 60 * 1000;
    medState.endAt = 0;
    medState.lastChimeMin = 0;
    if (readerView?.classList.contains('hidden')) releaseWakeLock();
    triggerHaptic(14);
    updateMedTimerUI();
  }

  function switchPhapCategory(cat, silent = false) {
    if (!cat) return;
    medState.activeCat = cat;
    if (!silent) {
      playBeadClick();
      triggerHaptic(14);
    }
    document.querySelectorAll('#phap-cat-tabs .phap-cat-btn').forEach(btn => {
      const isAct = btn.getAttribute('data-phap-cat') === cat;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });

    const medCard = document.getElementById('med-timer-card');
    if (medCard) {
      medCard.classList.toggle('hidden', cat !== 'thien-quan');
    }

    const cards = Array.from(document.querySelectorAll('#dharma-list .dharma-accordion[data-phap-group]'));
    const visibleCards = [];
    cards.forEach(card => {
      const match = card.getAttribute('data-phap-group') === cat;
      card.classList.toggle('hidden', !match);
      if (match) visibleCards.push(card);
    });
    if (visibleCards.length && !visibleCards.some(c => c.open)) {
      visibleCards[0].open = true;
    }
  }

  function initPhapPracticeHub() {
    if (phapHubInitialized) return;
    phapHubInitialized = true;
    document.querySelectorAll('#phap-cat-tabs .phap-cat-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-phap-cat');
        if (cat) switchPhapCategory(cat, false);
      });
    });

    document.querySelectorAll('#med-preset-row .med-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        if (medState.status === 'running' || medState.status === 'paused') return;
        const m = parseInt(btn.getAttribute('data-med-min') || '15', 10);
        if (!m) return;
        clearMedEndBells();
        medState.durationMin = m;
        medState.status = 'idle';
        medState.remainingMs = m * 60 * 1000;
        medState.lastChimeMin = 0;
        playBeadClick();
        triggerHaptic(12);
        updateMedTimerUI();
      });
    });

    document.querySelectorAll('#med-interval-row .med-int-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const iv = parseInt(btn.getAttribute('data-med-int') || '0', 10);
        medState.intervalMin = iv;
        playBeadClick();
        triggerHaptic(10);
        updateMedTimerUI();
      });
    });

    document.getElementById('btn-med-start')?.addEventListener('click', startOrToggleMeditation);
    document.getElementById('btn-med-reset')?.addEventListener('click', resetMeditationTimer);

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && medState.status === 'running') {
        tickMeditationTimer();
      }
    });

    if (isNativeCapacitor()) {
      document.getElementById('med-ios-note')?.classList.add('hidden');
    }

    switchPhapCategory('thien-quan', true);
    updateMedTimerUI();
  }


  // ==================== PHẦN 2B (v1.9.2): MỤC LỤC NIỆM KINH TRỰC TIẾP THANH THOÁT ====================
  let v19PlayerInitialized = false;
  const v19PlayerState = {
    viewMode: localStorage.getItem('tinh_am_inline_view') === 'grid' ? 'grid' : 'list'
  };

  function syncTrackFilterPillsUI() {
    document.querySelectorAll('#track-cat-filters .pill-btn, #inline-track-cat-filters .cat-tab-btn').forEach(btn => {
      btn.classList.toggle('active', (btn.getAttribute('data-tcat') || 'all') === state.trackCatFilter);
    });
    const showLang = state.trackCatFilter === 'chu';
    chuLangFiltersEl?.classList.toggle('hidden', !showLang);
    document.getElementById('inline-chu-lang-filters')?.classList.toggle('hidden', !showLang);
    document.querySelectorAll('#chu-lang-filters .pill-btn, #inline-chu-lang-filters .lang-link-btn').forEach(btn => {
      btn.classList.toggle('active', (btn.getAttribute('data-lang') || 'all') === state.chuLangFilter);
    });
  }

  function applyInlineViewMode(mode, save = true) {
    v19PlayerState.viewMode = mode === 'grid' ? 'grid' : 'list';
    if (save) localStorage.setItem('tinh_am_inline_view', v19PlayerState.viewMode);
    document.querySelectorAll('#inline-view-switch .iv-btn').forEach(btn => {
      const isAct = btn.getAttribute('data-iview') === v19PlayerState.viewMode;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
    document.getElementById('inline-track-list')?.classList.toggle('hidden', v19PlayerState.viewMode !== 'list');
    document.getElementById('inline-keypad-grid')?.classList.toggle('hidden', v19PlayerState.viewMode !== 'grid');
  }

  function renderInlineTrackDirectory() {
    const listEl = document.getElementById('inline-track-list');
    const gridEl = document.getElementById('inline-keypad-grid');
    const summaryEl = document.getElementById('inline-track-summary');
    if (!listEl && !gridEl) return;

    syncTrackFilterPillsUI();

    const filtered = TRACKS.map((t, idx) => ({ ...t, _idx: idx }))
      .filter(t => {
        if (state.trackCatFilter === 'all') return true;
        if (state.trackCatFilter === 'chu') {
          if (t.cat !== 'chu-phan' && t.cat !== 'chu') return false;
          if (state.chuLangFilter === 'all') return true;
          return resolveTrackLang(t) === state.chuLangFilter;
        }
        return t.cat === state.trackCatFilter;
      });

    if (summaryEl) {
      summaryEl.textContent = `${filtered.length} bài`;
    }

    if (listEl) {
      listEl.innerHTML = filtered.map(t => {
        const isCurrent = t._idx === state.currentTrackIdx;
        const isNowPlaying = isCurrent && state.isPlaying;
        const bundled = isTrackBundled(t);
        const avail = isTrackLocallyAvailable(t);
        const dlInfo = downloadingState[t.id];
        const subText = t.catLabel || t.cat || '';

        let rightHtml = `<span class="itr-dur">${formatTime(t.duration)}</span>`;
        if (!bundled && !avail) {
          if (dlInfo) {
            rightHtml = `<button type="button" class="track-dl-btn downloading" data-dl-id="${escapeHtml(t.id)}" disabled>${dlInfo.pct}%</button>`;
          } else {
            const szTxt = t.sizeMb ? `${t.sizeMb} MB` : 'Tải về';
            rightHtml = `<button type="button" class="track-dl-btn" data-dl-id="${escapeHtml(t.id)}" title="Tải về lưu Offline trên máy">↓ ${szTxt}</button>`;
          }
        } else if (isNowPlaying) {
          rightHtml = `<span class="itr-eq-bars" aria-label="Đang phát"><i></i><i></i><i></i></span>`;
        } else if (isCurrent) {
          rightHtml = `<span class="itr-play-icon" aria-label="Đang chọn">▶</span>`;
        } else if (!bundled && avail) {
          rightHtml = `<div class="track-row-right"><span class="itr-dur">${formatTime(t.duration)}</span><button type="button" class="track-del-btn" data-del-track-id="${escapeHtml(t.id)}" title="Xóa bản tải để giải phóng bộ nhớ">✕</button></div>`;
        }

        return `
          <div class="inline-track-row ${isCurrent ? 'active' : ''} ${isNowPlaying ? 'is-playing' : ''}" data-index="${t._idx}" role="button" tabindex="0">
            <span class="itr-num-text">${escapeHtml(t.num)}</span>
            <div class="itr-info">
              <h4 class="itr-title">${escapeHtml(t.title)}</h4>
              <p class="itr-sub">${escapeHtml(subText)}</p>
            </div>
            <div class="itr-right">${rightHtml}</div>
          </div>
        `;
      }).join('');

      listEl.querySelectorAll('.track-dl-btn[data-dl-id]').forEach(btn => {
        btn.addEventListener('click', e => {
          e.stopPropagation();
          const tid = btn.getAttribute('data-dl-id');
          const tr = TRACKS.find(item => item.id === tid);
          if (tr) downloadTrackOffline(tr, false);
        });
      });

      listEl.querySelectorAll('.track-del-btn[data-del-track-id]').forEach(btn => {
        btn.addEventListener('click', e => {
          e.stopPropagation();
          const tid = btn.getAttribute('data-del-track-id');
          const tr = TRACKS.find(item => item.id === tid);
          if (tr) deleteDownloadedTrack(tr);
        });
      });

      listEl.querySelectorAll('.inline-track-row').forEach(row => {
        const handleSelect = e => {
          if (e.target && (e.target.closest('.track-dl-btn') || e.target.closest('.track-del-btn'))) return;
          const idx = parseInt(row.getAttribute('data-index'), 10);
          const tr = TRACKS[idx];
          if (!tr) return;
          if (idx === state.currentTrackIdx) {
            triggerHaptic(18);
            if (state.isPlaying) stopPlayback();
            else startPlayback();
            return;
          }
          selectTrack(idx, isTrackLocallyAvailable(tr));
        };
        row.addEventListener('click', handleSelect);
        row.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleSelect(e);
          }
        });
      });
    }

    if (gridEl) {
      gridEl.innerHTML = filtered.map(t => {
        const isCurrent = t._idx === state.currentTrackIdx;
        const avail = isTrackLocallyAvailable(t);
        return `
          <button type="button" class="inline-key-tile ${isCurrent ? 'active' : ''} ${avail ? 'mp3-ready' : 'needs-download'}" data-index="${t._idx}">
            <strong class="ikt-num">${escapeHtml(t.num)}</strong>
            <span class="ikt-name">${escapeHtml(t.short || t.title)}</span>
          </button>
        `;
      }).join('');

      gridEl.querySelectorAll('.inline-key-tile').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-index'), 10);
          const tr = TRACKS[idx];
          if (!tr) return;
          if (idx === state.currentTrackIdx) {
            triggerHaptic(18);
            if (state.isPlaying) stopPlayback();
            else startPlayback();
            return;
          }
          selectTrack(idx, isTrackLocallyAvailable(tr));
        });
      });
    }
  }

  function initInlineTrackDirectory() {
    if (v19PlayerInitialized) return;
    v19PlayerInitialized = true;

    document.querySelectorAll('#inline-track-cat-filters .cat-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-tcat') || 'all';
        state.trackCatFilter = cat;
        if (cat !== 'chu') state.chuLangFilter = 'all';
        playBeadClick();
        triggerHaptic(12);
        renderTrackDrawer();
      });
    });

    document.querySelectorAll('#inline-chu-lang-filters .lang-link-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.chuLangFilter = btn.getAttribute('data-lang') || 'all';
        playBeadClick();
        triggerHaptic(10);
        renderTrackDrawer();
      });
    });

    document.querySelectorAll('#inline-view-switch .iv-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-iview') || 'list';
        playBeadClick();
        triggerHaptic(12);
        applyInlineViewMode(mode, true);
      });
    });

    applyInlineViewMode(v19PlayerState.viewMode, false);
    renderInlineTrackDirectory();
  }

  // ==================== KHỞI TẠO ====================
  applyTheme(state.theme);
  applyAppFontSize(state.uiFontPx, false);
  applySutraFontSize(state.fontSize);
  populateConvSelectors();
  renderLichMonthGrid();
  renderLichSelectedDetail(state.lichSelectedSolar.day, state.lichSelectedSolar.month, state.lichSelectedSolar.year);
  renderSutraList();
  updateResumeCard();
  initInlineTrackDirectory();
  updatePlayerUI();
  updateSleepDisplay();
  refreshDailyLunarIfNeeded(true);
  buildActiveDharmaDiagram();
  initPhapPracticeHub();
  buildMala108Beads();
  updateMalaUI();
  updateReaderBpmUI(false);
  updateBpmText();
  initOfflineAudioStore();
  if (isNativeCapacitor()) {
    document.getElementById('ios-silent-tip')?.classList.add('hidden');
  }

  // ==================== TỐI ƯU NATIVE ANDROID (CAPACITOR + EDGE-TO-EDGE) ====================
  try {
    if (window.TinhAmNative) {
      window.TinhAmNative.setSystemBars?.(state.theme === 'dark');
      window.TinhAmNative.requestSafeArea?.();
      setTimeout(() => window.TinhAmNative?.requestSafeArea?.(), 260);
    }
  } catch (_e) {}

  if (isNativeCapacitor() && window.Capacitor && window.Capacitor.Plugins) {
    const { App: CapApp } = window.Capacitor.Plugins;
    try {
      if (CapApp && typeof CapApp.addListener === 'function') {
        CapApp.addListener('appStateChange', ({ isActive }) => {
          if (isActive) {
            refreshDailyLunarIfNeeded(false);
            window.TinhAmNative?.setSystemBars?.(state.theme === 'dark');
            window.TinhAmNative?.requestSafeArea?.();
          }
        });
        CapApp.addListener('backButton', () => {
          if (lockOverlay && !lockOverlay.classList.contains('hidden')) return;
          if (datewheelBackdrop && !datewheelBackdrop.classList.contains('hidden')) { closeDateWheel(); return; }
          if (fontsizeBackdrop && !fontsizeBackdrop.classList.contains('hidden')) { closeFontsizeSheet(); return; }
          if (malaEditBackdrop && !malaEditBackdrop.classList.contains('hidden')) { closeMalaEditSheet(); return; }
          if (keypadBackdrop && !keypadBackdrop.classList.contains('hidden')) { closeKeypadSheet(); return; }
          if (sleepBackdrop && !sleepBackdrop.classList.contains('hidden')) { closeSleepSheet(); return; }
          if (malaSheetBackdrop && !malaSheetBackdrop.classList.contains('hidden')) { closeMalaSheet(); return; }
          if (readerView && !readerView.classList.contains('hidden')) { closeSutraReader(); return; }
          if (tocView && !tocView.classList.contains('hidden')) {
            tocView.classList.add('hidden');
            libraryView?.classList.remove('hidden');
            return;
          }
          if (typeof CapApp.minimizeApp === 'function') CapApp.minimizeApp();
        });
      }
    } catch (_e) {}
  }
})();
