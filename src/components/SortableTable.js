// /Users/shin-junwoo/슈퍼코딩/코드 설명/250814/src/components/SortableTable.js

// 1. 필요한 라이브러리와 컴포넌트를 가져옵니다.
import { useState } from "react"; // 리액트의 상태 관리를 위한 useState 훅
import { GoArrowDown, GoArrowUp } from "react-icons/go"; // 정렬 방향을 표시할 화살표 아이콘
import Table from "./Table"; // 기본 테이블 UI를 담당하는 재사용 컴포넌트

// 2. SortableTable 컴포넌트를 정의합니다.
// 이 컴포넌트는 기존 Table 컴포넌트에 정렬 기능을 래핑(wrapping)합니다.
function SortableTable(props) {
  // 3. 정렬 상태를 관리하는 state 변수들을 선언합니다.
  // sortOrder: 정렬 순서 ('asc': 오름차순, 'desc': 내림차순, null: 정렬 안 함)
  const [sortOrder, setSortOrder] = useState(null);
  // sortBy: 현재 정렬의 기준이 되는 열(column)의 라벨 (예: '이름', '점수')
  const [sortBy, setSortBy] = useState(null);

  // 4. props로부터 테이블 설정(config)과 데이터(data)를 추출합니다.
  const { config, data } = props;

  // 5. 테이블 헤더를 클릭했을 때 호출될 함수입니다.
  const handleClick = (label) => {
    // 5-1. 현재 정렬된 열과 다른 열을 클릭한 경우,
    // 새로운 열을 기준으로 오름차순('asc') 정렬을 시작합니다.
    if (sortBy && label !== sortBy) {
      setSortOrder("asc");
      setSortBy(label);
      return;
    }

    // 5-2. 정렬 상태를 순환시킵니다: (정렬 없음 -> 오름차순 -> 내림차순 -> 정렬 없음)
    if (sortOrder === null) {
      // 현재 정렬이 없으면 오름차순으로 설정
      setSortOrder("asc");
      setSortBy(label);
    } else if (sortOrder === "asc") {
      // 현재 오름차순이면 내림차순으로 변경
      setSortOrder("desc");
      setSortBy(label);
    } else if (sortOrder === "desc") {
      // 현재 내림차순이면 정렬을 해제 (초기 상태로 복귀)
      setSortOrder(null);
      setSortBy(null);
    }
  };

  // 6. 기존 config를 수정하여 정렬 기능을 추가한 새로운 config를 만듭니다.
  const updatedConfig = config.map((column) => {
    // 6-1. config의 column 객체에 sortValue 함수가 없으면 정렬 불가능한 열이므로 그대로 반환합니다.
    if (!column.sortValue) {
      return column;
    }

    // 6-2. 정렬 가능한 열이라면, 기존 column 속성을 복사하고 header 부분을 덮어씁니다.
    return {
      ...column,
      // header를 클릭 가능한 JSX 엘리먼트를 반환하는 함수로 교체합니다.
      header: () => (
        <th
          className="cursor-pointer hover:bg-gray-100"
          onClick={() => handleClick(column.label)} // 클릭 시 handleClick 함수 호출
        >
          <div className="flex items-center">
            {/* 현재 정렬 상태에 맞는 아이콘을 표시합니다. */}
            {getIcons(column.label, sortBy, sortOrder)}
            {column.label}
          </div>
        </th>
      ),
    };
  });

  // 7. 정렬된 데이터를 준비합니다.
  let sortedData = data; // 기본값은 원본 데이터입니다.

  // 7-1. sortBy와 sortOrder가 모두 설정된 경우 (즉, 정렬이 활성화된 경우)에만 데이터를 정렬합니다.
  if (sortOrder && sortBy) {
    // 7-2. 현재 정렬 기준(sortBy)에 해당하는 column의 sortValue 함수를 찾습니다.
    const { sortValue } = config.find((column) => column.label === sortBy);

    // 7-3. 원본 데이터(data)를 훼손하지 않기 위해 배열을 복사한 후 sort 함수를 적용합니다.
    sortedData = [...data].sort((a, b) => {
      const valueA = sortValue(a); // 비교할 첫 번째 값 (예: a.name)
      const valueB = sortValue(b); // 비교할 두 번째 값 (예: b.name)

      // 7-4. 정렬 순서(asc/desc)에 따라 곱해줄 값을 결정합니다. (1 또는 -1)
      const reverseOrder = sortOrder === "asc" ? 1 : -1;

      // 7-5. 값의 타입에 따라 다른 정렬 방식을 사용합니다.
      if (typeof valueA === "string") {
        // 문자열인 경우, localeCompare를 사용해 알파벳 순으로 정렬합니다.
        return valueA.localeCompare(valueB) * reverseOrder;
      } else {
        // 숫자인 경우, 뺄셈을 통해 크기를 비교하여 정렬합니다.
        return (valueA - valueB) * reverseOrder;
      }
    });
  }

  // 8. 최종적으로 Table 컴포넌트를 렌더링합니다.
  // props로 받은 값들을 그대로 전달하되,
  // data는 정렬된 데이터(sortedData)로, config는 클릭 가능한 헤더가 포함된(updatedConfig)로 교체하여 전달합니다.
  return <Table {...props} data={sortedData} config={updatedConfig} />;
}

// 9. 정렬 상태에 따라 적절한 화살표 아이콘을 반환하는 헬퍼 함수입니다.
function getIcons(label, sortBy, sortOrder) {
  // 9-1. 현재 정렬 기준이 아닌 열은 위/아래 화살표를 모두 표시합니다.
  if (label !== sortBy) {
    return (
      <div>
        <GoArrowUp />
        <GoArrowDown />
      </div>
    );
  }

  // 9-2. 정렬이 적용되지 않은 상태(null)일 때도 위/아래 화살표를 모두 표시합니다.
  if (sortOrder === null) {
    return (
      <div>
        <GoArrowUp />
        <GoArrowDown />
      </div>
    );
  } else if (sortOrder === "asc") {
    // 9-3. 오름차순일 때는 위쪽 화살표만 표시합니다.
    return (
      <div>
        <GoArrowUp />
      </div>
    );
  } else if (sortOrder === "desc") {
    // 9-4. 내림차순일 때는 아래쪽 화살표만 표시합니다.
    return (
      <div>
        <GoArrowDown />
      </div>
    );
  }
}

// 10. 다른 파일에서 SortableTable 컴포넌트를 사용할 수 있도록 export 합니다.
export default SortableTable;
