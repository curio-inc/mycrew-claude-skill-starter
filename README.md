# Build and package a Claude skill

[한국어](guides/ko.md) · [Tiếng Việt](guides/vi.md) · [Bahasa Indonesia](guides/id.md) · [ภาษาไทย](guides/th.md) · [繁體中文・台灣](guides/zh-tw.md) · [繁體中文・澳門](guides/zh-mo.md) · [Português (Brasil)](guides/pt-br.md) · [Português (Portugal)](guides/pt-pt.md) · [Español](guides/es.md) · [Français](guides/fr.md) · [Deutsch](guides/de.md) · [العربية](https://gist.github.com/marikkadayo/7844cd01944c1c5b7f3de0fa5404fcdd#file-claude-code-release-note-check-arabic-md)

Try a small Claude Code skill, inspect what it produces, and package it for sharing. The example turns fictional change notes and test evidence into a release-readiness brief.

[Nederlands: controleer de uitvoer van een CSV-opschoonskill](guides/nl.md) · [Türkçe: Claude Code becerisini test et ve paylaş](guides/tr.md) · [Česky: ověřte výstup pomocí Pythonu](guides/cs.md)

가입이나 설치 없이 [한국어로 브라우저 실습하기](https://curio-inc.github.io/mycrew-claude-skill-starter/ko/).
[Thử bài tập tiếng Việt trên trình duyệt](https://curio-inc.github.io/mycrew-claude-skill-starter/vi/).

[Try the release evidence exercise in your browser](https://curio-inc.github.io/mycrew-claude-skill-starter/). No download or account is needed.

[Prueba el ejercicio en español en tu navegador](https://curio-inc.github.io/mycrew-claude-skill-starter/es/), sin descargas ni registro.

[Faça o exercício no navegador em português do Brasil](https://curio-inc.github.io/mycrew-claude-skill-starter/pt-br/), sem conta ou instalação.

繁體中文瀏覽器練習：[台灣](https://curio-inc.github.io/mycrew-claude-skill-starter/zh/?region=tw) · [澳門](https://curio-inc.github.io/mycrew-claude-skill-starter/zh/?region=mo)。免下載、免登入，可檢查互相矛盾的 QA 紀錄並找到技能刊登方式。

[台灣繁體中文：檢查日文技術文件的譯文](guides/japanese-to-zh-tw-check.md)。

[Test a release draft against conflicting QA evidence with Node.js](guides/node-release-check.md).

[Prepare a three-minute agent demo with checkable evidence](guides/hackathon-demo-evidence.md).

[Download the offline browser exercise in Arabic and French](https://github.com/curio-inc/mycrew-claude-skill-starter/releases/download/v1.2.0/offline-skill-eval-ar-fr.zip). Open the extracted HTML and check what happens when an unverified deployment is marked complete.

[简体中文：用 Python 验证 AI 写的发布摘要](guides/zh-cn-python-release-check.md)

## Try it in Claude Code

Clone this repository and copy the skill into Claude Code’s project skills folder.

```sh
git clone https://github.com/curio-inc/mycrew-claude-skill-starter.git
cd mycrew-claude-skill-starter
mkdir -p .claude/skills
cp -R skills/release-readiness-brief .claude/skills/
claude
```

Run this command at the Claude Code prompt.

```text
/release-readiness-brief Read examples/release-notes.md and draft a release-readiness brief.
```

Compare the result with the [sample brief](examples/release-brief.md). In the fictional local test, the CSV contains four lines, including one header. The large-export test and production deployment are still pending. This is a good check for any release-summary skill. The generated text should preserve where each result came from and which checks are still open.

To adapt the skill, review [SKILL.md](skills/release-readiness-brief/SKILL.md) and replace the [fictional notes](examples/release-notes.md) with a new non-sensitive example. Claude Code runs in your own account.

## Install and try the skill in Codex

From an existing Git repository, use the GitHub CLI to install the pinned sample into the current project.

```sh
gh skill install curio-inc/mycrew-claude-skill-starter release-readiness-brief@v1.1.0 --agent codex --scope project
```

Save the [two conflicting QA notes](examples/release-notes-conflicting.md) as `release-notes.md` in that project. With Codex signed in, run the skill in a read-only session.

```sh
codex exec --ignore-user-config --ephemeral --sandbox read-only --json \
  'Use $release-readiness-brief to draft a release-readiness brief from release-notes.md. Inspect the project skill file. Keep both QA results and identify what still needs to be confirmed.'
```

Look for the read of `.agents/skills/release-readiness-brief/SKILL.md` in the JSON trace. The brief should keep the four-line result with a header and the three-line result without one. Confirm it asks which build was tested and leaves production deployment pending.

## Install the Claude Code plugin

In Claude Code v2.1.292 or later, install the published plugin from your project directory.

```sh
claude plugin install mycrew-skill-starter --marketplace curio-inc/mycrew-claude-skill-starter --scope project
```

To try a fixed copy for one session, [download the plugin ZIP](https://github.com/curio-inc/mycrew-claude-skill-starter/releases/download/v1.2.0/mycrew-skill-starter-plugin.zip), extract it, and use `claude --plugin-dir /path/to/mycrew-skill-starter`. The bundle contains one instructions-only skill, its manifest, and the fictional release notes used below.

You can also add the marketplace and install from the Claude Code prompt.

```text
/plugin marketplace add curio-inc/mycrew-claude-skill-starter
/plugin install mycrew-skill-starter@mycrew-examples
```

Reload Claude Code with `/reload-plugins`, then run the namespaced skill against a local file with release notes. Run this example from the cloned repository or the extracted bundle to use the included file.

```text
/mycrew-skill-starter:release-readiness-brief Read release-notes.md and draft a release-readiness brief.
```

Use the [fictional notes](examples/release-notes.md) to try it without project data. The plugin contains the same example skill as the standalone ZIP and requires no additional services.

## Install just the skill in an existing project

From a Git repository, the GitHub CLI can install the sample at a fixed version. This installs only the skill. The sample notes are available [in this repository](examples/release-notes.md).

```sh
gh skill install curio-inc/mycrew-claude-skill-starter release-readiness-brief@v1.1.0 --agent claude-code --scope project
```

For another practical test, use the [enquiry workflow exercise](guides/enquiry-review.md) to check that unresolved facts stay unresolved and a draft never becomes an approved send.

## Package the skill

[Download the example ZIP](https://github.com/curio-inc/mycrew-claude-skill-starter/releases/latest/download/release-readiness-brief.zip), or run these commands from the repository root.

```sh
cd skills
python3 -m zipfile -c ../release-readiness-brief.zip release-readiness-brief
python3 -m zipfile -l ../release-readiness-brief.zip
```

This ZIP includes one skill directory with a nonempty UTF-8 `SKILL.md`. Package just the skill and its required files. MyCrew accepts ZIPs up to 768 KiB compressed.

Run the [local ZIP check](examples/check-skill-zip.py) from the repository root before uploading. Replace the ZIP name with the file you plan to submit.

```sh
python3 examples/check-skill-zip.py release-readiness-brief.zip
```

The script checks the ZIP size, file names and UTF-8 contents without extracting the archive, running its files or sending them anywhere. If both the current folder and a backup contain `SKILL.md`, it prints both paths so you can repackage just the current folder. MyCrew reviews the submitted ZIP.

## List your own skill on MyCrew

MyCrew is a marketplace for Claude skills operated by Curio. To list a paid ZIP, fill out the creator form, describe what the skill needs and what it produces, attach the file, and submit for review. [Request a free listing](https://curio-inc.github.io/mycrew-claude-skill-starter/#free-listing) for a skill you already share on GitHub. Send the original URL and a short usage example. MyCrew can help translate your listing into Japanese and promote it in Japan.

- Guides: [English](https://gist.github.com/marikkadayo/7ccc5a0ae4378acbd4654e3a980debd3#file-creator-zip-guide-en-md), [Tiếng Việt](https://gist.github.com/marikkadayo/7ccc5a0ae4378acbd4654e3a980debd3#file-creator-zip-guide-vi-md), [한국어](https://gist.github.com/marikkadayo/7ccc5a0ae4378acbd4654e3a980debd3#file-creator-zip-guide-ko-md), [繁體中文](https://gist.github.com/marikkadayo/7ccc5a0ae4378acbd4654e3a980debd3#file-creator-zip-guide-zh-tw-md).
- [Browse the MyCrew marketplace](https://join-mycrew.com/?utm_source=github&utm_medium=referral&utm_campaign=claude_skill_starter).

To recommend someone else’s skill, sign in, open a skill with a referral fee, and select **Share this tool** to copy your link. The seller sets the rate for each skill. An eligible purchase through your link earns a share of the sale. If you publish a paid skill, you can choose whether to offer a referral fee when you submit it. [Find eligible skills](https://join-mycrew.com/?category=all&referral=1#collection) · [Read how referral fees work](https://join-mycrew.com/guides/referral-fees/)

[Subscribe by email for MyCrew creator updates](https://curio-inc.github.io/mycrew-claude-skill-starter/#creator-updates).

[Register to list your skill on MyCrew](https://lp.join-mycrew.com/mycrew/sell/?lang=en&destination=zip-create&utm_source=github&utm_medium=referral&utm_campaign=claude_skill_starter)
