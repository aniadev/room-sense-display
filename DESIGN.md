---
name: Room Sense Display
description: Nhiệt độ và độ ẩm của một phòng, hiển thị thành một bức tranh phong cảnh in lụa có bản ngày và bản đêm.
colors:
  sky: "hsl(194 58% 84%)"
  ridge: "hsl(6 79% 60%)"
  foothill: "hsl(353 54% 50%)"
  water: "hsl(224 66% 36%)"
  sun: "hsl(47 100% 62%)"
  marker: "hsl(6 79% 60%)"
  ink: "hsl(222 48% 16%)"
  on-water: "hsl(0 0% 100%)"
  primary-foreground: "hsl(195 60% 94%)"
  card: "hsl(195 60% 94%)"
  muted: "hsl(194 45% 88%)"
  muted-foreground: "hsl(222 30% 32%)"
  accent: "hsl(194 45% 76%)"
  sky-night: "hsl(229 50% 17%)"
  ridge-night: "hsl(350 45% 38%)"
  foothill-night: "hsl(344 47% 25%)"
  water-night: "hsl(226 62% 24%)"
  sun-night: "hsl(45 62% 82%)"
  marker-night: "hsl(12 84% 68%)"
  ink-night: "hsl(44 60% 91%)"
  on-water-night: "hsl(44 60% 91%)"
  primary-foreground-night: "hsl(229 50% 17%)"
  card-night: "hsl(229 42% 23%)"
  muted-night: "hsl(229 36% 28%)"
  muted-foreground-night: "hsl(226 36% 78%)"
  accent-night: "hsl(229 34% 32%)"
typography:
  display:
    fontFamily: "'Bricolage Grotesque', system-ui, sans-serif"
    fontSize: "min(20.5vw, 32svh)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "'Bricolage Grotesque', system-ui, sans-serif"
    fontSize: "min(11vw, 14svh)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'Bricolage Grotesque', system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.25
  measure:
    fontFamily: "'Bricolage Grotesque', system-ui, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "'Bricolage Grotesque', system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 2svh, 1.625rem)"
    fontWeight: 400
    lineHeight: 1.5
  control:
    fontFamily: "'Bricolage Grotesque', system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
  axis:
    fontFamily: "'Bricolage Grotesque', system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1.9svh, 1.5rem)"
    fontWeight: 400
    lineHeight: "1.5rem"
  scale:
    fontFamily: "'Bricolage Grotesque', system-ui, sans-serif"
    fontSize: "clamp(0.875rem, 1.7svh, 1.25rem)"
    fontWeight: 600
    lineHeight: 1.25
rounded:
  scale: "0.375rem"
  focus: "12px"
  pill: "999px"
spacing:
  gutter: "clamp(1.25rem, 3.4vw, 3rem)"
  facts-row: "0.25rem"
  facts-column: "1.5rem"
  panel: "2rem"
components:
  range-pill:
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.pill}"
    padding: "0 0.875rem"
    height: "44px"
  range-pill-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sky}"
  range-pill-on-water:
    textColor: "{colors.on-water}"
  range-pill-on-water-selected:
    backgroundColor: "{colors.on-water}"
    textColor: "{colors.water}"
  solid-button:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.control}"
    rounded: "{rounded.pill}"
    padding: "0 1.5rem"
    height: "3rem"
  icon-button:
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    size: "2.75rem"
  choice:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "48px"
  choice-hover:
    backgroundColor: "{colors.accent}"
  choice-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.primary-foreground}"
  scrub-label:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "1.25rem"
    padding: "0.625rem 1rem 0.75rem"
  scale-temperature:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.ink}"
    typography: "{typography.scale}"
    rounded: "{rounded.scale}"
    padding: "0.0625rem 0.3125rem"
  scale-humidity:
    backgroundColor: "{colors.water}"
    textColor: "{colors.on-water}"
    typography: "{typography.scale}"
    rounded: "{rounded.scale}"
    padding: "0.0625rem 0.3125rem"
  details-panel:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    padding: "{spacing.panel}"
    width: "min(26rem, 100vw)"
---

# Design System: Room Sense Display

## Overview

**Creative North Star: "The Landscape Print"**

