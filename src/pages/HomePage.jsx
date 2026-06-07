import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import TodayInfo from '../components/TodayInfo';
import TodoList from '../components/TodoList';
import TodoSummary from '../components/TodoSummary';
import { useTodos } from '../context/TodoContext';

// 메인 화면에서 오늘 날짜, 일정 요약, 오늘의 Todo를 보여주는 페이지이다.
function HomePage() {
  const { todos, toggleTodo, deleteTodo } = useTodos();

  // 오늘 날짜를 YYYY-MM-DD 형식으로 만든다.
  const today = new Date(); // 현재 날짜와 시간을 나타내는 Date 객체를 만들었음.
  const todayText = [
    today.getFullYear(), //정확한 네 자리 숫자로 가져오기 위해 FullYear() 사용
    String(today.getMonth() + 1).padStart(2, '0'), //월은 0부터 시작해서 +1해줌
    // padStart(2, '0')는 1자리 숫자일 때 앞에 0을 붙여서 2자리로 만들어준다.
    // 날짜를 YYYY-MM-DD 형식으로 만들기 위해 padStart를 사용.
    String(today.getDate()).padStart(2, '0'), //몇 일인지 가져옴. 1~31일, getDay()는 0~6 일~토 로 나옴
  ].join('-'); //가져온 데이터들을 join해줌 -로 구분

  //userMemo todos 배열이 바뀌면 filter 계산 재실행 후 결과 completedCount에 저장
  // 전체 Todo에서 완료된 일정의 개수를 계산한다. todo counter 역할
  // 오늘 남은 일정을 추가 하고싶었는데 너무 복잡해질듯 함.
  const completedCount = useMemo(
    () => todos.filter((todo) => todo.completed).length,
    [todos],
  );

  // 전체 Todo 중 오늘 날짜와 같은 일정만 선택한다.
  const todayTodos = useMemo(
    () => todos.filter((todo) => todo.date === todayText),
    [todos, todayText],
  );

  return (
    <div className="page-container">
      <TodayInfo />

      <TodoSummary
        totalCount={todos.length}
        completedCount={completedCount}
      />

      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="section-kicker">오늘의 일정</p>
            <h2>{todayText}</h2>
          </div>

          <Link className="primary-link" to={`/todos?date=${todayText}`}>
            오늘 일정 추가
          </Link>
        </div>

        <TodoList
          todos={todayTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          emptyMessage="오늘 등록된 일정이 없습니다."
        />
      </section>
    </div>
  );
}

export default HomePage;
