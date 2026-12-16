/* ==========================================================================
   TỊNH ÂM — KHO DỮ LIỆU 7 BỘ KINH ĐIỂN & NGHI THỨC CỐT LÕI (sutras_data.js)
   - Trình bày đầy đủ trọn vẹn từng Phẩm / Phần theo chuẩn nghi thức tụng niệm.
   - Hỗ trợ nạp mở rộng thêm 20+ bộ kinh ở Bước 2 qua window.registerSutra().
   ========================================================================== */

window.SUTRA_LIBRARY = window.SUTRA_LIBRARY || {};

window.registerSutra = function (id, sutraObj) {
  if (!id || !sutraObj) return;
  window.SUTRA_LIBRARY[id] = sutraObj;
};

/* ==================== 01. BÁT NHÃ BA LA MẬT ĐA TÂM KINH ==================== */
window.registerSutra('bat-nha', {
  num: '01',
  title: 'Bát Nhã Ba La Mật Đa Tâm Kinh',
  cat: 'tri-tue',
  meta: 'Kinh Trí Tuệ · Bản tụng Hán-Việt cổ truyền trọn vẹn',
  chapters: [
    {
      num: '01',
      name: 'Toàn Văn Tâm Kinh & Thần Chú Bát Nhã',
      paragraphs: [
        'Khai Kinh Kệ: Vô thượng thậm thâm vi diệu pháp, bá thiên vạn kiếp nan tao ngộ. Ngã kim kiến văn đắc thọ trì, nguyện giải Như Lai chân thật nghĩa.',
        'Ma Ha Bát Nhã Ba La Mật Đa Tâm Kinh:',
        'Quán Tự Tại Bồ Tát hành thâm Bát Nhã Ba La Mật Đa thời, chiếu kiến ngũ uẩn giai không, độ nhất thiết khổ ách.',
        'Xá Lợi Tử! Sắc bất dị không, không bất dị sắc; sắc tức thị không, không tức thị sắc. Thọ, tưởng, hành, thức diệc phục như thị.',
        'Xá Lợi Tử! Thị chư pháp không tướng: bất sanh, bất diệt, bất cấu, bất tịnh, bất tăng, bất giảm.',
        'Thị cố không trung vô sắc, vô thọ, tưởng, hành, thức; vô nhãn, nhĩ, tỷ, thiệt, thân, ý; vô sắc, thanh, hương, vị, xúc, pháp; vô nhãn giới, nãi chí vô ý thức giới; vô vô minh, diệc vô vô minh tận, nãi chí vô lão tử, diệc vô lão tử tận; vô khổ, tập, diệt, đạo; vô trí diệc vô đắc.',
        'Dĩ vô sở đắc cố, Bồ Đề Tát Đỏa y Bát Nhã Ba La Mật Đa cố, tâm vô quái ngại. Vô quái ngại cố, vô hữu khủng bố, viễn ly điên đảo mộng tưởng, cứu cánh Niết Bàn.',
        'Tam thế chư Phật y Bát Nhã Ba La Mật Đa cố, đắc A Nậu Đa La Tam Miệu Tam Bồ Đề.',
        'Cố tri Bát Nhã Ba La Mật Đa, thị đại thần chú, thị đại minh chú, thị vô thượng chú, thị vô đẳng đẳng chú, năng trừ nhất thiết khổ, chân thật bất hư.',
        'Cố thuyết Bát Nhã Ba La Mật Đa chú, tức thuyết chú viết:',
        '“Yết đế, yết đế, ba la yết đế, ba la tăng yết đế, Bồ đề tát bà ha.” (3 lần)',
        'Ma Ha Bát Nhã Ba La Mật Đa (3 lần).'
      ],
      mantra: 'Hồi hướng: “Nguyện đem công đức này, hướng về khắp tất cả, đệ tử và chúng sanh, đều trọn thành Phật đạo.”'
    }
  ]
});

/* ==================== 02. CHÚ ĐẠI BI (THIÊN THỦ THIÊN NHÃN) ==================== */
window.registerSutra('chu-dai-bi', {
  num: '02',
  title: 'Chú Đại Bi (Thiên Thủ Thiên Nhãn)',
  cat: 'nghi-thuc',
  meta: 'Đại Bi Tâm Đà La Ni · Bản tụng liền mạch chuẩn trì niệm',
  chapters: [
    {
      num: '01',
      name: 'Toàn Văn Đại Bi Tâm Đà La Ni',
      paragraphs: [
        'Nam mô Đại Bi Hội Thượng Phật Bồ Tát (3 lần).',
        'Thiên thủ thiên nhãn vô ngại Đại Bi Tâm Đà La Ni:',
        'Nam mô hắc ra đát na đa ra dạ da. Nam mô a rị da, bà lô yết đế thước bát ra da, Bồ đề tát đỏa bà da, ma ha tát đỏa bà da, ma ha ca lô ni ca da. Án, tát bàn ra phạt duệ, số đát na đát tỏa.',
        'Nam mô tất kiết lật đỏa y mông a rị da, bà lô kiết đế thất Phật ra lăng đà bà. Nam mô na ra cẩn trì hê rị, ma ha bàn đa sa mế, tát bà a tha đậu thâu bằng, a thệ dựng, tát bà tát đa, na ma bà tát đa, na ma bà dà, ma phạt đạt đậu.',
        'Đát điệt tha. Án a bà lô hê, lô ca đế, ca ra đế, di hê rị, ma ha bồ đề tát đỏa, tát bà tát bà, ma ra ma ra, ma hê ma hê rị đà dựng, câu lô câu lô kiết mông, độ lô độ lô phạt xà da đế, ma ha phạt xà da đế.',
        'Đà ra đà ra, địa rị ni, thất Phật ra da, giá ra giá ra. Mạ mạ phạt ma ra, mục đế lệ. Y hê y hê, thất na thất na, a ra sâm Phật ra xá lợi, phạt sa phạt sâm, Phật ra xá da.',
        'Hô lô hô lô ma ra, hô lô hô lô hê rị, ta ra ta ra, tất rị tất rị, tô rô tô rô, bồ đề dạ bồ đề dạ, bồ đà dạ bồ đà dạ, di đế rị dạ, na ra cẩn trì, địa rị sắc ni na, ba dạ ma na ta bà ha.',
        'Tất đà dạ ta bà ha. Ma ha tất đà dạ ta bà ha. Tất đà du nghệ thất bàn ra dạ ta bà ha. Na ra cẩn trì ta bà ha. Ma ra na ra ta bà ha. Tất ra tăng a mục khê da ta bà ha.',
        'Ta bà ma ha a tất đà dạ ta bà ha. Giả kiết ra a tất đà dạ ta bà ha. Ba đà ma yết tất đà dạ ta bà ha. Na ra cẩn trì bàn đà ra dạ ta bà ha. Ma bà lị thắng yết ra dạ ta bà ha.',
        'Nam mô hắc ra đát na đa ra dạ da. Nam mô a rị da, bà lô kiết đế, thước bàn ra dạ ta bà ha. Án tất điện đô, mạn đa ra, bạt đà dạ ta bà ha.',
        'Nam mô Đại Từ Đại Bi Cứu Khổ Cứu Nạn Quảng Đại Linh Cảm Quán Thế Âm Bồ Tát Ma Ha Tát (3 lần).'
      ],
      mantra: 'Hồi hướng: “Nguyện tiêu tam chướng trừ phiền não, nguyện đắc trí huệ chân minh liễu, phổ nguyện tội chướng tất tiêu trừ, thế thế thường hành Bồ Tát đạo.”'
    }
  ]
});

