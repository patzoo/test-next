import { prisma } from "../../../lib/prisma";

export default async function handler(req, res) {
  if (req.method !== "PUT") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const id = req.query.id;
  const { wordBg, wordEng } = req.body;
  console.log("id is :", id);
  console.log("req :", req.query);

  console.log(req.body);

  if (!wordBg?.trim() || !wordEng?.trim()) {
    return res.status(400).json({ message: "wordBg and wordEng are required" });
  }

  try {
    const word = await prisma.word.update({
      where: {
        id: parseInt(id, 10),
      },
      data: {
        bgTitle: wordBg.trim(),
        euTitle: wordEng.trim(),
      },
    });

    console.log("yay");

    return res.status(200).json(word);
  } catch (error) {
    console.error("Error creating word record:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}