Một ngày của căn phòng là một bức tranh phong cảnh in lụa treo trên tường: nhiệt độ là dãy núi, độ ẩm là mặt nước phía trước, mặt trời đứng ở số đo mới nhất. Bức tranh chiếm toàn bộ màn hình và chính là biểu đồ, không phải hình trang trí đặt sau biểu đồ. Chữ được đặt thẳng lên nền trời và mặt nước.

Các lớp màu phẳng, mép sắc, không có chuyển sắc hay bóng đổ. Số đo hiện tại lớn hơn hẳn mọi thành phần khác để đọc được từ vài mét; trung bình, cao nhất, thấp nhất và lịch sử đứng sau về kích thước. Bức tranh có bản ngày cho phòng sáng và bản đêm cho phòng tối, cùng bố cục và cùng vai trò màu.

Hệ thống này từ chối hai khuôn mẫu quen thuộc: dashboard nền tối với đồng hồ kim, và layout gồm hai thẻ số liệu đi kèm hai biểu đồ.

**Key Characteristics:**

- Cảnh tràn toàn màn hình; không có thẻ (card) trên màn hình chính.
- Sáu vai trò màu của cảnh, hai bản ngày và đêm.
- Một họ chữ duy nhất là Bricolage Grotesque, chữ số có độ rộng đều.
- Mỗi số đo có dải riêng, đường lưới riêng và nhãn trục riêng.
- Hình vẽ thể hiện cả tình trạng dữ liệu: số đo cũ, khoảng không có số đo, thời điểm đang xem.

## Colors

Bảng màu in lụa ít màu, độ bão hoà cao: nền trời nhạt, núi san hô, nước xanh đậm và một mặt trời vàng. Giá trị gốc nằm trong `app/assets/css/tailwind.css` dưới dạng kênh HSL. Giá trị `:root` là bản ngày, `.dark` là bản đêm; hậu tố `-night` chỉ dùng trong tài liệu này, trong code hai bản có cùng tên biến.

### Primary

- **Coral Ridge** (`ridge`, ngày hsl(6 79% 60%), đêm hsl(350 45% 38%)): lớp nhiệt độ.
- **Foothill** (`foothill`, ngày hsl(353 54% 50%), đêm hsl(344 47% 25%)): mảng tô bóng ở phần thấp của dãy núi, không mang dữ liệu riêng.

### Secondary

- **Ultramarine Water** (`water`, ngày hsl(224 66% 36%), đêm hsl(226 62% 24%)): lớp độ ẩm, đồng thời là nền cho cụm độ ẩm và trục thời gian.
- **On Water** (`on-water`, ngày hsl(0 0% 100%), đêm hsl(44 60% 91%)): chữ, đường lưới và nút nằm trên mặt nước.

### Tertiary

- **Sun** (`sun`, ngày hsl(47 100% 62%), đêm hsl(45 62% 82%)): mặt trời trong cảnh; ngoài ra chỉ dùng làm nền cho đoạn chữ được bôi chọn.

### Neutral

- **Pale Sky** (`sky`, ngày hsl(194 58% 84%), đêm hsl(229 50% 17%)): nền trang, và màu lộ ra ở khoảng không có số đo.
- **Marker** (`marker`, ngày bằng `ridge`, đêm hsl(12 84% 68%)): điểm nhấn nhỏ trên nền trời, gồm kim giây và chấm của biểu tượng cao nhất/thấp nhất.
- **Navy Ink** (`ink`, ngày hsl(222 48% 16%), đêm hsl(44 60% 91%)): chữ trên nền trời, nút đang chọn, vòng focus. Ở bản đêm, mực chuyển sang màu kem.
- **Panel** (`card`, ngày hsl(195 60% 94%), đêm hsl(229 42% 23%)): nền bảng chi tiết cảm biến.
- **Panel Control** (`muted` và `accent`): nền lựa chọn trong bảng chi tiết ở trạng thái thường và hover.
- **Panel Label** (`muted-foreground`): nhãn phụ trong bảng chi tiết.
- **On Ink** (`primary-foreground`): chữ trên các bề mặt tô màu mực.

Các token shadcn (`--background`, `--primary`, `--ring`, `--chart-1` đến `--chart-5`...) được suy ra từ bộ màu của cảnh hoặc chỉnh cùng tông. Khi cần đổi màu, đổi màu của cảnh trước.

