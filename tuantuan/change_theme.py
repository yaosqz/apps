#!/usr/bin/env python3
"""
主题配色切换脚本 for chilemei
用法:
  python change_theme.py              # 交互式选择预设主题
  python change_theme.py yellow       # 使用预设主题名称
  python change_theme.py --primary "#f5a623" --gradient "#fcd462" --tint "#fff8e1" --tint2 "#fffde7" --cta "#ffb300"
                                      # 自定义颜色
  python change_theme.py --list       # 列出所有预设主题
"""

import os
import re
import sys
import json
import argparse

# ============================================================
# 预设主题
# ============================================================
# 每个主题定义 5 个关键色:
#   primary   - 主色调 (导航栏、按钮、激活态、标签等)
#   gradient  - 渐变终止色 (个人中心头部渐变)
#   tint      - 选中项淡底色 (选项激活背景)
#   tint2     - 极淡底色 (支付选项激活背景)
#   cta       - CTA 按钮色 (提交、支付、成功状态)

THEMES = {
    "blue": {
        "name": "蓝色 (原版)",
        "primary":  "#3190e8",
        "gradient": "#56b4f9",
        "tint":     "#f0f7ff",
        "tint2":    "#fafbff",
        "cta":      "#4cd964",
    },
    "yellow": {
        "name": "黄色 (琥珀)",
        "primary":  "#f5a623",
        "gradient": "#fcd462",
        "tint":     "#fff8e1",
        "tint2":    "#fffde7",
        "cta":      "#ffb300",
    },
    "red": {
        "name": "红色 (中国红)",
        "primary":  "#e53935",
        "gradient": "#ff7043",
        "tint":     "#fff3f0",
        "tint2":    "#fff8f6",
        "cta":      "#d32f2f",
    },
    "green": {
        "name": "绿色 (翡翠)",
        "primary":  "#43a047",
        "gradient": "#66bb6a",
        "tint":     "#f1f8e9",
        "tint2":    "#f9fbe7",
        "cta":      "#2e7d32",
    },
    "purple": {
        "name": "紫色 (薰衣草)",
        "primary":  "#7b1fa2",
        "gradient": "#ab47bc",
        "tint":     "#f3e5f5",
        "tint2":    "#fce4ec",
        "cta":      "#6a1b9a",
    },
    "orange": {
        "name": "橙色 (活力橙)",
        "primary":  "#f57c00",
        "gradient": "#ffb74d",
        "tint":     "#fff3e0",
        "tint2":    "#fff8e1",
        "cta":      "#ef6c00",
    },
    "teal": {
        "name": "青色 (湖水)",
        "primary":  "#00897b",
        "gradient": "#4db6ac",
        "tint":     "#e0f2f1",
        "tint2":    "#e8f5e9",
        "cta":      "#00796b",
    },
    "pink": {
        "name": "粉色 (樱花)",
        "primary":  "#e91e63",
        "gradient": "#f06292",
        "tint":     "#fce4ec",
        "tint2":    "#fff0f3",
        "cta":      "#c2185b",
    },
}

# ============================================================
# 项目根目录（脚本所在目录）
# ============================================================
PROJECT_ROOT = os.path.dirname(os.path.abspath(__file__))


def src(*parts):
    """拼接 src 目录下的路径"""
    return os.path.join(PROJECT_ROOT, "src", *parts)


# ============================================================
# 颜色替换规则
# ============================================================
# 每条规则: (文件路径, 旧颜色正则/字符串, 新颜色模板)
# 模板中 {primary} {gradient} {tint} {tint2} {cta} 会被替换为主题色

