// Todo 관련 데이터를 전역 상태로 관리하는 Context 컴포넌트인데
// 더 추가한 내용은 localStorage
import { createContext, useContext, useEffect, useState } from 'react';

// Todo 데이터를 저장할 localStorage의 key 이름이다.
const STORAGE_KEY = 'calendar-todos';

// Context의 기본값을 생성한다.
// 실제 값은 아래 TodoProvider의 value를 통해 전달된다.
const TodoContext = createContext(null);

// localStorage에 저장된 Todo 목록을 처음 한 번 읽어오는 함수이다.
function loadTodos() {
  // localStorage에서 문자열 형태로 저장된 데이터를 가져온다.
  const savedTodos = localStorage.getItem(STORAGE_KEY);

  // 저장된 데이터가 없다면 빈 배열을 반환한다.
  if (!savedTodos) {
    return [];
  }

  try {
    // JSON 문자열을 다시 자바스크립트 배열로 변환한다.
    return JSON.parse(savedTodos);
  } catch (error) {
    // 저장된 데이터 형식이 잘못된 경우 오류를 출력하고 빈 배열로 시작한다.
    console.error('저장된 Todo 데이터를 불러오지 못했습니다.', error);
    return [];
  }
}

// 하위 컴포넌트에 Todo 목록과 관련 함수를 전역 상태로 제공하는 컴포넌트이다.
export function TodoProvider({ children }) {
  // 함수 형태의 초기값을 사용하여 첫 렌더링에서만 localStorage를 읽는다.
  const [todos, setTodos] = useState(loadTodos);

  // todos 배열이 변경될 때마다 변경된 목록을 localStorage에 저장한다.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  // 새로운 Todo를 배열의 마지막에 추가하는 함수이다.
  function addTodo(title, date) {
    // Date.now()를 사용해 각 Todo를 구분할 수 있는 고유한 id를 만든다.
    const newTodo = {
      id: Date.now(),
      title,
      date,
      completed: false,
    };

    // 이전 배열을 직접 수정하지 않고 전개 연산자로 새로운 배열을 만든다.
    setTodos((previousTodos) => [...previousTodos, newTodo]);
  }

  // 선택한 Todo의 완료 여부를 반대로 변경하는 함수이다.
  function toggleTodo(id) {
    setTodos((previousTodos) =>
      previousTodos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo,
      ),
    );
  }

  // 선택한 id를 제외한 Todo만 남겨 삭제 기능을 수행한다.
  function deleteTodo(id) {
    setTodos((previousTodos) =>
      previousTodos.filter((todo) => todo.id !== id),
    );
  }

  // 여러 페이지와 컴포넌트가 함께 사용할 전역 상태와 함수를 한 객체로 묶는다.
  const contextValue = {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
  };

  return (
    <TodoContext.Provider value={contextValue}>
      {children}
    </TodoContext.Provider>
  );
}

// 각 컴포넌트에서 Context를 간단히 사용할 수 있도록 만든 함수이다.
export function useTodos() {
  const context = useContext(TodoContext);

  // TodoProvider 밖에서 잘못 호출한 경우 원인을 쉽게 확인할 수 있도록 오류를 발생시킨다.
  if (!context) {
    throw new Error('useTodos는 TodoProvider 안에서 사용해야 합니다.');
  }

  return context;
}
