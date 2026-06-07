// 오늘 날짜를 년, 월, 일, 요일 형태로 표시하는 컴포넌트이다.
function TodayInfo() {
  // 현재 컴퓨터 시간을 기준으로 오늘 날짜 정보를 가진 Date 객체를 만든다.
  const today = new Date();

  // getFullYear()는 네 자리 연도를 반환한다.
  const year = today.getFullYear();

  // getMonth()는 0부터 시작하므로 실제 월을 표시하기 위해 1을 더한다.
  const month = today.getMonth() + 1;

  // getDate()는 현재 월의 날짜를 반환한다.
  const date = today.getDate();

  // getDay()는 일요일부터 토요일까지 0~6의 숫자를 반환한다.
  const dayIndex = today.getDay();

  // getDay()의 숫자를 화면에 표시할 한글 요일로 변경하기 위한 배열이다.
  const dayNames = ['일', '월', '화', '수', '목', '금', '토'];

  return (
    <section className="today-card">
      <p className="today-label">오늘</p>
      <h1 className="today-date">
        {year}년 {month}월 {date}일 {dayNames[dayIndex]}요일
      </h1>
      <p className="today-message">오늘 해야 할 일을 확인하고 기록해 보세요.</p>
    </section>
  );
}

export default TodayInfo;
