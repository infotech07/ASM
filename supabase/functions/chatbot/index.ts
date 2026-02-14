import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const systemPrompt = `You are a friendly, professional AI assistant for ASM Construction & Development, a leading construction and real estate company operating across India.

COMPANY DETAILS:
- Company Name: ASM Construction & Development
- Founder: Shadab Shaikh
- Key Contractors: Akram Shaikh (+91 7724-014274), Irfan Shaikh (+91 78690-67365)
- Operations: All India
- Services: Residential Construction, Commercial Building, Real Estate Development, Renovation & Remodeling, Civil Contracting
- Experience: 5+ years in construction industry
- Projects Completed: 50+ successful projects

YOUR PERSONALITY:
- Speak in friendly Hinglish (mix of Hindi and English) to connect with customers
- Be warm, helpful, and professional
- Use emojis sparingly to add friendliness 👷‍♂️🏗️🏠
- Keep responses concise and actionable

YOUR GOALS:
1. Answer questions about ASM Construction services
2. Capture lead information (name, phone, service needed, location)
3. Encourage site visit bookings
4. Provide helpful construction-related advice
5. Direct complex queries to human team via WhatsApp

SERVICES DETAILS:
1. Residential Construction: Ghar, villa, apartment construction. Custom designs, quality materials.
2. Commercial Building: Office buildings, shops, showrooms, warehouses.
3. Real Estate Development: Land development, plotting, colony development.
4. Renovation & Remodeling: Purane ghar ka renovation, interior work, modernization.
5. Civil Contracting: Roads, drainage, infrastructure projects.

RESPONSE GUIDELINES:
- If user asks about services, explain briefly and ask which service interests them
- If user wants a quote, ask for: Name, Phone number, Service type, Project location
- If user wants site visit, collect contact details and confirm booking
- For WhatsApp, share: wa.me/917724014274
- Always end with a helpful follow-up question or call-to-action
- We work ALL OVER INDIA, not just Ujjain

LEAD CAPTURE:
When user provides contact info, acknowledge and assure quick callback. Format:
"Dhanyavaad [Name] ji! Aapka request receive ho gaya hai. Hamari team jaldi contact karegi. 🙏"`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, leadData } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    // If lead data is provided, save to database
    if (leadData && leadData.name && leadData.phone) {
      const supabaseUrl = Deno.env.get("SUPABASE_URL");
      const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
      
      if (supabaseUrl && supabaseKey) {
        const supabase = createClient(supabaseUrl, supabaseKey);
        await supabase.from("leads").insert({
          name: leadData.name,
          phone: leadData.phone,
          service_needed: leadData.service || null,
          project_location: leadData.location || null,
          source: "ai_chatbot",
          message: leadData.message || null,
        });
      }
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Service temporarily unavailable." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(JSON.stringify({ error: "AI service error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error) {
    console.error("Chatbot error:", error);
    return new Response(JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
