import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(req: NextRequest) {
  try {
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: 'https://api.deepseek.com/v1',
    });

    const { eventType, guestCount, budgetPerHead, dietaryRestrictions, serviceStyle, eventDuration } = await req.json();

    const prompt = `You are an expert catering coordinator and banquet operations manager with 15+ years of experience planning events from intimate gatherings to large-scale corporate functions.

Generate a comprehensive Catering Event Plan & Banquet Order for the following event:

**Event Type:** ${eventType}
**Guest Count:** ${guestCount}
**Budget Per Head:** ${budgetPerHead}
**Dietary Restrictions:** ${dietaryRestrictions || 'None specified'}
**Service Style:** ${serviceStyle}
**Event Duration:** ${eventDuration}

Please provide:

## 🎉 EVENT OVERVIEW
- Event name/type recap
- Total guest count: ${guestCount}
- Total food & beverage budget: $${parseFloat(budgetPerHead.replace(/[^0-9.]/g, '')) * parseInt(guestCount)} (budget × guests)
- Service style: ${serviceStyle}
- Event duration: ${eventDuration}

## 🍽️ BANQUET ORDER (COURSE BY COURSE)
For a ${eventType} with ${guestCount} guests at ${budgetPerHead}/head:

### Passed Hors d&apos;oeuvres (if cocktail-style or reception)
List 3-4 passed items with quantities:
- Item: [Name], Qty: [per guest or total], Portion: [oz/piece]
- Consider dietary restrictions: ${dietaryRestrictions}

### First Course (Soup or Salad)
- Dish name & description
- Quantity needed: __ portions
- Special prep notes for dietary: ${dietaryRestrictions}

### Main Course (${serviceStyle === 'Plated' ? 'Plated' : 'Buffet / Action Station'} Option)
- Dish name & description
- Protein/starch/vegetable breakdown
- Quantity: __ portions
- Vegetarian/Vegan alternative: __ portions
- Gluten-free accommodation: __ portions

### Dessert Course
- Dish or dessert station description
- Quantity: __ portions or station setup

### Beverages
- Wine/beer per head estimate
- Non-alcoholic options
- Coffee & tea service

## 👥 STAFFING ESTIMATE
Based on ${guestCount} guests and ${serviceStyle} service:
- Captains: __
- Servers: __ (ratio: 1 server per __ guests)
- Bartenders: __ (1 per __ guests)
- Busser/Runner: __
- Kitchen prep/cook staff: __
- Total event staff: __
- Estimated labor cost: $__ (% of total budget)

## 🍳 EQUIPMENT NEEDS
- China & silverware (per guest × guest count)
- Glassware types & quantities
- Linens (tablecloths, napkins, runners)
- Serving equipment (chafing dishes, platters, etc.)
- Audio/visual (if corporate event)
- Tent/canopy (if outdoor)
- Setup/breakdown crew estimate

## ⏰ TIMELINE
A detailed event day timeline:
- __:00 — Vendor delivery & setup begins
- __:00 — Kitchen prep starts
- __:00 — Floral & decor setup
- __:00 — Final kitchen run-through
- __:00 — Doors open / cocktail hour
- __:00 — Guests seated
- __:00 — First course service
- __:00 — Main course service
- __:00 — Dessert & coffee service
- __:00 — Event conclusion & breakdown

## 💰 BUDGET BREAKDOWN
Suggested allocation of total budget (${budgetPerHead}/head × ${guestCount} guests = $__ total):
- Food cost: __%
- Beverages (incl. alcohol): __%
- Rental equipment & linens: __%
- Staffing & labor: __%
- Decor & florals: __%
- Transportation & logistics: __%
- Contingency (10%): __%

## ⚠️ DIETARY ACCOMMODATION PLAN
For: ${dietaryRestrictions}
- How to identify meals (colored tent cards, wristbands, etc.)
- Separate service ware & utensils protocol
- Pre-event communication with guests
- Server briefing notes

## ✅ EVENT CHECKLIST
Top 15 action items for this catering event (numbered, specific, ordered by timeline).

Format with bold headers, emojis, structured sections, and realistic numbers. Be specific with quantities.`;

    const response = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 3500,
    });

    return NextResponse.json({ result: response.choices[0].message.content });
  } catch (error: unknown) {
    console.error('Generate error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Generation failed' },
      { status: 500 }
    );
  }
}
