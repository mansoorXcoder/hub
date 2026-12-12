import re
from pathlib import Path

def test_social_accounts_file_exists():
    root = Path(__file__).resolve().parent.parent
    social_file = root / "src" / "data" / "social.js"
    assert social_file.exists(), "src/data/social.js must exist"

def test_profile_file_exists():
    root = Path(__file__).resolve().parent.parent
    profile_file = root / "src" / "data" / "profile.js"
    assert profile_file.exists(), "src/data/profile.js must exist"

def test_navigation_file_exists():
    root = Path(__file__).resolve().parent.parent
    nav_file = root / "src" / "components" / "HubNavigation.jsx"
    assert nav_file.exists(), "src/components/HubNavigation.jsx must exist"

def test_social_accounts_syntax_and_uniqueness():
    root = Path(__file__).resolve().parent.parent
    content = (root / "src" / "data" / "social.js").read_text(encoding="utf-8")

    account_ids = re.findall(r"id:\s*['\"]([^'\"]+)['\"]", content)
    assert len(account_ids) > 0, "There should be at least one account defined"

    # Exclude category IDs if matched
    non_category_ids = [i for i in account_ids if i not in ['all', 'social', 'developer', 'learning', 'gaming']]
    assert len(non_category_ids) == len(set(non_category_ids)), f"Duplicate IDs found in social.js: {non_category_ids}"

def test_active_accounts_have_urls():
    root = Path(__file__).resolve().parent.parent
    content = (root / "src" / "data" / "social.js").read_text(encoding="utf-8")

    # Ensure active accounts have platform and profileUrl
    active_matches = re.findall(
        r"\{\s*id:\s*['\"]([^'\"]+)['\"].*?platform:\s*['\"]([^'\"]+)['\"].*?profileUrl:\s*['\"]([^'\"]+)['\"].*?active:\s*true",
        content,
        re.DOTALL
    )
    assert len(active_matches) >= 5, "Expected at least 5 active social accounts"
