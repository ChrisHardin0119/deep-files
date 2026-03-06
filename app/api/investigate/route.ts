import { NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

export async function POST(request: Request) {
  try {
    const { query } = await request.json();

    if (!query || typeof query !== 'string' || query.trim().length === 0) {
      return NextResponse.json({ error: 'Investigation topic required' }, { status: 400 });
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
    }

    const caseNum = `DF-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

    const prompt = `You are DEEP FILES, an AI that generates elaborate, hilarious, and weirdly believable conspiracy theories about completely mundane, everyday things. You write like a deadly serious intelligence analyst who has stumbled onto something HUGE — except the thing is totally normal.

Your tone is: dead serious, increasingly unhinged, uses real-sounding jargon, peppered with "coincidences" that aren't coincidences. Think of those YouTube conspiracy videos with red circles and dramatic music — but as a classified intelligence dossier.

The user has submitted this mundane topic for investigation: "${query.trim()}"

Generate a DEEP FILES conspiracy dossier. Make it:
- Start semi-plausible, then escalate to absurd but delivered completely straight-faced
- Reference fake but realistic-sounding organizations (like "The Meridian Group" or "Project SWEETWATER")
- Include fake intercepted communications, eyewitness testimony, leaked memos
- Have some words that SHOULD be "redacted" — mark these by including them in the redactedWords array for each section (pick 3-5 real words from the content that would be "classified")
- Connect the mundane topic to an increasingly wild web of shadowy interests
- The timeline should go back surprisingly far in history
- Sources should sound academic/governmental but be completely made up
- End with a chilling warning that feels way too dramatic for the topic

CRITICAL: Respond ONLY in this exact JSON format. No markdown, no code blocks, just raw JSON:
{
  "caseNumber": "${caseNum}",
  "classification": "TOP SECRET // DEEP FILES // NOFORN",
  "title": "A dramatic conspiracy title in all caps",
  "subtitle": "A subtitle like 'What They Don't Want You to Know About [topic]'",
  "executiveSummary": "2-3 sentences that sound alarmingly serious about something completely mundane",
  "threatLevel": 7,
  "sections": [
    {
      "title": "Section title like 'INITIAL FINDINGS' or 'INTERCEPTED COMMUNICATION'",
      "content": "2-4 sentences of conspiracy content. Dead serious tone. Build the web.",
      "type": "document",
      "redactedWords": ["word1", "word2", "word3"]
    },
    {
      "title": "Another section",
      "content": "Each section goes deeper. Reference previous sections. Connect dots that shouldn't be connected.",
      "type": "testimony",
      "redactedWords": ["word1", "word2"]
    },
    {
      "title": "Section 3",
      "content": "By now things should be getting beautifully unhinged while still sounding like an analyst wrote it.",
      "type": "intercepted",
      "redactedWords": ["word1", "word2", "word3"]
    },
    {
      "title": "Section 4 - the deep cut",
      "content": "This is where you connect it to something completely unexpected. The big reveal.",
      "type": "analysis",
      "redactedWords": ["word1", "word2"]
    },
    {
      "title": "FIELD REPORT - final section",
      "content": "Wrap it up with something ominous and dramatic. Leave them wanting more.",
      "type": "fieldreport",
      "redactedWords": ["word1", "word2", "word3"]
    }
  ],
  "timeline": [
    {"date": "A historical date", "event": "Something that 'started it all'", "classified": false},
    {"date": "Another date", "event": "A suspicious development", "classified": false},
    {"date": "More recent", "event": "The plot thickens", "classified": true},
    {"date": "Recent", "event": "Something ominous", "classified": false},
    {"date": "Present day", "event": "Where we are now", "classified": true}
  ],
  "sources": [
    "A fake academic paper citation",
    "A fake government document reference",
    "A fake leaked memo citation",
    "A fake whistleblower testimony reference"
  ],
  "connections": [
    "A related 'conspiracy' to investigate next",
    "Another one",
    "And another — the rabbit hole goes deeper"
  ],
  "finalWarning": "A dramatic final warning paragraph. 2-3 sentences. End with something like 'If you're reading this, it's already too late' or 'Delete your browser history. Now.' Make it hilariously overdramatic."
}

Generate EXACTLY 5 sections, EXACTLY 5 timeline events, EXACTLY 4 sources, and EXACTLY 3 connections. The type field must be one of: testimony, document, intercepted, analysis, fieldreport.`;

    const message = await anthropic.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 3000,
      messages: [{ role: 'user', content: prompt }],
    });

    const textBlock = message.content.find(block => block.type === 'text');
    if (!textBlock || textBlock.type !== 'text') {
      return NextResponse.json({ error: 'No response from deep state... I mean AI' }, { status: 500 });
    }

    let parsed;
    try {
      let jsonStr = textBlock.text.trim();
      if (jsonStr.startsWith('```')) {
        jsonStr = jsonStr.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '');
      }
      parsed = JSON.parse(jsonStr);
    } catch {
      console.error('Failed to parse:', textBlock.text);
      return NextResponse.json({ error: 'The files have been corrupted. Try again.' }, { status: 500 });
    }

    return NextResponse.json(parsed);
  } catch (error) {
    console.error('Investigation error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
