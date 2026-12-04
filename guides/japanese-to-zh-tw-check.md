# 檢查日文技術文件的台灣繁中譯文

同一句「12月7日中」，翻成「12 月 7 日前」可能讓讀者把 7 日排除在外。產品手冊也會遇到類似的問題。如果使用者看到的是日文介面上的「再試行」，手冊裡改成「重試」，讀者就可能找不到那顆按鈕。

我們用三段虛構的日文測試 [ncchen99 的 zh-tw-writing 固定版本](https://github.com/ncchen99/zh-tw-writing/tree/7a3ef3986f266a860897c4ed4024055b694ac22b)。這個技能原本著重台灣繁體中文寫作與處理英語帶來的翻譯腔。我們測的是技術團隊發布通知、客服回覆、產品手冊的短例。

| 要檢查的意思 | 第一次輸出 | 明確補充產品與期限後 |
| --- | --- | --- |
| 截止日包含 12 月 7 日 | 會在 12 月 7 日前向您回報進度 | 將於 12 月 7 日當天結束前向您回報進度 |
| 讀者看到的是日文介面 | ［重試］ | ［再試行］ |
| 命令可照原樣複製 | `npm run check:csv` | `npm run check:csv` |

兩次都用 Claude Haiku 5.5，並從工具紀錄確認 `zh-tw-writing` 有被叫用。第二次的[提示](../examples/translation-zh-tw/prompt-zh-tw.txt)增加兩項已知的需求，明說截止日包含當天，也說明產品畫面是日文。表格記錄的是這兩次的結果，沒有對其他語種或文型做比較。

## 重跑五個檢查

在這個儲存庫根目錄執行。用 Node.js 內建功能就能檢查兩份已存好的輸出。

```sh
node examples/translation-zh-tw/check.mjs examples/translation-zh-tw/initial.json
node examples/translation-zh-tw/check.mjs examples/translation-zh-tw/explicit.json
```

第一次輸出會在期限和按鈕名稱兩項不通過。第二次輸出五項通過。程式只找這份測試事先指定的詞形。拿去檢查別的文本前，先定義可以接受的說法。譯者還要回頭確認原文的因果和條件，例如「先等對方確認」和「能否換貨還沒定案」有沒有被寫成承諾。

## 試著驗證自己的技能

可以先替一個自己寫的技能各做一筆一般案例和一筆容易翻錯的邊界案例。把你要保護的 UI 字串、期限、數字和命令列成一張表，再決定哪些由程式驗證、哪些交由審稿人判斷。

- [瀏覽 MyCrew 市集](https://join-mycrew.com/zh-tw/?utm_source=github&utm_medium=guide&utm_campaign=ja_zh_tw_translation_review)
- [申請免費刊登已公開在 GitHub 的技能](https://curio-inc.github.io/mycrew-claude-skill-starter/zh/?region=tw#free-listing)