### Named Rules

**The Two Editions Rule.** Bản ngày và bản đêm dùng chung một bộ màu của cảnh: cùng tên, cùng vai trò, chỉ khác giá trị. Component gọi tên màu (`fill-ridge`, `hsl(var(--ink))`) và không viết nhánh riêng cho bản đêm.

**The Meaning Before Decoration Rule.** San hô nghĩa là nhiệt độ, xanh nước nghĩa là độ ẩm, vàng nghĩa là thời điểm đang được chỉ tới. Không dùng các màu này cho nút hoặc trạng thái không liên quan.

## Typography

**Display Font:** Bricolage Grotesque (dự phòng system-ui, sans-serif)
**Body Font:** Bricolage Grotesque

Một họ chữ biến thiên, được lưu trong dự án với dải độ đậm 400 đến 800 và có tập ký tự tiếng Việt riêng. Nét đậm của nó vẫn rõ hình khi số cao gần một phần ba màn hình. Toàn màn hình dùng `font-variant-numeric: tabular-nums` để chữ số giữ nguyên độ rộng khi giá trị thay đổi.

### Hierarchy

- **Display** (700, min(20.5vw, 32svh), 0.95): nhiệt độ hiện tại. Ở màn hình dọc là min(39vw × `--fit`, 27svh), trên điện thoại nhỏ là min(34vw × `--fit`, 22svh). Trên điện thoại xoay ngang là 25svh để dải núi đủ chỗ cho thang đo. Ký hiệu °C bằng 0.34em và được đẩy lên cao; `--fit` chỉ có tác dụng ở màn hình dọc, thu nhỏ số khi chuỗi dài hơn 4 ký tự, ví dụ "-10.9".
- **Headline** (700, min(11vw, 14svh), 0.95): độ ẩm hiện tại, ký hiệu % bằng 0.5em. Ở màn hình dọc là min(24vw, 13svh).
- **Title** (700, 1.75rem, 1.25): tên phòng. Tiêu đề thông báo lỗi dùng cùng độ đậm ở cỡ 1.875rem, từ 640px là 3rem; tiêu đề bảng chi tiết là 1.5rem.
- **Measure** (600, 1.625rem, 1.2): tên số đo "Temperature" và "Humidity".
- **Body** (400, clamp(1.125rem, 2svh, 1.625rem), 1.5): trung bình, cao nhất, thấp nhất. Giá trị đi kèm dùng 700 và 1.15em; riêng trung bình 30 ngày là clamp(2.5rem, 4.6svh, 3.75rem). Ở màn hình dọc cụm này về 1rem và trung bình về 1.75rem; từ 600px là 1.1875rem và clamp(2.75rem, 6vw, 3.75rem), vì tablet dọc cũng được đọc từ xa.
- **Control** (600, 1.125rem): nút. Trong thẻ khi kéo xem lại, giờ dùng 400, 1.125rem; hai số đo dùng 700, clamp(1.75rem, 3.6svh, 2.5rem).
- **Axis** (400, clamp(1.0625rem, 1.9svh, 1.5rem)): mốc thời gian; "Now" dùng 600.
- **Scale** (600, clamp(0.875rem, 1.7svh, 1.25rem), 1.25): nhãn trục giá trị.

### Named Rules

**The Across The Room Rule.** Nhiệt độ hiện tại là chữ lớn nhất màn hình, độ ẩm hiện tại đứng thứ hai. Kích thước hai số này tính theo viewport, không theo thang rem cố định.

**The Local Number Rule.** Số, giờ và ngày đi qua `useCopy()` để theo định dạng ngôn ngữ đang chọn (30.0 ở tiếng Anh, 30,0 ở tiếng Việt). Không tự ghép chuỗi định dạng trong component.

## Layout

Một màn hình cao tối thiểu 100svh, dựng bằng CSS grid với các vùng có tên. Thứ tự từ trên xuống: thanh trạng thái, nhiệt độ, dải núi, dải mặt nước, độ ẩm, trục thời gian. Hai dải núi và nước tràn ra hết chiều rộng; phần chữ giữ lề `gutter` clamp(1.25rem, 3.4vw, 3rem), hoặc safe area nếu lớn hơn.

