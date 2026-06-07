# 프로젝트 코드 설명

## 1. 강의 범위를 중심으로 사용한 내용

- JSX와 함수형 컴포넌트
- Props
- useState
- useEffect
- useMemo
- Context API와 useContext
- 이벤트 처리
- 조건부 렌더링
- map, filter를 이용한 리스트 처리
- 입력 Form
- React Router
- localStorage
- TypeScript interface와 Props 타입
- CSS Flex/Grid
- GitHub Pages 배포

## 2. 강의 내용 외에 추가된 최소 코드

### Date 객체를 이용한 월간 캘린더 계산

```javascript
new Date(year, month, 1).getDay();
```

해당 월의 1일이 무슨 요일인지 0~6 숫자로 구합니다.

```javascript
new Date(year, month + 1, 0).getDate();
```

다음 달의 0일은 현재 달의 마지막 날이라는 Date 객체의 특징을 이용하여 현재 달의 총 날짜 수를 구합니다.

### padStart를 이용한 날짜 형식 통일

```javascript
String(number).padStart(2, '0');
```

한 자리 숫자 앞에 0을 붙여 `2026-06-07` 형식으로 만듭니다.

### Query String을 이용한 날짜 전달

```javascript
navigate(`/todos?date=${selectedDate}`);
```

캘린더에서 선택한 날짜를 Todo 페이지로 전달합니다.

```javascript
const [searchParams] = useSearchParams();
const selectedDate = searchParams.get('date') || '';
```

Todo 페이지에서 URL의 date 값을 읽어 날짜 입력창의 초기값으로 사용합니다.

위 내용은 캘린더 날짜를 눌러 Todo를 추가하기 위한 최소한의 추가 코드입니다.
