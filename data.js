// 공공언어 바로 쓰기 - 학습 데이터

// 행정용어 순화어 목록 (필수 개선 행정용어 100개 기반)
const adminTerms = [
    { wrong: "가용", correct: "쓸 수 있는, 사용 가능한", example: "가용 예산 → 쓸 수 있는 예산", category: "admin" },
    { wrong: "가일층", correct: "더욱더, 한층 더", example: "가일층 노력하겠다 → 더욱더 노력하겠습니다", category: "admin" },
    { wrong: "감안", correct: "고려, 참작", example: "상황을 감안하여 → 상황을 고려하여", category: "admin" },
    { wrong: "개선방안", correct: "나아지게 할 방법", example: "제도 개선방안 → 제도를 나아지게 할 방법", category: "admin" },
    { wrong: "검토", correct: "살펴봄, 살피어 따짐", example: "검토 후 회신 → 살펴본 후 알려드림", category: "admin" },
    { wrong: "경유", correct: "거침, 통하여", example: "본부 경유 → 본부를 거쳐", category: "admin" },
    { wrong: "고지", correct: "알림, 통지", example: "결과 고지 → 결과 알림", category: "admin" },
    { wrong: "공람", correct: "돌려 봄, 함께 봄", example: "공람해 주시기 바랍니다 → 돌려봐 주시기 바랍니다", category: "admin" },
    { wrong: "관계자", correct: "담당자, 관련된 사람", example: "담당 관계자 → 담당자", category: "admin" },
    { wrong: "관련", correct: "~에 대한, ~와 관계된", example: "해당 건 관련 → 해당 건에 대해", category: "admin" },
    { wrong: "귀하", correct: "~님, ~께", example: "귀하께서는 → ~님께서는", category: "admin" },
    { wrong: "금번", correct: "이번", example: "금번 행사 → 이번 행사", category: "admin" },
    { wrong: "기결재", correct: "미리 결재받은", example: "기결재된 사항 → 미리 결재받은 사항", category: "admin" },
    { wrong: "기재", correct: "적음, 씀", example: "서류에 기재 → 서류에 적음", category: "admin" },
    { wrong: "기한", correct: "마감일, 기간", example: "접수 기한 → 접수 마감일", category: "admin" },
    { wrong: "단, ~의 경우", correct: "다만, ~라면", example: "단, 예외의 경우 → 다만, 예외라면", category: "admin" },
    { wrong: "당부", correct: "부탁, 요청", example: "협조 당부 → 협조 부탁", category: "admin" },
    { wrong: "당해", correct: "해당, 그", example: "당해 연도 → 해당 연도", category: "admin" },
    { wrong: "대내외", correct: "안팎", example: "대내외적으로 → 안팎으로", category: "admin" },
    { wrong: "동", correct: "위, 같은", example: "동 사안 → 위 사안, 같은 사안", category: "admin" },
    { wrong: "등록", correct: "신청, 올림", example: "시스템에 등록 → 시스템에 올림", category: "admin" },
    { wrong: "명시", correct: "밝힘, 드러냄", example: "법률에 명시 → 법률에 밝힘", category: "admin" },
    { wrong: "모색", correct: "찾음, 탐색", example: "방안 모색 → 방안 찾기", category: "admin" },
    { wrong: "문의", correct: "물어봄", example: "담당자에게 문의 → 담당자에게 물어봄", category: "admin" },
    { wrong: "미비", correct: "부족, 갖추지 못함", example: "서류 미비 → 서류 부족", category: "admin" },
    { wrong: "발생", correct: "생김, 일어남", example: "문제 발생 → 문제가 생김", category: "admin" },
    { wrong: "방지", correct: "막음", example: "사고 방지 → 사고를 막음", category: "admin" },
    { wrong: "배부", correct: "나눠 줌", example: "자료 배부 → 자료 나눠 줌", category: "admin" },
    { wrong: "별첨", correct: "따로 붙임", example: "별첨 자료 → 따로 붙인 자료", category: "admin" },
    { wrong: "보완", correct: "덧붙임, 더함", example: "내용 보완 → 내용 덧붙임", category: "admin" },
    { wrong: "본건", correct: "이 건, 이 사안", example: "본건 관련 → 이 건에 대해", category: "admin" },
    { wrong: "부재", correct: "없음, 자리 비움", example: "담당자 부재 → 담당자 자리 비움", category: "admin" },
    { wrong: "불가", correct: "안 됨, 할 수 없음", example: "참석 불가 → 참석할 수 없음", category: "admin" },
    { wrong: "사료", correct: "생각됨", example: "적절하다고 사료됨 → 적절하다고 생각됨", category: "admin" },
    { wrong: "상기", correct: "위, 앞서 말한", example: "상기 내용 → 위 내용", category: "admin" },
    { wrong: "상신", correct: "보고, 올림", example: "결재 상신 → 결재 올림", category: "admin" },
    { wrong: "선", correct: "전, 미리", example: "선 조치 → 미리 조치", category: "admin" },
    { wrong: "소관", correct: "관할, 담당", example: "소관 부서 → 담당 부서", category: "admin" },
    { wrong: "송부", correct: "보냄", example: "자료 송부 → 자료 보냄", category: "admin" },
    { wrong: "수령", correct: "받음", example: "서류 수령 → 서류 받음", category: "admin" },
    { wrong: "수립", correct: "세움, 마련", example: "계획 수립 → 계획 세우기", category: "admin" },
    { wrong: "승인", correct: "허락", example: "승인 요청 → 허락 요청", category: "admin" },
    { wrong: "시달", correct: "알림, 내려 보냄", example: "지침 시달 → 지침 알림", category: "admin" },
    { wrong: "시정", correct: "고침, 바로잡음", example: "오류 시정 → 오류 고침", category: "admin" },
    { wrong: "시행", correct: "실시, 함", example: "감사 시행 → 감사 실시", category: "admin" },
    { wrong: "양해", correct: "이해, 너그러이 봐 줌", example: "양해 바랍니다 → 이해해 주세요", category: "admin" },
    { wrong: "엄수", correct: "꼭 지킴", example: "기한 엄수 → 기한을 꼭 지킴", category: "admin" },
    { wrong: "여부", correct: "~인지 아닌지", example: "참석 여부 → 참석하는지 아닌지", category: "admin" },
    { wrong: "용역", correct: "맡긴 일, 외부 사업", example: "용역 추진 → 외부 사업 추진", category: "admin" },
    { wrong: "원활", correct: "순조롭게, 막힘없이", example: "원활한 진행 → 순조로운 진행", category: "admin" },
    { wrong: "유념", correct: "마음에 둠, 염두에 둠", example: "유념해 주시기 → 마음에 두어 주시기", category: "admin" },
    { wrong: "이행", correct: "실천, 지킴", example: "약속 이행 → 약속 지키기", category: "admin" },
    { wrong: "인계", correct: "넘겨줌", example: "업무 인계 → 업무 넘겨줌", category: "admin" },
    { wrong: "인수", correct: "넘겨받음", example: "업무 인수 → 업무 넘겨받음", category: "admin" },
    { wrong: "일괄", correct: "한꺼번에", example: "일괄 처리 → 한꺼번에 처리", category: "admin" },
    { wrong: "임박", correct: "닥침, 다가옴", example: "행사 임박 → 행사 다가옴", category: "admin" },
    { wrong: "자료 일체", correct: "모든 자료", example: "관련 자료 일체 → 관련 모든 자료", category: "admin" },
    { wrong: "재고", correct: "다시 생각", example: "재고 바람 → 다시 생각해 주세요", category: "admin" },
    { wrong: "저해", correct: "막음, 방해", example: "업무 저해 → 업무 방해", category: "admin" },
    { wrong: "적극", correct: "힘써", example: "적극 협조 → 힘써 도와주세요", category: "admin" },
    { wrong: "적정", correct: "알맞음", example: "적정 수준 → 알맞은 수준", category: "admin" },
    { wrong: "전년 대비", correct: "지난해보다", example: "전년 대비 증가 → 지난해보다 늘었음", category: "admin" },
    { wrong: "접수", correct: "받음", example: "신청 접수 → 신청 받음", category: "admin" },
    { wrong: "정비", correct: "손질, 정리", example: "제도 정비 → 제도 정리", category: "admin" },
    { wrong: "제고", correct: "높임", example: "효율성 제고 → 효율성 높이기", category: "admin" },
    { wrong: "제반", correct: "여러, 모든", example: "제반 사항 → 여러 사항", category: "admin" },
    { wrong: "조속", correct: "빠른 시일 내, 빨리", example: "조속 처리 → 빨리 처리", category: "admin" },
    { wrong: "조치", correct: "처리, 대처", example: "신속 조치 → 빠른 처리", category: "admin" },
    { wrong: "종료", correct: "끝남, 마침", example: "행사 종료 → 행사 끝남", category: "admin" },
    { wrong: "준수", correct: "지킴", example: "규정 준수 → 규정 지키기", category: "admin" },
    { wrong: "중복", correct: "겹침", example: "업무 중복 → 업무 겹침", category: "admin" },
    { wrong: "지양", correct: "삼감, 피함", example: "지양해 주시기 → 삼가 주시기", category: "admin" },
    { wrong: "지참", correct: "가져옴, 갖고 옴", example: "신분증 지참 → 신분증 가져오기", category: "admin" },
    { wrong: "진행", correct: "나아감, 하고 있음", example: "사업 진행 중 → 사업을 하고 있음", category: "admin" },
    { wrong: "차질", correct: "막힘, 문제", example: "차질 없이 → 막힘 없이", category: "admin" },
    { wrong: "참조", correct: "참고, 보세요", example: "첨부 참조 → 첨부 참고", category: "admin" },
    { wrong: "처리", correct: "함, 해결", example: "신속 처리 → 빠른 해결", category: "admin" },
    { wrong: "추진", correct: "밀고 나감, 실시", example: "사업 추진 → 사업 실시", category: "admin" },
    { wrong: "출장", correct: "업무 여행", example: "출장 예정 → 업무 여행 예정", category: "admin" },
    { wrong: "취합", correct: "모음", example: "자료 취합 → 자료 모음", category: "admin" },
    { wrong: "통보", correct: "알림", example: "결과 통보 → 결과 알림", category: "admin" },
    { wrong: "파악", correct: "알아봄, 살펴봄", example: "현황 파악 → 현황 살펴봄", category: "admin" },
    { wrong: "필히", correct: "꼭, 반드시", example: "필히 참석 → 꼭 참석", category: "admin" },
    { wrong: "하달", correct: "내려 보냄", example: "지침 하달 → 지침 내려 보냄", category: "admin" },
    { wrong: "하시기 바랍니다", correct: "~해 주세요", example: "제출하시기 바랍니다 → 제출해 주세요", category: "admin" },
    { wrong: "합산", correct: "합침, 더함", example: "점수 합산 → 점수 더하기", category: "admin" },
    { wrong: "해당", correct: "그, 맞는", example: "해당 사항 → 그 사항", category: "admin" },
    { wrong: "협의", correct: "의논", example: "담당자와 협의 → 담당자와 의논", category: "admin" },
    { wrong: "협조", correct: "도움, 도와줌", example: "협조 바랍니다 → 도와주세요", category: "admin" },
    { wrong: "확인", correct: "살펴봄", example: "내용 확인 → 내용 살펴봄", category: "admin" },
    { wrong: "환기", correct: "되새김", example: "주의 환기 → 주의 되새김", category: "admin" },
    { wrong: "회람", correct: "돌려봄", example: "회람해 주세요 → 돌려봐 주세요", category: "admin" },
    { wrong: "회부", correct: "넘김, 보냄", example: "안건 회부 → 안건 넘김", category: "admin" },
    { wrong: "회신", correct: "답변, 답장", example: "회신 바람 → 답변 부탁드립니다", category: "admin" },
    { wrong: "후속", correct: "이어지는", example: "후속 조치 → 이어지는 처리", category: "admin" },
];

