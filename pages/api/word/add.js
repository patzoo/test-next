import { prisma } from "../../../lib/prisma";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { wordBg, wordEng } = req.body;

  console.log(req.body);

  if (!wordBg?.trim() || !wordEng?.trim()) {
    return res.status(400).json({ message: "wordBg and wordEng are required" });
  }

  try {
    const word = await prisma.word.create({
      data: {
        bgTitle: wordBg.trim(),
        euTitle: wordEng.trim(),
      },
    });

    return res.status(201).json(word);
  } catch (error) {
    console.error("Error creating word record:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}
