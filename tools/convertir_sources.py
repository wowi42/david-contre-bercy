#!/usr/bin/env python3
"""Convertit le corpus sources/ en documents Markdown dans markdown/."""

from __future__ import annotations

import argparse
import json
import re
from html.parser import HTMLParser
from pathlib import Path
import xml.etree.ElementTree as ET

from pypdf import PdfReader

BLOCK_TAGS = {
    "address", "article", "aside", "blockquote", "body", "caption", "center",
    "dd", "details", "dialog", "div", "dl", "dt", "fieldset", "figcaption",
    "figure", "footer", "form", "header", "hgroup", "hr", "legend", "main",
    "nav", "ol", "p", "pre", "section", "summary", "table", "tbody", "td",
    "tfoot", "th", "thead", "tr", "ul",
}
SKIP_TAGS = {"script", "style", "noscript", "svg", "template"}


def clean_inline(value: str) -> str:
    return re.sub(r"\s+", " ", value.replace("\xa0", " ")).strip()


def clean_block(value: str) -> str:
    lines = [re.sub(r"[\t\f\v ]+", " ", line).strip() for line in value.replace("\xa0", " ").splitlines()]
    return re.sub(r"\n{3,}", "\n\n", "\n".join(line for line in lines if line)).strip()


class MarkdownHTMLParser(HTMLParser):
    def __init__(self, source: str):
        super().__init__(convert_charrefs=True)
        self.source = source
        self.parts: list[str] = []
        self.skip_depth = 0
        self.capture_depth = 0
        self.mode = "body"
        self.pre_depth = 0
        self.has_pre = bool(re.search(r"<pre(?:\s|>)", source, flags=re.I))
        self.has_main = bool(re.search(r"<main(?:\s|>)", source, flags=re.I))
        self.has_article = bool(re.search(r"<article(?:\s|>)", source, flags=re.I))
        if self.has_pre:
            self.mode = "pre"
        elif self.has_main:
            self.mode = "main"
        elif self.has_article:
            self.mode = "article"
        self.active = self.mode == "body"
        self.href: str | None = None

    def handle_starttag(self, tag: str, attrs):
        attrs = dict(attrs)
        if tag in SKIP_TAGS:
            self.skip_depth += 1
        if self.mode == "pre":
            if tag == "pre":
                self.pre_depth += 1
                self.active = True
        elif self.mode in {"main", "article"} and tag == self.mode:
            self.capture_depth += 1
            self.active = True
        if not self.active or self.skip_depth:
            return
        if tag in BLOCK_TAGS:
            self.parts.append("\n")
        if tag in {"h1", "h2", "h3", "h4", "h5", "h6"}:
            self.parts.append("#" * int(tag[1]) + " ")
        elif tag == "li":
            self.parts.append("- ")
        elif tag in {"td", "th"}:
            self.parts.append(" | ")
        elif tag == "a":
            self.href = attrs.get("href")
            if self.href:
                self.parts.append("[")
        elif tag == "br":
            self.parts.append("\n")

    def handle_endtag(self, tag: str):
        if self.mode == "pre" and tag == "pre":
            self.pre_depth = max(0, self.pre_depth - 1)
            if self.pre_depth == 0:
                self.active = False
        elif self.mode in {"main", "article"} and tag == self.mode:
            self.capture_depth = max(0, self.capture_depth - 1)
            if self.capture_depth == 0:
                self.active = False
        if self.active and not self.skip_depth:
            if tag in BLOCK_TAGS:
                self.parts.append("\n")
            if tag == "a" and self.href:
                self.parts.append(f"]({self.href})")
                self.href = None
        if tag in SKIP_TAGS:
            self.skip_depth = max(0, self.skip_depth - 1)

    def handle_data(self, data: str):
        if self.active and not self.skip_depth:
            self.parts.append(data)

    def markdown(self) -> str:
        return clean_block("".join(self.parts))


def html_to_markdown(source: str) -> str:
    parser = MarkdownHTMLParser(source)
    parser.feed(source)
    parser.close()
    return parser.markdown()


def xml_text(element: ET.Element) -> str:
    return clean_inline("".join(element.itertext()))


def xml_children_to_markdown(element: ET.Element, output: list[str], depth: int = 0):
    for child in element:
        tag = child.tag.split("}")[-1].lower()
        if tag == "head":
            text = xml_text(child)
            if text:
                output.append(f"{'#' * min(6, max(1, depth + 1))} {text}\n")
        elif tag in {"p", "note", "source", "cita", "auth", "date", "doc", "doc_a", "euautre"}:
            text = xml_text(child)
            if text:
                output.append(text + "\n")
        elif tag == "table":
            for row in child.iter():
                if row.tag.split("}")[-1].lower() == "tr":
                    cells = [xml_text(cell) for cell in row if cell.tag.split("}")[-1].lower() in {"th", "td"}]
                    if cells:
                        output.append("| " + " | ".join(cells) + " |\n")
        else:
            xml_children_to_markdown(child, output, depth + 1)