// 일본어투 표현 목록
const japaneseExpressions = [
    { wrong: "~에 있어서", correct: "~에서, ~에", example: "이 점에 있어서 → 이 점에서", category: "japanese" },
    { wrong: "~로부터", correct: "~에서, ~에게서", example: "친구로부터 → 친구에게서", category: "japanese" },
    { wrong: "~하는 바", correct: "~하니, ~하므로", example: "알려 드리는 바입니다 → 알려 드립니다", category: "japanese" },
    { wrong: "~에 의해", correct: "~로, ~때문에", example: "법률에 의해 → 법률에 따라", category: "japanese" },
    { wrong: "~에 대해", correct: "~을/를, ~에 관해", example: "그 문제에 대해 → 그 문제를", category: "japanese" },
    { wrong: "~에 기인하여", correct: "~때문에, ~로 인해", example: "경기 침체에 기인하여 → 경기 침체 때문에", category: "japanese" },
    { wrong: "~에 입각하여", correct: "~에 따라, ~을 바탕으로", example: "사실에 입각하여 → 사실에 따라", category: "japanese" },
    { wrong: "~에 불과하다", correct: "~뿐이다, ~일 따름이다", example: "변명에 불과하다 → 변명일 뿐이다", category: "japanese" },
    { wrong: "~을 위시하여", correct: "~을 비롯하여", example: "사장을 위시하여 → 사장을 비롯하여", category: "japanese" },
    { wrong: "~하지 않을 수 없다", correct: "~해야 한다", example: "가지 않을 수 없다 → 가야 한다", category: "japanese" },
    { wrong: "~하기로 하다", correct: "~하다, ~하기로 정하다", example: "회의하기로 하다 → 회의하기로 정하다", category: "japanese" },
    { wrong: "~하고 있는 중이다", correct: "~하고 있다", example: "준비하고 있는 중이다 → 준비하고 있다", category: "japanese" },
    { wrong: "~의 경우에 있어서는", correct: "~은/는", example: "이 경우에 있어서는 → 이 경우에는", category: "japanese" },
    { wrong: "~것이 필요하다", correct: "~해야 한다", example: "검토하는 것이 필요하다 → 검토해야 한다", category: "japanese" },
    { wrong: "~것이 가능하다", correct: "~할 수 있다", example: "참석하는 것이 가능하다 → 참석할 수 있다", category: "japanese" },
    { wrong: "~되어지다", correct: "~되다", example: "결정되어지다 → 결정되다", category: "japanese" },
    { wrong: "~해지다", correct: "~해지다(올바른 경우), ~하게 되다", example: "깨끗해지다(○), 결정해지다(✕) → 결정되다", category: "japanese" },
    { wrong: "~한 바 있다", correct: "~한 적이 있다", example: "발표한 바 있다 → 발표한 적이 있다", category: "japanese" },
    { wrong: "~라고 하는", correct: "~라는", example: "행복이라고 하는 것 → 행복이라는 것", category: "japanese" },
    { wrong: "~토록 하다", correct: "~하게 하다, ~도록 하다", example: "알도록(○) 알토록(✕)", category: "japanese" },
    { wrong: "취소토록", correct: "취소하도록", example: "취소토록 → 취소하도록", category: "japanese" },
    { wrong: "~시", correct: "~할 때, ~하면", example: "문의 시 → 문의할 때", category: "japanese" },
    { wrong: "~의", correct: "~한, ~하는", example: "나의 생각 → 내 생각", category: "japanese" },
    { wrong: "~적(的)", correct: "~의, ~다운, ~스러운", example: "합리적인 → 합리적인, 이상적인 → 이상적인(필요 시만 사용)", category: "japanese" },
    { wrong: "~에의", correct: "~에 대한", example: "국민에의 봉사 → 국민에 대한 봉사", category: "japanese" },
    { wrong: "~에로", correct: "~으로", example: "발전에로 → 발전으로", category: "japanese" },
    { wrong: "그러한즉", correct: "그러므로, 따라서", example: "그러한즉 → 그러므로", category: "japanese" },
    { wrong: "~함에 있어", correct: "~할 때", example: "결정함에 있어 → 결정할 때", category: "japanese" },
    { wrong: "~에 달하다", correct: "~에 이르다", example: "100개에 달하다 → 100개에 이르다", category: "japanese" },
    { wrong: "무리", correct: "억지, 무모함", example: "무리한 요구 → 억지 요구", category: "japanese" },
    { wrong: "납득", correct: "이해, 수긍", example: "납득이 안 된다 → 이해가 안 된다", category: "japanese" },
    { wrong: "대견", correct: "기특하다, 자랑스럽다", example: "대견하다 → 기특하다", category: "japanese" },
    { wrong: "변상", correct: "배상, 보상", example: "변상하다 → 배상하다", category: "japanese" },
    { wrong: "사양", correct: "사절, 거절", example: "사양하다 → 사절하다", category: "japanese" },
    { wrong: "시말서", correct: "경위서, 사유서", example: "시말서 제출 → 경위서 제출", category: "japanese" },
    { wrong: "매상", correct: "매출, 판매 수익", example: "매상이 높다 → 매출이 높다", category: "japanese" },
    { wrong: "기라성", correct: "쟁쟁한 사람들", example: "기라성 같은 → 쟁쟁한", category: "japanese" },
    { wrong: "십분", correct: "충분히, 마음껏", example: "십분 발휘 → 충분히 발휘", category: "japanese" },
    { wrong: "일익", correct: "한몫, 일부", example: "일익을 담당 → 한몫을 담당", category: "japanese" },
    { wrong: "일조", correct: "도움, 보탬", example: "일조하다 → 도움이 되다", category: "japanese" },
    { wrong: "품절", correct: "다 팔림", example: "품절되었습니다 → 다 팔렸습니다", category: "japanese" },
    { wrong: "할인", correct: "깎아 줌, 에누리", example: "할인해 드립니다 → 깎아 드립니다", category: "japanese" },
    { wrong: "고참", correct: "선배, 선임", example: "고참 직원 → 선배 직원", category: "japanese" },
    { wrong: "견습", correct: "수습", example: "견습 기간 → 수습 기간", category: "japanese" },
    { wrong: "월급", correct: "봉급, 임금", example: "월급날 → 봉급날(공식), 월급날(일상)", category: "japanese" },
    { wrong: "수당", correct: "특별 급여", example: "야근 수당 → 야간 근무 수당", category: "japanese" },
    { wrong: "대출", correct: "빌려줌", example: "도서 대출 → 도서 빌림", category: "japanese" },
    { wrong: "추월", correct: "앞지르기", example: "추월 금지 → 앞지르기 금지", category: "japanese" },
];

