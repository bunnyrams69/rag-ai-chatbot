export type KnowledgeSource = {
  id: string;
  title: string;
  publisher: string;
  url: string;
  updated: string;
  keywords: string[];
  summary: string;
  content: string;
};

export const knowledgeSources: KnowledgeSource[] = [
  {
    id: "manage-blood-sugar",
    title: "Manage Blood Sugar",
    publisher: "CDC",
    url: "https://www.cdc.gov/diabetes/treatment/index.html",
    updated: "May 15, 2024",
    keywords: [
      "blood",
      "sugar",
      "glucose",
      "monitor",
      "meter",
      "cgm",
      "carb",
      "meal",
      "manage",
      "target",
    ],
    summary:
      "CDC guidance says blood sugar management includes monitoring your levels, eating at regular times, avoiding skipped meals, choosing water instead of juice or soda, tracking food and activity, and discussing individual targets with your health care team. Typical times to check can include waking, before meals, two hours after a meal, and bedtime, but the right schedule depends on the person and their medicines.",
    content: `Managing blood sugar is one of the main things you can do to stay healthy when you have diabetes. CDC guidance focuses on day-to-day habits rather than any single target number.

Check your blood sugar. Your health care team will tell you when and how often to check. Common times include when you wake up, before meals, two hours after a meal, and at bedtime. A glucose meter or a continuous glucose monitor (CGM) can be used to take readings. Keep a log of the numbers so you can review patterns with your care team.

Eat at regular times. Skipping meals can make blood sugar drop too low, especially if you take insulin or certain medicines. Choose water instead of juice, soda, or other sweet drinks. Track what you eat and how active you are so you can spot patterns.

Talk with your health care team. Individual blood sugar targets depend on the type of diabetes, the medicines you take, how long you have had diabetes, and other health conditions. Do not change medicines or doses on your own.

CDC reminds readers that blood sugar targets are personal and should be set with a clinician.`,
  },
  {
    id: "low-blood-sugar",
    title: "Low Blood Sugar (Hypoglycemia)",
    publisher: "CDC",
    url: "https://www.cdc.gov/diabetes/about/low-blood-sugar-hypoglycemia.html",
    updated: "May 16, 2024",
    keywords: [
      "low",
      "blood",
      "sugar",
      "hypoglycemia",
      "shaking",
      "sweating",
      "dizzy",
      "dizziness",
      "confusion",
      "hungry",
    ],
    summary:
      "CDC defines blood sugar below 70 mg/dL as low blood sugar, also called hypoglycemia. Common symptoms can include a fast heartbeat, shaking, sweating, nervousness, irritability or confusion, dizziness, and hunger. Low blood sugar can be dangerous if it is not treated.",
    content: `Low blood sugar, also called hypoglycemia, happens when the level of glucose in the blood drops below the normal range. CDC defines blood sugar below 70 mg/dL as low blood sugar for most adults with diabetes, although the exact threshold should be confirmed with your clinician.

Common signs and symptoms. Low blood sugar can come on quickly. Symptoms can include a fast heartbeat, shaking, sweating, nervousness, irritability or confusion, dizziness, hunger, and difficulty concentrating. Some people, especially those who have had diabetes for many years, may stop feeling symptoms even when their blood sugar is low.

Why it matters. Low blood sugar can be dangerous if it is not treated. Severe hypoglycemia can lead to loss of consciousness or seizures and requires help from another person.

Common causes. Taking too much insulin or certain diabetes medicines, skipping or delaying meals, being more active than usual, drinking alcohol without food, and some illnesses can all cause low blood sugar.

When to seek help. If symptoms are severe, the person cannot safely swallow, or loses consciousness, contact emergency services right away. Do not wait to see if it gets better on its own.`,
  },
  {
    id: "treat-low-blood-sugar",
    title: "Treatment of Low Blood Sugar (Hypoglycemia)",
    publisher: "CDC",
    url: "https://www.cdc.gov/diabetes/treatment/treatment-low-blood-sugar-hypoglycemia.html",
    updated: "May 15, 2024",
    keywords: [
      "treat",
      "treatment",
      "low",
      "blood",
      "sugar",
      "hypoglycemia",
      "15",
      "juice",
      "glucose",
      "glucagon",
    ],
    summary:
      "For low blood sugar, CDC describes the 15-15 rule: have 15 grams of carbohydrates, wait 15 minutes, and check again. If the reading is still below 70 mg/dL, repeat until it is back in the target range, then eat a balanced snack or meal with protein and carbohydrates. Severe symptoms can require help from another person.",
    content: `CDC describes a simple "15-15 rule" for treating low blood sugar in adults when the person is awake and able to swallow safely.

The 15-15 rule. Have 15 grams of fast-acting carbohydrates, wait 15 minutes, and check your blood sugar again. Examples of 15 grams of fast-acting carbohydrates include 4 ounces (about half a cup) of regular juice or soda, 3 to 4 glucose tablets, or 1 tablespoon of sugar, honey, or jam.

Repeat if needed. If your blood sugar is still below 70 mg/dL after 15 minutes, take another 15 grams of fast-acting carbohydrates. Repeat until your blood sugar is back in your target range.

Follow up with a meal. Once your reading is back in range, eat a balanced snack or meal that includes a source of protein and carbohydrates, such as crackers with peanut butter or half a sandwich. This helps prevent another drop.

Severe symptoms. If the person is confused, unable to swallow, or unconscious, do not try to give food or drink. Use a glucagon emergency kit if one is available, and contact emergency services. Family members and coworkers should know how to use the kit.

The 15-15 rule is a starting point. Your clinician may give you a slightly different plan, especially if you take insulin or other medicines that lower blood sugar.`,
  },
  {
    id: "physical-activity",
    title: "Get Active",
    publisher: "CDC",
    url: "https://www.cdc.gov/diabetes/living-with/physical-activity.html",
    updated: "May 15, 2024",
    keywords: [
      "active",
      "activity",
      "exercise",
      "walk",
      "walking",
      "gym",
      "move",
      "fitness",
      "physical",
    ],
    summary:
      "CDC says regular physical activity is a foundation of diabetes management because it can help manage blood sugar and lower the risk of heart disease and other complications. A practical starting point can be a 10-minute walk after dinner, building up gradually. People should check with their doctor before starting a new or more difficult activity.",
    content: `Regular physical activity is one of the foundations of diabetes management. CDC encourages adults with diabetes to move more and sit less, breaking up long periods of sitting with light activity.

Why activity matters. Being active helps the body use insulin better, can lower blood sugar for hours after the activity, supports a healthy weight, and lowers the risk of heart disease and other complications of diabetes. Activity can also help with mood, sleep, and stress.

How to start. If you have not been active for a while, start small. A 10-minute walk after dinner is a reasonable starting point. Build up gradually to at least 150 minutes a week of moderate activity, such as brisk walking, spread across most days of the week. Add two sessions of strength training a week when your clinician agrees.

What to watch for. Check your blood sugar before and after activity, especially if you take insulin or medicines that can cause low blood sugar. Carry a fast-acting carbohydrate with you. Drink water before, during, and after activity. Wear well-fitting shoes and check your feet for blisters or sores after activity.

Talk with your clinician before starting a new or harder routine, especially if you have other health conditions or have been inactive.`,
  },
  {
    id: "prevent-type-2",
    title: "Preventing Type 2 Diabetes",
    publisher: "CDC",
    url: "https://www.cdc.gov/diabetes/prevention-type-2/index.html",
    updated: "May 15, 2024",
    keywords: [
      "prediabetes",
      "prevent",
      "prevention",
      "risk",
      "type",
      "2",
      "lifestyle",
      "delay",
    ],
    summary:
      "CDC explains that prediabetes is when blood sugar is higher than normal but not yet high enough for a type 2 diabetes diagnosis. It often has no signs. CDC recommends a risk test as a first step and a blood test from a doctor to confirm a result. Achievable lifestyle changes can help prevent or delay type 2 diabetes.",
    content: `Prediabetes is a health condition in which blood sugar levels are higher than normal but not yet high enough for a type 2 diabetes diagnosis. CDC estimates that millions of adults in the United States have prediabetes, and most do not know it because it often has no clear signs.

Risk factors. Being overweight, being 45 or older, having a parent or sibling with type 2 diabetes, being physically active less than three times a week, and a history of gestational diabetes can all raise the risk. Some groups also have higher risk for reasons that include social determinants of health.

Find out your risk. CDC recommends a short online risk test as a first step. A blood test ordered by a clinician, such as an A1C, fasting plasma glucose, or oral glucose tolerance test, is needed to confirm a result.

What helps. For people with prediabetes, structured lifestyle change programs that focus on modest weight loss, healthier eating, and 150 minutes a week of moderate activity can cut the risk of progressing to type 2 diabetes in half. Examples include the National Diabetes Prevention Program.`,
  },
  {
    id: "living-with-diabetes",
    title: "Living with Diabetes",
    publisher: "CDC",
    url: "https://www.cdc.gov/diabetes/living-with/index.html",
    updated: "January 1, 2026",
    keywords: [
      "living",
      "diabetes",
      "healthy",
      "eating",
      "food",
      "stress",
      "medicine",
      "checkup",
      "basics",
    ],
    summary:
      "CDC diabetes self-care basics include making and eating healthy food, being active most days, testing blood sugar as advised, taking medicines as prescribed, managing stress, and going to checkups. Living well with diabetes takes time and practice.",
    content: `Living with diabetes is day-to-day work. CDC's self-care basics are a simple way to remember what to focus on: healthy eating, being active, monitoring, taking medicine, managing stress, and going to checkups.

Healthy eating. There is no single "diabetes diet." A practical pattern includes plenty of non-starchy vegetables, lean protein, whole grains, and water instead of sweet drinks. Carbohydrate portions matter because they have the biggest effect on blood sugar after a meal.

Being active. Aim to move most days. Even short walks after meals can help blood sugar.

Monitoring. Check blood sugar as your clinician advises and keep a record to discuss at appointments.

Taking medicine. Take medicines as prescribed. Do not stop or change doses without talking to your clinician.

Managing stress and going to checkups. Stress can raise blood sugar. Sleep, support, and counseling help. Schedule the regular checkups that catch problems early: A1C, blood pressure, cholesterol, eye exams, foot exams, and kidney tests.

Living well with diabetes takes time and practice. Small, consistent steps add up.`,
  },
];
