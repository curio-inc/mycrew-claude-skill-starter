# Claude Code 스킬을 테스트하고 등록하기

설치 없이 [한국어 브라우저 실습](https://curio-inc.github.io/mycrew-claude-skill-starter/ko/)에서 두 QA 기록에 근거해 초안을 검증해 보세요.

Release Readiness Brief는 변경 사항과 테스트 기록을 바탕으로 릴리스 요약을 작성하는 예제 스킬입니다. 테스트에서 확인한 결과와 아직 확인이 필요한 항목을 각각 기록합니다.

## 예제 실행

[설치 명령](../README.md#try-it-in-claude-code)으로 스킬을 설치한 뒤, 이 저장소에서 Claude Code를 열고 다음 명령을 실행하세요.

```text
/release-readiness-brief Read examples/release-notes.md and draft a release-readiness brief in Korean.
```

[예제 입력](../examples/release-notes.md)에서 CSV는 헤더 한 줄을 포함해 총 네 줄입니다. 대용량 내보내기 테스트와 운영 배포는 보류 중입니다. 생성된 요약에 이 세 가지 사실이 모두 반영되었는지 확인하세요.

## 로그에서 스킬 호출 확인하기

요약문이 그럴듯해 보여도 스킬 호출 여부는 로그에서 확인할 수 있습니다. 새 세션에서 각각 실행하고, 관련 요청과 대조 요청의 결과를 비교하세요. 아래 예제에서는 테스트 정보를 프롬프트에 직접 넣고 스킬 호출만 허용합니다.

```sh
prompt='CSV 헤더가 두 번 붙는 오류를 수정했습니다. 로컬 테스트에서 데이터 3건이 헤더 포함 4줄로 나왔습니다. 대용량 테스트와 운영 배포는 아직 진행하지 않았습니다. 한국어로 릴리스 준비 요약을 작성해 주세요.'
run_case() {
  claude -p --model haiku --effort low --no-session-persistence \
    --setting-sources project --strict-mcp-config --tools Skill \
    --permission-mode dontAsk --max-turns 3 \
    --output-format stream-json --verbose -- "$2" > "$1.jsonl"
}
run_case matching "$prompt"
run_case control '20 더하기 23은 얼마인가요? 숫자만 답해 주세요.'
run_case explicit "/release-readiness-brief $prompt"

jq -r 'select(.type=="assistant") | .message.content[]? | select(.type=="tool_use" and .name=="Skill") | .input.skill' matching.jsonl
jq -r 'select(.type=="result") | .result' explicit.jsonl
```

이 예제를 한 번 실행했을 때, 관련 요청에는 `release-readiness-brief` 도구 호출이 기록됐습니다. 대조 요청은 `43`만 반환했습니다. 슬래시 명령은 스킬을 직접 불러오므로 모델이 요청한 `Skill` 도구 호출 없이도 실행될 수 있습니다. 이 실행에서는 직접 호출한 요약도 로컬 CSV 네 줄을 기록했고 대용량 테스트와 운영 배포를 보류 상태로 남겼습니다.

자신의 스킬을 검사할 때도 호출 기록과 결과물의 정확성을 각각 확인하세요. 업무용 세션의 원본 로그를 공유할 때는 입력과 결과물에 내부 정보가 포함되는지 먼저 확인하세요.

## 내 스킬 등록

[예제 ZIP](https://github.com/curio-inc/mycrew-claude-skill-starter/releases/latest/download/release-readiness-brief.zip)에서 폴더 구성을 확인할 수 있습니다. 유료 ZIP을 등록할 때는 스킬의 입력, 결과물, 사용 예를 작성하고 ZIP을 첨부해 검토를 요청하세요. GitHub에 공개한 스킬을 원본 저장소로 연결하는 무료 페이지로 소개하려면 저장소 링크와 사용 예를 [info@join-mycrew.com](mailto:info@join-mycrew.com)으로 보내 주세요.

업로드하기 전에 이 저장소의 [ZIP 확인 도구](../examples/check-skill-zip.py)를 실행하세요. 저장소 루트에서 `python3 examples/check-skill-zip.py 파일.zip`으로 확인할 수 있습니다. 현재 폴더와 백업 폴더에 각각 `SKILL.md`가 있다면 두 경로가 표시됩니다. 등록할 폴더만 다시 압축하세요.

- [MyCrew 마켓플레이스 둘러보기](https://join-mycrew.com/ko/?utm_source=github&utm_medium=referral&utm_campaign=claude_skill_starter_ko)
- [MyCrew에서 스킬 등록하기](https://lp.join-mycrew.com/mycrew/sell/?lang=ko&destination=zip-create&utm_source=github&utm_medium=referral&utm_campaign=claude_skill_starter_ko)
