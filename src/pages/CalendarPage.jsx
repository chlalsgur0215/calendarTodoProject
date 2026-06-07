import Calendar from '../components/Calendar';
import TodayInfo from '../components/TodayInfo';

// 오늘 날짜 정보와 월간 캘린더를 보여주는 페이지이다.
function CalendarPage() {
  return (
    <div className="page-container">
      <TodayInfo />
      <Calendar />
    </div>
  );
}

export default CalendarPage;
