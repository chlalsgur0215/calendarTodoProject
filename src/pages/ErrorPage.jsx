import { Link, useNavigate } from 'react-router-dom';

// 등록되지 않은 URL로 접근했을 때 표시되는 오류 페이지이다.
function ErrorPage() {
  // 사용자가 이전 페이지로 돌아갈 수 있도록 useNavigate Hook을 사용한다.
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <section className="panel error-panel">
        <p className="error-code">404</p>
        <h1>접속할 수 없는 URL입니다.</h1>
        <p>주소를 다시 확인하거나 아래 버튼으로 이동해 주세요.</p>

        <div className="detail-actions">
          <Link className="primary-link" to="/">
            홈으로 이동
          </Link>

          <button className="secondary-button" type="button" onClick={() => navigate(-1)}>
            이전 화면
          </button>
        </div>
      </section>
    </div>
  );
}

export default ErrorPage;
