# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Người ở trong phòng hoặc chủ căn phòng, theo dõi nhiệt độ và độ ẩm của một phòng qua một cảm biến. Có hai bối cảnh xem quan trọng ngang nhau:

- **Màn hình phòng:** tablet hoặc màn hình đặt trong phòng.
- **Điện thoại:** mở nhanh để xem tình trạng phòng.

## Product Purpose

Room Sense Display hiển thị nhiệt độ và độ ẩm của một phòng. Điều người xem cần biết trước tiên là số đo hiện tại. Diễn biến theo thời gian và giá trị trung bình là thông tin bổ trợ.

## Capabilities and Constraints

- Một phòng, một cảm biến. Không cần danh sách phòng hay chuyển đổi thiết bị.
- Số đo: nhiệt độ (°C) và độ ẩm (%).
- Chức năng của giao diện: tên thiết bị, trạng thái kết nối, thời điểm cập nhật gần nhất, số đo hiện tại, biểu đồ lịch sử cho từng số đo, chọn khoảng thời gian (Live, 1H, 6H, 1D, 1W, 1M), nhiệt độ trung bình 30 ngày gần nhất, giá trị cao nhất và thấp nhất trong khoảng đang xem (chỉ dùng biểu tượng, không dùng chữ), đồng hồ kim.
- Nguồn dữ liệu: REST API của ThingSpeak, channel riêng tư, đọc bằng Read API Key. Key chỉ nằm ở phía server, không đưa xuống trình duyệt. Ứng dụng không ghi dữ liệu vào channel.
- Channel có tên SHT31, field1 là nhiệt độ, field2 là độ ẩm, khoảng 20 giây một bản ghi. Mỗi yêu cầu chỉ đọc tối đa 8.000 bản ghi, kể cả khi lấy trung bình, nên các khoảng dài được tải theo từng ngày.
- ThingSpeak không cung cấp trạng thái kết nối của cảm biến; trạng thái này được suy ra từ thời điểm của số đo gần nhất.
- Giao diện song ngữ Anh và Việt, mặc định tiếng Anh.
- Cài đặt được lên điện thoại và tablet dưới dạng PWA. Service worker chỉ cache file tĩnh, không cache số đo; khi mất mạng, app không mở được trang mới.
- Chỉ giữ các nút có chức năng. Nút thông tin mở bảng chi tiết cảm biến; các nút menu, thông báo, thêm thiết bị và mở rộng đã được bỏ.
- Stack hiện có: Nuxt 4, Vue 3, Tailwind CSS 3, shadcn-vue, ECharts, Pinia.
- Deploy lên Cloudflare Workers bằng `pnpm deploy:cf`. Channel ID và Read API Key là secret của Worker.

### Chưa quyết định

- Ngưỡng nhiệt độ và độ ẩm để cảnh báo chưa được xác định.

## Brand Commitments

- Tên sản phẩm: Room Sense Display.

## Evidence on Hand

- Số đo thật đến từ channel ThingSpeak. Dữ liệu giả của giao diện cũ không phải số đo thật và không được dùng lại.
- Bộ font Test Tiempos trong `app/assets/fonts/TestTiempos/` có giấy phép "Free for Personal Use", không phải giấy phép thương mại.
- Không có lời chứng thực, số liệu người dùng hay logo. Không được tự tạo.

## Product Principles

- Số đo hiện tại luôn là thông tin được đọc trước tiên, trên cả màn hình phòng và điện thoại.
- Phân biệt rõ số đo mới với số đo cũ hoặc trạng thái mất kết nối; không hiển thị dữ liệu cũ như dữ liệu hiện tại.
- Giao diện chỉ phục vụ một phòng; không thêm cấu trúc dành cho nhiều thiết bị.
