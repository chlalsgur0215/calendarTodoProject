import { Link, useNavigate, useParams } from 'react-router-dom';
import { useTodos } from '../context/TodoContext';

// URL의 id에 해당하는 Todo 한 개를 상세하게 보여주는 페이지이다.
function TodoDetailPage() {
  // /todos/:id의 id 값을 문자열로 가져온다.
  const { id } = useParams();

  // 버튼 클릭 후 이전 화면 또는 다른 URL로 이동하기 위해 사용한다.
  const navigate = useNavigate();

  const { todos, toggleTodo, deleteTodo } = useTodos();

  // URL의 id는 문자열이므로 Number 함수로 숫자로 변환하여 비교한다.
  const todo = todos.find((item) => item.id === Number(id));

  // 해당 id의 Todo가 없으면 상세 화면 대신 안내 화면을 표시한다.
  if (!todo) {
    return (
      <div className="page-container">
        <section className="panel error-panel">
          <p className="section-kicker">Todo 오류</p>
          <h1>일정을 찾을 수 없습니다.</h1>
          <p>삭제되었거나 존재하지 않는 일정입니다.</p>
          <Link className="primary-link" to="/todos">
            Todo List로 이동
          </Link>
        </section>
      </div>
    );
  }

  // 삭제 확인 후 Todo를 삭제하고 목록 화면으로 이동한다.
  function handleDelete() {
    const isConfirmed = window.confirm('이 일정을 삭제하시겠습니까?');

    if (isConfirmed) {
      deleteTodo(todo.id);
      navigate('/todos');
    }
  }

  return (
    <div className="page-container">
      <section className="panel detail-panel">
        <p className="section-kicker">Todo 상세</p>
        <h1 className={todo.completed ? 'detail-title completed-text' : 'detail-title'}>
          {todo.title}
        </h1>

        <dl className="detail-list">
          <div>
            <dt>일정 날짜</dt>
            <dd>{todo.date}</dd>
          </div>

          <div>
            <dt>완료 상태</dt>
            <dd>{todo.completed ? '완료' : '진행 중'}</dd>
          </div>
        </dl>

        <div className="detail-actions">
          <button
            className="primary-button"
            type="button"
            onClick={() => toggleTodo(todo.id)}
          >
            {todo.completed ? '진행 중으로 변경' : '완료로 변경'}
          </button>

          <button className="delete-button large" type="button" onClick={handleDelete}>
            일정 삭제
          </button>

          <button className="secondary-button" type="button" onClick={() => navigate(-1)}>
            이전 화면
          </button>
        </div>
      </section>
    </div>
  );
}

export default TodoDetailPage;
