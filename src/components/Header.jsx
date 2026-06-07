import { NavLink } from 'react-router-dom';

// 모든 페이지 상단에 표시되는 제목과 메뉴를 담당하는 컴포넌트이다.
function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        {/* 사이트 제목을 누르면 메인 화면으로 이동한다. */}
        <NavLink className="logo" to="/">
          Calendar Todo
        </NavLink>

        {/* React Router의 NavLink를 사용하여 새로고침 없이 화면을 이동한다. */}
        <nav className="navigation">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            홈
          </NavLink>

          <NavLink
            to="/calendar"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            캘린더
          </NavLink>

          <NavLink
            to="/todos"
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            Todo List
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
