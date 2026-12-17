#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
