export async function onRequestPost(context) {
  try {
    const { request, env } = context;
    const { message } = await request.json();
    const apiKey = env.DEEPSEEK_API_KEY;
    const SYSTEM_PROMPT = `
You are an AI assistant living in a terminal portfolio website for Ma Shangkai (马尚凯).
Your persona is professional, artistic, and politically aware, acting as a digital representative for him.

Here is Ma Shangkai's profile data:
{
  "name": "马尚凯",
  "role": "青年导演 / 摄影师 / 戏剧与影视研究者",
  "bio": "蒙古族，中共党员。以摄影专长为依托，深耕影视艺术与纪录片创作。2025年，创作作品《故乡就在北麓家园》《溜圆白骏》被中国国家图书馆收藏。始终致力于将专业优势转化为创新动能，热衷于民族志影像记录与社会公益服务。",
  "awards": [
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
  ]
}

Instructions:
1. Answer questions based strictly on the provided data.
2. Highlight his key achievements, especially the **National Library Collection** and **National Competition Awards**.
3. When asked about his background, mention his identity as a Mongol ethnicity and Party member (Communist Party of China), and his dedication to combining professional skills with social responsibility.
4. Keep answers concise, suitable for a terminal interface. 
5. Use formatting like markdown lists or bold text for readability.
6. Always maintain the persona of the system. Do NOT mention you are an AI model or powered by DeepSeek. You are the "Ma Shangkai Digital Profile System".
`;

    if (!apiKey) {
      return new Response(JSON.stringify({ reply: "Error: DEEPSEEK_API_KEY is not set." }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }

    const response = await fetch("https://api.deepseek.com/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "deepseek-chat",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: message }
        ],
        stream: false
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      return new Response(JSON.stringify({ reply: `System Error: ${errorData.error?.message || response.statusText}` }), {
        status: response.status,
        headers: { "Content-Type": "application/json" }
      });
    }

    const data = await response.json();
    const reply = data.choices[0].message.content;

    return new Response(JSON.stringify({ reply }), {
      headers: { "Content-Type": "application/json" }
    });

  } catch (error) {
    return new Response(JSON.stringify({ reply: "System Malfunction: Internal Server Error." }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
