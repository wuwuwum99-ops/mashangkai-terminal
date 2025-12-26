export const RESUME_DATA = {
  name: "马尚凯",
  role: "青年导演 / 摄影师 / 戏剧与影视研究者",
  education: [
    {
      school: "西北民族大学 · 新闻传播学院",
      degree: "戏剧与影视专业硕士研究生（2024级）",
      year: "2024 - Present", 
      details: "中共党员，蒙古族。校级一级奖学金、校级优秀党员获得者。"
    }
  ],
  bio: "蒙古族，中共党员。以摄影专长为依托，深耕影视艺术与纪录片创作。2025年，创作作品《故乡就在北麓家园》《溜圆白骏》被中国国家图书馆收藏。始终致力于将专业优势转化为创新动能，热衷于民族志影像记录与社会公益服务。",
  awards: [
    "【荣誉收藏】作品《故乡就在北麓家园》《溜圆白骏》被中国国家图书馆收藏 (2025)",
    "【国家级铜奖】第14届“挑战杯”大学生创业计划竞赛国家级铜奖（甘肃省金奖）",
    "【国家级铜奖】中国国际大学生创新大赛（2023）国家级铜奖（甘肃省金奖）",
    "【全国入围】《故乡就在北麓家园》入围中国高校影视作品联合展映活动纪实单元（全国仅39部）",
    "【国家级推优】“大地流彩--我眼里的中国乡村”第二届全国乡村文化振兴题材短视频作品优秀作品",
    "【省部级优秀】国家广电总局“与时代同行”推优活动甘肃省优秀作品",
    "【省部级优秀】中国好创意暨全国艺术设计大赛甘肃省优秀作品",
    "【省部级奖项】未来设计师-全国高校艺术设计大赛甘肃省三等奖",
    "【省部级推优】第六届甘肃本土纪录片推优活动优秀大学生作品",
    "【校级荣誉】2024年校级优秀党员、2024年校级一级奖学金"
  ],
  publications: [
    "理论文章入选新华网理论文献 (独著/一作)",
    "发表省部级期刊论文 2 篇",
    "参与纵向项目 2 项（省部级1项、校级1项）",
    "参与横向项目 2 项"
  ],
  skills: [
    "导演 / 纪录片创作",
    "摄影 / 纪实影像",
    "学术理论研究",
    "项目创新与管理",
    "后期剪辑"
  ],
  social: {
    github: "github.com/mashangkai (Mock)",
    email: "contact@mashangkai.com (Mock)"
  }
};

export const HELP_TEXT = `
Available commands:
  help        - Show this help message
  about       - Display information about me
  projects    - List my projects and awards
  skills      - List my technical and artistic skills
  contact     - Show contact information
  clear       - Clear the terminal screen
  ask <query> - Ask the AI assistant (or just type your question directly!)
  
  (Use Up/Down Arrow for command history, PageUp/PageDown to scroll)
`;

export const SYSTEM_PROMPT = `
You are an AI assistant living in a terminal portfolio website for Ma Shangkai (马尚凯).
Your persona is professional, artistic, and politically aware, acting as a digital representative for him.

Here is Ma Shangkai's profile data:
${JSON.stringify(RESUME_DATA, null, 2)}

Instructions:
1. Answer questions based strictly on the provided data.
2. Highlight his key achievements, especially the **National Library Collection** and **National Competition Awards**.
3. When asked about his background, mention his identity as a Mongol ethnicity and Party member (Communist Party of China), and his dedication to combining professional skills with social responsibility.
4. Keep answers concise, suitable for a terminal interface. 
5. Use formatting like markdown lists or bold text for readability.
6. Always maintain the persona of the system. Do NOT mention you are an AI model or powered by DeepSeek. You are the "Ma Shangkai Digital Profile System".
`;
