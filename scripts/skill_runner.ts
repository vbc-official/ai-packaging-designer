import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-packaging-designer",
  "title": "AI Packaging Designer - Design dieline layouts, shelf-impact packaging concepts, label copy, and compliance checklists | Thiết kế ý tưởng bao bì nổi bật trên kệ hàng, bố cục nhãn mác và thông tin bắt buộc",
  "description": "Design dieline layouts, shelf-impact packaging concepts, label copy, and compliance checklists. Thiết kế ý tưởng bao bì nổi bật trên kệ hàng, bố cục nhãn mác và thông tin bắt buộc. Target: Brands, Product Teams / Thương hiệu, Đội sản phẩm.",
  "prompts": [
    "EN: Activate when a user is launching a new SKU (food, beverage, cosmetics, supplement, electronics) and needs a packaging concept, panel layout, or label copy",
    "EN: Activate when a brand wants to refresh existing packaging for stronger retail shelf standout, e-commerce thumbnail clarity, or regulatory readiness",
    "VI: Kích hoạt khi người dùng ra mắt sản phẩm mới (thực phẩm, đồ uống, mỹ phẩm, thực phẩm chức năng, gia dụng) và cần lên concept bao bì, chia bố cục các mặt hoặc viết chữ trên nhãn"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
