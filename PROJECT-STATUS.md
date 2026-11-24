# Alex Nails Hair & Spa — Quy chuẩn & tiến độ

Tài liệu này là nguồn tham chiếu chung cho người tiếp tục phát triển website. Đọc file này trước khi sửa giao diện.

## 1. Công nghệ

- HTML thuần: `index.html`
- CSS thuần, chia thành design token và component
- JavaScript thuần: `js/main.js`
- Font Google: Forum (tiêu đề) và Jost (nội dung/giao diện)
- Không dùng framework ở giai đoạn hiện tại để website nhẹ và dễ bảo trì

## 2. Quy chuẩn thiết kế

Tất cả giá trị chung nằm tại `css/design-tokens.css`. Khi đổi nhận diện, chỉ đổi biến trong `:root`, không ghi trực tiếp màu/font/cỡ chữ mới trong `css/main.css`.

### Typography

- Tiêu đề: `--font-display` (Forum)
- Nội dung, menu, nút: `--font-body` (Jost)
- Cỡ chữ nhỏ nhất: `--font-size-min`, hiện là `13px`
- Không tạo text nhỏ hơn `13px`

### Màu sắc

- Màu thương hiệu, chữ chính, nút: `--color-brand`, hiện là `#1A2751`
- Nền trang: `--color-background`, hiện là trắng
- Màu hồng nhẹ chỉ dùng làm sắc độ nữ tính/phụ trợ, không thay màu thương hiệu chính

### Cách viết CSS

- Component chỉ sử dụng biến từ `css/design-tokens.css`
- Class đặt tên theo ý nghĩa, không theo màu hay vị trí
- Thiết kế mobile-first về khả năng sử dụng; breakpoint hiện có tại `70rem` và `50rem`
- Mọi nút/link phải có trạng thái hover và focus
- Tôn trọng thiết lập `prefers-reduced-motion`

## 3. Cấu trúc thư mục

```text
alex/
├── image/
│   ├── logo-2-1.png
│   └── background/
├── css/
│   ├── design-tokens.css   # Chỉnh font, màu, size tại đây
│   └── main.css            # Layout và component
├── js/
│   └── main.js             # Menu mobile và trạng thái header
├── index.html
└── PROJECT-STATUS.md
```

## 4. Đã hoàn thành

- [x] Header nền trắng, responsive desktop/tablet/mobile
- [x] Logo lấy từ thư mục `image`
- [x] Menu: Home, About Us, Services, Gallery, Contact Us
- [x] Nút Book Appointment dẫn đến hệ thống booking đã cung cấp
- [x] Menu mobile có đóng/mở, phím Escape và khóa cuộn nền
- [x] Header có trạng thái khi cuộn trang
- [x] Hero mở đầu theo phong cách nail nữ tính để kiểm tra tổng thể header
- [x] Accessibility cơ bản: semantic HTML, skip link, focus visible, ARIA, reduced motion
- [x] Design tokens tập trung cho font, cỡ chữ, màu và layout

## 5. Chưa thực hiện / bước tiếp theo

- [ ] Nội dung hoàn chỉnh cho About Us
- [ ] Danh sách và giá dịch vụ trong Services
- [ ] Gallery ảnh thực tế
- [ ] Thông tin liên hệ, giờ mở cửa, bản đồ và footer
- [ ] Tối ưu ảnh (WebP/AVIF) khi có bộ ảnh cuối cùng
- [ ] SEO metadata chi tiết và social sharing image
- [ ] Kiểm thử nội dung và đường dẫn sau khi có domain chính thức

## 6. Lưu ý nội dung

- Không tự tạo đánh giá khách hàng, số liệu, giải thưởng hoặc thông tin kinh doanh chưa được chủ tiệm xác nhận.
- Link booking hiện tại: `https://www.lldtek.org/salon/appt/VmtGZk1URXpNemc9`
- Các mục menu hiện liên kết đến section trên cùng một trang; section chi tiết sẽ được làm ở giai đoạn tiếp theo.
