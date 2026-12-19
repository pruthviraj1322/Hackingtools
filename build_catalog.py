"""Export the hackingtool catalog to web/catalog-data.js using Python stdlib only."""

from __future__ import annotations

import ast
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOOLS_MD = ROOT / "docs" / "TOOLS.md"
CATALOG_DIR = ROOT / "src" / "hackingtool" / "catalog"
PY_TOOLS_DIR = ROOT / "src" / "hackingtool" / "tools"
OUT_JS = Path(__file__).resolve().parent / "catalog-data.js"


def norm(title: str) -> str:
    return re.sub(r"\s+", " ", title.strip()).lower()


def _unquote(val: str) -> str:
    val = val.strip()
    if len(val) >= 2 and val[0] == val[-1] and val[0] in ("'", '"'):
        inner = val[1:-1]
        if val[0] == '"':
            try:
                return json.loads(val)
            except Exception:
                return inner.replace('\\"', '"')
        return inner.replace("''", "'")
    return val


def _parse_inline_list(val: str) -> list[str]:
    val = val.strip()
    if not (val.startswith("[") and val.endswith("]")):
        return []
    inner = val[1:-1].strip()
    if not inner:
        return []
    items: list[str] = []
    cur = []
    quote: str | None = None
    esc = False
    for ch in inner:
        if esc:
            cur.append(ch)
            esc = False
            continue
        if ch == "\\" and quote == '"':
            cur.append(ch)
            esc = True
            continue
        if quote:
            cur.append(ch)
            if ch == quote:
                quote = None
            continue
        if ch in ("'", '"'):
            quote = ch
            cur.append(ch)
            continue
        if ch == ",":
            items.append(_unquote("".join(cur)))
            cur = []
            continue
        cur.append(ch)
    if cur:
        items.append(_unquote("".join(cur)))
    return [i for i in items if i != ""]


def _parse_inline_dict(val: str) -> dict[str, object]:
    val = val.strip()
    if not (val.startswith("{") and val.endswith("}")):
        return {}
    inner = val[1:-1].strip()
    if not inner:
        return {}
    out: dict[str, object] = {}
    parts: list[str] = []
    cur = []
    depth = 0
    quote: str | None = None
    esc = False
    for ch in inner:
        if esc:
            cur.append(ch)
            esc = False
            continue
        if ch == "\\" and quote == '"':
            cur.append(ch)
            esc = True
            continue
        if quote:
            cur.append(ch)
            if ch == quote:
                quote = None
            continue
        if ch in ("'", '"'):
            quote = ch
            cur.append(ch)
            continue
        if ch in "[{":
            depth += 1
        elif ch in "]}":
            depth -= 1
        if ch == "," and depth == 0:
            parts.append("".join(cur).strip())
            cur = []
            continue
        cur.append(ch)
    if cur:
        parts.append("".join(cur).strip())
    for p in parts:
        if ":" not in p:
            continue
        k, v = p.split(":", 1)
        k = _unquote(k.strip())
        v = v.strip()
        if v.startswith("["):
            out[k] = _parse_inline_list(v)
        else:
            out[k] = _unquote(v)
    return out


def _install_cmds_from_dict(install: dict[str, object]) -> list[str]:
    if not install:
        return []
    if isinstance(install.get("commands"), list):
        return [str(x) for x in install["commands"]]
    cmds: list[str] = []
    if "git" in install:
        cmds.append(f"git clone {install['git']}")
    if "apt" in install:
        cmds.append(f"sudo apt-get install -y {install['apt']}")
    if "brew" in install:
        cmds.append(f"brew install {install['brew']}")
    if "pipx" in install:
        cmds.append(f"pipx install {install['pipx']}")
    if "pip" in install:
        cmds.append(f"pip install --user {install['pip']}")
    if "go" in install:
        cmds.append(f"go install -v {install['go']}")
    return cmds