`RoomScene` không tự quyết định vị trí. `index.vue` đo hai vùng grid `ridge-band` và `surface-band` rồi truyền xuống qua prop `bands`, nhờ đó hình vẽ khớp với chữ ở mọi kích thước. Khi đổi bố cục, đổi grid và để cảnh tự vẽ theo.

Theo chiều ngang, vùng vẽ dữ liệu không chiếm hết chiều rộng. Bên trái dành một cột cho nhãn trục, rộng theo cỡ chữ của nhãn và không quá một phần tư màn hình; bên phải "Now" cách mép 1.4 lần bán kính mặt trời để mặt trời hiện trọn vẹn. Ở hai phần ngoài vùng vẽ, núi và nước kéo phẳng ra tới mép, nên không có số đo nào bị nhãn trục che.

- **Mặc định:** nhiệt độ bên trái, đồng hồ kim rồi đến cụm trung bình và cao/thấp bên phải, nút chọn khoảng thời gian ở góc trên bên phải.
- **Màn hình dọc đến 1023px:** số nhiệt độ rộng hơn, các giá trị phụ chuyển xuống dưới số. Nút chọn khoảng thời gian chuyển xuống đáy, trên mặt nước, trong tầm ngón cái. Hướng thiết kế ban đầu chỉ nêu điện thoại; bản đã dựng áp dụng cho cả tablet dọc.
- **Tablet dọc** (600 đến 1023px): các giá trị phụ và trung bình 30 ngày lớn hơn so với điện thoại, các cột của cụm nhiệt độ cách nhau 2.5rem.
- **Màn hình dọc:** đồng hồ nằm ở cuối hàng giá trị phụ, bên phải, rộng clamp(3.75rem, 17vw, 9rem). Đến 379px, khoảng cách và cỡ chữ của các giá trị phụ giảm thêm.
- **Điện thoại nhỏ, dọc** (rộng đến 520px, cao đến 740px): các dải và khoảng cách dọc được thu gọn.
- **Điện thoại nằm ngang** (cao đến 520px): giữ bố cục ngang, thu nhỏ chữ và các dải.

Khoảng cách theo nội dung, không theo một thang cố định: cụm giá trị phụ dùng 0.25rem giữa các hàng và 1.5rem giữa các cột; bảng chi tiết dùng 2rem giữa các nhóm.

## Elevation & Depth

Không dùng bóng đổ. Chiều sâu đến từ thứ tự chồng các lớp phẳng: nền trời, mặt trời, dãy núi, đường lưới nhiệt độ, chân núi, mặt nước, đường lưới độ ẩm. Mặt trời nằm sau núi, nên khi hạ xuống nó bị núi và nước che khuất. Bảng chi tiết tách khỏi cảnh bằng nền `card` và lớp phủ màu mực hsl(222 48% 10% / 0.5).

### Named Rules

**The Flat Ink Rule.** Mỗi bề mặt là một màu phẳng với mép sắc. Không thêm bóng đổ, chuyển sắc, hiệu ứng mờ hay viền phát sáng để tạo chiều sâu.

## Shapes

Đường viền dãy núi và mặt nước là đường cong đơn điệu từng đoạn: đường vẽ không vượt lên trên hoặc xuống dưới các số đo mà nó nối. Nơi dữ liệu bị ngắt, mép cắt thẳng đứng. Mặt trời là hình tròn, bán kính bằng 4% chiều rộng và nằm trong khoảng 22 đến 46px, nhưng không quá 22% chiều cao dải núi (tối thiểu 14px).

Nút và lựa chọn bo tròn hoàn toàn (999px). Thẻ khi kéo xem lại bo 1.25rem. Nhãn trục bo nhẹ (0.375rem). Vòng focus của vùng kéo bo 12px. Bảng chi tiết góc vuông, sát mép phải màn hình. Đường lưới dày 1px, mờ: mực ở 10% trên núi và trời, `on-water` ở 13% trên nước. `--radius` (1rem) chỉ phục vụ shadcn.

## Components

### Room Scene

Thành phần đặc trưng của hệ thống: cảnh SVG vừa là nền vừa là biểu đồ (`app/components/room/RoomScene.vue`, phần tính toán trong `app/utils/scene.ts`).

