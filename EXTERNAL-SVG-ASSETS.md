# Bàn giao tài nguyên SVG bên ngoài

Cập nhật ngày 24/11/2026 cho website Alex Nails Hair & Spa.

## Nguồn và vị trí sử dụng

Các icon social trong section **About Us**, **Contact Us** và **Footer** được tải trực tiếp dưới dạng ảnh SVG từ API của [theSVG](https://thesvg.org/). Website không nhúng JavaScript hoặc package bên ngoài cho các icon này.

| Tài nguyên | Trang nguồn | SVG đang sử dụng | Liên kết đích |
| --- | --- | --- | --- |
| Google Maps | [theSVG – Google Maps](https://thesvg.org/icon/google-maps) | `https://thesvg.org/icons/google-maps/default.svg` | `https://maps.google.com/?cid=1920010730972232752` |
| Facebook | [theSVG – Facebook](https://thesvg.org/icon/facebook) | `https://thesvg.org/icons/facebook/default.svg` | `https://www.facebook.com/alexnailshairspa` |
| Instagram | [theSVG – Instagram](https://thesvg.org/icon/instagram-badge) | `https://thesvg.org/icons/instagram-badge/default.svg` | `https://www.instagram.com/alexnailshairspa/` |

## Cách tích hợp

- Các SVG được dùng qua thẻ `<img>` trong `index.html`, tại nhóm `.about-social__links`.
- Sử dụng biến thể `default.svg` để giữ nguyên màu thương hiệu được khai báo bên trong từng file SVG.
- CSS chỉ điều chỉnh kích thước và bố cục. Không dùng `filter`, `fill`, `stroke`, `opacity` hoặc hiệu ứng làm thay đổi màu icon.
- Mỗi liên kết mở trong tab mới với `rel="noopener noreferrer"`.
- Icon trang trí có `alt=""`; tên nền tảng hiển thị bằng chữ và liên kết có `aria-label` đầy đủ cho trình đọc màn hình.

## Lưu ý bảo trì

- Đây là tài nguyên tải ngoài, vì vậy icon cần kết nối mạng để hiển thị.
- Nếu chuyển sang self-host, tải đúng ba file `default.svg` nêu trên vào thư mục nội bộ và giữ nguyên nội dung màu trong SVG.
- Trước khi đổi icon hoặc biến thể, kiểm tra lại hướng dẫn thương hiệu và thông tin giấy phép trên trang nguồn tương ứng của theSVG.

## Lucide Icons trong Gallery

- Lightbox Gallery sử dụng các icon `ChevronLeft`, `ChevronRight` và `X` từ [Lucide Icons](https://lucide.dev/icons/chevron-left) cho nút Previous/Next/Close.
- Ba icon được nhúng trực tiếp dưới dạng SVG trong `index.html`, không tải JavaScript hoặc SVG từ CDN khi website chạy.
- SVG dùng `currentColor` để kế thừa màu từ nút điều hướng và có `aria-hidden="true"`; tên chức năng được cung cấp qua `aria-label` trên từng nút.

## Lucide Icons cho giao diện mobile

- App bar và bottom navigation mobile sử dụng các icon `Phone`, `House`, `Scissors`, `CalendarCheck`, `Images` và `MapPin` từ [Lucide Icons](https://lucide.dev/icons/).
- Toàn bộ icon được nhúng trực tiếp dưới dạng SVG trong `index.html`, không phụ thuộc JavaScript hoặc CDN khi website chạy.
- Icon dùng `currentColor`, có `aria-hidden="true"`; mỗi chức năng có nhãn chữ hiển thị hoặc `aria-label` rõ ràng.
