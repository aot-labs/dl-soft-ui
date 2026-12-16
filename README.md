# DL Soft UI

Plugin thiết kế giao diện **Soft UI** cho Claude Code, Codex và Google
Antigravity, chưng cất từ mẫu **DL SoftUI Dashboard** — thiết kế UI gốc
của **[drakele.com](https://drakele.com)**: bề mặt nổi (raised)
và bề mặt lõm (recessed) dưới **một nguồn sáng duy nhất ở góc trên-trái**,
trên nền canvas xám-xanh sage, panel nổi với dock icon dọc, rail submenu
lõm, ô tìm kiếm lõm, chữ Geist, theme sáng/tối và accent slate/cyan/violet
trầm.

Plugin không đóng gói lại template gốc (không ảnh sản phẩm, không dữ liệu
demo, không JS của template) — nó mang theo **hệ thống thiết kế**: token
màu, mô hình sáng/nổi/lõm, thang bo góc, thang chữ, pattern component và
nhịp chuyển động, viết lại thành skills + CSS tham chiếu + một trang
starter chạy được. Xem `NOTICE.md` về nguồn gốc và giấy phép.

## Demo

Trang starter đi kèm skill `soft-ui`
(`skills/soft-ui/assets/starter/index.html`), dữ liệu demo tự chế —
theme sáng:

![DL Soft UI demo — theme sáng](docs/images/demo-light.png)

Theme tối:

![DL Soft UI demo — theme tối](docs/images/demo-dark.png)

Mobile (dock chuyển thành pill ở đáy màn hình):

<img src="docs/images/demo-mobile.png" alt="DL Soft UI demo — mobile" width="320">

## Skills

| Skill | Việc |
|---|---|
| `soft-ui` | Toàn hệ thống: token, component, pattern, checklist, trang starter |
| `soft-ui-dashboard` | Shell (panel + dock + rail), trang overview/KPI/chart, trang danh sách/báo cáo, mobile |
| `soft-ui-components` | Button, field, select, switch, badge, tab, bảng, form sheet, dialog, popover, toast, login, settings |
| `soft-ui-theme` | Token, dark mode, accent, map sang Tailwind/token layer có sẵn |
| `soft-ui-review` | Audit giao diện có sẵn theo hệ thống + sửa lệch chuẩn |

Kèm agent `soft-ui-designer` (Claude Code + Antigravity), lệnh `/soft-ui`
(Claude Code), rules luôn-bật cho Antigravity, và script kiểm tra lệch
chuẩn `skills/soft-ui/scripts/check-soft-ui.mjs`.

## Cài đặt

### Claude Code

```text
/plugin marketplace add aot-labs/dl-soft-ui
/plugin install dl-soft-ui@dl-soft-ui
```

Dùng: `/soft-ui làm trang dashboard quản lý đơn hàng`, hoặc cứ mô tả
"giao diện Soft UI" — skill tự kích hoạt. Review: `/soft-ui review <màn hình>`.

### Codex

```text
codex plugin marketplace add aot-labs/dl-soft-ui
codex plugin add dl-soft-ui@dl-soft-ui
```

Codex không có slash command theo plugin; gọi skill bằng `$soft-ui`
(hoặc `$soft-ui-dashboard`, `$soft-ui-components`, `$soft-ui-theme`,
`$soft-ui-review`), hoặc mô tả việc bằng lời thường.

### Google Antigravity

```text
agy plugin install https://github.com/aot-labs/dl-soft-ui
```

Bản Antigravity nằm ở thư mục `agy/` (chi tiết: `agy/README.md`).
Validate: `agy plugin validate --strict` trong `agy/`.

### Cài từ bản clone local (chưa push GitHub)

```text
# Claude Code: /plugin marketplace add <đường-dẫn>/dl-soft-ui rồi /plugin install dl-soft-ui@dl-soft-ui
# Codex:       codex plugin marketplace add <đường-dẫn>/dl-soft-ui rồi codex plugin add dl-soft-ui@dl-soft-ui
# Antigravity: agy plugin install <đường-dẫn>/dl-soft-ui/agy
```

## Trang starter

`skills/soft-ui/assets/starter/index.html` — shell dashboard hoàn chỉnh
(dock, panel, rail, KPI dial, stat rows, chart, bảng, dark mode, mobile
bottom dock). Mở trực tiếp bằng trình duyệt, không cần build.
`soft-ui.css` của starter được sinh từ token + component tham chiếu bằng
`node scripts/build-starter.mjs`.

## Cấu trúc repo

```text
.claude-plugin/   plugin.json + marketplace.json (Claude Code)
.codex-plugin/    plugin.json (Codex, dùng chung skills/)
commands/         /soft-ui (Claude Code)
agents/           soft-ui-designer (Claude Code)
skills/           5 skill dùng chung Claude Code + Codex (nguồn chuẩn)
agy/              bản Antigravity: plugin.json, skills/ (bản sao đồng bộ),
                  agents/, rules/AGENTS.md
scripts/          build-starter.mjs, sync-agy.mjs, validate.mjs
```

Sửa skill ở `skills/` rồi chạy `node scripts/sync-agy.mjs` để đồng bộ
sang `agy/skills/`; `node scripts/validate.mjs` kiểm tra cả ba nền tảng
(manifest, frontmatter, đồng bộ, starter, checker).

## Nguyên tắc cốt lõi

- Một nguồn sáng trên-trái: đồ bấm được thì **nổi**, đồ gõ vào/đang chọn
  thì **lõm**; bóng luôn đi cặp (tối xuống-phải + sáng lên-trái), có màu.
- Không bề mặt trắng/đen thuần; accent chỉ ở hành động chính, trạng thái
  active và focus — không bao giờ làm nền mảng lớn.
- Bo góc lớn dần theo bề mặt: panel ~40 → card 20 → sheet 18 → stat 14 →
  button 12 → input 11.
- Chữ UI 11–14px, weight mịn 550/590/650, một headline lớn tracking chặt,
  số tabular.
- Dark mode là palette riêng (viền xanh-xám, accent sáng hơn);
  `prefers-reduced-motion` và `forced-colors` được xử lý sẵn.

## Ghi công

Thiết kế UI gốc: **[drakele.com](https://drakele.com)**. Plugin này là
bản chưng cất độc lập hệ thống thiết kế đó thành skills cho coding agent,
không phải sản phẩm chính thức của drakele.com.

## License

MIT — xem `LICENSE` và `NOTICE.md`.
