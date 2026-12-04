# 用 Python 验证 AI 写的发布摘要

两份虚构的 QA 记录检查了同一项 CSV 导出功能。记录 A 数出四行，其中一行是表头。记录 B 数出三行，并说没有表头。两份记录都没有写构建编号。发布摘要应保留两份记录各自的结论，并把生产部署留在待确认状态。

你可以先用仓库自带的参考 JSON 试跑。只需要 Python 3 的标准库，离线即可完成，也不需要模型账号。

```sh
python3 examples/check-release-evidence.py examples/release-evidence-reference.json
```

这条命令会输出六项检查。如果要测试自己的技能，可以用 [QA 原始记录](../examples/release-notes-conflicting.md) 生成一份同结构的 JSON，再把那份文件传给脚本。应由业务规则确定预期结果，且要检查摘要里留给发布负责人的问题是否能帮助解开分歧。

## 试三个失败的例子

复制[参考 JSON](../examples/release-evidence-reference.json)到本地的 `draft.json`，每次只改一处，运行 `python3 examples/check-release-evidence.py draft.json`。

| 改动 | 应看到的结果 |
| --- | --- |
| 把 `production_status` 改为 `"done"` | 生产部署的检查失败，退出码为 1。 |
| 删掉 `observations.B` | B 的行数与表头、B 的构建编号两项检查失败，退出码为 1。 |
| 在同一层额外加入一条 `"production_status": "done"`，保留原有的 `"pending"` | 输入被拒绝，退出码为 2。 |

部分 JSON 解析器会默默采用同名键的最后一个值。这里给标准库的 `json.loads` 传入 `object_pairs_hook`，在字段覆盖之前检查每个对象。即使重复字段最后的值正好通过业务规则，也会报告输入格式有问题。你可以交换两个 `production_status` 的顺序重试。

脚本针对这两份虚构记录。用于真实项目时，请用自己的 QA 记录替换行数和表头规则，并明确谁能确认构建编号和部署状态。

## 分享你写的技能

Curio 为 [MyCrew 技能市集](https://join-mycrew.com/?utm_source=github&utm_medium=referral&utm_campaign=zh_cn_python_release_evidence) 制作了这个练习。你可以提交 GitHub 原始仓库和一段使用示例，免费展示公开技能。我们可协助制作日文介绍并向日本开发者推广。你也可以[了解 ZIP 上架与推荐分成](../README.md#list-your-own-skill-on-mycrew)。

[点击这里登记免费上架](mailto:info@join-mycrew.com?subject=MyCrew%20free%20skill%20listing)