- **Dãy núi và mặt nước:** nhiệt độ và độ ẩm được vẽ trong hai dải khác nhau, mỗi dải có miền giá trị riêng. Miền giá trị làm tròn ra số nguyên, tối thiểu 3°C và 10%, nên một phòng ổn định hiện thành đường thoải.
- **Chân núi:** một hình rộng, trơn, lấy trung bình độ cao dãy núi trong khoảng 9% chiều rộng về mỗi phía rồi hạ xuống nửa khoảng cách tới đáy dải nước. Nó luôn thấp hơn đường núi ít nhất 10px, trừ khi đã chạm đáy, và không lặp lại chi tiết của đường núi. Chân núi phủ lên đường lưới nhiệt độ nên không mang đường lưới nào của nhiệt độ; chỉ đường lưới độ ẩm đi qua phía trên. Đây là mảng tô bóng, không phải chuỗi dữ liệu thứ hai.
- **Cao nhất và thấp nhất:** chỉ hiện biểu tượng và giá trị. Biểu tượng là một đoạn đường cong của biểu đồ với một chấm: ở đỉnh là cao nhất, ở đáy là thấp nhất. Chấm dùng `marker` trên nền trời và `sun` trên mặt nước. Tên và thời điểm dành cho trình đọc màn hình.
- **Đồng hồ kim:** mặt tròn phẳng màu `card`, 12 vạch, kim giờ và kim phút màu mực, kim giây màu `marker` nhảy từng giây. Giờ lấy theo múi giờ của thiết bị và được chỉnh theo đồng hồ server.
- **Đường lưới và nhãn trục:** nằm ngang, theo giá trị tròn, cách nhau tối thiểu khoảng 26px (20px khi màn hình thấp hơn 520px). Nhãn nằm ở lề trái, mỗi nhãn có nền đúng màu dải của nó: `sky` cho nhiệt độ, `water` cho độ ẩm. Đường lưới dọc trùng mốc thời gian. Khi nhãn nhiệt độ nằm cách nhãn độ ẩm cao nhất chưa đến 24px, đường lưới nhiệt độ đó được bỏ cùng với nhãn.
- **Mặt trời:** khi số đo còn mới, mặt trời đứng ở số đo mới nhất, độ cao lấy theo đường núi tại đúng hoành độ của nó và phần dưới khuất sau núi. Khi người xem kéo, nó theo tới thời điểm được chọn. Khi số đo đã cũ, nó lặn xuống sau mặt nước; kéo xem lại vẫn đưa nó lên.
- **Khoảng không có số đo:** lớp của số đo bị thiếu được cắt bỏ theo mép thẳng đứng; cảm biến ngừng gửi thì cả núi và nước cùng bị cắt, để lộ nền trời. Khi thiếu cả hai số đo và khoảng trống rộng hơn 96px, cảnh ghi "No readings" / "Không có số đo".
- **Chưa có dữ liệu để hiển thị:** núi và nước nằm phẳng, không có mặt trời, lời giải thích đặt trên nền trời.

### Scrubbing

Kéo xem lại trực tiếp trên cảnh, không có thanh trượt riêng.

- Chuột: di chuyển để chọn, rời vùng cảnh thì trở về hiện tại. Cảm ứng: kéo ngang để chọn, nhãn còn hiện 4 giây sau khi nhấc tay; kéo dọc vẫn cuộn trang.
- Bàn phím: vùng cảnh có `role="slider"`; phím mũi tên, Page Up/Down, Home/End để di chuyển, Esc để thoát.
- Một đường dọc 2px nối hai điểm tròn trên núi và trên nước. Thẻ nền `card` có hai tầng: giờ kèm biểu tượng đồng hồ, dưới đó là nhiệt độ và độ ẩm cỡ lớn, mỗi số đi sau biểu tượng nhiệt kế (nền `ridge`) hoặc giọt nước (nền `water`). Thẻ được giữ trong màn hình.

### Readings

- Số đo còn mới hiện ở độ đậm đầy đủ. Số đo cũ giảm còn opacity 0.6, đồng thời biểu tượng và chữ trạng thái đổi, dòng cập nhật ghi rõ số đo gần nhất cách đây bao lâu.
- Chưa có giá trị thì hiện `--`, không hiện 0.

