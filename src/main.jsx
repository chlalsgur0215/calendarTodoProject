import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { TodoProvider } from './context/TodoContext';
import './styles/global.css';

// index.html의 id가 root인 엘리먼트를 React 애플리케이션의 시작점으로 사용한다.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/*
      browser, Hash가 최상위 컴포넌트 , Routes는 감싸는 컨테이너, 컴포넌트, Route는 컴포넌트 정의
    */}
    <HashRouter>
      {/* TodoProvider 안쪽의 모든 컴포넌트가 Todo 전역 상태를 사용할 수 있다. */}
      <TodoProvider>
        <App />
      </TodoProvider>
    </HashRouter>
  </React.StrictMode>,
);