/* ==================== 03. PHẬT THUYẾT A DI ĐÀ KINH ==================== */
window.registerSutra('a-di-da', {
  num: '03',
  title: 'Phật Thuyết A Di Đà Kinh',
  cat: 'tinh-do',
  meta: 'Kinh Tịnh Độ · Trọn bộ 3 phần (Khai kinh · Chánh văn · Hồi hướng)',
  chapters: [
    {
      num: '01',
      name: 'Phần 1: Nghi Thức Khai Kinh & Tán Lư Hương',
      paragraphs: [
        'Tán Lư Hương: Lư hương sạ nhiệt, pháp giới mông huân, chư Phật hải hội tất diêu văn, tùy xứ kết tường vân, thành ý phương ân, chư Phật hiện toàn thân. Nam mô Hương Vân Cái Bồ Tát Ma Ha Tát (3 lần).',
        'Tịnh Pháp Giới Chân Ngôn: Án lam tóa ha (7 lần).',
        'Tịnh Tam Nghiệp Chân Ngôn: Án ta phạ bà phạ, thuật đà ta phạ, đạt ma ta phạ, bà phạ thuật độ hám (3 lần).',
        'Đảnh Lễ Tam Bảo: Chí tâm đảnh lễ Nam mô Tận Hư Không Biến Pháp Giới Quá Hiện Vị Lai Thập Phương Chư Phật, Tôn Pháp, Hiền Thánh Tăng Thường Trụ Tam Bảo (3 lạy).',
        'Khai Kinh Kệ: Vô thượng thậm thâm vi diệu pháp, bá thiên vạn kiếp nan tao ngộ. Ngã kim kiến văn đắc thọ trì, nguyện giải Như Lai chân thật nghĩa.'
      ],
      mantra: 'Nam mô Liên Trì Hải Hội Phật Bồ Tát (3 lần)'
    },
    {
      num: '02',
      name: 'Phần 2: Chánh Văn Kinh A Di Đà (Trọn Bộ)',
      paragraphs: [
        'Duyên khởi tại vườn Kỳ Thụ: Thuở ấy, Đức Phật Thích Ca Mâu Ni cùng với đại chúng gồm một nghìn hai trăm năm mươi vị đại Tỳ-kheo đều là bậc đại A-la-hán như ngài Trưởng lão Xá-lợi-phất, Đại Mục-kiền-liên, Đại Ca-diếp, Ma-ha Ca-chiên-diên, Ma-ha Câu-hy-la, Ly-bà-đa, Châu-lợi Bàn-đà-già, Nan-đà, A-nan-đà, La-hầu-la, Kiều-phạm Ba-đề, Tân-đầu-lư Phả-la-đọa, Ca-lưu-đà-di, Ma-ha Kiếp-tân-na, Bạc-câu-la, A-nâu-lâu-đà, cùng vô số chư vị đại Bồ-tát như Văn-thù-sư-lợi Pháp Vương Tử, A-dật-đa Bồ-tát, Càn-đà-ha-đề Bồ-tát, Thường Tinh Tấn Bồ-tát và chư thiên như vua trời Thích Đề-hoàn Nhân hội họp tại tinh xá Kỳ Viên, nước Xá-vệ.',
        'Giới thiệu cõi nước Cực Lạc: Bấy giờ Đức Phật bảo ngài Trưởng lão Xá-lợi-phất rằng: Từ cõi Ta-bà này đi về hướng Tây, trải qua mười muôn ức cõi Phật, có một thế giới tên là Cực Lạc. Trong thế giới ấy có Đức Phật hiệu là A Di Đà hiện đang thuyết pháp giáo hóa chúng sanh.',
        'Vì sao cõi nước ấy gọi là Cực Lạc? Bởi vì chúng sanh trong cõi ấy không hề chịu bất cứ khổ đau nào, chỉ thuần hưởng những niềm an vui thanh tịnh nên gọi là Cực Lạc. Nơi cõi Cực Lạc có bảy tầng lan can, bảy tầng lưới báu, bảy tầng hàng cây đều làm bằng bốn chất báu bao bọc xung quanh, trang nghiêm rực rỡ.',
        'Ao thất bảo và hoa sen: Trong cõi Cực Lạc có những ao làm bằng bảy chất báu gồm vàng, bạc, lưu ly, pha lê, xa cừ, xích châu và mã não. Trong ao đầy ắp nước có đủ tám công đức (trong sạch, mát mẻ, ngọt dịu, nhẹ nhàng, nhuận trạch, an hòa, trừ đói khát, nuôi dưỡng thân tâm), đáy ao trải toàn cát vàng ròng. Bốn bên bờ ao có thềm đường và lầu gác chạm trổ bằng bảy báu. Dưới ao nở những đóa hoa sen lớn như bánh xe: hoa sắc xanh tỏa ánh sáng xanh, hoa sắc vàng tỏa ánh sáng vàng, hoa sắc đỏ tỏa ánh sáng đỏ, hoa sắc trắng tỏa ánh sáng trắng, hương thơm thanh khiết mầu nhiệm.',
        'Nhạc trời và chim diễn pháp âm: Cõi nước Đức Phật A Di Đà thường vang nhạc trời dịu dàng, mặt đất bằng vàng ròng, ngày đêm sáu thời rưới hoa trời Mạn-đà-la. Chúng sanh nơi ấy mỗi sáng sớm thường dùng đãy hoa đựng đầy hoa tươi đẹp bay đi cúng dường mười muôn ức Đức Phật ở phương khác, đến giờ dùng bữa liền trở về bổn quốc, thọ thực xong thì đi kinh hành niệm Phật.',
        'Lại nữa, trong cõi ấy thường có nhiều loài chim xinh đẹp như bạch hạc, khổng tước, anh vũ, xá-lợi, ca-lăng-tần-già và cộng mạng, ngày đêm sáu thời cất tiếng hót hòa nhã, diễn xướng các pháp Ngũ Căn, Ngũ Lực, Thất Bồ Đề Phần và Bát Thánh Đạo Phần. Chúng sanh nghe tiếng chim ấy đều tự nhiên sanh tâm niệm Phật, niệm Pháp, niệm Tăng. Những loài chim ấy không phải do tội báo sanh ra, bởi cõi Cực Lạc ngay cả tên gọi ba đường dữ còn không có, mà đều do Đức Phật A Di Đà biến hóa ra để pháp âm luôn tuyên lưu khắp chốn.',
        'Gió báu hòa âm: Khi gió nhẹ thổi qua các hàng cây báu và lưới báu trong cõi Cực Lạc liền phát ra âm thanh vi diệu như trăm nghìn thứ nhạc cùng hòa tấu. Người nào nghe tiếng nhạc ấy tự nhiên khởi lòng niệm Phật, niệm Pháp, niệm Tăng.',
        'Ý nghĩa danh hiệu A Di Đà: Vì sao Đức Phật ấy hiệu là A Di Đà? Thứ nhất, hào quang của Đức Phật ấy vô lượng vô biên, chiếu suốt khắp mười phương thế giới không gì ngăn ngại nên hiệu là A Di Đà (Vô Lượng Quang). Thứ hai, tuổi thọ của Đức Phật ấy cùng nhân dân trong cõi nước sống lâu vô lượng vô biên a-tăng-kỳ kiếp nên hiệu là A Di Đà (Vô Lượng Thọ). Tính từ khi Đức Phật A Di Đà thành Phật đến nay đã trải qua mười kiếp.',
        'Thánh chúng bất thối chuyển: Đức Phật A Di Đà có vô lượng Thanh Văn đệ tử đều chứng bậc A-la-hán và vô lượng Bồ-tát chúng không thể tính đếm. Chúng sanh nào vãng sanh về cõi Cực Lạc đều chứng bậc Bất Thối Chuyển, trong đó có rất nhiều vị đạt ngôi Nhất Sanh Bổ Xứ (chỉ một đời nữa là thành Phật).',
        'Nhân duyên cốt lõi để vãng sanh: Không thể chỉ dùng chút ít thiện căn phước đức nhân duyên mà được sanh về cõi Cực Lạc. Nếu có thiện nam tử, thiện nữ nhân nào nghe nói đến Đức Phật A Di Đà rồi chấp trì danh hiệu của Ngài, hoặc một ngày, hai ngày, ba ngày, bốn ngày, năm ngày, sáu ngày, cho đến bảy ngày một lòng chuyên nhất không tạp loạn, thì người ấy đến lúc lâm chung sẽ được Đức Phật A Di Đà cùng hàng Thánh chúng hiện thân trước mặt tiếp dẫn; tâm thần người ấy lúc lâm chung tỉnh táo không điên đảo, liền được vãng sanh về cõi nước Cực Lạc.',
        'Chư Phật sáu phương đồng chứng minh: Đức Phật Thích Ca Mâu Ni lần lượt nêu danh hiệu hằng hà sa số chư Phật ở phương Đông (như Đức A-súc-bệ Phật, Tu-di Tướng Phật...), phương Nam (như Đức Nhật Nguyệt Đăng Phật, Danh Văn Quang Phật...), phương Tây (như Đức Vô Lượng Thọ Phật, Vô Lượng Tướng Phật...), phương Bắc (như Đức Diệm Kiên Phật, Tối Thắng Âm Phật...), phương Dưới (như Đức Sư Tử Phật, Danh Văn Phật...) và phương Trên (như Đức Phạm Âm Phật, Tú Vương Phật...). Tất cả chư Phật ở sáu phương đều hiện tướng lưỡi rộng dài trùm khắp tam thiên đại thiên thế giới nói lời thành thật khuyên chúng sanh hãy tin nhận bộ kinh “Xưng Tán Bất Khả Tư Nghị Công Đức Nhất Thiết Chư Phật Sở Hộ Niệm” này.',
        'Công đức thọ trì: Bất cứ thiện nam tử, thiện nữ nhân nào nghe kinh này mà thọ trì, hoặc nghe danh hiệu chư Phật được tuyên nói trong kinh, đều được tất cả chư Phật hộ niệm và không bao giờ thối chuyển trên con đường Vô Thượng Chánh Đẳng Chánh Giác. Người nào đã phát nguyện, đang phát nguyện hoặc sẽ phát nguyện vãng sanh về cõi nước Đức Phật A Di Đà thì đều được bất thối chuyển và chắc chắn thành tựu vãng sanh.',
        'Kết thúc pháp hội: Đức Phật Thích Ca Mâu Ni tán thán rằng giữa đời ngũ trược ác thế mà thành tựu đạo quả và nói ra pháp môn khó tin nhưng lợi ích lớn lao này là việc vô cùng hy hữu. Khi Đức Phật nói kinh này xong, ngài Xá-lợi-phất cùng toàn thể chư Tỳ-kheo, Bồ-tát, chư Thiên, Nhân, A-tu-la đều hoan hỷ tin nhận, đảnh lễ Đức Phật rồi lui ra.'
      ],
      mantra: 'Niệm Phật hiệu: “Nam Mô Tây Phương Cực Lạc Thế Giới Đại Từ Đại Bi A Di Đà Phật”'
    },
    {
      num: '03',
      name: 'Phần 3: Chú Vãng Sanh, Tán Phật & Tam Quy Y',
      paragraphs: [
        'Bạt Nhất Thiết Nghiệp Chướng Căn Bổn Đắc Sanh Tịnh Độ Đà La Ni (Chú Vãng Sanh — 3 lần):',
        'Nam mô a di đa bà dạ, đa tha dà đa dạ, đa điệt dạ tha. A di rị đô bà tỳ, a di rị đa tất đam bà tỳ, a di rị đa tỳ ca lan đế, a di rị đa tỳ ca lan đa, dà di nị dà dà na, chỉ đa ca lệ ta bà ha.',
        'Kệ Tán Phật A Di Đà: A Di Đà Phật thân kim sắc, tướng hảo quang minh vô đẳng luân. Bạch hào uyển chuyển ngũ Tu Di, hám mục trừng thanh tứ đại hải. Quang trung hóa Phật vô số ức, hóa Bồ Tát chúng diệc vô biên. Tứ thập bát nguyện độ chúng sanh, cửu phẩm hàm linh đăng bỉ ngạn.',
        'Tam Quy Y: Tự quy y Phật, đương nguyện chúng sanh, thể giải đại đạo, phát vô thượng tâm (1 lạy). Tự quy y Pháp, đương nguyện chúng sanh, thâm nhập kinh tạng, trí huệ như hải (1 lạy). Tự quy y Tăng, đương nguyện chúng sanh, thống lý đại chúng, nhất thiết vô ngại (1 lạy).'
      ],
      mantra: 'Hồi hướng: “Nguyện sanh Tây Phương Tịnh Độ trung, cửu phẩm liên hoa vi phụ mẫu, hoa khai kiến Phật ngộ vô sanh, bất thối Bồ Tát vi bạn lữ.”'
    }
  ]
});

