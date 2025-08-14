// /Users/shin-junwoo/슈퍼코딩/코드 설명/250814/my_app/src/components/UI/ErrorModal.js

// 1. 리액트와 리액트 포탈을 위한 ReactDOM을 가져옵니다.
import React from "react";
import ReactDom from "react-dom";

// 2. 재사용 UI 컴포넌트들을 가져옵니다.
import Card from "./Card"; // 모달 창의 기본 틀로 사용될 카드 컴포넌트
import Button from "./Button"; // 모달 창 내부의 버튼 컴포넌트

// 3. CSS 모듈을 가져와 고유한 클래스 이름을 사용합니다.
import classes from "./ErrorModal.module.css";

// 4. Backdrop 컴포넌트: 모달 창 뒤의 어두운 배경을 담당합니다.
// 이 컴포넌트는 모달이 떴을 때 다른 UI와의 상호작용을 막는 역할을 합니다.
const Backdrop = (props) => {
  // 배경을 클릭하면 props로 전달받은 onConfirm 함수가 실행되어 모달이 닫힙니다.
  return <div className={classes.backdrop} onClick={props.onConfirm} />;
};

// 5. ModalOverlay 컴포넌트: 실제 모달 창의 콘텐츠를 담당합니다.
const ModalOverLay = (props) => {
  return (
    // Card 컴포넌트를 기반으로 모달의 스타일을 적용합니다.
    <Card className={classes.modal}>
      <header className={classes.header}>
        {/* 부모 컴포넌트로부터 받은 제목(title)을 표시합니다. */}
        <h2>{props.title}</h2>
      </header>
      <div className={classes.content}>
        {/* 부모 컴포넌트로부터 받은 메시지(message)를 표시합니다. */}
        <p>{props.message}</p>
      </div>
      <footer className={classes.actions}>
        {/* 버튼을 클릭하면 props로 전달받은 onConfirm 함수가 실행되어 모달이 닫힙니다. */}
        <Button onClick={props.onConfirm}>Okay</Button>
      </footer>
    </Card>
  );
};

// 6. ErrorModal 컴포넌트: Backdrop과 ModalOverlay를 조합하고, React Portal을 적용합니다.
const ErrorModal = (props) => {
  return (
    // 🚨 개선 제안: 이 <div>는 불필요합니다. React.Fragment 또는 <>로 대체하는 것이 좋습니다.
    <div>
      {/* 7. ReactDom.createPortal을 사용하여 Backdrop 컴포넌트를 다른 DOM 위치에 렌더링합니다. */}
      {/* 첫 번째 인자: 렌더링할 리액트 컴포넌트 (<Backdrop />) */}
      {/* 두 번째 인자: 렌더링될 DOM 컨테이너 (public/index.html 파일의 <div id="backdrop-root"></div>) */}
      {ReactDom.createPortal(
        <Backdrop onConfirm={props.onConfirm} />,
        document.getElementById("backdrop-root")
      )}

      {/* 8. ModalOverlay 컴포넌트도 마찬가지로 다른 DOM 위치에 렌더링합니다. */}
      {/* 이를 통해 모달이 다른 컴포넌트들의 스타일에 영향을 받지 않고 최상단에 표시될 수 있습니다. */}
      {ReactDom.createPortal(
        <ModalOverLay
          title={props.title}
          message={props.message}
          onConfirm={props.onConfirm}
        />,
        document.getElementById("overlay-root")
      )}
    </div>
  );
};

// 9. 다른 파일에서 ErrorModal 컴포넌트를 사용할 수 있도록 내보냅니다.
export default ErrorModal;
