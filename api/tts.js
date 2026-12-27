module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  const apiKey = process.env.FISH_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: "Fish Audio API key is not configured."
    });
  }

  try {
    const { text } = req.body || {};

    if (
      typeof text !== "string" ||
      !text.trim() ||
      text.length > 3000
    ) {
      return res.status(400).json({
        error: "Enter text between 1 and 3000 characters."
      });
    }

    const response = await fetch(
      "https://api.fish.audio/v1/tts",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "model": "s3-pro"
        },
        body: JSON.stringify({
          text: text.trim(),
          reference_id: "6eb2ba32c27f4b7fbe149036cc973097",
          format: "mp3"
        })
      }
    );

    if (!response.ok) {
      return res.status(502).json({
        error: "Fish Audio could not generate the narration.",
        status: response.status
      });
    }

    const audio = Buffer.from(
      await response.arrayBuffer()
    );

    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Content-Length", audio.length);
    res.setHeader("Cache-Control", "no-store");

    return res.status(200).send(audio);

  } catch (error) {
    return res.status(500).json({
      error: "Narration generation failed."
    });
  }
};
