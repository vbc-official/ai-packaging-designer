<#
.SYNOPSIS
PowerShell runner for ai-packaging-designer.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Template', 'Validate')]
    [string]$Mode = 'Info',
    [string]$Path = ''
)

$ErrorActionPreference = 'Stop'
$SkillSlug = 'ai-packaging-designer'
$Fields = @('goal', 'context', 'audience', 'outputFormat')

$SuggestedPrompts = @(
    'EN: Activate when a user is launching a new SKU (food, beverage, cosmetics, supplement, electronics) and needs a packaging concept, panel layout, or label copy',
    'EN: Activate when a brand wants to refresh existing packaging for stronger retail shelf standout, e-commerce thumbnail clarity, or regulatory readiness',
    'VI: Kích hoạt khi người dùng ra mắt sản phẩm mới (thực phẩm, đồ uống, mỹ phẩm, thực phẩm chức năng, gia dụng) và cần lên concept bao bì, chia bố cục các mặt hoặc viết chữ trên nhãn'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{ Slug = $SkillSlug; Title = 'AI Packaging Designer - Design dieline layouts, shelf-impact packaging concepts, label copy, and compliance checklists | Thiết kế ý tưởng bao bì nổi bật trên kệ hàng, bố cục nhãn mác và thông tin bắt buộc'; Fields = ($Fields -join ', ') } | Format-List
    }
    'Template' {
        $out = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($f in $Fields) { $tpl[$f] = '' }
        $tpl | ConvertTo-Json | Set-Content -Path $out -Encoding UTF8
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide -Path to JSON." }
        $obj = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @($Fields | Where-Object { [string]::IsNullOrWhiteSpace([string]$obj.$_) })
        [PSCustomObject]@{ Slug = $SkillSlug; Ready = ($missing.Count -eq 0); Missing = $missing } | ConvertTo-Json
    }
}
