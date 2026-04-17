import { prisma } from "../../../lib/prisma";

export default async function handler(req, res) {
  if (req.method !== "PUT") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const id = req.query.id;
  const { sentenceBG, sentenceEU } = req.body;

  if (!id) {
    return res.status(400).json({ message: "Missing id" });
  }

  if (!sentenceBG?.trim() || !sentenceEU?.trim()) {
    return res
      .status(400)
      .json({ message: "sentenceBG and sentenceEU are required" });
  }

  try {
    const updated = await prisma.sentence.update({
      where: {
        id: parseInt(id, 10),
      },
      data: {
        sentenceBG: sentenceBG.trim(),
        sentenceEU: sentenceEU.trim(),
      },
    });

    return res.status(200).json(updated);
  } catch (e) {
    console.error("Error updating sentence record:", e);
    return res.status(500).json({ message: "Internal server error" });
  }
}

