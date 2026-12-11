#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
抓取 NHK 公開新聞 RSS 並生成供 Misaki-app 讀取的 news.json
排程：每日香港時間 18:00 (UTC 10:00)
"""

import json
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone, timedelta

HKT = timezone(timedelta(hours=8))

FEEDS = {
    "6": [
        ("NHK 主要", "https://www3.nhk.or.jp/rss/news/cat0.xml"),
        ("NHK 経済", "https://www3.nhk.or.jp/rss/news/cat5.xml"),
    ],
    "2": [
        ("NHK 文化・エンタメ", "https://www3.nhk.or.jp/rss/news/cat2.xml"),
        ("NHK 科学・医療", "https://www3.nhk.or.jp/rss/news/cat3.xml"),
    ],
}


def fetch_rss_items(url, limit=3):
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "MisakiAppNewsBot/1.0 (+https://github.com/Flame-stone-Kurashi/Misaki-app)"},
    )
    with urllib.request.urlopen(req, timeout=15) as resp:
        xml_bytes = resp.read()
    root = ET.fromstring(xml_bytes)
    items = []
    for item in root.findall(".//item"):
        title_el = item.find("title")
        link_el = item.find("link")
        if title_el is None or not title_el.text:
            continue
        title = title_el.text.strip()
        link = link_el.text.strip() if (link_el is not None and link_el.text) else ""
        items.append({"title": title, "link": link})
        if len(items) >= limit:
            break
    return items


def build_scene_topics(scene_id, feed_list):
    collected = []
    seen_titles = set()
    for tag, url in feed_list:
        try:
            entries = fetch_rss_items(url, limit=3)
            for idx, entry in enumerate(entries):
                t = entry["title"]
                if t in seen_titles:
                    continue
                seen_titles.add(t)
                place_hint =