### Range Pills

Một hàng sáu nút chọn khoảng thời gian, nền trong suốt cho tới khi được chọn.

- **Kích thước:** cao tối thiểu 44px, rộng tối thiểu 3.25rem (44px ở màn hình dọc).
- **Trạng thái:** đang chọn thì tô kín mực, chữ lấy màu nền phía sau. Hover phủ 14% và khi nhấn phủ 24% màu mực. Focus có viền 3px cách mép 2px.
- **Trên mặt nước:** hai biến `--pill-ink` và `--pill-ground` đổi bộ màu sang `on-water` và `water`.

### Buttons

- **Solid button:** nền mực, chữ `primary-foreground`, cao tối thiểu 3rem. Dùng cho hành động chính duy nhất khi có lỗi ("Try again"). Hover còn 85%, nhấn còn 75% độ đậm nền.
- **Icon button:** vùng bấm 44px, biểu tượng nét Lucide 24px, nền trong suốt; hover phủ 15%, nhấn phủ 25%. Luôn có `aria-label`.
- **Nút trong thông báo lịch sử:** chữ gạch chân ngay trong câu, không có nền.

### Details Panel

`<dialog>` gốc của trình duyệt, trượt từ mép phải, rộng min(26rem, 100vw). Chứa thông tin cảm biến, lựa chọn bản ngày/đêm và ngôn ngữ. Các lựa chọn là radio có nhãn bo tròn cao 48px: nền `muted`, hover `accent`, đang chọn tô mực. Bấm ra ngoài hoặc nhấn Esc để đóng.

### Motion

Chuyển động chỉ dùng để thể hiện thay đổi trạng thái. Núi và nước biến đổi trong 600ms khi đổi dữ liệu, mặt trời di chuyển trong 180ms, bảng chi tiết trượt vào trong 220ms; cả ba dùng cubic-bezier(0.16, 1, 0.3, 1) và tắt khi người dùng bật giảm chuyển động.

### Ngoài phạm vi màn hình

Các component shadcn trong `app/components/ui` có từ trước và không được màn hình này dùng. Chúng chỉ nhận token màu và `--radius`, nên hình thức của chúng không phải chuẩn tham chiếu cho màn hình mới.

Hai phần còn lại trong repo không thuộc hệ thống: font Test Tiempos (giấy phép cho mục đích cá nhân, không được màn hình này dùng) và các style `.prose`, `.code-group`, `.api-method`, `.interactive-example` dành cho trang tài liệu trong `tailwind.css`.

## Do's and Don'ts

### Do:

- **Do** giữ nhiệt độ hiện tại là chữ lớn nhất màn hình ở mọi kích thước.
- **Do** thể hiện số đo cũ bằng nhiều dấu hiệu cùng lúc: opacity 0.6, mặt trời lặn, biểu tượng, chữ trạng thái và thời gian.
- **Do** cho mỗi số đo một dải riêng với đường lưới và nhãn trục riêng.
- **Do** cắt bỏ khoảng không có số đo và ghi nhãn khi đủ chỗ.
- **Do** dùng tên màu của cảnh để cả bản ngày và bản đêm cùng đúng.
- **Do** giữ vùng bấm tối thiểu 44px và viền focus 3px.
- **Do** kiểm tra bố cục với cả tiếng Anh và tiếng Việt, vì nhãn tiếng Việt thường dài hơn.

### Don't:

- **Don't** nối hai đầu của một khoảng không có số đo, dù bằng đường thẳng hay nét đứt.
- **Don't** gán dữ liệu hay đường lưới nhiệt độ cho chân núi, hoặc để nó lặp lại chi tiết của đường núi như một chuỗi số đo thứ hai.
- **Don't** vẽ số đo dưới cột nhãn trục.
- **Don't** để mặt trời đứng ở "Now" khi số đo gần nhất đã cũ.
- **Don't** đặt nhiệt độ và độ ẩm chung một trục giá trị.
- **Don't** thêm bóng đổ, chuyển sắc hoặc thẻ lên màn hình chính.
- **Don't** thêm nút chưa có chức năng.
- **Don't** dùng font Test Tiempos hoặc các style `.prose` cho giao diện này.