/* ==================== 04. KINH PHỔ MÔN (PHẨM 25 PHÁP HOA) ==================== */
window.registerSutra('pho-mon', {
  num: '04',
  title: 'Kinh Phổ Môn (Phẩm 25 Pháp Hoa)',
  cat: 'bo-tat',
  meta: 'Kinh Diệu Pháp Liên Hoa · Trọn bộ 4 phần xếp dọc',
  chapters: [
    {
      num: '01',
      name: 'Phần 1: Nghi Thức Khai Kinh & Tán Dương Chi',
      paragraphs: [
        'Tán Dương Chi: Dương chi tịnh thủy, biến sái tam thiên, tánh không bát đức lợi nhân thiên, pháp giới quảng tăng diên, diệt tội tiêu khiên, hỏa diệm hóa hồng liên. Nam mô Thanh Lương Địa Bồ Tát Ma Ha Tát (3 lần).',
        'Khai Kinh Kệ: Vô thượng thậm thâm vi diệu pháp, bá thiên vạn kiếp nan tao ngộ. Ngã kim kiến văn đắc thọ trì, nguyện giải Như Lai chân thật nghĩa.',
        'Nam mô Đại Bi Quán Thế Âm Bồ Tát (3 lần).'
      ],
      mantra: 'Nam mô Đại Từ Đại Bi Cứu Khổ Cứu Nạn Quán Thế Âm Bồ Tát'
    },
    {
      num: '02',
      name: 'Phần 2: Duyên Khởi & Mười Bốn Pháp Vô Úy Cứu Khổ',
      paragraphs: [
        'Câu hỏi của Bồ-tát Vô Tận Ý: Bấy giờ ngài Vô Tận Ý Bồ-tát từ chỗ ngồi đứng dậy, trịch áo bày vai phải, chắp tay hướng về Đức Phật bạch rằng: Bạch Thế Tôn, ngài Quán Thế Âm Bồ-tát do nhân duyên gì mà có danh hiệu là Quán Thế Âm?',
        'Ý nghĩa danh hiệu Quán Thế Âm: Đức Phật dạy rằng nếu có vô lượng trăm nghìn muôn ức chúng sanh đang chịu các khổ não, nghe danh hiệu Quán Thế Âm Bồ-tát mà nhất tâm xưng niệm, thì Bồ-tát liền quán xét âm thanh cầu cứu ấy mà khiến cho tất cả đều được giải thoát.',
        'Cứu thoát bảy đại nạn (Lửa, Nước, Gió, Đao gậy, Quỷ dữ, Gông cùm, Oán tặc): Người trì niệm danh hiệu Quán Thế Âm dầu gặp lửa lớn cũng không bị thiêu đốt; gặp nước lớn cuốn trôi liền tìm được chỗ cạn; vượt biển lớn gặp bão tố thổi dạt vào nơi hiểm nguy chỉ cần một người xưng danh hiệu Bồ-tát thì cả thuyền đều thoát nạn; bị kẻ ác hãm hại thì dao gậy tự gãy rời; quỷ Dạ-xoa và La-sát nghe tiếng niệm danh hiệu liền khởi lòng kính sợ không dám làm hại; người bị gông cùm xiềng xích trói buộc liền được tháo gỡ tự do; đoàn thương buôn mang nhiều châu báu đi qua đường hiểm gặp giặc cướp, chỉ cần đồng thanh niệm “Nam mô Quán Thế Âm Bồ-tát” liền được ban tâm vô úy và thoát khỏi hiểm nguy.',
        'Chuyển hóa ba độc (Tham, Sân, Si) & Cầu con hiền trí: Chúng sanh nào nhiều lòng tham dục, thường cung kính niệm Quán Thế Âm Bồ-tát liền được ly dục; người nhiều sân hận thường niệm Bồ-tát liền dứt lòng nóng giận; người nhiều ngu si thường niệm Bồ-tát liền khai mở trí tuệ. Nếu có người cầu con trai hiền đức trí huệ hay cầu con gái đoan trang phước đức, chí thành lễ bái cúng dường Quán Thế Âm Bồ-tát đều được toại nguyện.',
        'Phước đức ngang bằng cúng dường hằng hà sa Bồ-tát: Đức Phật khẳng định công đức một lần lễ bái, xưng niệm danh hiệu Quán Thế Âm Bồ-tát tương đương với công đức trọn đời cúng dường sáu mươi hai ức hằng hà sa số Bồ-tát, phước báu vô lượng vô biên không bao giờ cùng tận.'
      ],
      mantra: 'Niệm danh hiệu: “Nam Mô Quán Thế Âm Bồ Tát”'
    },
    {
      num: '03',
      name: 'Phần 3: Ba Mươi Hai Ứng Thân & Cúng Dường Chuỗi Ngọc',
      paragraphs: [
        'Ba mươi hai ứng thân tùy duyên hóa độ: Ngài Vô Tận Ý Bồ-tát tiếp tục thưa hỏi về phương tiện du hóa của Quán Thế Âm Bồ-tát trong cõi Ta-bà. Đức Phật giải thích rằng tùy theo nhân duyên và căn cơ của từng loài chúng sanh cần thân nào để giác ngộ, Quán Thế Âm Bồ-tát liền thị hiện thân ấy để thuyết pháp: hiện thân Phật, thân Bích-chi Phật, thân Thanh Văn, thân Phạm Vương, thân Đế Thích, thân Tự Tại Thiên, thân Đại Tự Tại Thiên, thân Thiên Đại Tướng Quân, thân Tỳ-sa-môn, thân Tiểu Vương, thân Trưởng Giả, thân Cư Sĩ, thân Tể Quan, thân Bà-la-môn, thân Tỳ-kheo, Tỳ-kheo-ni, Ưu-bà-tắc, Ưu-bà-di, thân phụ nữ các bậc, thân đồng nam, đồng nữ, thân Trời, Rồng, Dạ-xoa, Càn-thát-bà, A-tu-la, Ca-lâu-la, Khẩn-na-la, Ma-hầu-la-già, Nhân và Phi Nhân, cùng thân thần Chấp Kim Cang.',
        'Hạnh Thí Vô Úy: Vì Quán Thế Âm Bồ-tát luôn dùng trí tuệ và lòng từ bi ban tặng sự không sợ hãi cho chúng sanh giữa chốn hiểm nguy nên trong cõi Ta-bà Ngài còn được tôn xưng là bậc Thí Vô Úy.',
        'Cúng dường chuỗi ngọc trân bảo: Cảm niệm công đức lớn lao ấy, ngài Vô Tận Ý Bồ-tát tháo chuỗi ngọc bằng châu báu trên cổ trị giá trăm nghìn lượng vàng dâng cúng Quán Thế Âm Bồ-tát. Ban đầu Bồ-tát từ chối, sau vâng lời khuyên của Đức Phật Thích Ca Mâu Ni để thương xót hàng tứ chúng và trời rồng bát bộ, Bồ-tát nhận chuỗi ngọc rồi chia làm hai phần: một phần dâng cúng Đức Phật Thích Ca Mâu Ni, một phần dâng cúng tháp Đức Phật Đa Bảo.'
      ],
      mantra: 'Chân ngôn Phổ Môn: “Án, đa rị đa rị, đốt đa rị, đốt đốt đa rị ta bà ha.” (3 lần)'
    },
    {
      num: '04',
      name: 'Phần 4: Kệ Tụng Phổ Môn (Trùng Tụng) & Hồi Hướng',
      paragraphs: [
        'Kệ trùng tụng tán thán hạnh nguyện Quán Âm: Ngài Vô Tận Ý Bồ-tát dùng lời kệ thưa hỏi Đức Phật về nhân duyên danh hiệu Quán Thế Âm. Đức Phật đáp bằng bài kệ sâu sắc ca ngợi hạnh nguyện lắng nghe tiếng khổ mười phương của Bồ-tát: Sức oai thần của Quán Âm có thể hóa giải mọi hiểm nguy từ hầm lửa, biển sâu, đỉnh núi Tu-di, gươm đao, gông cùm, bùa chú độc dược cho đến thú dữ và sấm chớp mưa to.',
        'Ánh sáng trí tuệ và lòng từ bi: Quán Thế Âm đầy đủ quán chiếu chân thật, thanh tịnh, trí tuệ rộng lớn, từ bi sâu dày, luôn đáng được ngưỡng mộ chiêm bái. Ánh sáng thanh tịnh không nhơ của Ngài phá tan mọi bóng tối vô minh, chế ngự tai họa gió lửa, soi sáng khắp thế gian.',
        'Lợi ích của pháp hội: Khi Đức Phật thuyết xong Phẩm Quán Thế Âm Bồ-tát Phổ Môn, ngài Trì Địa Bồ-tát bước ra tán thán công đức không thể nghĩ bàn của phẩm kinh này, và trong đại chúng có tám muôn bốn nghìn chúng sanh đều phát tâm Vô Thượng Chánh Đẳng Chánh Giác.'
      ],
      mantra: 'Hồi hướng: “Nguyện đem công đức này, hướng về khắp tất cả, đệ tử và chúng sanh, đều trọn thành Phật đạo.”'
    }
  ]
});

