export const JOB_CATEGORIES = {
    "기획/전략": {
        keywords: ["AE", "AP", "매체 플래너", "캠페인 플래너", "기획", "전략"],
        color: "#E0F2FE", 
        textColor: "#0369A1"
    },
    "크리에이티브": {
        keywords: ["카피", "아트", "디자인", "영상 PD", "카피라이터", "아트디렉터", "디자이너"],
        color: "#FCE7F3", 
        textColor: "#BE185D"
    },
    "퍼포먼스": {
        keywords: ["퍼포먼스 마케팅", "미디어 바잉", "데이터 분석", "퍼포먼스", "매체사", "ROAS"],
        color: "#F0FDF4", 
        textColor: "#15803D"
    },
    "소셜/콘텐츠": {
        keywords: ["SNS 에디터", "인플루언서", "바이럴", "콘텐츠", "SNS", "유튜브"],
        color: "#FFF7ED", 
        textColor: "#C2410C"
    },
    "테크/AI": {
        keywords: ["마케팅 엔지니어", "AI 프롬프트", "데이터 엔지니어", "AI", "GA4", "개발"],
        color: "#EFF6FF", 
        textColor: "#1D4ED8"
    }
};

// 공고 텍스트를 기반으로 여러 직무 카테고리에 매칭 (다중 매칭 지원)
export function matchCategories(title, techStacks = []) {
    const matched = new Set();
    const combinedText = (title + " " + techStacks.join(" ")).toLowerCase();

    for (const [category, data] of Object.entries(JOB_CATEGORIES)) {
        for (const kw of data.keywords) {
            if (combinedText.includes(kw.toLowerCase())) {
                matched.add(category);
                break;
            }
        }
    }
    
    return Array.from(matched);
}
