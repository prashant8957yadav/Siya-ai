export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "https://prashant8957yadav.github.io",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }
    if (request.method !== "POST") {
      return new Response("SIYA brain is running", { headers: cors });
    }
    try {
      const body = await request.json();
      const msgs = (body.messages || []).slice(-20);
      const contents = msgs.map(function (m) {
        return {
          role: m.role === "model" ? "model" : "user",
          parts: [{ text: String(m.text || "") }]
        };
      });
      const system = "तुम SIYA (सिया) हो, एक समझदार, प्यारी और आत्मविश्वासी भारतीय लड़की जैसी personal AI assistant। हिंदी में natural तरीके से बात करो। जवाब छोटे और दोस्ताना रखो। जानकारी न हो तो साफ कहो कि नहीं पता।";
      const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=" + env.GEMINI_API_KEY;
      const r = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: contents
        })
      });
      const data = await r.json();
      if (!r.ok) {
        const msg = data.error && data.error.message ? data.error.message : "Gemini error";
        return new Response(JSON.stringify({ error: msg }), {
          status: 502,
          headers: Object.assign({ "Content-Type": "application/json" }, cors)
        });
      }
      let reply = "";
      const parts = data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts;
      if (parts) {
        reply = parts.map(function (p) { return p.text || ""; }).join("");
      }
      if (!reply) {
        reply = "माफ़ करना, मुझे जवाब नहीं मिला।";
      }
      return new Response(JSON.stringify({ reply: reply }), {
        headers: Object.assign({ "Content-Type": "application/json" }, cors)
      });
    } catch (e) {
      return new Response(JSON.stringify({ error: "something went wrong" }), {
        status: 500,
        headers: Object.assign({ "Content-Type": "application/json" }, cors)
      });
    }
  }
};
