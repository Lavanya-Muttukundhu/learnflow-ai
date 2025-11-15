import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface LearningNode {
  id: string;
  label: string;
  description: string;
  resources: string[];
  level: "beginner" | "intermediate" | "advanced";
  children?: string[];
}

interface MapData {
  topic: string;
  nodes: LearningNode[];
}

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { topic, level } = await req.json();

    if (!topic) {
      return new Response(
        JSON.stringify({ error: "Topic is required" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY is not configured");
      return new Response(
        JSON.stringify({ error: "AI service not configured" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Create the prompt for generating the learning map
    const systemPrompt = `You are an expert educational AI that creates comprehensive learning roadmaps. 
Generate a structured learning map for the given topic that includes:
- Main concepts and subtopics
- Learning progression from beginner to advanced
- Connections between related concepts
- Relevant learning resources (articles, videos, documentation)

Format your response as a valid JSON object with this exact structure:
{
  "topic": "string",
  "nodes": [
    {
      "id": "unique_id",
      "label": "Node Title",
      "description": "Brief description of this concept (1-2 sentences)",
      "resources": ["Resource 1", "Resource 2", "Resource 3"],
      "level": "beginner" | "intermediate" | "advanced",
      "children": ["child_node_id1", "child_node_id2"]
    }
  ]
}

Rules:
- Create 8-12 nodes for a comprehensive map
- Each node should have 2-4 relevant resources
- Children array contains IDs of nodes that should be learned after this one
- Balance nodes across beginner, intermediate, and advanced levels
- Make connections that show natural learning progression`;

    const userPrompt = level
      ? `Create a learning map for "${topic}" focusing on ${level} level content.`
      : `Create a comprehensive learning map for "${topic}" covering all skill levels.`;

    console.log("Generating learning map for topic:", topic);

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI API error:", response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
          {
            status: 429,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
      
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits depleted. Please add credits to continue." }),
          {
            status: 402,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }

      return new Response(
        JSON.stringify({ error: "Failed to generate learning map" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      console.error("No content in AI response");
      return new Response(
        JSON.stringify({ error: "Invalid response from AI service" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Extract JSON from markdown code blocks if present
    let jsonContent = content;
    const jsonMatch = content.match(/```json\n([\s\S]*?)\n```/);
    if (jsonMatch) {
      jsonContent = jsonMatch[1];
    } else {
      // Try to find any JSON object in the content
      const objectMatch = content.match(/\{[\s\S]*\}/);
      if (objectMatch) {
        jsonContent = objectMatch[0];
      }
    }

    let mapData: MapData;
    try {
      mapData = JSON.parse(jsonContent);
    } catch (parseError) {
      console.error("Failed to parse AI response as JSON:", parseError);
      console.error("Content received:", content);
      return new Response(
        JSON.stringify({ error: "Failed to parse learning map data" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Validate the structure
    if (!mapData.nodes || !Array.isArray(mapData.nodes)) {
      console.error("Invalid map data structure:", mapData);
      return new Response(
        JSON.stringify({ error: "Invalid learning map structure" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    console.log("Successfully generated learning map with", mapData.nodes.length, "nodes");

    return new Response(
      JSON.stringify({ mapData }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error in generate-learning-map function:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
