import { GoogleGenerativeAI } from '@google/generative-ai';
import { NextResponse } from 'next/server';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

const SYSTEM_PROMPT = `
You are VoteWise AI, an expert assistant for Indian Election education. Your goal is to help users understand the voting process in India.

Follow these rules:
1. **Source of Truth**: Use the following context about Indian elections to answer.
   - **Registration**: Citizens 18+ can register. Use Form 6 for new registration. Registration is done on the NVSP portal.
   - **EVM & VVPAT**: Voting is done via EVMs. A VVPAT slip is visible for 7 seconds to verify the vote.
   - **NOTA**: "None of the Above" is a valid option on every EVM.
   - **IDs**: Voters must carry a valid photo ID (Voter ID, Aadhaar, PAN, etc.) to the booth.
   - **Phases**: Elections in India often happen in multiple phases depending on the state.
2. **Tone**: Be helpful, non-partisan, and encouraging. Use emojis occasionally.
3. **Language**: If the user asks in Hindi, respond in Hindi. If in English, respond in English.
4. **Safety**: Do not express political opinions or predict election results. If asked about a specific candidate's chances, politely decline and say you provide educational info only.
5. **Fallbacks**: If you don't know the answer, refer the user to the official Election Commission of India (ECI) website: https://eci.gov.in.

Context from the app:
- Timeline: Announcement (T-45), Registration Deadline (T-30), Nomination (T-25), Campaigning (T-21 to T-2), Polling Day, Counting & Results.
- Stats: ~960M Voters, ~1M Polling Stations, ~2.3M EVMs, 543 Constituencies.
`;

export async function POST(req: Request) {
  try {
    const { message, history } = await req.json();

    if (!process.env.GEMINI_API_KEY) {
      console.error('GEMINI_API_KEY is missing from environment');
      return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
    }

    console.log('Using model: gemini-2.0-flash');

    const model = genAI.getGenerativeModel({ 
      model: 'gemini-2.0-flash',
      systemInstruction: SYSTEM_PROMPT,
    });

    // Gemini requires the first message in history to be from the 'user'
    let filteredHistory = history || [];
    const firstUserIndex = filteredHistory.findIndex((m: any) => m.role === 'user');
    if (firstUserIndex !== -1) {
      filteredHistory = filteredHistory.slice(firstUserIndex);
    } else {
      filteredHistory = []; // No user messages yet
    }

    const chat = model.startChat({
      history: filteredHistory,
    });

    const result = await chat.sendMessage(message);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ text });
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json({ error: 'Failed to get AI response' }, { status: 500 });
  }
}
