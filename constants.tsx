
import { Question, PersonalityType, ResultContent } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    emoji: "🌳",
    question: "숲에 들어온 당신, 가장 먼저 눈에 띄는 것은?",
    options: [
      { id: 'A', text: "햇살이 비치는 길" },
      { id: 'B', text: "아늑한 오두막" },
      { id: 'C', text: "반짝이는 꽃" },
      { id: 'D', text: "조용한 숲속 그늘" }
    ]
  },
  {
    id: 2,
    emoji: "🐾",
    question: "숲속 친구가 당신에게 다가온다",
    options: [
      { id: 'A', text: "“같이 놀자!”" },
      { id: 'B', text: "“차 한 잔 할래?”" },
      { id: 'C', text: "“내 이야기 들어줄래?”" },
      { id: 'D', text: "말없이 옆에 앉는다" }
    ]
  },
  {
    id: 3,
    emoji: "🎒",
    question: "숲에서 하루를 보내야 한다면?",
    options: [
      { id: 'A', text: "여기저기 탐험한다" },
      { id: 'B', text: "한 곳에서 편히 쉰다" },
      { id: 'C', text: "그림·글로 기록한다" },
      { id: 'D', text: "주변을 조용히 관찰한다" }
    ]
  },
  {
    id: 4,
    emoji: "🌼",
    question: "길을 걷다 발견한 물건은?",
    options: [
      { id: 'A', text: "오래된 지도" },
      { id: 'B', text: "따뜻한 담요" },
      { id: 'C', text: "작은 일기장" },
      { id: 'D', text: "반짝이는 열쇠" }
    ]
  },
  {
    id: 5,
    emoji: "🌧️",
    question: "갑자기 비가 내린다면?",
    options: [
      { id: 'A', text: "비 맞으며 뛰어간다" },
      { id: 'B', text: "비를 피할 곳을 찾는다" },
      { id: 'C', text: "비 오는 풍경을 감상한다" },
      { id: 'D', text: "상황을 지켜본다" }
    ]
  },
  {
    id: 6,
    emoji: "🌙",
    question: "밤이 되면 당신은?",
    options: [
      { id: 'A', text: "별 보며 이야기한다" },
      { id: 'B', text: "불 앞에서 쉬고 잔다" },
      { id: 'C', text: "하루를 정리한다" },
      { id: 'D', text: "혼자 생각에 잠긴다" }
    ]
  },
  {
    id: 7,
    emoji: "🍵",
    question: "숲속에서 가장 끌리는 시간은?",
    options: [
      { id: 'A', text: "친구들과 웃는 시간" },
      { id: 'B', text: "아무것도 안 하는 시간" },
      { id: 'C', text: "감정이 깊어지는 시간" },
      { id: 'D', text: "조용히 집중하는 시간" }
    ]
  },
  {
    id: 8,
    emoji: "🌟",
    question: "숲을 떠나며 남기고 싶은 것은?",
    options: [
      { id: 'A', text: "즐거운 추억" },
      { id: 'B', text: "편안한 기억" },
      { id: 'C', text: "마음에 남는 이야기" },
      { id: 'D', text: "깨달음 하나" }
    ]
  }
];

export const RESULTS: Record<PersonalityType, ResultContent> = {
  A: {
    emoji: "🌞",
    title: "모험 햇살 타입",
    subtitle: "밝고 에너지 넘치는 탐험가",
    description: [
      "밝고 에너지 넘침",
      "새로운 경험을 좋아함",
      "사람들과 함께할 때 빛남"
    ],
    color: "bg-orange-100 border-orange-200 text-orange-800"
  },
  B: {
    emoji: "🌿",
    title: "포근 휴식 타입",
    subtitle: "평화로운 숲속의 쉼터",
    description: [
      "안정과 편안함 중시",
      "배려 깊고 따뜻함",
      "곁에 있으면 마음이 놓이는 사람"
    ],
    color: "bg-green-100 border-green-200 text-green-800"
  },
  C: {
    emoji: "🌈",
    title: "감성 이야기 타입",
    subtitle: "숲의 노래를 듣는 이야기꾼",
    description: [
      "감정·표현 풍부",
      "공감 능력 뛰어남",
      "예술·콘텐츠 감각 있음"
    ],
    color: "bg-purple-100 border-purple-200 text-purple-800"
  },
  D: {
    emoji: "🌙",
    title: "조용한 관찰 타입",
    subtitle: "지혜로운 숲의 사색가",
    description: [
      "혼자만의 시간 중요",
      "깊이 생각하는 스타일",
      "신중하고 통찰력 있음"
    ],
    color: "bg-blue-100 border-blue-200 text-blue-800"
  }
};
