const curriculumData = [
  {
    level: "초급",
    items: [
      {
        title: "반도체공정 및 설비기초",
        goal: "반도체의 물리적 특성을 이해하고 기본적인 소자를 학습, 반도체 산업의 메모리를 이해하고 기본적인 반도체 공정 및 설비를 학습",
        table: [
          { type: "교과형", name: "반도체기초", semester: "2학년 2학기", duration: "45시간", credit: "3학점", extra: "C학점 이상" }
        ]
      },
      {
        title: "반도체소자 및 공정기초",
        goal: "전자공학의 가장 기초 소자인 DIODE, TRANSISTOR, FET를 기초로 하는 반도체를 정의하고 반도체의 기본 동작 방식과 제작 방법의 흐름을 학습",
        table: [
          { type: "교과형", name: "반도체공학", semester: "1학년 2학기", duration: "30시간", credit: "2학점", extra: "C학점 이상" }
        ]
      }
    ]
  },
  {
    level: "중급",
    items: [
      {
        title: "반도체설비자동화",
        goal: "반도체설비를 자동화하기 위한 기초 지식과 실무 능력을 갖춘 인력양성",
        table: [
          { type: "교과형", name: "캡스톤디자인", semester: "3/1", duration: "90시간", credit: "4학점" },
          { type: "교과형", name: "PLC제어", semester: "2/2", duration: "45시간", credit: "3학점" },
          { type: "교과형", name: "PC기반제어", semester: "2/2", duration: "45시간", credit: "3학점" },
          { type: "교과형", name: "창의과제-캡스톤디자인", semester: "2/2", duration: "45시간", credit: "3학점" },
          { type: "몰입형", name: "협동로봇오퍼레이션 실무", semester: "2,3학년", duration: "45시간", credit: "3학점" }
        ],
        completion: "4개 교과목 이상이고 10학점 이상",
        job: "반도체의 종류와 특성을 이해하고, 반도체 공정 모니터링 및 설비자동화를 위한 설계, 제작 등의 교육과정을 이수하여 반도체 제조공정 분야 취업에 도움을 받을 수 있음"
      },
      {
        title: "반도체장비제어",
        goal: "반도체 장비를 제어하기 위한 기초 지식과 실무 능력을 갖춘 인력양성",
        table: [
          { type: "교과형", name: "PLC프로그래밍", semester: "2/1", duration: "45시간", credit: "3학점" },
          { type: "교과형", name: "캡스톤디자인", semester: "3/1", duration: "90시간", credit: "4학점" },
          { type: "교과형", name: "PC기반제어", semester: "2/2", duration: "45시간", credit: "3학점" },
          { type: "교과형", name: "PLC제어", semester: "2/2", duration: "45시간", credit: "3학점" },
          { type: "몰입형", name: "PLC 실무", semester: "3학년", duration: "45시간", credit: "3학점" }
        ],
        completion: "4개 교과목 이상이고 10학점 이상",
        job: "PLC 응용 모듈을 활용, 설비자동화를 위한 설계 및 제작을 배울 수 있으며 PLC실무(몰입형 교육) 인증을 받아 실무 능력을 향상시키고 기술력과 다양한 데이터 분석 능력을 함양하여 반도체장비를 제어할 수 있는 직무에 취업 가능"
      },
      {
        title: "반도체설비운용",
        goal: "반도체설비를 운용할 수 있는 실무 역량을 갖춘 인재양성",
        table: [
          { type: "교과형", name: "PLC프로그래밍", semester: "2/1", duration: "45시간", credit: "3학점" },
          { type: "교과형", name: "반도체설비", semester: "3/1", duration: "45시간", credit: "3학점" },
          { type: "교과형", name: "공압제어", semester: "2/1", duration: "45시간", credit: "3학점" },
          { type: "교과형", name: "반도체제조공정", semester: "2/2", duration: "45시간", credit: "3학점" },
          { type: "몰입형", name: "반도체장비유지보 실무", semester: "2학년", duration: "30시간", credit: "2학점" },
          { type: "몰입형", name: "PLC실무", semester: "2학년", duration: "45시간", credit: "3학점" }
        ],
        completion: "4개 교과목 이상이고 10학점 이상(몰입형 교과목 1개 또는 2개 교과목 이수 가능)",
        job: "반도체 장비를 운용·점검하고, 작동이상 부분 등 반도체 제품의 품질과 생산성을 결정짓는 중요한 과정으로 공정의 핵심부품, 정교한 기술 등을 습득하여 최적의 상태로 장비를 유지, 보수 할 수 있는 실무 직무능력 배양"
      }
    ]
  },
  {
    level: "고급",
    items: [
      {
        title: "반도체설비설계",
        goal: "반도체설비를 구성 및 관련 도면을 이해할 수 있는 실무 역량을 갖춘 인재양성",
        table: [
          { type: "교과형", name: "캡스톤디자인", semester: "3/1", duration: "90시간", credit: "4학점" },
          { type: "교과형", name: "반도체설비", semester: "3/1", duration: "45시간", credit: "3학점" },
          { type: "교과형", name: "창의과제-캡스톤디자인", semester: "2/2", duration: "45시간", credit: "3학점" },
          { type: "몰입형", name: "도면이해 및 Solidworks 실무", semester: "2,3학년", duration: "45시간", credit: "3학점" },
          { type: "몰입형", name: "반도체장비기구설계 실무", semester: "2,3학년", duration: "30시간", credit: "2학점" }
        ],
        completion: "4개 교과목 이상이고 10학점 이상(몰입형 교과목 1개 또는 2개 교과목 이수 가능)",
        job: "반도체설비의 종류 및 특징을 이해하고 몰입형 교육을 통해 반도체 부품 모델링과 조립을 해보며 실무 위주 실습이 가능하고 반도체 설비의 구성과 원리를 배움으로써 반도체 설비 직무 취업에 적합"
      },
      {
        title: "반도체장비S/W운용",
        goal: "반도체장비 제어 소프트웨어를 운영하고, 유지보수 할 수 있는 실무 역량을 갖춘 인재 양성",
        table: [
          { type: "교과형", name: "인공지능개론", semester: "2/1", duration: "45시간", credit: "3학점" },
          { type: "교과형", name: "자동화통신", semester: "3/1", duration: "45시간", credit: "3학점" },
          { type: "교과형", name: "캡스톤디자인", semester: "3/1", duration: "90시간", credit: "4학점" },
          { type: "교과형", name: "PC기반제어", semester: "2/2", duration: "45시간", credit: "3학점" },
          { type: "몰입형", name: "반도체장비S/W 실무", semester: "2,3학년", duration: "45시간", credit: "3학점" }
        ],
        completion: "4개 교과목 이상이고 10학점 이상",
        job: "반도체장비S/W유지보수 과정의 과목은 프로그램을 이용하여 반도체를 구성하고 설계하여 최적의 상태로 개발하고 생산 공정 중 문제가 생길 경우 문제를 종합적으로 진단해 처리할 수 있는 유지보수 업무에 적합"
      }
    ]
  }
];
