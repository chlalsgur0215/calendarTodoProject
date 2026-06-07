import { Link } from 'react-router-dom';

// Todo 한 개의 내용, 완료 처리, 상세 이동, 삭제 버튼을 표시하는 컴포넌트이다.
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={todo.completed ? 'todo-item completed' : 'todo-item'}>
      <label className="todo-check-area">
        {/* 체크박스 변경 시 부모에게 전달받은 완료 변경 함수를 실행한다. */}
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />

        <span className="todo-text-area">
          <strong className="todo-title">{todo.title}</strong>
          <span className="todo-date">{todo.date}</span>
        </span>
      </label>

      <div className="todo-actions">
        {/* 선택한 Todo의 id를 URL에 포함하여 상세 페이지로 이동한다. */}
        <Link className="text-button" to={`/todos/${todo.id}`}>
          상세
        </Link>

        <button
          className="delete-button"
          type="button"
          onClick={() => onDelete(todo.id)}
        >
          삭제
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
