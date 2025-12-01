import { GoogleGenAI } from "@google/genai";
import { PlayerCondition, GroundingSource, StatItem } from "../types";

const parseScore = (text: string): number => {
  const match = text.match(/【SCORE:\s*(\d)】/);
  if (match && match[1]) {
    return parseInt(match[1], 10);
  }
  return 3; // Default to normal if parsing fails
};

const getKaomoji = (score: number): string => {
  switch (score) {
    case 5: return "٩(◕‿◕｡)۶"; // Excellent
    case 4: return "(o^▽^o)";   // Good
    case 3: return "(・_・)";    // Normal
    case 2: return "(´･_･`)";    // Bad
    case 1: return "(×_×;）";    // Terrible
    default: return "(・_・)";
  }
};

const getMoodTitle = (score: number): string => {
  switch (score) {
    case 5: return "絶好調 (Excellent)";
    case 4: return "好調 (Good)";
    case 3: return "普通 (Normal)";
    case 2: return "不調 (Bad)";
    case 1: return "絶不調 (Terrible)";
    default: return "不明 (Unknown)";
  }
};

export const fetchPlayerCondition = async (playerName: string): Promise<PlayerCondition> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    プロ野球選手（NPBまたはMLB所属）「${playerName}」の情報を検索し、以下の2つの観点で分析してください。

    1. **直近1週間（今日を含めて過去7日間）の成績と調子**
       打率、本塁打、打点（投手なら防御率、勝敗など）を基に、現在の調子を5段階（5:絶好調, 4:好調, 3:普通, 2:不調, 1:絶不調）で評価してください。
       もし試合がない期間の場合は、ニュースや練習情報から推測するか、情報がなければ「3」としてください。

    2. **今シーズンの通算成績** (シーズン中の場合)
       まだシーズンが開幕していない、または始まったばかりの場合は「昨シーズンの成績」または「オープン戦・スプリングトレーニングの成績」を取得し、それがいつのデータか分かるようにしてください。
       
       【重要】以下の詳細な成績指標を可能な限り全て網羅して取得・計算してください。
       
       ＜野手の場合＞
       試合, 打席数, 打数, 得点, 安打, 二塁打, 三塁打, 本塁打, 塁打, 打点, 盗塁, 盗塁刺, 犠打, 犠飛, 四球, 敬遠, 死球, 三振, 併殺打, 打率, 出塁率, 長打率, OPS
       さらに以下のセイバーメトリクス指標も含めてください:
       NOI, GPA, IsoP, IsoD, RC, RC27, XR, XR27, BABIP, SecA, TA, 本塁打率, 三振率, 四球率, PSN, BB/K
       (守備指標のUZR, DRS, 守備率などもあれば追加)

       ＜投手の場合＞
       防御率, 勝利, 敗戦, セーブ, ホールド, 完投, 完封, 勝率, 打者, 投球回, 被安打, 被本塁打, 与四球, 敬遠, 与死球, 奪三振, 暴投, ボーク, 失点, 自責点, WHIP, K/BB, 奪三振率, 与四球率, 被打率, QS率, LOB%, FIP など

    以下の形式で回答を出力してください。

    【SCORE:ここに1〜5の数字】
    【SEASON_STATS】
    打率: .285
    本塁打: 20本
    打点: 75
    OPS: .950
    NOI: 550
    RC27: 6.50
    (項目名: 値 の形式で記述。可能な限り多くの項目を出力)
    【END_SEASON_STATS】
    【SUMMARY:直近1週間の成績概要】
    【REASON:評価の理由（直近の成績を中心に、セイバーメトリクスなどの詳細指標にも触れて解説）】

    検索結果の具体的な数字を引用して作成してください。
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "";
    
    // Extract sources
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources: GroundingSource[] = groundingChunks
      .filter((chunk: any) => chunk.web?.uri && chunk.web?.title)
      .map((chunk: any) => ({
        uri: chunk.web.uri,
        title: chunk.web.title,
      }));

    // Parse Score
    const score = parseScore(text);
    
    // Parse Season Stats
    const seasonMatch = text.match(/【SEASON_STATS】([\s\S]*?)【END_SEASON_STATS】/);
    let seasonStats: StatItem[] = [];
    if (seasonMatch) {
       seasonStats = seasonMatch[1].trim().split('\n')
        .map(line => {
            const parts = line.split(/[:：]/);
            if (parts.length >= 2) {
                return { label: parts[0].trim(), value: parts.slice(1).join(':').trim() };
            }
            return null;
        })
        .filter((item): item is StatItem => item !== null);
    }

    // Extract Summary and Reason
    let summary = "";
    let reasoning = "";

    const summaryMatch = text.match(/【SUMMARY:(.*?)】([\s\S]*?)【REASON/);
    if (summaryMatch) {
        summary = (summaryMatch[1] + (summaryMatch[2] || "")).trim();
    } else {
        // Fallback: try to grab text after SCORE line
        const lines = text.split('\n');
        // Simple heuristic to find content if markers fail
        summary = lines.find(l => l.length > 20 && !l.includes("SCORE") && !l.includes("STATS")) || "";
    }

    const reasonMatch = text.match(/【REASON:(.*?)】([\s\S]*)/);
    if (reasonMatch) {
       reasoning = (reasonMatch[1] + (reasonMatch[2] || "")).trim();
    } else if (text.includes("【REASON】")) {
        reasoning = text.split("【REASON】")[1].trim();
    } else {
        reasoning = text;
    }
    
    // Clean up markers if they remain
    summary = summary.replace(/【.*?】/g, '').trim();
    reasoning = reasoning.replace(/【.*?】/g, '').trim();

    // If parsing failed significantly, just dump the text in summary
    if (!summary && !reasoning) {
        reasoning = text;
    }

    return {
      playerName,
      score,
      moodTitle: getMoodTitle(score),
      kaomoji: getKaomoji(score),
      summary,
      reasoning,
      seasonStats,
      sources,
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};