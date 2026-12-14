import { NextResponse } from 'next/server';
import { checkBotId } from 'botid/server';

export async function POST() {
  const verification = await checkBotId();
  return NextResponse.json({
    ok: !verification.isBot,
    isBot: verification.isBot,
    message: verification.isBot
      ? 'BotID classified this request as automated.'
      : 'BotID accepted this browser session as human.',
  }, { status: verification.isBot ? 403 : 200 });
}


// A direct request without the browser challenge should be classified as a bot.
export async function GET() {
  const verification = await checkBotId();
  return NextResponse.json({
    ok: !verification.isBot,
    isBot: verification.isBot,
    message: verification.isBot
      ? 'BotID rejected this request because it has no verified browser challenge.'
      : 'BotID accepted this request.',
  }, { status: verification.isBot ? 403 : 200 });
}
