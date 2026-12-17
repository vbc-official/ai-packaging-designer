# AI Packaging Designer

> **EN:** Design dieline layouts, shelf-impact packaging concepts, label copy, and compliance checklists | **VI:** Thiết kế ý tưởng bao bì nổi bật trên kệ hàng, bố cục nhãn mác và thông tin bắt buộc
> **Target Users / Đối tượng:** Brands, Product Teams / Thương hiệu, Đội sản phẩm | **Group:** Global Bilingual | **Categories:** `Design, E-commerce, Business`

Design dieline layouts, shelf-impact packaging concepts, label copy, and compliance checklists. Thiết kế ý tưởng bao bì nổi bật trên kệ hàng, bố cục nhãn mác và thông tin bắt buộc.

---

## When to Use / Khi nào sử dụng

- **EN:** Activate when a user is launching a new SKU (food, beverage, cosmetics, supplement, electronics) and needs a packaging concept, panel layout, or label copy.
- **EN:** Activate when a brand wants to refresh existing packaging for stronger retail shelf standout, e-commerce thumbnail clarity, or regulatory readiness.
- **VI:** Kích hoạt khi người dùng ra mắt sản phẩm mới (thực phẩm, đồ uống, mỹ phẩm, thực phẩm chức năng, gia dụng) và cần lên concept bao bì, chia bố cục các mặt hoặc viết chữ trên nhãn.
- **VI:** Kích hoạt khi thương hiệu muốn cải tiến bao bì để nổi bật hơn trên kệ siêu thị, rõ nét trên ảnh đại diện sàn TMĐT hoặc rà soát thông tin bắt buộc.

## Workflow / Quy trình thực hiện

1. 3-Second Shelf-Impact & Thumbnail Hierarchy (Phân cấp thị giác 3 giây)
2. Dieline Panel Architecture (Quy hoạch bố cục các mặt khuôn bế)
3. Mandatory Label Compliance Checklist (Kiểm tra thông tin bắt buộc)
4. Unboxing Experience & Print Finish Specs (Trải nghiệm mở hộp & gia công)
5. E-Commerce Thumbnail & Retail Shelf Dual-Optimization (Tối ưu song song Kệ hàng & TMĐT)

## Inside This Skill / Tài liệu bên trong

- [skills/ai-packaging-designer/SKILL.md](./skills/ai-packaging-designer/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-packaging-designer/references/templates.md](./skills/ai-packaging-designer/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-packaging-designer.git
```

### Antigravity (Plugin)
Copy `ai-packaging-designer/` into your plugins directory / Chép thư mục `ai-packaging-designer/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-packaging-designer\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-packaging-designer/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-packaging-designer/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-packaging-designer/SKILL.md` and bilingual templates in `skills/ai-packaging-designer/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"EN: Activate when a user is launching a new SKU (food, beverage, cosmetics, supplement, electronics) and needs a packaging concept, panel layout, or label copy"*
- *"EN: Activate when a brand wants to refresh existing packaging for stronger retail shelf standout, e-commerce thumbnail clarity, or regulatory readiness"*
- *"VI: Kích hoạt khi người dùng ra mắt sản phẩm mới (thực phẩm, đồ uống, mỹ phẩm, thực phẩm chức năng, gia dụng) và cần lên concept bao bì, chia bố cục các mặt hoặc viết chữ trên nhãn"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