def build_replacements(theme):
    """根据主题构建所有替换规则，返回 [(file, old_pattern, new_string, is_regex), ...]"""
    p = theme["primary"]
    g = theme["gradient"]
    t = theme["tint"]
    t2 = theme["tint2"]
    c = theme["cta"]

    # ---- 用一个通用的颜色正则来匹配任何 6 位 hex 色 ----
    HEX = r"#[0-9a-fA-F]{6}"

    rules = []

    # ------------------------------------------------------------------
    # 1. SCSS 变量定义 (mixin.scss 和 uni.scss)
    # ------------------------------------------------------------------
    for f in [src("style", "mixin.scss"), src("uni.scss")]:
        rules.append((f, r'(\$blue:\s*)' + HEX, r'\g<1>' + p, True))

    # ------------------------------------------------------------------
    # 2. pages.json — navigationBarBackgroundColor & selectedColor
    # ------------------------------------------------------------------
    pages_json = src("pages.json")
    rules.append((pages_json, r'("navigationBarBackgroundColor":\s*")' + HEX + '"', r'\g<1>' + p + '"', True))
    rules.append((pages_json, r'("selectedColor":\s*")' + HEX + '"', r'\g<1>' + p + '"', True))

    # ------------------------------------------------------------------
    # 3. loading.vue — 硬编码主色
    # ------------------------------------------------------------------
    rules.append((
        src("components", "loading", "loading.vue"),
        r'(background:\s*)' + HEX, r'\g<1>' + p, True
    ))

    # ------------------------------------------------------------------
    # 4. profile.vue — 渐变 & 淡底色
    # ------------------------------------------------------------------
    profile = src("pages", "profile", "profile.vue")
    rules.append((
        profile,
        r'(linear-gradient\(135deg,\s*)' + HEX + r'(,\s*)' + HEX + r'(\))',
        r'\g<1>' + p + r'\g<2>' + g + r'\g<3>',
        True
    ))
    rules.append((
        profile,
        r'(\.method_opt[\s\S]*?&\.active\s*\{[^}]*?background:\s*)' + HEX,
        r'\g<1>' + t,
        True
    ))

    # ------------------------------------------------------------------
    # 5. orderDetail.vue — 状态颜色
    # ------------------------------------------------------------------
    od = src("pages", "orderDetail", "orderDetail.vue")
    rules.append((od, r'(status_paid\s*\{\s*background:\s*)' + HEX, r'\g<1>' + p, True))
    rules.append((od, r'(status_done\s*\{\s*background:\s*)' + HEX, r'\g<1>' + c, True))

    # ------------------------------------------------------------------
    # 6. shop.vue — 规格弹窗淡底色 & 购物车提交按钮
    # ------------------------------------------------------------------
    shop = src("pages", "shop", "shop.vue")
    rules.append((shop, r'(\.spec_item[\s\S]*?&\.active\s*\{[^}]*?background:\s*)' + HEX, r'\g<1>' + t, True))
    rules.append((shop, r'(\.cart_submit_btn[\s\S]*?&\.active\s*\{\s*background:\s*)' + HEX, r'\g<1>' + c, True))

    # ------------------------------------------------------------------
    # 7. chooseAddress.vue — 标签激活淡底色
    # ------------------------------------------------------------------
    rules.append((
        src("pages", "chooseAddress", "chooseAddress.vue"),
        r'(\.tag_option[\s\S]*?&\.active\s*\{[^}]*?background:\s*)' + HEX, r'\g<1>' + t, True
    ))

    # ------------------------------------------------------------------
    # 8. remark.vue — 标签激活淡底色
    # ------------------------------------------------------------------
    rules.append((
        src("pages", "remark", "remark.vue"),
        r'(\.tag_item[\s\S]*?&\.active\s*\{[^}]*?background:\s*)' + HEX, r'\g<1>' + t, True
    ))

    # ------------------------------------------------------------------
    # 9. confirmOrder.vue — 提交按钮
    # ------------------------------------------------------------------
    rules.append((
        src("pages", "confirmOrder", "confirmOrder.vue"),
        r'(\.submit_btn\s*\{[^}]*?background:\s*)' + HEX, r'\g<1>' + c, True
    ))

    # ------------------------------------------------------------------
    # 10. payment.vue — 淡底色 & 支付按钮 & 成功图标
    # ------------------------------------------------------------------
    pay = src("pages", "payment", "payment.vue")
    rules.append((pay, r'(\.pay_option[\s\S]*?&\.active\s*\{\s*background:\s*)' + HEX, r'\g<1>' + t2, True))
    rules.append((pay, r'(\.pay_btn\s*\{[^}]*?background:\s*)' + HEX, r'\g<1>' + c, True))
    rules.append((pay, r'(\.success_icon\s*\{[^}]*?background:\s*)' + HEX, r'\g<1>' + c, True))

    return rules


