// /Users/shin-junwoo/슈퍼코딩/코드 설명/250814/src/components/Table.js

// 1. React에서 Fragment를 가져옵니다.
// Fragment는 불필요한 div 태그 없이 여러 엘리먼트를 그룹화할 때 사용합니다.
import { Fragment } from "react";

// 2. Table 컴포넌트를 정의합니다.
// 이 컴포넌트는 세 가지 props를 받습니다:
// - data: 테이블의 각 행에 표시될 데이터 객체들의 배열
// - config: 테이블의 각 열(column)을 어떻게 렌더링할지 정의하는 설정 객체들의 배열
// - keyFn: React가 각 행을 고유하게 식별하기 위해 사용할 key를 생성하는 함수
function Table({ data, config, keyFn }) {
  // 3. 테이블 헤더(<th>)를 생성합니다.
  // config 배열을 순회하며 각 열의 헤더를 만듭니다.
  const renderedHeaders = config.map((column) => {
    // 3-1. 만약 config 객체에 header 속성(사용자 정의 헤더 렌더링 함수)이 있다면,
    // 그 함수를 실행한 결과를 헤더로 사용합니다. (예: SortableTable에서 정렬 아이콘을 추가할 때 사용)
    if (column.header) {
      // Fragment를 사용하여 key를 전달하면서 불필요한 DOM 요소를 추가하지 않습니다.
      return <Fragment key={column.label}>{column.header()}</Fragment>;
    }

    // 3-2. 사용자 정의 header 함수가 없다면, 기본적으로 label 텍스트를 <th> 태그에 넣어 반환합니다.
    return <th key={column.label}>{column.label}</th>;
  });

  // 4. 테이블의 각 행(<tr>)과 셀(<td>)을 생성합니다.
  // data 배열을 순회하며 각 데이터 객체에 대한 행을 만듭니다.
  const renderedRows = data.map((rowData) => {
    // 4-1. 현재 행(rowData)에 대한 셀들을 생성합니다.
    // config 배열을 다시 순회하며 각 열에 맞는 셀을 만듭니다.
    const renderedCells = config.map((column) => {
      return (
        <td className="p-2" key={column.label}>
          {/* 4-2. config에 정의된 render 함수를 호출하여 셀의 내용을 결정합니다. */}
          {/* 예를 들어, column.render(fruit)는 과일의 이름, 색상 상자, 점수 등을 반환합니다. */}
          {column.render(rowData)}
        </td>
      );
    });

    // 4-3. 생성된 셀들을 포함하는 행(<tr>)을 반환합니다.
    // keyFn 함수를 호출하여 각 행의 고유한 key를 설정합니다. (예: keyFn(fruit)는 fruit.name을 반환)
    return (
      <tr className="border-b" key={keyFn(rowData)}>
        {renderedCells}
      </tr>
    );
  });

  // 5. 완성된 테이블 구조를 JSX로 반환합니다.
  return (
    <table className="table-auto border-spacing-2">
      <thead>
        <tr className="border-b-2">{renderedHeaders}</tr>
      </thead>
      <tbody>{renderedRows}</tbody>
    </table>
  );
}

// 6. 다른 파일에서 Table 컴포넌트를 가져다 쓸 수 있도록 export 합니다.
export default Table;
