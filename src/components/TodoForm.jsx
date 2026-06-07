import { useEffect, useState } from 'react';
import { useTodos } from '../context/TodoContext';

// Todo 제목과 날짜를 입력받아 새 일정을 추가하는 컴포넌트이다.
function TodoForm({ initialDate = '' }) {
  // 전역 상태에 정의된 Todo 추가 함수를 가져온다.
  const { addTodo } = useTodos();

  // 사용자가 입력한 Todo 제목을 저장하는 State이다.
  const [title, setTitle] = useState('');

  // 사용자가 선택한 날짜를 저장하는 State이다.
  const [date, setDate] = useState(initialDate);

  // 캘린더에서 다른 날짜를 누르고 Todo 페이지로 이동했을 때 날짜 입력값을 갱신한다.
  useEffect(() => {
    setDate(initialDate);
  }, [initialDate]);

  // form이 제출될 때 실행되는 이벤트 처리 함수이다.
  function handleSubmit(event) {
    // HTML form의 기본 새로고침 동작을 막는다.
    event.preventDefault();

    // 공백만 입력한 경우 일정이 추가되지 않도록 검사한다.
    if (title.trim() === '') {
      alert('할 일 내용을 입력해 주세요.');
      return;
    }

    // 날짜가 선택되지 않은 경우 안내 메시지를 표시한다.
    if (date === '') {
      alert('날짜를 선택해 주세요.');
      return;
    }

    // 앞뒤 공백을 제거한 제목과 선택 날짜를 전역 상태에 추가한다.
    addTodo(title.trim(), date);

    // 일정 추가 후 제목 입력창만 비워 연속해서 입력할 수 있게 한다.
    setTitle('');
  }

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="section-kicker">새 일정</p>
          <h2>Todo 추가</h2>
        </div>
      </div>

      {/* onSubmit을 사용하면 버튼 클릭과 Enter 입력을 같은 함수로 처리할 수 있다. */}
      <form className="todo-form" onSubmit={handleSubmit}>
        <label className="form-field">
          <span>할 일</span>
          <input
            type="text"
            value={title}
            placeholder="예: 프로젝트 보고서 작성"
            onChange={(event) => setTitle(event.target.value)}
          />
        </label>

        <label className="form-field">
          <span>날짜</span>
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
          />
        </label>

        <button className="primary-button" type="submit">
          일정 추가
        </button>
      </form>
    </section>
  );
}

export default TodoForm;
