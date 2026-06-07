# Calendar Todo

React와 Vite로 만든 캘린더 + Todo List 개인 일정 관리 웹사이트입니다.

## 주요 기능

- 오늘의 년, 월, 일, 요일 표시
- 이전 달 / 다음 달 / 오늘로 이동
- 날짜별 Todo 개수 표시
- 캘린더 날짜 클릭 후 해당 날짜가 입력된 Todo 추가 화면으로 이동
- Todo 추가, 완료 상태 변경, 삭제
- Todo 상세 페이지
- localStorage 저장
- 잘못된 URL 오류 화면

## REPORT2 요구사항 반영

- 5개 이상의 컴포넌트
- 3개 이상의 URL 화면
- useState, useEffect, useMemo 등 3개 이상의 Hook
- Context API 전역 상태
- TodoSummary.tsx TypeScript 컴포넌트
- GitHub Pages 배포 가능 구조

## 실행 방법

```bash
npm install
npm run dev
```

터미널에 표시되는 주소로 접속합니다.

## 빌드 확인

```bash
npm run build
```

## GitHub Pages 배포

1. GitHub에서 저장소를 생성합니다.
2. 프로젝트를 저장소에 업로드합니다.
3. 아래 명령어를 실행합니다.

```bash
npm run deploy
```

4. GitHub 저장소의 Settings > Pages에서 `gh-pages` 브랜치를 선택합니다.
5. 배포 주소는 일반적으로 다음 형식입니다.

```text
https://사용자명.github.io/저장소명/
```

이 프로젝트는 HashRouter를 사용하므로 배포된 주소에서 새로고침해도 React Router 경로 오류가 발생하지 않습니다.