/* ==================== 05. KINH DƯỢC SƯ LƯU LY QUANG NHƯ LAI ==================== */
window.registerSutra('duoc-su', {
  num: '05',
  title: 'Kinh Dược Sư Lưu Ly Quang Như Lai',
  cat: 'bo-tat',
  meta: 'Bổn Nguyện Công Đức Kinh · Trọn bộ 4 phần xếp dọc',
  chapters: [
    {
      num: '01',
      name: 'Phần 1: Duyên Khởi & Mười Hai Đại Nguyện',
      paragraphs: [
        'Duyên khởi tại thành Quảng Nghiêm: Đức Phật Thích Ca Mâu Ni du hóa đến nước Quảng Nghiêm, ngự dưới cây Nhạc Âm cùng tám nghìn vị đại Tỳ-kheo và ba muôn sáu nghìn vị đại Bồ-tát. Ngài Văn-thù-sư-lợi Pháp Vương Tử bạch thỉnh Đức Phật tuyên nói danh hiệu và bổn nguyện công đức của chư Phật để cứu độ chúng sanh trong đời tượng pháp nhiều nghiệp chướng.',
        'Cõi Tịnh Lưu Ly phương Đông: Đức Phật giới thiệu từ cõi này đi về hướng Đông, qua khỏi mười hằng hà sa cõi Phật, có thế giới tên là Tịnh Lưu Ly, Đức Phật giáo chủ hiệu là Dược Sư Lưu Ly Quang Như Lai.',
        'Mười hai đại nguyện thuở hành Bồ-tát đạo: (1) Thân phát hào quang rực rỡ soi sáng vô lượng thế giới, khiến tất cả chúng sanh đều có ba mươi hai tướng tốt như Phật; (2) Thân như lưu ly trong suốt, ánh sáng chiếu phá đêm tối vô minh giúp chúng sanh mở mang trí tuệ làm các việc thiện; (3) Dùng trí tuệ phương tiện vô biên khiến chúng sanh đều có đủ vật dụng sinh sống không thiếu thốn; (4) Khiến kẻ đi đường tà quay về chánh đạo, kẻ tu Nhị thừa hướng về Đại thừa; (5) Khiến vô lượng chúng sanh tu phạm hạnh đều giữ gìn giới luật trọn vẹn không thiếu sót, nếu lỡ phạm giới nghe danh hiệu Phật liền phục hồi thanh tịnh; (6) Khiến chúng sanh thân thể khiếm khuyết, đui điếc câm ngọng hay bệnh tật hiểm nghèo nghe danh hiệu Phật đều được thân tướng đoan chánh, các căn đầy đủ; (7) Cứu giúp người bệnh tật nghèo khổ không thuốc thang, nghe danh hiệu Phật liền tiêu trừ bệnh khổ, thân tâm an lạc, gia quyến sung túc; (8) Chuyển hóa thân nữ nhiều khổ não thành bậc trượng phu đầy đủ tướng tốt; (9) Giải thoát chúng sanh khỏi lưới ma và tà kiến, dắt dẫn tu tập Bồ-tát hạnh; (10) Cứu thoát người bị pháp luật trói buộc, giam cầm khổ sở; (11) Ban cho kẻ đói khát thức ăn uống thượng vị trước rồi sau đó dùng pháp vị đưa đến an vui rốt ráo; (12) Ban cho kẻ nghèo khó thiếu áo mặc có đủ y phục đẹp đẽ, hương hoa và âm nhạc như ý muốn.'
      ],
      mantra: 'Niệm danh hiệu: “Nam Mô Tiêu Tai Diên Thọ Dược Sư Lưu Ly Quang Như Lai”'
    },
    {
      num: '02',
      name: 'Phần 2: Công Đức Cõi Tịnh Lưu Ly & Khuyến Tu Phước Thiện',
      paragraphs: [
        'Trang nghiêm thanh tịnh như Cực Lạc: Đức Phật bảo ngài Văn-thù-sư-lợi rằng cõi Tịnh Lưu Ly của Đức Dược Sư Lưu Ly Quang Như Lai công đức trang nghiêm thanh tịnh hoàn toàn đồng đẳng với thế giới Tây Phương Cực Lạc của Đức Phật A Di Đà. Trong cõi ấy có hai vị đại Bồ-tát đứng đầu chúng hội là Nhật Quang Biến Chiếu Bồ-tát và Nguyệt Quang Biến Chiếu Bồ-tát.',
        'Chuyển hóa tâm tham lam, bỏn xẻn: Đức Phật chỉ rõ những chúng sanh vì tham lam bỏn xẻn, không biết bố thí mà đọa vào đường ngạ quỷ hoặc súc sanh. Nếu đời trước từng được nghe qua danh hiệu Đức Dược Sư Lưu Ly Quang Như Lai, nhờ thiện căn ấy liền sanh tâm nhớ niệm, thoát khỏi đường dữ sanh lại làm người, biết ưa thích bố thí và rộng làm việc lành.',
        'Giữ gìn giới luật và chánh kiến: Những kẻ phá giới, kiêu mạn, phỉ báng chánh pháp hay chia rẽ hòa hợp nếu biết quay đầu xưng niệm danh hiệu Đức Phật Dược Sư và thành tâm sám hối thì nhờ oai lực bổn nguyện của Phật mà chuyển hóa nghiệp chướng, không bị đọa vào ba đường ác.'
      ],
      mantra: 'Nam Mô Nhật Quang Biến Chiếu Bồ Tát · Nam Mô Nguyệt Quang Biến Chiếu Bồ Tát'
    },
    {
      num: '03',
      name: 'Phần 3: Cứu Thoát Bồ Tát & Chín Loại Hoạnh Tử',
      paragraphs: [
        'Cúng dường và thọ trì kinh điển: Đức Phật dạy hàng Tứ chúng nếu muốn cúng dường Đức Dược Sư Như Lai thì nên tạo tôn tượng, giữ gìn giới thanh tịnh, ăn chay sạch sẽ, treo phan lụa, thắp đèn dầu, rải hoa thơm, mở lòng từ bi bình đẳng với muôn loài và đọc tụng kinh điển này thì mọi sở cầu chân chính như sống lâu, giàu có, bình an đều được thành tựu; phụ nữ lúc sanh nở niệm danh hiệu Phật liền mẹ tròn con vuông.',
        'Giải nạn lúc lâm chung: Ngài Cứu Thoát Bồ-tát từ trong đại chúng đứng dậy chỉ dạy phương pháp trợ niệm cho người bệnh nặng sắp lâm chung: quyến thuộc nên vì người bệnh mà giữ gìn tám giới (Bát Quan Trai), cúng dường Tam Bảo, đọc tụng Kinh Dược Sư bốn mươi chín biến, thắp đèn bảy tầng và treo phan ngũ sắc tục mạng, phóng sanh làm phước thì người bệnh có thể qua khỏi hiểm nghèo hoặc được chư Bồ-tát tiếp dẫn vãng sanh tịnh độ.',
        'Tránh chín loại chết oan (Cửu hoạnh tử): Ngài Cứu Thoát Bồ-tát nêu rõ chín trường hợp chết bất đắc kỳ tử cần phòng tránh: (1) Bệnh nhẹ nhưng không gặp thầy thuốc hoặc dùng sai thuốc; (2) Bị phép vua xử tử; (3) Đam mê săn bắn tửu sắc phóng túng khiến tinh khí suy kiệt; (4) Chết vì hỏa hoạn; (5) Chết vì nước cuốn chìm; (6) Bị thú dữ ăn thịt; (7) Rơi xuống vực sâu núi cao; (8) Bị bùa chú, thuốc độc hãm hại; (9) Đói khát cùng cực không có thức ăn uống. Tu tập phước thiện và trì niệm danh hiệu Phật Dược Sư giúp hóa giải các tai ách này.'
      ],
      mantra: 'Nam Mô Dược Sư Hải Hội Phật Bồ Tát (3 lần)'
    },
    {
      num: '04',
      name: 'Phần 4: Mười Hai Dược Xoa Đại Tướng & Chú Dược Sư',
      paragraphs: [
        'Mười hai Dược Xoa Đại Tướng phát nguyện hộ trì: Trong pháp hội có mười hai vị Dược Xoa Đại Tướng gồm Cung-tỳ-la, Phạt-chiết-la, Mê-xí-la, An-để-la, Át-nể-la, San-để-la, Nhân-đạt-la, Ba-di-la, Ma-hổ-la, Chân-đạt-la, Chiêu-đỗ-la và Tỳ-yết-la, mỗi vị có bảy nghìn quyến thuộc, đồng thanh bạch Phật phát nguyện hộ trì những người lưu truyền và trì tụng Kinh Dược Sư, giúp giải trừ mọi bệnh khổ và tai nạn.',
        'Dược Sư Quán Đảnh Chân Ngôn (Chú Dược Sư — trì tụng 7 biến hoặc 21 biến):',
        'Nam mô bạt dà phạt đế, bệ sát xã, lũ rô thích lưu ly, bát lạt bà, hắc ra xà dạ, đát tha yết đa da, a ra hắc đế, tam miệu tam bột đà dạ. Đát điệt tha: Án, bệ sát thệ, bệ sát thệ, bệ sát xã, tam một yết đế ta bà ha.',
        'Kệ Tán Phật Dược Sư: Dược Sư Như Lai lưu ly quang, diễm võng trang nghiêm vô đẳng luân. Vô biên hành nguyện lợi hữu tình, các toại sở cầu giai mãn túc.'
      ],
      mantra: 'Hồi hướng: “Nguyện đem công đức này, hướng về khắp tất cả, đệ tử và chúng sanh, đều trọn thành Phật đạo.”'
    }
  ]
});