def xml_to_markdown(source: bytes) -> str:
    root = ET.fromstring(source)
    output: list[str] = []
    xml_children_to_markdown(root, output)
    return clean_block("\n".join(output))


def pdf_to_markdown(path: Path) -> tuple[str, int]:
    reader = PdfReader(path)
    output: list[str] = []
    for number, page in enumerate(reader.pages, 1):
        output.append(f"## Page {number}\n")
        text = clean_block(page.extract_text() or "")
        if text:
            output.append(text)
    return "\n".join(output).strip() + "\n", len(reader.pages)


def metadata(path: Path, converter: str, pages: int | None = None) -> str:
    values = [
        "---",
        f'source_original: "{path.as_posix()}"',
        f'format_original: "{path.suffix.lower().lstrip(".")}"',
        f'conversion: "{converter}"',
    ]
    if pages is not None:
        values.append(f'pages: {pages}')
    values.extend(["statut: \"Conversion automatique ; le texte d'origine fait foi en cas d'écart.\"", "---", ""])
    return "\n".join(values)


def convert_file(source: Path, destination: Path, repo: Path) -> dict:
    relative = source.relative_to(repo)
    suffix = source.suffix.lower()
    destination.parent.mkdir(parents=True, exist_ok=True)
    pages = None
    if suffix == ".pdf":
        body, pages = pdf_to_markdown(source)
        converter = "pypdf"
    elif suffix in {".html", ".xhtml", ".htm"}:
        body = html_to_markdown(source.read_text(errors="replace"))
        converter = "html-parser"
    elif suffix == ".xml":
        body = xml_to_markdown(source.read_bytes())
        converter = "xml-elementtree"
    elif suffix in {".md", ".markdown"}:
        body = source.read_text()
        converter = "copie-markdown"
    else:
        raise ValueError(f"Format non pris en charge : {relative}")

    if converter != "copie-markdown":
        body = metadata(relative, converter, pages) + "\n" + body
    destination.write_text(body.rstrip() + "\n")
    characters = len(body)
    return {
        "source": relative.as_posix(),
        "markdown": destination.relative_to(repo).as_posix(),
        "conversion": converter,
        "pages": pages,
        "caracteres": characters,
        "statut": "ok" if characters > 100 else "a_verifier",
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo", type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument("--only", type=str, default="", help="Filtre les chemins sources contenant ce texte")
    args = parser.parse_args()
    repo = args.repo.resolve()
    sources = repo / "sources"
    output = repo / "markdown"
    output.mkdir(exist_ok=True)

    paths = sorted(path for path in sources.rglob("*") if path.is_file() and args.only in str(path))
    supported = {".pdf", ".html", ".xhtml", ".htm", ".xml", ".md", ".markdown"}
    results = []
    for source in paths:
        if source.suffix.lower() not in supported:
            continue
        destination = output / source.relative_to(sources).with_suffix(".md")
        results.append(convert_file(source, destination, repo))

    (output / "_MANIFEST.json").write_text(json.dumps(results, ensure_ascii=False, indent=2) + "\n")
    lines = [
        "# Corpus converti en Markdown",
        "",
        "Les originaux sont conservés dans `sources/`. Les fichiers convertis reproduisent leur arborescence dans `markdown/`.",
        "Chaque conversion indique le fichier d’origine et, pour les PDF, les numéros de page.",
        "Les conversions automatiques sont des aides à la recherche et à la rédaction : le document d’origine fait foi en cas d’écart.",
        "",
        f"**{len(results)} documents convertis.**",
        "",
        "| Document Markdown | Origine | Caractères | Statut |",
        "| --- | --- | ---: | --- |",
    ]
    for result in results:
        target = result['markdown'].removeprefix('markdown/')
        lines.append(
            f"| [{result['markdown']}]({target}) | `{result['source']}` | {result['caracteres']} | {result['statut']} |"
        )
    (output / "README.md").write_text("\n".join(lines) + "\n")
    warnings = [result for result in results if result["statut"] != "ok"]
    print(f"{len(results)} documents convertis dans {output}")
    if warnings:
        print(f"{len(warnings)} documents à vérifier :")
        for result in warnings:
            print(f"- {result['source']}")


if __name__ == "__main__":
    main()
