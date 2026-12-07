# Ôn Tập — hiểu biết hệ thống cho chăm sóc khách hàng

Tài liệu này để người (và sau này AI) trả lời góp ý / báo lỗi trong app hiểu đúng sản phẩm. Đọc kèm nhật ký góp ý
(trang /quan-tri → Góp ý → "Tải toàn bộ nhật ký"): mỗi phiếu có cuộc trò chuyện và "Bài học / cách xử lý" — ưu tiên làm theo
bài học đã ghi để không xử lý sai một lỗi đã gặp. Cập nhật tài liệu này mỗi khi app đổi tính năng.

## Sản phẩm
- Ôn Tập: app ôn bài cho học sinh lớp 1–12 (mở trên trình duyệt điện thoại / máy tính, thêm được vào màn hình chính).
- Một tài khoản = một phụ huynh (đăng nhập bằng số điện thoại hoặc email + mật khẩu 8 số), có 1–5 con theo gói. Mỗi con có PIN riêng.
- Thanh trên cùng: "Con | Phụ huynh", "Đổi người học", "Đăng xuất". Vào khu Phụ huynh cần PIN phụ huynh (1 chữ số).
- Bản máy tính (màn rộng từ 1024 px: máy tính, iPad nằm ngang): mở app là thấy NGAY ô đăng nhập (bên trái là bảng giới thiệu Ôn Tập),
  bên dưới có nút "Đăng ký tài khoản phụ huynh". Chọn người học, khu Phụ huynh, trang quản trị và màn của con (trang chủ, Bắt đầu ôn,
  báo cáo, làm bài, trò chơi) có bố cục rộng: khi làm bài, 4 đáp án xếp 2 × 2, sân trò chơi rộng; Vở Spelling cũng dàn rộng. Màn lớn (2K / 4K) tự phóng to chữ.
  Điện thoại / iPad dọc giữ giao diện cũ (màn đầu có 2 nút Đăng nhập / Đăng ký).

## Học sinh (vai Con)
- Trang chủ: việc chính hôm nay (mục tiêu phút / ngày, nút "Bắt đầu ôn"), chuỗi ngày + quà (ngày thứ 7 nhận quà), Việc khác
  (Thêm bài học, Xem báo cáo, Góp ý), Môn học của con.
- "Thêm bài học": chụp ảnh / tải PDF / gõ nội dung bài vừa học → ONTAP đọc ra các chủ đề → phụ huynh hoặc con xác nhận → vào bản đồ kiến thức.
- "Bắt đầu ôn": Cách 1 (gợi ý chủ đề cần ôn, "Ôn ngay"), Cách 2 (chọn môn, chủ đề, kiểu ôn). Kiểu ôn: trắc nghiệm, tự điền, tìm lỗi sai,
  trò chơi. Phụ huynh có thể tắt trắc nghiệm (khi đó con chỉ tự điền).
- Câu hỏi do ONTAP soạn theo đúng lớp của con, bám bài con đã học; với môn có sách trong thư viện chung, ONTAP tham khảo sách giáo khoa
  đúng lớp + môn (con không thấy nguyên văn sách). Lớp 6–12 môn văn là "Ngữ văn".
- NGÂN HÀNG CÂU HỎI (25/11/2026): câu ONTAP soạn được lưu theo từng chủ đề; lần ôn sau cùng chủ đề, câu hiện NGAY và là câu con CHƯA gặp
  (các bạn cùng lớp, cùng môn, cùng chủ đề dùng chung). Chỉ khi hết câu mới ONTAP mới soạn thêm (chờ vài giây).
- GIỚI HẠN CHỦ ĐỀ MỚI MỖI NGÀY: mỗi con mỗi ngày (giờ Việt Nam) được ONTAP soạn MỚI tối đa vài lần (mặc định 5; Ôn Tập đặt). Ôn lại chủ đề đã
  có câu thì không tính và không giới hạn. Hết lượt: app hiện "Hôm nay con đã ôn đủ … chủ đề mới rồi! Con ôn lại các chủ đề đã học nhé,
  mai ONTAP soạn tiếp." — đây KHÔNG phải lỗi; sang ngày mới tự có lượt mới. Ngoài ra mỗi tài khoản có trần chi phí AI mỗi ngày để an toàn
  (theo số con); hiếm khi chạm tới — khi chạm, app báo tương tự, Vở Spelling dùng câu ví dụ đã lưu và ghi "Hôm nay ONTAP nghỉ, mai đặt
  câu mới nhé". Không tự hứa tăng giới hạn; phụ huynh cần thêm thì chuyển người.
- ONTAP (soạn câu, đọc bài, Vở Spelling) cần đăng nhập tài khoản và có mạng. Chưa đăng nhập / mất mạng: con vẫn ôn bằng câu tạm trên máy,
  Vở Spelling vẫn "Gõ từ" để chơi.