def parse_yaml_entries(path: Path) -> list[dict]:
    """Parse tool & overlay entries from this repo's catalog YAML schema."""
    lines = path.read_text(encoding="utf-8").splitlines()
    entries: list[dict] = []
    section: str | None = None
    cur: dict | None = None
    in_block: str | None = None
    block_indent = 0
    in_usage = False
    in_install = False

    def flush():
        nonlocal cur
        if cur and cur.get("title"):
            entries.append(cur)
        cur = None

    for raw in lines:
        stripped = raw.strip()
        indent = len(raw) - len(raw.lstrip(" "))

        if in_block:
            if stripped == "" or indent > block_indent:
                cur[in_block] = (cur.get(in_block, "") + " " + stripped).strip()
                continue
            in_block = None

        if not stripped or stripped.startswith("#"):
            continue

        if indent == 0 and stripped.endswith(":"):
            flush()
            in_usage = False
            in_install = False
            key = stripped[:-1].strip()
            section = key if key in ("tools", "overlay") else None
            continue

        if section not in ("tools", "overlay"):
            continue

        if indent == 2 and stripped.startswith("- title:"):
            flush()
            in_usage = False
            in_install = False
            cur = {"title": _unquote(stripped.split(":", 1)[1]), "section": section}
            continue

        if cur is None:
            continue

        if in_usage and indent >= 6 and stripped.startswith("-"):
            pair = _parse_inline_list(stripped[1:].strip())
            if len(pair) == 2:
                cur.setdefault("usage", []).append(pair)
            continue
        elif in_usage and indent <= 4:
            in_usage = False

        if in_install and indent >= 6 and ":" in stripped:
            k, v = stripped.split(":", 1)
            k = k.strip()
            v = v.strip()
            if v.startswith("["):
                cur.setdefault("install", {})[k] = _parse_inline_list(v)
            else:
                cur.setdefault("install", {})[k] = _unquote(v)
            continue
        elif in_install and indent <= 4:
            in_install = False

        if indent == 4 and ":" in stripped:
            k, v = stripped.split(":", 1)
            k = k.strip()
            v = v.strip()
            if k == "usage":
                in_usage = True
                cur.setdefault("usage", [])
                continue
            if k == "install":
                if v.startswith("{"):
                    cur["install"] = _parse_inline_dict(v)
                else:
                    in_install = True
                    cur.setdefault("install", {})
                continue
            if k == "tags":
                cur["tags"] = _parse_inline_list(v)
                continue
            if k == "run":
                cur["run"] = _parse_inline_list(v)
                continue
            if k == "system_pkgs":
                cur["system_pkgs"] = _parse_inline_dict(v)
                continue
            if v in (">-", ">", "|", "|-"):
                in_block = k
                block_indent = indent
                cur[k] = ""
                continue
            cur[k] = _unquote(v)

    flush()
    return entries


def _eval_str_or_list(node: ast.AST):
    try:
        return ast.literal_eval(node)
    except Exception:
        return None


def parse_python_tools() -> dict[str, dict]:
    out: dict[str, dict] = {}
    for py_file in sorted(PY_TOOLS_DIR.rglob("*.py")):
        if py_file.name == "__init__.py":
            continue
        try:
            tree = ast.parse(py_file.read_text(encoding="utf-8", errors="ignore"))
        except SyntaxError:
            continue
        for node in ast.walk(tree):
            if not isinstance(node, ast.ClassDef):
                continue
            info: dict[str, object] = {}
            for stmt in node.body:
                if isinstance(stmt, ast.Assign) and len(stmt.targets) == 1 and isinstance(stmt.targets[0], ast.Name):
                    name = stmt.targets[0].id
                    if name in ("TITLE", "DESCRIPTION", "PROJECT_URL", "INSTALL_COMMANDS", "RUN_COMMANDS", "ARCHIVED"):
                        val = _eval_str_or_list(stmt.value)
                        if val is not None:
                            info[name] = val
            title = info.get("TITLE")
            if not isinstance(title, str) or not title.strip():
                continue
            key = norm(title)
            rec = out.setdefault(key, {})
            if info.get("DESCRIPTION"):
                rec["description"] = re.sub(r"\s+", " ", str(info["DESCRIPTION"])).strip()
            if info.get("PROJECT_URL"):
                rec["url"] = str(info["PROJECT_URL"]).strip()
            if isinstance(info.get("INSTALL_COMMANDS"), list):
                rec["install"] = [str(c) for c in info["INSTALL_COMMANDS"] if str(c).strip()]
            if isinstance(info.get("RUN_COMMANDS"), list):
                rec["run"] = [str(c) for c in info["RUN_COMMANDS"] if str(c).strip()]
    return out


