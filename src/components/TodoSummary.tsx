// 이 파일은 REPORT2의 TypeScript 적용 조건을 만족하기 위해 TSX로 작성하였다.

// 부모 컴포넌트에서 전달받을 Props의 자료형을 interface로 정의한다.
interface TodoSummaryProps {
  totalCount: number;
  completedCount: number;
}

// 전체 Todo 개수와 완료 개수를 화면에 표시하는 TypeScript 컴포넌트이다.
function TodoSummary({
  // 부모 컴포넌트(HomePage)에서 전달받은 props 2가지를 할당받고, 자료형은 interface로 지정함.
  totalCount,
  completedCount,
}: TodoSummaryProps) { 
  //상속은 아니고 지정해준거임 , 받는 props 객체 이름은 지정받는 인터페이스에서 정한 이름과 일치해야 한다. 
  // 전체 개수에서 완료 개수를 빼서 아직 남은 Todo 개수를 계산한다.
  const remainingCount: number = totalCount - completedCount;

  return (
    <section className="summary-grid" aria-label="일정 요약">
      <article className="summary-card">
        <span className="summary-label">전체 일정</span>
        <strong className="summary-number">{totalCount}</strong>
      </article>

      <article className="summary-card">
        <span className="summary-label">완료 일정</span>
        <strong className="summary-number">{completedCount}</strong>
      </article>

      <article className="summary-card">
        <span className="summary-label">남은 일정</span>
        <strong className="summary-number">{remainingCount}</strong>
      </article>
    </section>
  );
}

export default TodoSummary;
