# Decisions Needed Before Coding

Reply in chat with short answers. Recommended defaults are marked.

1. What niche should the demo cover?
   Accepted: diabetes patient education.

2. Who is the audience?
   Recommended: patients seeking general education from public sources.

3. Should the demo accept patient reports, prescriptions, or personal health details?
   Recommended: no. Use public documents only and tell users not to enter personal data.

4. What should it do?
   Recommended: answer educational questions with citations and refuse diagnosis or personalized treatment.

5. Which API provider should generate chatbot answers?
   Accepted: Anthropic Claude API. Keep disabled by default to avoid spending API credits.

6. Which embedding provider should create search vectors?
   Phase-one decision: use free local keyword retrieval. Consider Voyage AI and Supabase for the vector-search upgrade.

7. What monthly demo budget is acceptable?
   Accepted: free-tier only.

8. Do you want the recommended hosted stack?
   Recommended: Next.js, Supabase, and Vercel.

9. Should the first version include login or document upload?
   Recommended: no. Add an admin workflow later.

10. Do you want help installing Git for Windows now?
    Completed: Git for Windows `2.54.0.windows.1` is installed.
