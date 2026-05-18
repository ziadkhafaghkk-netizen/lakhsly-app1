export async function onRequestPost({ request, env }) {
  try {
    const { text } = await request.json();

    if (!text || text.length < 20) {
      return new Response(JSON.stringify({ error: "النص قصير جداً" }), { status: 400 });
    }

    if (!env.AI) {
      return new Response(JSON.stringify({ error: "AI binding مش موجود. ضيفه من Settings > Bindings" }), { status: 500 });
    }

    const response = await env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
      messages: [
        { role: 'system', content: 'لخّص النص التالي بالعربية بشكل واضح ومختصر في نقاط أو فقرات.' },
        { role: 'user', content: text }
      ]
    });

    return new Response(JSON.stringify({ summary: response.response }), {
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
