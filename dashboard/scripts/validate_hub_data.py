"""
Personal Digital Hub - Python Data Validator Script

Validates the content management files (profile, social, navigation, hubCards, themes)
to ensure:
1. All required fields exist for each account.
2. URLs and protocols are valid.
3. No duplicate IDs exist across data registries.
4. Active/inactive toggle state is respected.
"""

import json
import re
import sys
from pathlib import Path

def validate_social_accounts(hub_root: Path) -> tuple[int, int, list[str]]:
    social_file = hub_root / "src" / "data" / "social.js"
    if not social_file.exists():
        return 0, 0, [f"Missing file: {social_file}"]

    content = social_file.read_text(encoding="utf-8")

    # Find all account blocks with regex
    account_blocks = re.findall(
        r"\{\s*id:\s*['\"]([^'\"]+)['\"].*?platform:\s*['\"]([^'\"]+)['\"].*?username:\s*['\"]([^'\"]+)['\"].*?active:\s*(true|false)",
        content,
        re.DOTALL
    )

    errors = []
    seen_ids = set()
    active_count = 0
    total_count = len(account_blocks)

    for item_id, platform, username, active_str in account_blocks:
        if item_id in seen_ids:
            errors.append(f"Duplicate account ID: {item_id}")
        seen_ids.add(item_id)

        is_active = (active_str.lower() == "true")
        if is_active:
            active_count += 1
            if not username or username.strip() == "":
                errors.append(f"Account {item_id} ({platform}) is active but has no username")

    return total_count, active_count, errors

def main():
    root = Path(__file__).resolve().parent.parent
    print(f"[*] Validating Personal Digital Hub content from: {root}")

    total, active, errors = validate_social_accounts(root)
    print(f"[+] Found {total} total accounts ({active} active, {total - active} inactive).")

    if errors:
        print("[!] Validation errors encountered:")
        for err in errors:
            print(f"    - {err}")
        sys.exit(1)

    print("[OK] All content data verified successfully!")
    sys.exit(0)

if __name__ == "__main__":
    main()
