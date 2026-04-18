import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/validators";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (body.website && body.website.length > 0) {
      return NextResponse.json({ ok: true });
    }

    const parsed = leadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, errors: parsed.error.flatten() },
        { status: 400 },
      );
    }

    console.log("[lead]", {
      variant: body.variant,
      received: new Date().toISOString(),
      data: parsed.data,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[lead] error", err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
