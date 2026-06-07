import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTodos } from '../context/TodoContext';

// 날짜 숫자를 항상 두 자리 문자열로 바꾸는 함수이다.
// 예: 6은 "06"으로 변환된다.
function padNumber(number) {
  return String(number).padStart(2, '0');
}

// 연도, 월, 일을 Todo에서 사용하는 YYYY-MM-DD 형식으로 변환한다.
function formatDate(year, month, day) {
  return `${year}-${padNumber(month + 1)}-${padNumber(day)}`;
}

// 월간 캘린더와 날짜별 Todo 개수를 표시하는 컴포넌트이다.
function Calendar() {
  // 현재 날짜를 기준으로 캘린더의 최초 연도와 월을 정한다.
  const today = new Date();

  // 캘린더에서 현재 보고 있는 연도를 저장한다.
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  // Date의 월은 0부터 시작하므로 0은 1월, 11은 12월이다.
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());

  // 날짜 클릭 후 Todo 페이지로 이동하기 위한 React Router Hook이다.
  const navigate = useNavigate();

  // 날짜별 일정 개수를 계산하기 위해 전역 Todo 목록을 가져온다.
  const { todos } = useTodos();

  // 캘린더 한 달에 출력할 빈칸과 날짜 정보를 계산한다.
  // 연도, 월, Todo 목록이 바뀔 때만 다시 계산하도록 useMemo를 사용한다.
  const calendarCells = useMemo(() => {
    // 해당 월 1일의 요일을 구한다. 일요일은 0, 토요일은 6이다.
    const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();

    // 다음 달의 0일은 현재 달의 마지막 날이므로 한 달의 총일수를 구할 수 있다.
    const lastDate = new Date(currentYear, currentMonth + 1, 0).getDate();

    // 1일 이전에 필요한 빈칸을 null 값으로 만든다.
    const emptyCells = Array(firstDayIndex).fill(null);

    // 1일부터 마지막 날짜까지의 숫자 배열을 만든다.
    const dateCells = Array.from({ length: lastDate }, (_, index) => index + 1);

    // 빈칸과 실제 날짜를 하나의 배열로 합쳐 map으로 출력할 수 있게 한다.
    return [...emptyCells, ...dateCells];
  }, [currentYear, currentMonth, todos]);

  // 현재 표시 중인 달에서 이전 달로 이동한다.
  function moveToPreviousMonth() {
    if (currentMonth === 0) {
      setCurrentYear((previousYear) => previousYear - 1);
      setCurrentMonth(11);
    } else {
      setCurrentMonth((previousMonth) => previousMonth - 1);
    }
  }

  // 현재 표시 중인 달에서 다음 달로 이동한다.
  function moveToNextMonth() {
    if (currentMonth === 11) {
      setCurrentYear((previousYear) => previousYear + 1);
      setCurrentMonth(0);
    } else {
      setCurrentMonth((previousMonth) => previousMonth + 1);
    }
  }

  // 오늘 날짜가 있는 현재 연도와 월로 다시 이동한다.
  function moveToToday() {
    setCurrentYear(today.getFullYear());
    setCurrentMonth(today.getMonth());
  }

  // 캘린더 날짜를 누르면 날짜를 Query String에 담아 Todo 페이지로 이동한다.
  function handleDateClick(day) {
    const selectedDate = formatDate(currentYear, currentMonth, day);
    navigate(`/todos?date=${selectedDate}`);
  }

  // 특정 날짜에 등록된 Todo 개수를 구한다.
  function getTodoCount(day) {
    const selectedDate = formatDate(currentYear, currentMonth, day);
    return todos.filter((todo) => todo.date === selectedDate).length;
  }

  // 특정 날짜가 오늘인지 확인한다.
  function isToday(day) {
    return (
      currentYear === today.getFullYear()
      && currentMonth === today.getMonth()
      && day === today.getDate()
    );
  }

  // 요일 제목을 출력하기 위한 배열이다.
  const weekNames = ['일', '월', '화', '수', '목', '금', '토'];

  return (
    <section className="panel calendar-panel">
      <div className="calendar-header">
        <button className="calendar-move-button" type="button" onClick={moveToPreviousMonth}>
          이전
        </button>

        <div className="calendar-title-area">
          <p className="section-kicker">월간 일정</p>
          <h2>{currentYear}년 {currentMonth + 1}월</h2>
          <button className="today-button" type="button" onClick={moveToToday}>
            오늘로 이동
          </button>
        </div>

        <button className="calendar-move-button" type="button" onClick={moveToNextMonth}>
          다음
        </button>
      </div>

      <div className="calendar-grid week-grid">
        {weekNames.map((weekName) => (
          <div className="week-name" key={weekName}>
            {weekName}
          </div>
        ))}
      </div>

      <div className="calendar-grid date-grid">
        {calendarCells.map((day, index) => {
          // null은 해당 월 1일 이전의 빈칸이므로 내용 없는 div를 반환한다.
          if (day === null) {
            return <div className="calendar-cell empty" key={`empty-${index}`} />;
          }

          const todoCount = getTodoCount(day);

          return (
            <button
              className={isToday(day) ? 'calendar-cell date-cell today' : 'calendar-cell date-cell'}
              type="button"
              key={day}
              onClick={() => handleDateClick(day)}
            >
              <span className="day-number">{day}</span>

              {/* 해당 날짜에 일정이 있을 때만 일정 개수를 표시한다. */}
              {todoCount > 0 && (
                <span className="todo-count">일정 {todoCount}개</span>
              )}
            </button>
          );
        })}
      </div>

      <p className="calendar-help">
        날짜를 누르면 선택한 날짜가 입력된 Todo 추가 화면으로 이동합니다.
      </p>
    </section>
  );
}

export default Calendar;
