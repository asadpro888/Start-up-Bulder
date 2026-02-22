// Simple mock auth handlers for development
export async function POST() {
  return new Response(JSON.stringify({ success: true }), {
    headers: { "Content-Type": "application/json" },
  });
}

export async function GET() {
  return new Response(JSON.stringify({ authenticated: false }), {
    headers: { "Content-Type": "application/json" },
  });
}