def parse_tools_md() -> tuple[list[dict], list[dict]]:
    categories: list[dict] = []
    tools: list[dict] = []
    cur_cat: dict | None = None
    cat_re = re.compile(r"^##\s+(\S+)\s+(.+?)\s*$")
    link_re = re.compile(r"^-\s+\[(.+?)\]\((https?://[^)]+)\)(?:\s+—\s+<sub>(.*?)</sub>)?")
    plain_re = re.compile(r"^-\s+([^—\n]+?)(?:\s+—\s+<sub>(.*?)</sub>)?\s*$")

    for line in TOOLS_MD.read_text(encoding="utf-8").splitlines():
        m_cat = cat_re.match(line)
        if m_cat:
            icon, name = m_cat.group(1), m_cat.group(2).strip()
            if icon.isascii() and icon.isalpha():
                cur_cat = None
                continue
            cur_cat = {"id": re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-"), "icon": icon, "name": name, "count": 0}
            categories.append(cur_cat)
            continue
        if not cur_cat or not line.startswith("- "):
            continue
        m_link = link_re.match(line)
        if m_link:
            title, url, tag_str = m_link.group(1), m_link.group(2), m_link.group(3) or ""
        else:
            m_plain = plain_re.match(line)
            if not m_plain:
                continue
            title, url, tag_str = m_plain.group(1).strip(), "", m_plain.group(2) or ""
        tags = [t.strip() for t in tag_str.split(",") if t.strip()]
        tools.append({
            "id": len(tools) + 1,
            "title": title.strip(),
            "category": cur_cat["name"],
            "categoryId": cur_cat["id"],
            "categoryIcon": cur_cat["icon"],
            "url": url,
            "tags": tags,
        })
        cur_cat["count"] += 1
    return categories, tools


def main() -> None:
    categories, tools = parse_tools_md()
    py_data = parse_python_tools()
    yaml_data: dict[str, dict] = {}
    for yf in sorted(CATALOG_DIR.glob("*.yaml")):
        for entry in parse_yaml_entries(yf):
            k = norm(entry["title"])
            merged = yaml_data.setdefault(k, {})
            for field in ("description", "lab_safe_notes", "kind", "project_url", "url"):
                if entry.get(field):
                    merged[field] = entry[field]
            if entry.get("usage"):
                merged["usage"] = entry["usage"]
            if entry.get("tags"):
                merged["tags"] = list(dict.fromkeys(list(merged.get("tags", [])) + entry["tags"]))
            if entry.get("install"):
                merged["install"] = _install_cmds_from_dict(entry["install"])
            if entry.get("run"):
                merged["run"] = entry["run"]
            if entry.get("system_pkgs"):
                merged["system_pkgs"] = entry["system_pkgs"]

    enriched_desc = 0
    enriched_usage = 0
    all_tags: dict[str, int] = {}

    for t in tools:
        k = norm(t["title"])
        py = py_data.get(k, {})
        ym = yaml_data.get(k, {})

        t["description"] = ym.get("description") or py.get("description") or ""
        t["url"] = t["url"] or ym.get("project_url") or ym.get("url") or py.get("url") or ""
        t["kind"] = ym.get("kind") or "install"
        t["install"] = ym.get("install") or py.get("install") or []
        t["run"] = ym.get("run") or py.get("run") or []
        t["usage"] = ym.get("usage") or []
        t["labSafeNotes"] = ym.get("lab_safe_notes") or ""
        t["systemPkgs"] = ym.get("system_pkgs") or {}

        tags = list(dict.fromkeys(list(t["tags"]) + list(ym.get("tags", []))))
        t["tags"] = tags
        for tg in tags:
            all_tags[tg] = all_tags.get(tg, 0) + 1

        if t["description"]:
            enriched_desc += 1
        if t["usage"]:
            enriched_usage += 1

    payload = {
        "meta": {
            "totalTools": len(tools),
            "totalCategories": len(categories),
            "totalTags": len(all_tags),
            "withDescriptions": enriched_desc,
            "withUsage": enriched_usage,
        },
        "categories": categories,
        "tags": [{"name": k, "count": v} for k, v in sorted(all_tags.items(), key=lambda kv: (-kv[1], kv[0]))],
        "tools": tools,
    }

    OUT_JS.write_text(
        "// Auto-generated by web/build_catalog.py — do not edit by hand.\n"
        "window.HACKINGTOOL_CATALOG = " + json.dumps(payload, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
    print(f"Exported {len(tools)} tools, {len(categories)} categories, {len(all_tags)} tags.")
    print(f"With descriptions: {enriched_desc}, with usage cheatsheets: {enriched_usage}")
    print(f"Wrote: {OUT_JS}")


if __name__ == "__main__":
    main()
