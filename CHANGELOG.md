# Nhật ký thay đổi website

Mọi thay đổi giao diện, nội dung, liên kết và tài nguyên của website Alex Nails Hair & Spa được ghi tại đây. Các cập nhật mới phải được thêm vào đầu mục ngày tương ứng trước khi bàn giao.

## 25/11/2026

### Services

- Thay placeholder `#services` bằng section Services hoàn chỉnh.
- Bổ sung đủ 11 nhóm dịch vụ: Manicure, Pedicure, Full Set & Fill In, Hair Services, Waxing Services, Massage, Eyelash Services, Permanent Makeup, Face Makeup, Skin Care và Prince & Princess Services.
- Sử dụng hình trong `image/services` cho toàn bộ 11 dịch vụ.
- Thiết kế grid 3 cột trên desktop, 2 cột trên tablet/mobile, có overlay navy để tên dịch vụ luôn rõ trên ảnh.
- Bổ sung CTA Book Appointment ở cuối section, sử dụng liên kết booking hiện có.
- Bổ sung design token `--color-image-overlay` cho lớp phủ ảnh dịch vụ.
- Bỏ đường viền tối bao quanh các card Services để hình ảnh liền và nhẹ hơn.
- Loại bỏ nền navy và shadow phía sau card để không còn viền tối ở mép bo góc.
- Đổi background của toàn bộ section Services sang màu hồng blush `--color-surface-blush`.
- Khóa tiêu đề “Prince & Princess Services” thành đúng hai dòng và thêm cỡ chữ responsive riêng để không phát sinh dòng thứ ba.
- Thay ảnh card Pedicure bằng `image/services/Luxurious Signature Pedicure Spa Scene.png`; card Waxing tiếp tục dùng `waxing.jpg`.
- Đổi Services grid thành 4 item mỗi hàng trên desktop; tablet dùng 3 cột và mobile dùng 2 cột. Cỡ tiêu đề card được giảm nhẹ để phù hợp bố cục mới.
- Thêm badge “Limited Time 20% Off” cho Hair Services, Waxing Services, Permanent Makeup, Face Makeup và Skin Care theo ảnh tham chiếu.
- Thêm welcome banner ngay sau Services, dùng `image/bg section/Blush Blossom Silk and Gold Floral Banner.png` làm background.
- Banner gồm tiêu đề “Welcome to Alex Nails Hair & Spa”, một đoạn mô tả, nút Book Appointment và nút gọi `703-888-3677`.
- Bổ sung design token `--color-surface-glass` cho nền kính mờ của nội dung banner.
- Thu gọn welcome banner còn khoảng `50svh` thay vì gần toàn màn hình và giảm padding của section/content.
- Khóa “Alex Nails Hair & Spa” trên một hàng bằng cỡ chữ responsive và `white-space: nowrap`.
- Thêm section Customer Reviews gồm 6 review mẫu do chủ website yêu cầu tự tạo; nội dung phải được thay bằng review đã xác minh trước khi xuất bản.
- Desktop hiển thị review theo grid 3 cột × 2 hàng; mobile chuyển thành slider ngang có scroll snap, hỗ trợ vuốt và phím mũi tên.
- Thêm nút Previous/Next trên mobile, có trạng thái disabled ở đầu/cuối slider và tôn trọng `prefers-reduced-motion`.
- Chuyển desktop reviews thành carousel hiển thị 3 card mỗi lượt và hiển thị nút Previous/Next trên desktop; tablet hiển thị 2 card, mobile hiển thị 1 card.
- Đổi background section Customer Reviews sang màu hồng blush `--color-surface-blush`.
- Thay placeholder Gallery bằng section Gallery hoàn chỉnh, sử dụng toàn bộ 12 ảnh trong `image/gallery`.
- Gallery dùng mosaic 4 cột trên desktop, 3 cột trên tablet và 2 cột trên mobile; ảnh số 1 và 8 được hiển thị nổi bật.
- Thêm lightbox native `<dialog>` khi bấm ảnh, hỗ trợ nút Close, phím Escape và bấm vùng backdrop để đóng.
- Bổ sung design token `--color-dialog-backdrop` cho nền lightbox.
- Chuẩn hóa Gallery thành các ảnh vuông tỷ lệ `1:1`, bỏ kiểu mosaic phóng to ảnh số 1 và 8; desktop hiển thị đồng đều 4 ảnh mỗi hàng.
- Đổi background toàn bộ section Gallery sang màu hồng blush `--color-surface-blush` để đồng bộ với giao diện.
- Thêm nút Previous/Next trong lightbox Gallery bằng icon Chevron Left/Right của Lucide; hỗ trợ chuyển vòng qua 12 ảnh và điều khiển bằng phím mũi tên trái/phải.
- Đổi nút Close dạng chữ trong lightbox thành icon `X` của Lucide, kèm nhãn hỗ trợ trình đọc màn hình.
- Thay placeholder Contact Us bằng section liên hệ hoàn chỉnh gồm địa chỉ `7770F Richmond Hwy Unit F, Alexandria, VA 22306`, số điện thoại, liên kết booking và giờ mở cửa.
- Thêm nút Call/Book Appointment và Google Maps iframe do chủ website cung cấp; bản đồ có tiêu đề hỗ trợ truy cập, lazy loading và bố cục responsive.
- Đổi background toàn bộ section Contact Us sang màu hồng blush `--color-surface-blush`; khối thông tin dùng nền hồng sáng `--color-surface-soft` để giữ độ tương phản.
- Thêm Google Maps, Facebook và Instagram vào section Contact Us, dùng icon nguyên màu từ theSVG và mở liên kết trong tab mới.
- Dùng `image/contact/Elegant Blush Sakura Floral Frame.png` làm background toàn section Contact Us, thêm lớp phủ hồng trong để giữ nội dung rõ ràng và bỏ vòng tròn trang trí cũ.
- Tạo footer hoàn chỉnh với logo, mô tả thương hiệu, điều hướng, địa chỉ, số điện thoại, giờ mở cửa, nút booking và social.
- Dùng `image/footer/Dreamy Navy Blush Botanical Ribbons.png` làm background footer, thêm lớp phủ navy để nội dung trắng luôn rõ và bố cục responsive 4/2/1 cột.
- Thêm credit “Thiết kế TD Transactions · Phát triển Webs4V” cạnh copyright ở footer; trên mobile credit tự xuống dòng để không bị chật.
- Chuyển credit footer sang tiếng Anh: “Designed by TD Transactions · Developed by Webs4V”.
- Gắn liên kết `https://tdtransactionsllc.com/` cho TD Transactions và `https://webs4v.vn/` cho Webs4V trong credit footer; cả hai mở ở tab mới.
- Cập nhật tên đơn vị thiết kế trong footer thành “TD Transactions LLC”; phần “TD Transactions” giữ liên kết website và “LLC” hiển thị liền sau tên.
- Tối ưu giao diện mobile theo hướng mobile app: thêm app bar gọn với nút gọi nhanh và bottom navigation cố định gồm Home, Services, Book, Gallery, Contact.
- Bottom navigation dùng nút Book nổi bật ở giữa, hỗ trợ safe-area trên iPhone và tự cập nhật tab active theo section đang xem.
- Tăng vùng bấm mobile, chuyển CTA hero thành nút full-width, thu gọn padding/card Contact và chừa khoảng footer để thanh điều hướng không che nội dung.
- Dùng ảnh dọc `image/background/Romantic Blossom Garden Manicure.png` làm background Hero riêng cho mobile qua thẻ `<picture>`; desktop tiếp tục dùng ảnh ngang hiện tại.
- Điều chỉnh gradient phủ Hero mobile để giữ ảnh dọc rõ hơn nhưng tiêu đề và CTA vẫn đủ tương phản.
- Thay cơ chế `<picture>` bằng background CSS mobile riêng để ép chắc chắn ảnh dọc hiển thị dưới `800px`; giảm độ sáng lớp phủ để bàn tay và hoa dễ nhận thấy hơn.
- Thêm phiên bản cache `?v=20261125-mobile-hero-2` cho `main.css` và `?v=2` cho ảnh dọc để trình duyệt không tiếp tục dùng tài nguyên cũ.
- Thiết kế lại Hero mobile thành glass card hồng sáng để toàn bộ eyebrow, tiêu đề, mô tả và CTA không còn chìm trên vùng bàn tay của ảnh nền.
- Chuyển nút Reserve Your Moment thành CTA navy nổi bật, nút gọi dùng nền trắng; giảm lớp phủ toàn ảnh để background dọc vẫn rõ và đồng bộ với phong cách mobile app.
- Ẩn vòng tròn trang trí lớn trên Hero mobile, tối ưu cỡ chữ/khoảng cách và tăng cache version của `main.css` lên `mobile-hero-3`.
- Chuyển nền Hero card mobile sang kính mờ thực sự: giảm opacity xuống `0.58`, tăng `backdrop-filter` lên `blur(1.5rem)` kèm `saturate(1.1)` và bổ sung tiền tố Safari.
- Tăng cache version của `main.css` lên `mobile-hero-4` để trình duyệt tải ngay hiệu ứng blur mới.

