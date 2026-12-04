# 測試並上架 Claude Code 技能

Release Readiness Brief 是一個範例技能，會依據變更紀錄與測試結果擬定發布摘要，並標明已驗證的結果與待確認事項。

## 執行範例

請依照[安裝步驟](../README.md#try-it-in-claude-code)安裝技能，在這個儲存庫中開啟 Claude Code，再輸入以下指令。

```text
/release-readiness-brief Read examples/release-notes.md and draft a release-readiness brief in Traditional Chinese for Taiwan.
```

在[範例資料](../examples/release-notes.md)中，CSV 共四行，其中一行是欄位標題。大量資料的匯出測試與正式環境部署都還在等待確認。請檢查產生的摘要是否保留這三項資訊。

[進階實作：用五個檢查驗證日文技術文件的台灣繁中譯文](japanese-to-zh-tw-check.md)。

## 上架自己的技能

下載[範例 ZIP](https://github.com/curio-inc/mycrew-claude-skill-starter/releases/latest/download/release-readiness-brief.zip)，即可查看資料夾結構。若要上架付費 ZIP，請填寫所需輸入、預期成果與使用案例，附上 ZIP 後送審。GitHub 上已公開的技能也可免費刊登並連回原始儲存庫，請將連結與簡短使用範例寄至 [info@join-mycrew.com](mailto:info@join-mycrew.com)。

上傳前可在這個儲存庫的根目錄執行 [ZIP 檢查工具](../examples/check-skill-zip.py) `python3 examples/check-skill-zip.py 檔案.zip`。若新版與備份各有一份 `SKILL.md`，工具會列出兩個路徑，請只重新壓縮要刊登的資料夾。

- [瀏覽 MyCrew 市集](https://join-mycrew.com/zh-tw/?utm_source=github&utm_medium=referral&utm_campaign=claude_skill_starter_zh_tw)
- [前往 MyCrew 註冊並上架技能](https://lp.join-mycrew.com/mycrew/sell/?lang=zh-tw&destination=zip-create&utm_source=github&utm_medium=referral&utm_campaign=claude_skill_starter_zh_tw)
