import TodoItem from './TodoItem';

// Todo 배열을 반복하여 TodoItem 컴포넌트 목록으로 출력하는 컴포넌트이다.
function TodoList({ todos, onToggle, onDelete, emptyMessage }) {
  // 목록이 비어 있을 때는 ul 대신 안내 문구를 표시한다.
  if (todos.length === 0) {
    return <p className="empty-message">{emptyMessage}</p>;
  }

  return (
    <ul className="todo-list">
      {/* map 함수로 Todo 배열의 각 객체를 TodoItem 컴포넌트로 변환한다. */}
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}

export default TodoList;
