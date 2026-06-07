import { Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import CalendarPage from './pages/CalendarPage';
import TodoPage from './pages/TodoPage';
import TodoDetailPage from './pages/TodoDetailPage';
import ErrorPage from './pages/ErrorPage';

// 애플리케이션의 공통 화면과 URL별 페이지를 연결하는 최상위 컴포넌트이다.
function App() {
  return (
    <div className="app">
      {/* 모든 페이지에서 공통으로 표시되는 상단 메뉴이다. 
      Header에서 Route에 대한 NavLink를 생성했고, App의 상위 컴포넌트에서 이미 HashRouter로 감싸놔서 가능.*/}
      <Header />

      {/* 페이지의 실제 내용이 표시되는 영역이다. */}
      <main className="main-content">
        <Routes>
          {/* 메인 화면 */}
          <Route path="/" element={<HomePage />} />

          {/* 월간 캘린더 화면 */}
          <Route path="/calendar" element={<CalendarPage />} />

          {/* 전체 Todo List 화면 */}
          <Route path="/todos" element={<TodoPage />} />

          {/* URL 파라미터 id에 해당하는 Todo 상세 화면 */}
          <Route path="/todos/:id" element={<TodoDetailPage />} />

          {/* 위에서 지정하지 않은 잘못된 URL은 오류 화면으로 이동한다. */}
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