/* ==================== 06. NGHI THỨC SÁM HỐI HỒNG DANH ==================== */
window.registerSutra('sam-hoi', {
  num: '06',
  title: 'Nghi Thức Sám Hối Hồng Danh',
  cat: 'nghi-thuc',
  meta: 'Hồng Danh Bửu Sám & Sám Hối Sáu Căn · Trọn bộ 4 phần',
  chapters: [
    {
      num: '01',
      name: 'Phần 1: Nguyện Hương, Tán Phật & Quy Y Tam Bảo',
      paragraphs: [
        'Nguyện Hương: Nguyện đem lòng thành kính, gửi theo đám mây hương, phảng phất khắp mười phương, cúng dường ngôi Tam Bảo. Thề trọn đời giữ đạo, theo tự tánh làm lành, cùng pháp giới chúng sanh, cầu Phật từ gia hộ. Tâm Bồ-đề kiên cố, xa bể khổ nguồn mê, chóng quay về bờ giác. Nam mô Hương Cúng Dường Bồ Tát Ma Ha Tát (3 lần).',
        'Tán Phật: Đại từ đại bi thương chúng sanh, đại hỷ đại xả cứu hàm thức. Tướng tốt sáng rỡ dùng nghiêm thân, chúng con chí tâm quy mạng lễ.',
        'Quy Y Vô Tận Tam Bảo: Nam mô quy y thập phương tận hư không giới nhất thiết chư Phật. Nam mô quy y thập phương tận hư không giới nhất thiết Tôn Pháp. Nam mô quy y thập phương tận hư không giới nhất thiết Hiền Thánh Tăng.',
        'Xưng Dương Mười Danh Hiệu Phật: Nam mô Như Lai, Ứng Cúng, Chánh Biến Tri, Minh Hạnh Túc, Thiện Thệ, Thế Gian Giải, Vô Thượng Sĩ, Điều Ngự Trượng Phu, Thiên Nhân Sư, Phật, Thế Tôn.'
      ],
      mantra: 'Nam mô Cầu Sám Hối Bồ Tát Ma Ha Tát (3 lần)'
    },
    {
      num: '02',
      name: 'Phần 2: Đảnh Lễ Hồng Danh Chư Phật (88 Đức Phật)',
      paragraphs: [
        'Chí tâm đảnh lễ danh hiệu năm mươi ba Đức Phật quá khứ (Kinh Quán Dược Vương Dược Thượng):',
        'Nam mô Phổ Quang Phật. Nam mô Phổ Minh Phật. Nam mô Phổ Tịnh Phật. Nam mô Đa Ma La Bạt Chiên Đàn Hương Phật. Nam mô Chiên Đàn Quang Phật. Nam mô Ma Ni Tràng Phật. Nam mô Hoan Hỷ Tạng Ma Ni Bảo Tích Phật. Nam mô Nhất Thiết Thế Gian Nhạo Kiến Thượng Đại Tinh Tấn Phật. Nam mô Ma Ni Tràng Đăng Quang Phật. Nam mô Huệ Cự Chiếu Phật.',
        'Nam mô Hải Đức Quang Minh Phật. Nam mô Kim Cang Lao Cường Phổ Tán Kim Quang Phật. Nam mô Đại Cường Tinh Tấn Dõng Mãnh Phật. Nam mô Đại Bi Quang Phật. Nam mô Từ Lực Vương Phật. Nam mô Từ Tạng Phật. Nam mô Chiên Đàn Khốt Trang Nghiêm Thắng Phật. Nam mô Hiền Thiện Thủ Phật. Nam mô Thiện Ý Phật. Nam mô Quảng Trang Nghiêm Vương Phật.',
        'Nam mô Kim Hoa Quang Phật. Nam mô Bảo Cái Chiếu Không Tự Tại Lực Vương Phật. Nam mô Hư Không Bảo Hoa Quang Phật. Nam mô Lưu Ly Trang Nghiêm Vương Phật. Nam mô Phổ Hiện Sắc Thân Quang Phật. Nam mô Bất Động Trí Quang Phật. Nam mô Hàng Phục Chúng Ma Vương Phật. Nam mô Tài Quang Minh Phật. Nam mô Trí Huệ Thắng Phật. Nam mô Di Lặc Tiên Quang Phật.',
        'Nam mô Thiện Tịch Nguyệt Âm Diệu Tôn Trí Vương Phật. Nam mô Thế Tịnh Quang Phật. Nam mô Long Chủng Thượng Tôn Vương Phật. Nam mô Nhật Nguyệt Quang Phật. Nam mô Nhật Nguyệt Châu Quang Phật. Nam mô Huệ Tràng Thắng Vương Phật. Nam mô Sư Tử Hấu Tự Tại Lực Vương Phật. Nam mô Diệu Âm Thắng Phật. Nam mô Thường Quang Tràng Phật. Nam mô Quán Thế Đăng Phật.',
        'Nam mô Huệ Oai Đăng Vương Phật. Nam mô Pháp Thắng Vương Phật. Nam mô Tu Di Quang Phật. Nam mô Tu Ma Na Hoa Quang Phật. Nam mô Ưu Đàm Bát La Hoa Thù Thắng Vương Phật. Nam mô Đại Huệ Lực Vương Phật. Nam mô A Súc Tỳ Hoan Hỷ Quang Phật. Nam mô Vô Lượng Âm Thanh Vương Phật. Nam mô Tài Quang Phật. Nam mô Kim Hải Quang Phật. Nam mô Sơn Hải Huệ Tự Tại Thông Vương Phật. Nam mô Đại Thông Quang Phật. Nam mô Nhất Thiết Pháp Tràng Mãn Vương Phật.',
        'Chí tâm đảnh lễ danh hiệu ba mươi lăm Đức Phật sám hối (Kinh Quyết Định Tỳ-ni):',
        'Nam mô Thích Ca Mâu Ni Phật. Nam mô Kim Cang Bất Hoại Phật. Nam mô Bảo Quang Phật. Nam mô Long Tôn Vương Phật. Nam mô Tinh Tấn Quân Phật. Nam mô Tinh Tấn Hỷ Phật. Nam mô Bảo Hỏa Phật. Nam mô Bảo Nguyệt Quang Phật. Nam mô Hiện Vô Ngu Phật. Nam mô Bảo Nguyệt Phật.',
        'Nam mô Vô Cấu Phật. Nam mô Ly Cấu Phật. Nam mô Dõng Thí Phật. Nam mô Thanh Tịnh Phật. Nam mô Thanh Tịnh Thí Phật. Nam mô Ta Lưu Na Phật. Nam mô Thủy Thiên Phật. Nam mô Kiên Đức Phật. Nam mô Chiên Đàn Công Đức Phật. Nam mô Vô Lượng Cúc Quang Phật.',
        'Nam mô Quang Đức Phật. Nam mô Vô Ưu Đức Phật. Nam mô Na La Diên Phật. Nam mô Công Đức Hoa Phật. Nam mô Liên Hoa Quang Du Hý Thần Thông Phật. Nam mô Tài Công Đức Phật. Nam mô Đức Niệm Phật. Nam mô Thiện Danh Xưng Công Đức Phật. Nam mô Hồng Diệm Đế Tràng Vương Phật. Nam mô Thiện Du Bộ Công Đức Phật.',
        'Nam mô Đấu Chiến Thắng Phật. Nam mô Thiện Du Bộ Phật. Nam mô Châu Tráp Trang Nghiêm Công Đức Phật. Nam mô Bảo Hoa Du Bộ Phật. Nam mô Bảo Liên Hoa Thiện Trụ Ta La Thọ Vương Phật. Nam mô Pháp Giới Tạng Thân A Di Đà Phật.'
      ],
      mantra: 'Chí tâm đảnh lễ mười phương chư Phật, chư Đại Bồ Tát Thanh Tịnh Đại Hải Chúng'
    },
    {
      num: '03',
      name: 'Phần 3: Phát Lồ Sám Hối Ba Nghiệp & Sáu Căn',
      paragraphs: [
        'Kệ Sám Hối Ba Nghiệp: Đệ tử từ vô thỉ đến nay, bởi vì tham, sân, si làm gốc, phát ra từ thân, miệng, ý, tạo thành vô lượng tội lỗi. Nay đối trước Tam Bảo, đệ tử thành tâm phát lồ sám hối, nguyện dứt trừ các điều ác, siêng làm các việc lành.',
        'Văn Sám Hối Sáu Căn: Mắt thấy sắc trần sanh tâm đắm nhiễm; tai nghe tiếng hay sanh lòng tham ái; mũi ngửi hương thơm khởi niệm phân biệt; lưỡi nếm vị ngon tạo nghiệp sát sanh; thân xúc chạm mềm mại sanh tâm tham đắm; ý duyên theo pháp trần khởi niệm vọng tưởng. Những tội lỗi ấy hoặc tự mình làm, hoặc xúi người làm, hoặc thấy người làm mà vui theo, nay con đối trước chư Phật xin thành tâm sám hối.',
        'Phát Nguyện Bốn Điều Lớn (Tứ Hoằng Thệ Nguyện): Chúng sanh vô biên thệ nguyện độ; Phiền não vô tận thệ nguyện đoạn; Pháp môn vô lượng thệ nguyện học; Phật đạo vô thượng thệ nguyện thành.'
      ],
      mantra: 'Nam mô Cầu Sám Hối Bồ Tát Ma Ha Tát (3 lần)'
    },
    {
      num: '04',
      name: 'Phần 4: Phục Nguyện, Hồi Hướng & Tam Quy Y',
      paragraphs: [
        'Phục Nguyện: Ngưỡng nguyện mười phương chư Phật, chư Đại Bồ-tát từ bi chứng minh, gia hộ cho đệ tử cùng toàn thể gia quyến thân tâm thường lạc, nghiệp chướng tiêu trừ, phước huệ trang nghiêm, tín tâm kiên cố, tinh tấn tu hành trên con đường giải thoát.',
        'Kệ Hồi Hướng: Nguyện đem công đức này, hướng về khắp tất cả, đệ tử và chúng sanh, đều trọn thành Phật đạo.',
        'Tam Quy Y: Tự quy y Phật, đương nguyện chúng sanh, thể giải đại đạo, phát vô thượng tâm (1 lạy). Tự quy y Pháp, đương nguyện chúng sanh, thâm nhập kinh tạng, trí huệ như hải (1 lạy). Tự quy y Tăng, đương nguyện chúng sanh, thống lý đại chúng, nhất thiết vô ngại (1 lạy).'
      ],
      mantra: 'Hòa Nam Thánh Chúng · Nam Mô A Di Đà Phật'
    }
  ]
});

