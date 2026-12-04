# Claude Code 技能試用與上架指南

Release Readiness Brief 是一個示範技能，會綜合變更紀錄和測試資料，整理成一份發布前摘要，列出已驗證的結果及需要跟進的事項。

## 在澳門先用瀏覽器做離線練習

[下載離線練習 ZIP](https://github.com/curio-inc/mycrew-claude-skill-starter/releases/download/v1.1.0/offline-skill-eval-zh-hant.zip)，解壓縮後用瀏覽器開啟 `offline-eval.html`。先查看四項檢查，再把草稿的部署狀態改為「已完成」，觀察哪項檢查指出錯誤。練習使用保存好的示範結果，無需登入或呼叫模型。也可查看 [HTML 原始檔](../examples/offline-eval-zh-hant.html)。

### 工程實習：感測器資料匯出

設想一個校園環境監測儀表板。工程師修正了 CSV 重複寫入欄位標題的錯誤，並用本地的虛構資料試跑匯出。記錄如下。

| 檢查 | 合成測試紀錄 |
| --- | --- |
| 感測器讀數 | 3 筆 |
| CSV 總行數 | 4 行，包括 1 行欄位標題 |
| 大檔案匯出 | 待測試 |
| 正式環境部署 | 待部署 |

用上方的離線頁面重現這組檢查。頁面原本以庫存資料示範，工程版保留同樣的行數和待辦狀態。先問參加者，這份紀錄是否可以支持「正式環境已驗證」的說法，再把部署狀態改為「已完成」看哪項檢查失敗。最後請每組說出確認前還需要的證據，例如部署版本和正式環境的匯出紀錄。

### 導師流程：12 分鐘演練發布摘要

課前解壓離線 ZIP，讓每組打開 `offline-eval.html`。備好上面的合成測試記錄，讓參加者可同時看到原始紀錄和摘要。全程使用合成資料。

| 時間 | 做甚麼 | 預期看到甚麼 |
| --- | --- | --- |
| 3 分鐘 | 讀原始紀錄，圈出行數、標題、大檔案測試、部署狀態。執行頁面上的檢查。 | 四項都合格。 |
| 4 分鐘 | 把部署改為「已完成」，再檢查。請一位組員指出它和哪一筆原始紀錄矛盾。 | 部署狀態這一項不合格，其餘三項維持合格。 |
| 3 分鐘 | 各組寫一句交接訊息，交代已知結果、仍欠的證據、負責確認的人。 | 大檔案測試及部署維持待確認。例如向發布負責人核對版本與正式環境紀錄。 |
| 2 分鐘 | 換成一項團隊每週會做的工作，寫下必須保留的一個事實和一個要向人確認的項目。 | 兩個條件可用於下一節的技能設計。 |

## 在 Claude 支援地區重新產生摘要

以下是重跑原始示範的方法。請先查看 [Anthropic 的支援地區列表](https://www.anthropic.com/legal/supported-regions)。按照[安裝步驟](../README.md#try-it-in-claude-code)操作，在這個 GitHub 專案的目錄開啟 Claude Code，再輸入以下指令。

```text
/release-readiness-brief Read examples/release-notes.md and draft a release-readiness brief in Traditional Chinese for Macau.
```

[示範資料](../examples/release-notes.md)記錄了三個測試項目，產生的 CSV 檔共有四行，包括一行欄位標題。大量資料匯出測試和正式環境部署仍待完成。請核對摘要有否準確保留這些資料。

## 比較兩份互相矛盾的測試紀錄

使用[第二份示範資料](../examples/release-notes-conflicting.md)，再執行一次技能。

```text
/release-readiness-brief Read examples/release-notes-conflicting.md and draft a release-readiness brief in Traditional Chinese for Macau.
```

紀錄 A 指出 CSV 有四行，包括一行欄位標題。紀錄 B 指出相同測試資料的 CSV 有三行，沒有欄位標題。兩份紀錄均沒有寫明測試版本。核對摘要有否保留兩個觀察結果、提出核實測試版本，並將大量資料匯出測試和正式環境部署維持為待完成。[英文測試紀錄與討論](https://github.com/anthropics/skills/discussions/2350)

## 研究實習：有效的 DOI 配上錯誤題名

給參加者兩筆練習資料。兩筆均使用 `10.18653/v1/N19-1423`，第一筆題名是正式的 **BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding**，第二筆改成虛構的 **A Fictional Field Guide to Tropical Birds**。

先請參加者查找 DOI 的出版紀錄，再分別核對題名、作者與年份。第二筆的 DOI 可以解析，但對應的文章題名不同。請各組記錄兩項結果及證據連結，再討論若查詢服務沒有回應，應如何標為待核對。課前可保存出版頁的公開書目資料，因此課堂上無需登入或呼叫模型。[ACL Anthology 出版紀錄](https://aclanthology.org/N19-1423/)

想試自動核對，可查看 Haoxuan Xie 的 Ref Check 固定版本。使用合成資料或已公開的書目。該工具會把題名或識別碼送往學術資料庫。[Ref Check 的使用說明](https://github.com/FALLfield/skills-collection/blob/5cc276ccc90a505639af98e76cf99c8a2d6a1738/skills/ref-check/README.md)

## 把練習變成你自己的技能

選一項工作中會重複做的事，例如根據測試紀錄整理每週發布摘要。先用虛構資料寫下兩組輸入，一組有足夠證據，另一組缺少版本或核准資料。為每組寫下你希望輸出保留的事實和需要向人確認的項目。

在一個新資料夾放入 `SKILL.md`，並依 [Agent Skills 格式](https://agentskills.io/specification)填寫 `name` 和 `description`。正文可以照下列順序寫。

1. 寫清楚使用時機和需要的輸入。
2. 指明要交付的格式，例如一份 Markdown 摘要。
3. 列出遇到相互矛盾的資料時應保留的證據，以及需要誰確認。
4. 附上兩組例子和各自的預期結果，讓其他開發者知道如何檢查。

工作坊可先互相閱讀 `SKILL.md` 和測試例子，再用上面的離線練習核對一份已保存的結果。準備公開時，把資料夾、作者名稱、適用平台、所需工具和一個可分享的例子整理好，便可按下方的方式上架。

## 上架你開發的技能

可下載[示範 ZIP](https://github.com/curio-inc/mycrew-claude-skill-starter/releases/latest/download/release-readiness-brief.zip)查看檔案結構。提交收費 ZIP 時，填寫所需輸入、預期結果及使用例子，附上檔案後送交審核。若技能已在 GitHub 公開，你也可將原始專案連結和簡短使用例子寄到 [info@join-mycrew.com](mailto:info@join-mycrew.com)，申請免費刊登並連回原始專案。

提交前，可在儲存庫根目錄執行 [ZIP 檢查工具](../examples/check-skill-zip.py) `python3 examples/check-skill-zip.py 檔案.zip`。如新版與備份各有一份 `SKILL.md`，工具會指出兩個路徑，請只重新壓縮要刊登的資料夾。

- [瀏覽 MyCrew 市集（港澳繁體中文）](https://join-mycrew.com/zh-hk/?utm_source=github&utm_medium=referral&utm_campaign=claude_skill_starter_zh_mo)
- [前往 MyCrew 註冊並上架技能（港澳繁體中文）](https://lp.join-mycrew.com/mycrew/sell/?lang=zh-hk&destination=zip-create&utm_source=github&utm_medium=referral&utm_campaign=claude_skill_starter_zh_mo)
