import { prisma } from "../../../lib/prisma";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { sentenceBG, sentenceEU } = req.body;

  if (!sentenceBG?.trim() || !sentenceEU?.trim()) {
    return res
      .status(400)
      .json({ message: "sentenceBG and sentenceEU are required" });
  }

  try {
    const sentence = await prisma.sentence.create({
      data: {
        sentenceBG: sentenceBG,
        sentenceEU: sentenceEU,
      },
    });
    return res.status(201).json(sentence);
  } catch (e) {
    console.error("Error creating sentence record:", e);
    return res.status(500).json({ message: "Internal server error" });
  }
}