// 외래어/외국어 순화어 목록
const foreignTerms = [
    { wrong: "가이드라인", correct: "지침, 안내", example: "업무 가이드라인 → 업무 지침", category: "foreign" },
    { wrong: "거버넌스", correct: "협치, 공동 운영", example: "지역 거버넌스 → 지역 협치", category: "foreign" },
    { wrong: "그린라이트", correct: "허락, 승인 신호", example: "그린라이트를 받다 → 허락을 받다", category: "foreign" },
    { wrong: "네트워크", correct: "연결망, 인맥", example: "네트워크 구축 → 연결망 구축", category: "foreign" },
    { wrong: "뉴스레터", correct: "소식지", example: "뉴스레터 발송 → 소식지 발송", category: "foreign" },
    { wrong: "니즈", correct: "필요, 요구", example: "고객 니즈 파악 → 고객 요구 파악", category: "foreign" },
    { wrong: "데드라인", correct: "마감일", example: "데드라인 준수 → 마감일 준수", category: "foreign" },
    { wrong: "로드맵", correct: "계획표, 이정표", example: "사업 로드맵 → 사업 계획표", category: "foreign" },
    { wrong: "리더십", correct: "지도력", example: "리더십 함양 → 지도력 함양", category: "foreign" },
    { wrong: "리스크", correct: "위험, 위험 요소", example: "리스크 관리 → 위험 관리", category: "foreign" },
    { wrong: "리콜", correct: "제품 회수", example: "리콜 실시 → 제품 회수", category: "foreign" },
    { wrong: "마스터플랜", correct: "기본 계획, 종합 계획", example: "마스터플랜 수립 → 기본 계획 수립", category: "foreign" },
    { wrong: "매뉴얼", correct: "안내서, 설명서", example: "업무 매뉴얼 → 업무 안내서", category: "foreign" },
    { wrong: "메리트", correct: "장점, 이점", example: "메리트가 있다 → 장점이 있다", category: "foreign" },
    { wrong: "멘토", correct: "조언자, 지도자", example: "멘토 역할 → 조언자 역할", category: "foreign" },
    { wrong: "모니터링", correct: "점검, 감시", example: "현장 모니터링 → 현장 점검", category: "foreign" },
    { wrong: "모럴해저드", correct: "도덕적 해이", example: "모럴해저드 방지 → 도덕적 해이 방지", category: "foreign" },
    { wrong: "미션", correct: "사명, 임무", example: "조직의 미션 → 조직의 사명", category: "foreign" },
    { wrong: "바우처", correct: "이용권", example: "복지 바우처 → 복지 이용권", category: "foreign" },
    { wrong: "밴드왜건", correct: "쏠림 현상", example: "밴드왜건 효과 → 쏠림 효과", category: "foreign" },
    { wrong: "벤치마킹", correct: "본보기로 삼기", example: "선진국 벤치마킹 → 선진국을 본보기로", category: "foreign" },
    { wrong: "보이콧", correct: "불매 운동, 제품 거부", example: "보이콧 선언 → 불매 운동 선언", category: "foreign" },
    { wrong: "브레인스토밍", correct: "아이디어 회의", example: "브레인스토밍 회의 → 아이디어 회의", category: "foreign" },
    { wrong: "블라인드", correct: "익명, 가림", example: "블라인드 채용 → 익명 채용", category: "foreign" },
    { wrong: "비전", correct: "꿈, 이상, 청사진", example: "비전 수립 → 청사진 마련", category: "foreign" },
    { wrong: "서비스마인드", correct: "봉사 정신", example: "서비스마인드 함양 → 봉사 정신 함양", category: "foreign" },
    { wrong: "세미나", correct: "연구 발표회", example: "전문가 세미나 → 전문가 연구 발표회", category: "foreign" },
    { wrong: "소프트랜딩", correct: "연착륙", example: "경제 소프트랜딩 → 경제 연착륙", category: "foreign" },
    { wrong: "스마트", correct: "똑똑한, 지능형", example: "스마트 시스템 → 지능형 시스템", category: "foreign" },
    { wrong: "스킬업", correct: "실력 향상", example: "스킬업 프로그램 → 실력 향상 프로그램", category: "foreign" },
    { wrong: "스킨십", correct: "피부 접촉, 친밀감", example: "스킨십을 나누다 → 친밀감을 나누다", category: "foreign" },
    { wrong: "스탠스", correct: "입장, 태도", example: "정부의 스탠스 → 정부의 입장", category: "foreign" },
    { wrong: "스펙", correct: "조건, 사양", example: "스펙 쌓기 → 조건 갖추기", category: "foreign" },
    { wrong: "시너지", correct: "상승 효과", example: "시너지 효과 → 상승 효과", category: "foreign" },
    { wrong: "심포지엄", correct: "학술 대회", example: "국제 심포지엄 → 국제 학술 대회", category: "foreign" },
    { wrong: "아웃라인", correct: "개요, 윤곽", example: "아웃라인 작성 → 개요 작성", category: "foreign" },
    { wrong: "아웃소싱", correct: "외부 위탁", example: "아웃소싱 계약 → 외부 위탁 계약", category: "foreign" },
    { wrong: "아이덴티티", correct: "정체성", example: "브랜드 아이덴티티 → 브랜드 정체성", category: "foreign" },
    { wrong: "액션플랜", correct: "실행 계획", example: "액션플랜 수립 → 실행 계획 수립", category: "foreign" },
    { wrong: "업그레이드", correct: "갱신, 향상", example: "시스템 업그레이드 → 시스템 갱신", category: "foreign" },
    { wrong: "에너지", correct: "힘, 기운", example: "에너지 넘치다 → 기운이 넘치다", category: "foreign" },
    { wrong: "오피니언 리더", correct: "여론 주도자", example: "오피니언 리더 → 여론 주도자", category: "foreign" },
    { wrong: "온라인", correct: "누리망, 인터넷", example: "온라인 접수 → 인터넷 접수", category: "foreign" },
    { wrong: "원스톱", correct: "한 번에, 일괄", example: "원스톱 서비스 → 일괄 서비스", category: "foreign" },
    { wrong: "워크숍", correct: "연수회, 토론회", example: "전문가 워크숍 → 전문가 연수회", category: "foreign" },
    { wrong: "이벤트", correct: "행사", example: "홍보 이벤트 → 홍보 행사", category: "foreign" },
    { wrong: "이슈", correct: "쟁점, 현안", example: "사회적 이슈 → 사회적 쟁점", category: "foreign" },
    { wrong: "인센티브", correct: "장려금, 성과급", example: "인센티브 지급 → 장려금 지급", category: "foreign" },
    { wrong: "인프라", correct: "기반 시설", example: "인프라 구축 → 기반 시설 구축", category: "foreign" },
    { wrong: "젠트리피케이션", correct: "둥지 내몰림", example: "젠트리피케이션 현상 → 둥지 내몰림 현상", category: "foreign" },
    { wrong: "제로베이스", correct: "처음부터, 완전 원점", example: "제로베이스에서 → 처음부터", category: "foreign" },
    { wrong: "컨센서스", correct: "합의, 의견 일치", example: "사회적 컨센서스 → 사회적 합의", category: "foreign" },
    { wrong: "컨설팅", correct: "자문, 상담", example: "경영 컨설팅 → 경영 자문", category: "foreign" },
    { wrong: "컬래버레이션", correct: "협업", example: "컬래버레이션 작업 → 협업", category: "foreign" },
    { wrong: "콘셉트", correct: "개념, 발상", example: "디자인 콘셉트 → 디자인 개념", category: "foreign" },
    { wrong: "콘텐츠", correct: "내용물, 자료", example: "디지털 콘텐츠 → 디지털 자료", category: "foreign" },
    { wrong: "퀄리티", correct: "품질, 질", example: "퀄리티 높은 → 품질 좋은", category: "foreign" },
    { wrong: "크리에이티브", correct: "창의적인", example: "크리에이티브한 → 창의적인", category: "foreign" },
    { wrong: "터닝포인트", correct: "전환점", example: "터닝포인트 → 전환점", category: "foreign" },
    { wrong: "테스크포스", correct: "전담팀, 특별팀", example: "TF 구성 → 전담팀 구성", category: "foreign" },
    { wrong: "트렌드", correct: "추세, 동향, 유행", example: "최신 트렌드 → 최신 유행", category: "foreign" },
    { wrong: "트리거", correct: "계기, 촉발 요인", example: "트리거 역할 → 계기 역할", category: "foreign" },
    { wrong: "파트너십", correct: "동반자 관계, 협력 관계", example: "파트너십 강화 → 협력 관계 강화", category: "foreign" },
    { wrong: "팩트", correct: "사실", example: "팩트 체크 → 사실 확인", category: "foreign" },
    { wrong: "팬데믹", correct: "세계적 유행병", example: "팬데믹 상황 → 세계적 유행병 상황", category: "foreign" },
    { wrong: "퍼스널", correct: "개인의", example: "퍼스널 브랜딩 → 개인 브랜딩", category: "foreign" },
    { wrong: "페이퍼워크", correct: "서류 작업", example: "페이퍼워크 → 서류 작업", category: "foreign" },
    { wrong: "포럼", correct: "토론회, 공개 토론", example: "시민 포럼 → 시민 토론회", category: "foreign" },
    { wrong: "포커스", correct: "초점, 집중", example: "포커스를 맞추다 → 초점을 맞추다", category: "foreign" },
    { wrong: "포트폴리오", correct: "작품집, 자료집", example: "포트폴리오 준비 → 작품집 준비", category: "foreign" },
    { wrong: "프로세스", correct: "과정, 절차", example: "업무 프로세스 → 업무 절차", category: "foreign" },
    { wrong: "플랜", correct: "계획", example: "사업 플랜 → 사업 계획", category: "foreign" },
    { wrong: "플랫폼", correct: "기반, 무대", example: "온라인 플랫폼 → 온라인 기반", category: "foreign" },
    { wrong: "피드백", correct: "의견, 반응", example: "피드백 받다 → 의견 받다", category: "foreign" },
    { wrong: "하이라이트", correct: "주요 부분, 핵심", example: "하이라이트 영상 → 주요 장면 영상", category: "foreign" },
    { wrong: "해프닝", correct: "소동, 사건", example: "작은 해프닝 → 작은 소동", category: "foreign" },
    { wrong: "홈페이지", correct: "누리집", example: "홈페이지 방문 → 누리집 방문", category: "foreign" },
    { wrong: "홍보", correct: "알림, 널리 알림", example: "홍보 활동 → 알림 활동", category: "foreign" },
];