## 24/11/2026

### Hero

- Chuyển ảnh hero thành background phủ toàn bộ khu vực, có lớp phủ sáng để giữ độ rõ của nội dung.
- Đổi nhãn hero thành “Alex Nails Hair & Spa”.
- Thay ornament nhãn hero thành bố cục đối xứng `line ◇ text ◇ line`.
- Đổi CTA đặt lịch sang dạng nút pill và thêm nút gọi `703-888-3677`.

### About Us

- Tạo section About Us gồm nội dung giới thiệu, giờ mở cửa, số điện thoại và nút booking.
- Dùng ảnh `image/about us/Luxury Spa Pedicure with Pink Petals.png`.
- Bổ sung bảng màu blush và rose trong `css/design-tokens.css`.
- Thiết kế section theo phong cách nữ tính, nền hồng nhẹ, chữ navy và khung giờ nền trắng.
- Ngày 24/11/2026: đổi khung ảnh từ tỷ lệ dọc `5/6` sang tỷ lệ vuông `1/1` và đặt `height: auto` để ảnh không bị kéo dài bởi kích thước nội tại.
- Ngày 24/11/2026: bỏ nét ngang đơn trước “About Us”, thay bằng hai hình thoi nhỏ ở hai bên nhãn.

### Social và tài nguyên ngoài

- Thêm liên kết Google Maps, Facebook và Instagram trong section About Us.
- Dùng SVG màu nguyên bản từ theSVG qua thẻ `<img>`, không áp dụng CSS làm đổi màu.
- Thông tin nguồn, endpoint và hướng dẫn bảo trì được bàn giao trong `EXTERNAL-SVG-ASSETS.md`.

### Quy ước bàn giao

- Mọi chỉnh sửa tiếp theo phải được ghi thêm vào file `CHANGELOG.md` này.
- Tài nguyên ngoài mới phải được ghi thêm vào tài liệu Markdown bàn giao tương ứng.