# ============================================================
# 执行替换
# ============================================================
def apply_theme(theme):
    """将主题色应用到项目"""
    rules = build_replacements(theme)

    # ---- 按文件分组，减少 IO ----
    file_rules = {}
    for filepath, pattern, replacement, is_regex in rules:
        file_rules.setdefault(filepath, []).append((pattern, replacement, is_regex))

    changed_files = []

    for filepath, replacements in file_rules.items():
        if not os.path.exists(filepath):
            print(f"  ⚠  文件不存在，跳过: {os.path.relpath(filepath, PROJECT_ROOT)}")
            continue

        with open(filepath, "r", encoding="utf-8") as f:
            content = f.read()

        original = content
        for pattern, replacement, is_regex in replacements:
            if is_regex:
                content = re.sub(pattern, replacement, content)
            else:
                content = content.replace(pattern, replacement)

        if content != original:
            with open(filepath, "w", encoding="utf-8") as f:
                f.write(content)
            changed_files.append(os.path.relpath(filepath, PROJECT_ROOT))

    return changed_files


# ============================================================
# 交互式选择
# ============================================================
def interactive_select():
    """交互式选择主题"""
    print("\n🎨 可用主题:\n")
    names = list(THEMES.keys())
    for i, key in enumerate(names, 1):
        t = THEMES[key]
        print(f"  {i}. {key:10s}  {t['name']:14s}  主色 {t['primary']}  CTA {t['cta']}")

    print()
    while True:
        choice = input("请输入主题编号或名称: ").strip()
        if choice.isdigit() and 1 <= int(choice) <= len(names):
            return names[int(choice) - 1]
        if choice in THEMES:
            return choice
        print("  ❌ 无效选择，请重试")


# ============================================================
# CLI
# ============================================================
def main():
    parser = argparse.ArgumentParser(
        description="切换项目配色主题",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
示例:
  python change_theme.py                  # 交互式选择
  python change_theme.py yellow           # 使用预设主题
  python change_theme.py --list           # 列出所有预设
  python change_theme.py --primary "#e53935" --gradient "#ff7043" \\
      --tint "#fff3f0" --tint2 "#fff8f6" --cta "#d32f2f"
                                          # 自定义颜色
        """
    )
    parser.add_argument("theme", nargs="?", help="预设主题名称")
    parser.add_argument("--list", action="store_true", help="列出所有预设主题")
    parser.add_argument("--primary",  help="主色调 (如 #f5a623)")
    parser.add_argument("--gradient", help="渐变终止色 (如 #fcd462)")
    parser.add_argument("--tint",     help="选中项淡底色 (如 #fff8e1)")
    parser.add_argument("--tint2",    help="极淡底色 (如 #fffde7)")
    parser.add_argument("--cta",      help="CTA 按钮色 (如 #ffb300)")

    args = parser.parse_args()

    # 列出主题
    if args.list:
        print("\n🎨 预设主题:\n")
        for key, t in THEMES.items():
            print(f"  {key:10s}  {t['name']:14s}  primary={t['primary']}  gradient={t['gradient']}  tint={t['tint']}  cta={t['cta']}")
        print()
        return

    # 自定义颜色
    if args.primary:
        hex_re = re.compile(r'^#[0-9a-fA-F]{6}$')
        custom = {
            "name": "自定义",
            "primary":  args.primary,
            "gradient": args.gradient or args.primary,
            "tint":     args.tint or "#fff8e1",
            "tint2":    args.tint2 or "#fffde7",
            "cta":      args.cta or args.primary,
        }
        for k in ["primary", "gradient", "tint", "tint2", "cta"]:
            if not hex_re.match(custom[k]):
                print(f"  ❌ 无效颜色值 --{k}: {custom[k]}  (需要 #RRGGBB 格式)")
                sys.exit(1)
        theme = custom
        theme_key = "custom"
    elif args.theme:
        if args.theme not in THEMES:
            print(f"  ❌ 未知主题: {args.theme}")
            print(f"     可用: {', '.join(THEMES.keys())}")
            sys.exit(1)
        theme_key = args.theme
        theme = THEMES[theme_key]
    else:
        theme_key = interactive_select()
        theme = THEMES[theme_key]

    # 应用主题
    print(f"\n🎨 正在应用主题: {theme.get('name', theme_key)}")
    print(f"   primary={theme['primary']}  gradient={theme['gradient']}  tint={theme['tint']}  cta={theme['cta']}\n")

    changed = apply_theme(theme)

    if changed:
        print(f"✅ 已更新 {len(changed)} 个文件:\n")
        for f in changed:
            print(f"   {f}")
    else:
        print("ℹ  没有文件需要更新 (可能已经是该主题)")

    print(f"\n💡 提示: 请重新构建项目以使更改生效 (npm run build)\n")


if __name__ == "__main__":
    main()
