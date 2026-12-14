# Room Sense Display

Màn hình hiển thị nhiệt độ và độ ẩm của một phòng, đọc từ channel ThingSpeak. Stack: Nuxt 4, deploy lên Cloudflare Workers, cài được lên điện thoại dưới dạng PWA.

Phạm vi sản phẩm nằm trong [PRODUCT.md](PRODUCT.md), quy tắc giao diện nằm trong [DESIGN.md](DESIGN.md).

## Chạy ở local

Yêu cầu Node theo `.nvmrc` và pnpm.

```bash
pnpm install
cp .env.example .env   # điền Channel ID và Read API Key
pnpm dev               # http://localhost:3000
```

Chỉ dùng Read API Key. Key chỉ được đọc ở phía server và `.env` không được commit.

| Lệnh | Tác dụng |
|---|---|
| `pnpm test` | Chạy test bằng Vitest |
| `pnpm typecheck` | Kiểm tra kiểu |
| `pnpm build` | Build bản chạy trên Node |
| `pnpm build:cf` | Build bản chạy trên Cloudflare Workers |
| `pnpm preview:cf` | Chạy bản vừa build bằng runtime Workers ở local, đọc biến từ `.env` |
| `pnpm deploy:cf` | Build rồi deploy lên Cloudflare Workers |

## Deploy lên Cloudflare

Tên Worker là `room-sense-display`, khai báo trong `nuxt.config.ts`.

### Deploy bản mới

```bash
npx wrangler whoami                            # nếu chưa đăng nhập: npx wrangler login
export CLOUDFLARE_ACCOUNT_ID=<account-id>      # lấy từ bảng của lệnh whoami
pnpm test && pnpm typecheck
pnpm deploy:cf
```

`CLOUDFLARE_ACCOUNT_ID` cần có khi đăng nhập thấy nhiều hơn một tài khoản. Kiểm tra đúng tài khoản đang chứa Worker trước khi deploy, nếu không Wrangler sẽ tạo thêm một Worker ở tài khoản khác.

`pnpm deploy:cf` build từ mã nguồn đang có trên máy, kể cả thay đổi chưa commit. Secret đã nạp được giữ nguyên qua các lần deploy.

### Lần đầu, hoặc khi đổi channel và key

Sau khi Worker đã tồn tại, nạp các biến trong `.env` thành secret:

```bash
npx wrangler secret bulk .env --name room-sense-display
```

### Kiểm tra sau khi deploy

Địa chỉ trang được in ở cuối lệnh deploy, dạng `https://room-sense-display.<subdomain>.workers.dev`.

```bash
curl https://room-sense-display.<subdomain>.workers.dev/api/current
```

Kết quả đúng là một JSON có `temperature`, `humidity` và `at`.

### Sự cố đã gặp và cần lưu ý

| Hiện tượng | Cách xử lý |
|---|---|
| Deploy lần đầu lỗi `This Worker does not exist on your account [code: 10007]` | Chạy lại `npx wrangler deploy` |
| Trang báo chưa kết nối cảm biến | Secret chưa được nạp, chạy `wrangler secret bulk` ở trên |
| Trang báo ThingSpeak từ chối yêu cầu | Channel ID hoặc Read API Key sai, sửa `.env` rồi nạp lại |
| Khoảng 1W hoặc 1M tải chậm ở lần đầu | Cache nằm trong bộ nhớ của Worker, lần đầu phải đọc ThingSpeak theo từng ngày |

Gói miễn phí của Workers giới hạn thời gian CPU mỗi request, và `pnpm preview:cf` không áp dụng giới hạn này. Nếu chỉ các khoảng dài bị lỗi trên bản deploy, xem log bằng `npx wrangler tail room-sense-display`.

Trang không yêu cầu đăng nhập: ai có địa chỉ đều xem được số đo. Muốn giới hạn người xem thì bật Cloudflare Access cho Worker.

## Cài lên điện thoại

- **Android (Chrome):** menu ⋮ → "Cài đặt ứng dụng".
- **iPhone, iPad (Safari):** nút Chia sẻ → "Thêm vào MH chính".

PWA cần HTTPS. Địa chỉ `*.workers.dev` đã dùng HTTPS; địa chỉ LAN dạng `http://192.168.x.x` thì service worker không chạy. `pnpm dev` cũng không bật service worker.

Service worker chỉ cache file tĩnh, không cache số đo. App đã cài tự kiểm tra bản mới mỗi giờ.

Icon được tạo từ `public/icon.svg`. Khi đổi icon, xuất lại các file PNG và `favicon.ico` trong `public/`.
