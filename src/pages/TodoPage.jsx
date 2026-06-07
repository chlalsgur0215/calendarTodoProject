import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import TodoSummary from '../components/TodoSummary';
import { useTodos } from '../context/TodoContext';

// Todo 추가 폼과 전체 Todo 목록을 보여주는 페이지이다.
function TodoPage() {
  // URL의 ?date=값을 읽기 위해 React Router의 useSearchParams Hook을 사용한다.
  const [searchParams] = useSearchParams();

  // 캘린더에서 전달한 날짜가 있으면 TodoForm의 초기 날짜로 사용한다.
  const selectedDate = searchParams.get('date') || '';

  const { todos, toggleTodo, deleteTodo } = useTodos();

  // 완료된 Todo 개수를 계산하고 todos가 변경될 때만 다시 계산한다.
  const completedCount = useMemo(
    () => todos.filter((todo) => todo.completed).length,
    [todos],
  );

  // 최신 날짜가 위에 보이도록 원본 배열을 복사한 후 정렬한다.
  const sortedTodos = useMemo(
    () => [...todos].sort((first, second) => second.date.localeCompare(first.date)),
    [todos],
  );

  return (
    <div className="page-container">
      <section className="page-title-area">
        <p className="section-kicker">개인 일정 관리</p>
        <h1>Todo List</h1>
        <p>일정을 추가하고 완료 여부를 관리할 수 있습니다.</p>
      </section>

      <TodoSummary
        totalCount={todos.length}
        completedCount={completedCount}
      />

      <TodoForm initialDate={selectedDate} />

      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="section-kicker">전체 일정</p>
            <h2>등록된 Todo</h2>
          </div>
        </div>

        <TodoList
          todos={sortedTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          emptyMessage="등록된 일정이 없습니다. 위 입력창에서 일정을 추가해 주세요."
        />
      </section>
    </div>
  );
}

export default TodoPage;
