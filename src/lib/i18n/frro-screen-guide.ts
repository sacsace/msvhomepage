export const frroScreenGuide = {
  ko: {
    label: "화면 예시 · 가상 데이터",
    sections: [
      {
        title: "신청자 등록",
        body: "FRRO 신청과 PLI 신청을 구분해 등록합니다. 신청자 정보, 비자 종류와 유효기간, 인도 체류 정보를 입력하면 회사의 신청자 목록에 추가됩니다.",
        rows: [
          { label: "신청 구분", value: "FRRO / PLI" },
          { label: "신청자 이름", value: null },
          { label: "여권번호", value: null },
          { label: "비자 번호", value: null },
          { label: "연락처 및 체류 주소", value: null },
        ],
      },
      {
        title: "고객 신청 현황",
        body: "전체 신청, 진행 중, 고객 조치 필요, 완료 건을 요약해서 확인합니다. 업무 유형과 진행 단계, 고객 조치 여부로 검색하고 비자 만료일이 가까운 순서로 정렬할 수 있습니다.",
        rows: [
          { label: "업무 유형", value: "비자 연장" },
          { label: "진행 단계", value: "FRRO 심사 중" },
          { label: "비자 만료 상태", value: "만료 임박" },
        ],
      },
      {
        title: "신청 상세 및 제출 서류",
        body: "서류 준비, 검토, 접수, FRRO 심사, 승인, 업무 완료까지 각 단계의 진행 상황을 확인합니다. 다음 조치와 담당자, 진행 이력, 제출 서류의 버전과 제출일을 확인하고 서류를 미리 보거나 다운로드할 수 있습니다.",
        rows: [
          { label: "신청번호", value: null },
          { label: "다음 조치", value: "추가 서류 제출" },
          { label: "제출 파일명", value: null },
        ],
      },
      {
        title: "관리자 대시보드",
        body: "고객 조치 필요 건, 처리 기한이 지난 건, 비자 만료 임박·만료 건을 모아 확인합니다. 최근 업데이트와 이메일 설정 또는 발송 확인이 필요한 항목도 확인할 수 있습니다.",
        rows: [
          { label: "우선 확인", value: "비자 만료 임박" },
          { label: "고객 조치", value: "추가 서류 요청" },
          { label: "이메일", value: "수신자 설정 필요" },
        ],
      },
      {
        title: "관리자 진행 상황 관리",
        body: "회사, 업무 유형, 담당자, 진행 단계와 상태를 기준으로 신청 건을 찾습니다. 건별로 진행 상태를 갱신하고 제출 서류를 업로드할 수 있습니다.",
        rows: [
          { label: "회사", value: null },
          { label: "신청자", value: null },
          { label: "관리 작업", value: "상태 변경 · 서류 업로드" },
        ],
      },
    ],
  },
  en: {
    label: "Screen example · Sample data",
    sections: [
      {
        title: "Applicant registration",
        body: "Register applicants under FRRO or PLI. Enter applicant, visa and stay details to add a record to the company’s applicant list.",
        rows: [
          { label: "Application type", value: "FRRO / PLI" },
          { label: "Applicant name", value: null },
          { label: "Passport number", value: null },
          { label: "Visa number", value: null },
          { label: "Contact and stay address", value: null },
        ],
      },
      {
        title: "Application overview",
        body: "See total, in-progress, client-action-required and completed cases. Filter by case type, stage or client action and sort by visa expiry.",
        rows: [
          { label: "Case type", value: "Visa extension" },
          { label: "Stage", value: "Under FRRO review" },
          { label: "Visa status", value: "Expiring soon" },
        ],
      },
      {
        title: "Case details and submitted documents",
        body: "Follow the case from document preparation and review through submission, FRRO review, approval and closure. Check the next action, who is responsible, and the activity history. View document versions and submission dates, and preview or download submitted files.",
        rows: [
          { label: "Application reference", value: null },
          { label: "Next action", value: "Submit additional documents" },
          { label: "Document filename", value: null },
        ],
      },
      {
        title: "Admin dashboard",
        body: "Review cases that need client action, overdue tasks, and visas that have expired or are nearing expiry. Check recent updates and email items that need attention.",
        rows: [
          { label: "Priority review", value: "Visa expiring soon" },
          { label: "Client action", value: "Additional documents requested" },
          { label: "Email", value: "Recipient setup required" },
        ],
      },
      {
        title: "Admin case management",
        body: "Find cases by company, case type, assignee, stage or status. Update case progress and upload submitted documents.",
        rows: [
          { label: "Company", value: null },
          { label: "Applicant", value: null },
          { label: "Admin action", value: "Update status · Upload documents" },
        ],
      },
    ],
  },
  zh: {
    label: "界面示例 · 演示数据",
    sections: [
      {
        title: "申请人登记",
        body: "分别登记 FRRO 和 PLI 申请。填写申请人、签证及在印度停留的信息后，记录会加入公司的申请人列表。",
        rows: [
          { label: "申请类别", value: "FRRO / PLI" },
          { label: "申请人姓名", value: null },
          { label: "护照号码", value: null },
          { label: "签证号码", value: null },
          { label: "联系方式及停留地址", value: null },
        ],
      },
      {
        title: "客户申请概览",
        body: "查看申请总数、处理中、需客户处理和已完成的案件。可按业务类型、办理阶段和客户待办筛选，并按签证到期日排序。",
        rows: [
          { label: "业务类型", value: "签证延期" },
          { label: "办理阶段", value: "FRRO 审核中" },
          { label: "签证状态", value: "即将到期" },
        ],
      },
      {
        title: "申请详情和提交材料",
        body: "从准备材料、审核和提交，到 FRRO 审核、批准及办结，逐步查看办理进度。可查看下一步操作、负责人、办理记录及提交材料的版本和日期，并预览或下载材料。",
        rows: [
          { label: "申请编号", value: null },
          { label: "下一步操作", value: "补交材料" },
          { label: "材料文件名", value: null },
        ],
      },
      {
        title: "管理员仪表板",
        body: "集中查看需要客户处理的案件、逾期事项及签证即将到期或已到期的案件，也可查看近期更新和需要检查的邮件事项。",
        rows: [
          { label: "优先查看", value: "签证即将到期" },
          { label: "客户待办", value: "补交材料" },
          { label: "邮件", value: "需设置收件人" },
        ],
      },
      {
        title: "管理员进度管理",
        body: "按公司、业务类型、负责人、办理阶段和状态查找申请，并逐案更新进度和上传提交材料。",
        rows: [
          { label: "公司", value: null },
          { label: "申请人", value: null },
          { label: "管理操作", value: "更新状态 · 上传材料" },
        ],
      },
    ],
  },
};