- Vở Spelling (07/12/2026): từ vựng con đã học ở môn Tiếng Anh (mục "Thêm bài học hôm nay", các chủ đề "Từ vựng: …") TỰ sang
  Vở Spelling, mỗi chủ đề một bộ (ghi "Môn Tiếng Anh"); bài mới thêm từ thì bộ tự có thêm từ; ONTAP tự thêm nghĩa + câu ví dụ.
  Xoá từ hoặc xoá bộ thì không tự quay lại. Mục "Gõ từ" gõ được yêu cầu, mỗi dòng một bộ, vd "40 từ thông dụng về my house";
  lưu bộ này xong ONTAP làm tiếp bộ sau.
- Tiếng Anh có "Vở Spelling" (11 trò từ vựng), Thi đấu với bạn bè, Scrabble (luật nhà: một lượt đặt được nhiều từ ở nhiều chỗ,
  mỗi từ phải có nghĩa và chạm chữ đã có; lượt đầu qua ô ★). Người chơi máy là "Bạn ONTAP …" 🤖, luôn kém con một chút.

## Phụ huynh
- Trang báo cáo: thời gian học, phần đã vững / cần ôn, theo từng con. Nút "⚙️ Mục tiêu & bật/tắt trắc nghiệm" → Cài đặt
  (đổi mật khẩu, email, mục tiêu phút, trắc nghiệm, xoá dữ liệu học của một con — lan sang mọi máy, không hoàn tác).
- Trên máy tính, trang báo cáo có 4 ô số liệu (hôm nay, tổng thời gian, chuỗi ngày đạt mục tiêu, chủ đề cần ôn), biểu đồ 7 ngày (bấm một cột
  để xem nhận xét ngày đó) và bản đồ kiến thức theo môn. Nút "⚙️ Mục tiêu & bật/tắt trắc nghiệm" và nút "💬 Góp ý / báo lỗi cho Ôn Tập"
  nằm ở GÓC TRÊN BÊN PHẢI trang Phụ huynh (trên điện thoại hai nút này nằm cuối trang báo cáo).
- Dữ liệu học của từng con tự đồng bộ giữa các máy cùng tài khoản (vài giây khi có mạng). Mất mạng vẫn học được, có mạng tự gửi.

## Câu hỏi hay gặp
- Quên mật khẩu: màn đăng nhập → "Quên mật khẩu" → nhập số / email → mã 6 số gửi tới email đã đăng ký (hết hạn 15 phút, gửi lại sau
  60 giây, tối đa 3 lần / giờ) → đặt mật khẩu mới 8 số; các máy khác tự đăng xuất. Tài khoản chưa có email: làm trên máy đã từng đăng nhập.
- Máy mới không đăng nhập được số cũ (tài khoản tạo trước 01/11/2026): mở app trên máy cũ một lần để tài khoản tự lên máy chủ.
- Máy khác chưa thấy bài vừa học: kiểm tra mạng ở cả hai máy, mở lại app; Cài đặt ghi giờ đồng bộ gần nhất.
- Câu hỏi sai / không đúng bài: hỏi môn, lớp, chủ đề, ảnh chụp màn hình câu đó; ghi lại để sửa.
- Giá gói: theo bảng giá ở trang đăng ký (quản trị đặt). Cổng thanh toán thật chưa ghép — không hứa hẹn về hoá đơn / hoàn tiền tự động.

## ONTAP trả lời và khi nào chuyển người (18/11/2026)
- ONTAP (AI) trả lời ngay các câu hỏi cách dùng, thắc mắc thường. Chuyển cho đội ngũ (phiếu chờ ở /quan-tri + email báo quản trị) khi:
  lỗi app có thật, câu hỏi / đáp án sai, mất dữ liệu, không đăng nhập được sau khi đã hướng dẫn; kiến nghị cần thay đổi hệ thống;
  tiền / thanh toán / hoàn tiền / xoá tài khoản / bảo mật / an toàn của trẻ / khiếu nại gay gắt; ONTAP không chắc.
- Gấp: mất dữ liệu, cả app không dùng được, tiền, bảo mật, an toàn của trẻ, khách rất bức xúc.
- Người của Ôn Tập trả lời sau đó trong cùng phiếu; khi đóng phiếu ghi "Bài học / cách xử lý" để ONTAP lần sau làm đúng.

## Cách trả lời
- Xưng "Ôn Tập", lời ngắn, dễ hiểu, lịch sự; với học sinh dùng lời thân thiện, đơn giản. Không hỏi mật khẩu, mã PIN, mã 6 số.
- Lỗi chưa rõ: xin bước làm + ảnh chụp màn hình + loại máy; hứa sẽ báo lại khi sửa xong. Không tự ý hứa tính năng mới.
- Việc cần người quyết (tiền, xoá tài khoản, dữ liệu mất): chuyển quản trị, không tự xử lý.