/* ==================== 07. KINH ĐỊA TẠNG BỒ TÁT BỔN NGUYỆN (13 PHẨM) ==================== */
window.registerSutra('dia-tang', {
  num: '07',
  title: 'Kinh Địa Tạng Bồ Tát Bổn Nguyện',
  cat: 'bo-tat',
  meta: 'Trọn bộ 3 Quyển (13 Phẩm) · Mục lục xếp dọc chuẩn Om Mani',
  chapters: [
    {
      num: '01',
      name: 'Phẩm 1: Thần Thông Trên Cung Trời Đao Lợi',
      paragraphs: [
        'Phật hiện thần thông thuyết pháp báo ân mẫu thân: Thuở ấy, Đức Phật Thích Ca Mâu Ni ngự tại cung trời Đao-lợi để thuyết pháp báo ân Thánh mẫu Ma-da phu nhân. Chư Phật và vô số đại Bồ-tát từ mười phương thế giới đều vân tập về dự hội, đồng thanh tán thán Đức Thích Ca Mâu Ni có thể hiện sức đại trí tuệ thần thông điều phục chúng sanh cang cường trong cõi ngũ trược.',
        'Ngài Văn-thù-sư-lợi bạch hỏi: Khi ngài Văn-thù-sư-lợi thưa hỏi về số lượng chúng hội không thể tính đếm, Đức Phật dạy rằng ngay cả dùng Phật nhãn cũng chưa đếm xiết, bởi tất cả những vị ấy đều là hàng chúng sanh từ vô lượng kiếp đã được ngài Địa Tạng Bồ-tát giáo hóa, cứu thoát khỏi đường ác và đang trên lộ trình thành Phật.',
        'Tiền thân Trưởng giả tử và cô gái Bà-la-môn hiếu thảo: Đức Phật kể hai tiền thân tiêu biểu của ngài Địa Tạng. Một là vị Trưởng giả tử chiêm ngưỡng tướng tốt của Đức Sư Tử Phấn Tấn Cụ Túc Vạn Hạnh Như Lai liền phát đại nguyện độ tận chúng sanh tội khổ trong sáu đường rồi mới thành Phật. Hai là vào thời Đức Giác Hoa Định Tự Tại Vương Như Lai, một thiếu nữ dòng Bà-la-môn có mẹ không tin nhân quả, sau khi mẹ mất liền thành tâm bán nhà sắm hương hoa cúng dường Phật, chí thiết niệm danh hiệu Phật suốt một ngày đêm nên cảm ứng xuống tận biển nghiệp Vô Gián; Quỷ Vương Vô Độc cho biết nhờ công đức hiếu hạnh của cô mà thân mẫu Duyệt Đế Lợi đã được sanh lên cõi trời. Từ đó, Thánh nữ phát đại thệ nguyện đời đời kiếp kiếp cứu độ tất cả chúng sanh mắc tội khổ.'
      ],
      mantra: 'Niệm danh hiệu: “Nam Mô Đại Nguyện Địa Tạng Vương Bồ Tát”'
    },
    {
      num: '02',
      name: 'Phẩm 2: Phân Thân Tập Hội',
      paragraphs: [
        'Vô số phân thân quy tụ về Đao-lợi: Bấy giờ phân thân của ngài Địa Tạng Bồ-tát ở khắp trăm nghìn muôn ức thế giới có địa ngục đều vân tập về cung trời Đao-lợi, cùng với vô lượng chúng sanh đã được Bồ-tát giải thoát khỏi đường dữ, đồng thanh cung kính chiêm ngưỡng Đức Như Lai.',
        'Đức Như Lai xoa đảnh ủy thác: Đức Thế Tôn đưa bàn tay sắc vàng xoa đảnh tất cả phân thân Địa Tạng Bồ-tát, ân cần dặn dò rằng từ nay cho đến khi Đức Phật Di-lặc hạ sanh thành Phật, những chúng sanh còn chìm đắm trong cõi Ta-bà nếu khởi được một niệm thiện dù nhỏ như sợi lông, hạt bụi thì Bồ-tát hãy dùng sức phương tiện độ thoát cho họ đừng bị đọa lạc.',
        'Lời phát nguyện kiên cố của Địa Tạng Bồ-tát: Ngài Địa Tạng Bồ-tát hợp tất cả phân thân thành một hình tướng, rơi lệ bạch Phật ba lần xin Đức Thế Tôn chớ lo lắng cho hàng chúng sanh nghiệp nặng đời sau, nguyện sẽ dùng trăm nghìn phương tiện độ thoát tất cả.'
      ],
      mantra: 'Niệm danh hiệu: “Nam Mô Đại Nguyện Địa Tạng Vương Bồ Tát”'
    },
    {
      num: '03',
      name: 'Phẩm 3: Quán Chúng Sanh Nghiệp Duyên',
      paragraphs: [
        'Thánh mẫu Ma-da thưa hỏi quả báo: Bà Ma-da phu nhân chắp tay bạch hỏi ngài Địa Tạng Bồ-tát về nghiệp duyên của chúng sanh cõi Diêm-phù-đề khi tạo ác thì chiêu cảm quả báo ra sao.',
        'Bốn trọng tội chiêu cảm địa ngục Vô Gián: Ngài Địa Tạng Bồ-tát giải thích rõ những tội nghiệp nặng nề nhất dẫn đến khổ báo lâu dài gồm: bất hiếu với cha mẹ hoặc làm hại đến thân cha mẹ; làm chảy máu thân Phật, hủy báng Tam Bảo, khinh chê kinh điển; xâm phạm tài vật của thường trụ Tăng-già; hoặc giả danh người tu hành nhưng phạm giới phá trai lừa dối người đời.',
        'Đặc điểm khổ đau nơi ngục Vô Gián: Ngài Địa Tạng giải thích năm nghĩa của chữ “Vô Gián” (chịu khổ không gián đoạn từng giây phút; một người cũng đầy ngục mà nhiều người cũng đầy ngục; hình cụ đau đớn không ngừng nghỉ; không phân biệt sang hèn già trẻ hễ tạo ác đều đồng chịu; từ khi vào ngục trải qua muôn kiếp chết đi sống lại liên tục chịu khổ).'
      ],
      mantra: 'Niệm danh hiệu: “Nam Mô Đại Nguyện Địa Tạng Vương Bồ Tát”'
    },
    {
      num: '04',
      name: 'Phẩm 4: Nghiệp Cảm Của Chúng Sanh Diêm Phù Đề',
      paragraphs: [
        'Tiền thân vua nước lân cận & Thánh nữ Quang Mục: Đức Phật kể lại thuở quá khứ có hai vị quốc vương kết bạn đồng tu: một vị nguyện sớm thành Phật để độ chúng sanh (chính là Đức Nhất Thiết Trí Thành Tựu Như Lai), một vị nguyện độ chưa hết chúng sanh khổ đau thì chưa nguyện thành Phật (chính là ngài Địa Tạng Bồ-tát). Lại vào thời Đức Liên Hoa Mục Như Lai, có cô gái tên Quang Mục cúng dường một vị La-hán để cầu siêu cho mẹ; nhờ phước đức ấy và lời phát đại nguyện cứu độ tất cả chúng sanh chịu khổ của Quang Mục, mẹ cô thoát khỏi địa ngục, sanh làm con người tỳ nữ rồi sau giải thoát thành bậc Bồ-tát.',
        'Tứ Thiên Vương thưa hỏi phương tiện giáo hóa: Bốn vị Thiên Vương bạch hỏi vì sao Địa Tạng Bồ-tát đã độ chúng sanh lâu xa như vậy mà vẫn chưa hết. Đức Phật dạy rằng bởi chúng sanh đời sau tập khí nặng nề, vừa thoát khổ lại tạo nghiệp mới nên Bồ-tát phải tùy từng loại nghiệp mà chỉ rõ quả báo: sát sanh bị quả báo yểu mạng; trộm cắp bị nghèo khổ; tà dâm đọa làm loài chim; nói lời thô ác quyến thuộc kình chống; khinh chê Tam Bảo bị quả báo câm ngọng miệng lở; sân hận bị thân hình xấu xí; bỏn xẻn cầu gì cũng không được; săn bắn phóng túng bị kinh hãi mất mạng; bất hiếu bị trời đất tru diệt; đốt phá núi rừng bị cuồng mê.'
      ],
      mantra: 'Niệm danh hiệu: “Nam Mô Đại Nguyện Địa Tạng Vương Bồ Tát”'
    },
    {
      num: '05',
      name: 'Phẩm 5: Danh Hiệu Của Địa Ngục',
      paragraphs: [
        'Ngài Phổ Hiền Bồ-tát thưa hỏi: Trong pháp hội, ngài Phổ Hiền Đại Bồ-tát bạch hỏi ngài Địa Tạng Bồ-tát về tên gọi các chốn địa ngục và các cảnh giới khổ báo do chúng sanh cõi Diêm-phù-đề tạo nghiệp mà chiêu cảm, nhằm giúp người đời sau nghe biết mà sanh lòng sợ hãi, lánh dữ làm lành.',
        'Các chốn địa ngục lớn nhỏ: Ngài Địa Tạng Bồ-tát liệt kê tên gọi các đại địa ngục như Vô Gián, Đại A-tỳ, Tứ Giác, Phi Đao, Hỏa Tiễn, Giáp Sơn, Thông Thương, Thiết Xa, Thiết Sàng, Thiết Ngưu, Thiết Y, Thiên Nhận, Thiết Lư, Dương Đồng, Bảo Trụ, Lưu Hỏa, Canh Thiệt, Tỏa Thủ, Thiêu Cước, Đạm Nhãn, Thiết Hoàn, Tránh Luận, Thiết Phu, Đa Sân... cùng vô số địa ngục nhỏ khác.',
        'Tâm tạo nghiệp cảm cảnh giới: Bồ-tát nhấn mạnh tất cả những cảnh giới khổ đau ấy đều do chính tâm niệm tham lam, sân hận, ngu si và hành vi bất thiện của chúng sanh tự chiêu cảm lấy, không phải do ai khác sắp đặt.'
      ],
      mantra: 'Niệm danh hiệu: “Nam Mô Đại Nguyện Địa Tạng Vương Bồ Tát”'
    },
    {
      num: '06',
      name: 'Phẩm 6: Như Lai Tán Thán',
      paragraphs: [
        'Hào quang tán thán công đức Địa Tạng: Toàn thân Đức Thế Tôn phóng ra luồng ánh sáng lớn chiếu khắp hằng hà sa cõi Phật, tuyên nói công đức cứu độ không thể nghĩ bàn của ngài Địa Tạng Bồ-tát để hàng trời rồng bát bộ lắng nghe và truyền bá.',
        'Phổ Quảng Bồ-tát bạch hỏi công đức chiêm lễ: Ngài Phổ Quảng Bồ-tát đứng dậy thưa hỏi về phước báu của những người biết cung kính, chiêm ngưỡng, vẽ tượng, đắp tượng và xưng niệm danh hiệu Địa Tạng Bồ-tát.',
        'Mười điều lợi ích thiết thực: Đức Phật dạy rằng người nào chí thành lễ bái, cúng dường Địa Tạng Bồ-tát và đọc tụng kinh này sẽ được sanh lên cõi trời hưởng phước, không bao giờ đọa vào ba đường ác; người bệnh nặng nằm liệt giường nếu thành tâm sám hối, tạo phước hồi hướng sẽ tiêu trừ nghiệp chướng mà mau bình phục; người đi đường xa xưng niệm danh hiệu Bồ-tát được quỷ thần hộ vệ bình an; thân nhân đã quá vãng được nhờ phước lực mà siêu sanh cõi lành.'
      ],
      mantra: 'Niệm danh hiệu: “Nam Mô Đại Nguyện Địa Tạng Vương Bồ Tát”'
    },
    {
      num: '07',
      name: 'Phẩm 7: Lợi Ích Kẻ Còn Người Mất',
      paragraphs: [
        'Khuyên người đời tu phước ngay khi còn sống: Ngài Địa Tạng Bồ-tát bạch Phật chỉ rõ chúng sanh cõi Diêm-phù-đề khởi tâm động niệm phần nhiều tạo nghiệp bất thiện, đến khi lâm chung nếu thân quyến lại sát sanh cúng tế hoặc làm điều mê tín thì càng làm tăng thêm tội nặng cho người mất.',
        'Phép trợ niệm và làm phước trong 49 ngày: Bồ-tát chỉ dạy khi trong nhà có người sắp lâm chung, thân quyến nên giữ gìn không khí thanh tịnh, lớn tiếng niệm danh hiệu Phật và Bồ-tát cho người bệnh nghe để thần thức sáng suốt. Trong vòng bốn mươi chín ngày sau khi người thân qua đời, gia đình nên siêng năng tụng kinh, niệm Phật, bố thí, cúng dường Tam Bảo để hồi hướng công đức.',
        'Phần công đức chia bảy: Đức Phật dạy ngài Trưởng giả Đại Biện rằng khi người sống làm các việc phước thiện hồi hướng cho người đã khuất, thì người mất nhận được một phần bảy công đức, còn người đứng ra làm phước nhận trọn sáu phần bảy công đức. Vì vậy, làm phước cầu siêu đem lại lợi ích lớn lao cho cả kẻ còn lẫn người mất.'
      ],
      mantra: 'Chú Diệt Định Nghiệp: “Án bát ra mạt lân đà nĩnh ta bà ha.” (7 lần)'
    },
    {
      num: '08',
      name: 'Phẩm 8: Các Vua Diêm La Khen Ngợi',
      paragraphs: [
        'Diêm La Thiên Tử cùng các Quỷ Vương vân tập: Từ trong núi Thiết Vi có Diêm La Thiên Tử cùng vô số đại Quỷ Vương như Ác Độc, Đa Ác, Đại Tránh, Bạch Hổ, Huyết Hổ, Xích Hổ, Tán Ương, Phi Thân, Điện Quang, Lang Nha, Thiên Nhãn, Đạm Thú, Phụ Thạch, Chủ Hao, Chủ Họa, Chủ Phước, Chủ Thực, Chủ Tài, Chủ Súc, Chủ Cầm, Chủ Thú, Chủ Mị, Chủ Sanh, Chủ Mạng, Chủ Tật, Chủ Hiểm, Tam Mục, Tứ Mục, Ngũ Mục... đồng đến cung trời Đao-lợi đảnh lễ Đức Phật.',
        'Lời thưa hỏi của vua Diêm La: Vua Diêm La bạch hỏi vì sao Địa Tạng Bồ-tát dùng vô số phương tiện cứu độ chúng sanh thoát khỏi đường khổ mà nhiều kẻ vừa thoát ra lại nhanh chóng tạo nghiệp trở lại. Đức Phật giải thích do tập khí vô minh sâu dày của chúng sanh cõi Ta-bà nên Bồ-tát phải kiên nhẫn dìu dắt hết đời này sang đời khác.',
        'Quỷ Vương Chủ Mạng phát nguyện hộ sanh: Vị Quỷ Vương Chủ Mạng bạch Phật phát nguyện mỗi khi trong gia đình nào có người sanh nở hoặc có người lâm chung, nếu gia đình ấy biết giữ gìn thanh tịnh, không sát sanh, siêng niệm danh hiệu Phật và Địa Tạng Bồ-tát thì vị ấy sẽ sai các thần thiện bảo hộ cho mẹ con đều bình an, người lâm chung không bị ác ma quấy nhiễu.'
      ],
      mantra: 'Niệm danh hiệu: “Nam Mô Đại Nguyện Địa Tạng Vương Bồ Tát”'
    },
    {
      num: '09',
      name: 'Phẩm 9: Xưng Danh Hiệu Chư Phật',
      paragraphs: [
        'Công đức niệm một danh hiệu Phật: Ngài Địa Tạng Bồ-tát bạch Phật xin tuyên nói danh hiệu các Đức Phật quá khứ để chúng sanh đời vị lai trong lúc sanh tử chỉ cần nghe qua hoặc xưng niệm một danh hiệu Phật liền được tiêu trừ vô lượng tội chướng.',
        'Các danh hiệu Phật được tuyên nói: Nam mô Vô Biên Thân Như Lai; Nam mô Bảo Tánh Như Lai; Nam mô Ba-đầu-ma Thắng Như Lai; Nam mô Sư Tử Hấu Như Lai; Nam mô Câu-lưu-tôn Phật; Nam mô Tỳ-bà-thi Phật; Nam mô Bảo Thắng Như Lai; Nam mô Bảo Tướng Như Lai; Nam mô Ca-sa-tràng Như Lai; Nam mô Đại Thông Sơn Vương Như Lai; Nam mô Tịnh Nguyệt Phật; Nam mô Sơn Vương Phật; Nam mô Trí Thắng Phật; Nam mô Tịnh Danh Vương Phật; Nam mô Trí Thành Tựu Phật; Nam mô Vô Thượng Phật; Nam mô Diệu Thanh Phật; Nam mô Mãn Nguyệt Phật; Nam mô Nguyệt Diện Phật...',
        'Lợi ích khi niệm danh hiệu chư Phật: Bồ-tát khẳng định bất luận nam nữ nào lúc lâm chung tự mình niệm được một danh hiệu Phật, hoặc được thân nhân niệm giúp cho nghe bên tai, thì các nghiệp chướng nặng nề đều được tiêu giảm và sanh về cõi lành.'
      ],
      mantra: 'Niệm danh hiệu: “Nam Mô Thập Phương Thường Trụ Tam Bảo”'
    },
    {
      num: '10',
      name: 'Phẩm 10: So Sánh Nhân Duyên Công Đức Bố Thí',
      paragraphs: [
        'Câu hỏi của Địa Tạng Bồ-tát về phước bố thí: Ngài Địa Tạng Bồ-tát bạch hỏi Đức Phật vì sao cùng là hành động bố thí trong cõi Diêm-phù-đề mà có người chỉ hưởng phước trong một đời, có người hưởng phước mười đời, lại có người hưởng phước trăm nghìn đời không dứt.',
        'Tâm lượng quyết định công đức: Đức Phật giải thích công đức bố thí lớn hay nhỏ tùy thuộc vào tâm lượng và đối tượng cúng dường. Nếu bố thí cho người nghèo khổ, bệnh tật, cô đơn với lòng từ bi chân thành thì được phước báo rộng lớn nhiều đời; nếu cúng dường Tam Bảo, tôn tạo chùa tháp, ấn tống kinh điển và phát tâm hồi hướng cho tất cả chúng sanh đồng thành Phật đạo thì công đức vô lượng vô biên không thể tính đếm.',
        'Khuyến khích bố thí bình đẳng: Đức Phật khuyên hàng quốc vương, đại thần cho đến thứ dân khi làm việc bố thí hãy giữ tâm bình đẳng, không khinh miệt người nhận và hồi hướng về đạo Vô Thượng Bồ-đề.'
      ],
      mantra: 'Niệm danh hiệu: “Nam Mô Đại Nguyện Địa Tạng Vương Bồ Tát”'
    },
    {
      num: '11',
      name: 'Phẩm 11: Địa Thần Hộ Pháp',
      paragraphs: [
        'Lời phát nguyện của Kiên Lao Địa Thần: Bấy giờ vị Kiên Lao Địa Thần bạch Phật rằng từ xưa đến nay ngài từng chiêm bái vô số đại Bồ-tát nhưng chưa thấy vị nào có thệ nguyện sâu rộng như ngài Địa Tạng Bồ-tát.',
        'Mười điều lợi ích khi thờ phụng Địa Tạng: Kiên Lao Địa Thần phát nguyện ở bất cứ nơi nào có người đặt tôn tượng Địa Tạng Bồ-tát, đốt hương cúng dường, chiêm lễ và đọc tụng kinh điển này, vị thần ấy sẽ dùng thần lực hộ vệ cho mảnh đất ấy được an ổn, cây cối mùa màng tươi tốt, nhà cửa bình yên, người sống thêm phước thọ, người mất được siêu thoát, trí tuệ sáng suốt và mọi việc thiện đều hanh thông.'
      ],
      mantra: 'Niệm danh hiệu: “Nam Mô Đại Nguyện Địa Tạng Vương Bồ Tát”'
    },
    {
      num: '12',
      name: 'Phẩm 12: Thấy Nghe Được Lợi Ích',
      paragraphs: [
        'Đức Phật phóng hào quang tuyên dương công đức: Từ đảnh nhục kế của Đức Thế Tôn phóng ra trăm nghìn muôn ức tia sáng lớn như Đại Viên Mãn Quang Minh Vân, Đại Từ Bi Quang Minh Vân, Đại Trí Tuệ Quang Minh Vân, Đại Bát Nhã Quang Minh Vân, Đại Tam Muội Quang Minh Vân... vang tiếng vi diệu khuyến tấn đại chúng lắng nghe công đức bất khả tư nghị của Địa Tạng Bồ-tát.',
        'Phó chúc cho ngài Quán Thế Âm Bồ-tát: Đức Phật bảo ngài Quán Thế Âm Bồ-tát rằng ngài có nhân duyên sâu dày với chúng sanh cõi Ta-bà, vậy hãy dùng thần lực tuyên truyền rộng rãi Kinh Địa Tạng Bồ Tát Bổn Nguyện.',
        'Hai mươi tám điều lợi ích: Đức Phật dạy bất kỳ thiện nam tử, thiện nữ nhân nào chiêm lễ hình tượng hoặc nghe danh hiệu Địa Tạng Bồ-tát rồi thành tâm cúng dường, tán thán thì ngay trong đời hiện tại sẽ nhận được hai mươi tám điều lợi ích như: được chư Thiên rồng hộ niệm, thiện căn ngày càng tăng trưởng, tụ tập nhân duyên thánh đạo, tâm Bồ-đề không thối chuyển, cơm áo đầy đủ, không mắc bệnh tật dịch lệ, tránh khỏi tai nạn nước lửa đao binh, đi đêm bình an, mộng mị an lành, người thân quá vãng thoát khổ, đời trước có phước nay được tôn trọng, thông minh lanh lợi và rốt ráo thành tựu Phật quả.'
      ],
      mantra: 'Niệm danh hiệu: “Nam Mô Đại Nguyện Địa Tạng Vương Bồ Tát”'
    },
    {
      num: '13',
      name: 'Phẩm 13: Chúc Lụy Nhân Thiên',
      paragraphs: [
        'Đức Như Lai ân cần giao phó: Bấy giờ Đức Thế Tôn duỗi cánh tay sắc vàng xoa đảnh ngài Địa Tạng Bồ-tát lần nữa và dạy rằng: Ta nay đem tất cả chúng sanh trong cõi Ta-bà từ nay cho đến khi Đức Phật Di-lặc xuất thế giao phó cho ông; ông hãy dùng đại từ bi dìu dắt giải thoát cho họ, chớ để bị đọa vào đường ác dù chỉ một ngày một đêm.',
        'Bồ-tát vâng lãnh lời dạy: Ngài Địa Tạng Bồ-tát quỳ gối chắp tay bạch Phật xin vâng trọn lời phó chúc của Đức Thế Tôn, nguyện đem hết sức phương tiện hóa độ chúng sanh đời vị lai.',
        'Ngài Hư Không Tạng thưa hỏi phước báo: Cuối pháp hội, ngài Hư Không Tạng Bồ-tát bạch hỏi về công đức của người nghe kinh này và danh hiệu Địa Tạng Bồ-tát. Đức Phật liền tuyên nói hai mươi tám điều lợi ích cho hàng Trời và Người như được cõi trời hộ trì, tiêu trừ túc nghiệp, thân tâm an vui, gặp thiện tri thức và mau chứng đạo Bồ-đề. Toàn thể đại chúng nghe xong đều vui mừng đảnh lễ mà lui ra.'
      ],
      mantra: 'Hồi hướng: “Nguyện đem công đức này, hướng về khắp tất cả, đệ tử và chúng sanh, đều trọn thành Phật đạo.”'
    }
  ]
});
