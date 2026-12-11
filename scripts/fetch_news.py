#!/usr/bin/env python3
# -*- coding: utf-8 -*-

import json
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone, timedelta

HKT = timezone(timedelta(hours=8))

FEEDS = {
    "6": [
        ("NHK \u4e3b\u8981", "https://www3.nhk.or.jp/rss/news/cat0.xml"),
        ("NHK \u7d4c\u6e08", "https://www3.nhk.or.jp/rss/news/cat5.xml"),
    ],
    "2": [
        ("NHK \u6587\u5316\u30fb\u30a8\u30f3\u30bf\u30e1", "https://www3.nhk.or.jp/rss/news/cat2.xml"),
        ("NHK \u79d1\u5b66\u30fb\u533b\u7642", "https://www3.nhk.or.jp/rss/news/cat3.xml"),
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
            for entry in entries:
                t = entry["title"]
                if t in seen_titles:
                    continue
                seen_titles.add(t)
                if scene_id == "6":
                    place_hint = "\u55ba\u5c45\u9152\u5c4b\u4e00\u908a\u98df\u4e32\u71d2\u4e00\u908a\u50be"
                else:
                    place_hint = "\u5750\u55ba\u5496\u5561\u5e97\u6162\u6162\u50be"
                collected.append({
                    "id": f"nhk_{scene_id}_{len(collected)+1}",
                    "label": f"\U0001f4f0 [{tag}] {t}",
                    "prompt": f"\u6211\u60f3\u540c\u4f60\u50be\u4e0b\u4eca\u65e5\u65e5\u672c\u65b0\u805e\uff1a{t}\u3002\u8acb\u7528\u5ee3\u6771\u8a71\u5e6b\u6211\u62c6\u89e3\u5462\u55ae\u65b0\u805e\u91cd\u9ede\uff0c\u518d\u6559\u4e00\u53e5\u76f8\u95dc\u5be6\u7528\u65e5\u6587\uff01",
                    "localTurn": {
                        "emotion": "expectant",
                        "cantonese_chat": f"\u4eca\u65e5\u65e5\u672c\u65b0\u805e\u8b1b\u7dca\u300c{t}\u300d\uff01{place_hint}\u5462\u985e\u6700\u65b0\u6642\u4e8b\u6700\u8cbc\u5730\uff08\u958b\u555f\u8a2d\u5b9a\u5165\u9762\u5605 AI \u81ea\u7531\u5c0d\u8a71\u5f15\u64ce\u4ef2\u53ef\u4ee5\u5373\u6642\u6df1\u5ea6\u62c6\u89e3\u7d30\u7bc0\uff09\uff5e",
                        "japanese_demo": "\u4eca\u65e5\u306e\u30cb\u30e5\u30fc\u30b9\u3067\u8a71\u984c\u306b\u306a\u3063\u3066\u308b\u306d\uff01",
                        "romaji": "Ky\u014d no ny\u016bsu de wadai ni natte ru ne!",
                        "kana_units": [
                            ["\u4eca\u65e5", "ky\u014d"], ["\u306e", "no"], ["\u30cb\u30e5\u30fc\u30b9", "ny\u016bsu"], ["\u3067", "de"],
                            ["\u8a71\u984c", "wadai"], ["\u306b", "ni"], ["\u306a\u3063\u3066", "natte"], ["\u308b", "ru"],
                            ["\u306d", "ne"], ["\uff01", ""]
                        ],
                        "cantonese_meaning": "\u3010\u540c\u884c\u53e3\u8a9e\u3011\u300c\u4eca\u65e5\u65b0\u805e\u5ea6\u6210\u70ba\u71b1\u8a71\u5462\uff01\u300d\uff08\u8a71\u984c\u306b\u306a\u308b\uff1d\u6210\u70ba\u71b1\u9580\u8a71\u984c\uff09",
                        "cantonese_followup": "\u4f60\u5c0d\u5462\u55ae\u65b0\u805e\u6709\u54a9\u7747\u6cd5\uff1f\u5b9a\u4fc2\u60f3\u5c07\u8a73\u7d30\u5831\u9053\u8cbc\u843d\u4e0b\u9762\u8f38\u5165\u6846\u540c\u6211\u50be\uff1f"
                    }
                })
                if len(collected) >= 4:
                    break
        except Exception as exc:
            print(f"Warning: failed to fetch {url}: {exc}")
        if len(collected) >= 4:
            break
    return collected


def main():
    now_hkt = datetime.now(HKT).strftime("%Y-%m-%d %H:%M HKT")
    scenes_data = {}
    for scene_id, feeds in FEEDS.items():
        topics = build_scene_topics(scene_id, feeds)
        if topics:
            scenes_data[scene_id] = topics

    if not scenes_data:
        raise RuntimeError("No RSS items fetched; aborting overwrite of news.json")

    payload = {
        "version": "1.7.5",
        "updated_hkt": now_hkt,
        "scenes": scenes_data,
    }
    with open("news.json", "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)
    print(f"Updated news.json at {now_hkt} with {sum(len(v) for v in scenes_data.values())} items.")


if __name__ == "__main__":
    main()