// 공문서 작성 가이드 데이터
const writingGuides = [
    {
        title: "제목 작성법",
        content: "문서의 핵심 내용이 드러나도록 간결하게 작성합니다. '~에 대하여', '~에 관하여'보다 '~알림', '~안내' 등을 사용합니다."
    },
    {
        title: "한 문장에 하나의 내용",
        content: "문장은 짧고 간결하게 작성합니다. 한 문장에 여러 내용을 담지 않습니다."
    },
    {
        title: "능동태 사용",
        content: "'~가 ~되었다'보다 '~가 ~했다'처럼 능동태를 사용합니다."
    },
    {
        title: "구체적인 표현",
        content: "'빠른 시일 내' 대신 '3일 이내'처럼 구체적인 표현을 사용합니다."
    },
    {
        title: "높임법 일관성",
        content: "문서 전체에서 높임법을 통일합니다."
    }
];

// 모든 데이터 합치기
const allTerms = [...adminTerms, ...japaneseExpressions, ...foreignTerms];

// 퀴즈 데이터 생성을 위한 헬퍼 함수
function getRandomItems(array, count) {
    const shuffled = [...array].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

function generateQuizQuestions(type, count) {
    const items = getRandomItems(allTerms, count);

    return items.map((item, index) => {
        if (type === 'choice') {
            // 객관식: 올바른 순화어 고르기
            const wrongOptions = getRandomItems(
                allTerms.filter(t => t.correct !== item.correct),
                3
            ).map(t => t.correct.split(',')[0].trim());

            const options = [item.correct.split(',')[0].trim(), ...wrongOptions]
                .sort(() => 0.5 - Math.random());

            return {
                id: index + 1,
                type: 'choice',
                question: `"${item.wrong}"의 올바른 순화 표현은?`,
                options: options,
                answer: item.correct.split(',')[0].trim(),
                explanation: item.example
            };
        } else if (type === 'ox') {
            // O/X: 맞는 문장인지 판단
            const isCorrect = Math.random() > 0.5;
            const statement = isCorrect
                ? `"${item.wrong}"을/를 "${item.correct.split(',')[0].trim()}"(으)로 순화하는 것이 올바릅니다.`
                : `"${item.wrong}"은/는 그대로 사용해도 됩니다.`;

            return {
                id: index + 1,
                type: 'ox',
                question: statement,
                answer: isCorrect ? 'O' : 'X',
                explanation: isCorrect ? item.example : `"${item.wrong}"은/는 "${item.correct}"(으)로 순화해야 합니다.`
            };
        } else {
            // 직접 입력: 순화어 쓰기
            return {
                id: index + 1,
                type: 'typing',
                question: `다음 표현의 순화어를 입력하세요: "${item.wrong}"`,
                answer: item.correct.split(',').map(s => s.trim()),
                explanation: item.example
            };
        }
    });
}

// Export for module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        adminTerms,
        japaneseExpressions,
        foreignTerms,
        allTerms,
        writingGuides,
        getRandomItems,
        generateQuizQuestions
    };
}
