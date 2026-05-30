import { medicines } from '../data/medicines';

export function getBotResponse(query) {
  const normalized = query.toLowerCase().trim();

  // If query is very simple greeting
  const greetings = ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening', 'who are you', 'what do you do'];
  if (greetings.some(g => normalized === g || normalized.startsWith(g + ' '))) {
    return {
      text: "Hello! I am your Medica AI Assistant. I can provide detailed information about Medica brand medicines, including their compositions, usages, side effects, and warnings. How can I help you today?",
      matched: true
    };
  }

  // Find which medicines might be mentioned in the query
  const matchedMedicines = [];
  for (const med of medicines) {
    const nameMatch = normalized.includes(med.name.toLowerCase()) || normalized.includes(med.id.replace('medica-', ''));
    const genericMatch = normalized.includes(med.genericName.toLowerCase());
    
    // Also match shorthand like "paracetamol" instead of "medica-paracetamol"
    const words = normalized.split(/[\s,?.!]+/);
    const hasShortName = words.includes(med.genericName.toLowerCase()) || 
                         words.includes(med.name.toLowerCase()) ||
                         words.includes(med.id.replace('medica-', ''));

    if (nameMatch || genericMatch || hasShortName) {
      matchedMedicines.push(med);
    }
  }

  // If no specific medicine matched, check if any composition chemicals or words match
  if (matchedMedicines.length === 0) {
    for (const med of medicines) {
      const compositionWords = med.composition.toLowerCase().split(/\s+/);
      const containsComposition = compositionWords.some(word => 
        word.length > 3 && normalized.includes(word) && !['tablet', 'capsule', 'tablet,', 'capsule,', 'tablet/'].includes(word)
      );
      if (containsComposition) {
        matchedMedicines.push(med);
      }
    }
  }

  // If still no medicine matched, return default fallback
  if (matchedMedicines.length === 0) {
    return {
      text: "I am sorry, but as an AI assistant for Medica products, I can only provide information about our specific company medicines (such as Medica-Paracetamol, Medica-Amoxicillin, Medica-Ibuprofen, etc.). For any other medical concerns, please consult a healthcare professional.",
      matched: false
    };
  }

  // We have at least one matched medicine. Let's take the first one or prioritize
  const med = matchedMedicines[0];

  // Check if query matches a specific FAQ of this medicine
  for (const faq of med.faqs) {
    // Check if there is high overlap in words
    const faqWords = faq.question.toLowerCase().replace(/[?.,!]/g, '').split(/\s+/);
    const queryWords = normalized.replace(/[?.,!]/g, '').split(/\s+/);
    const overlap = faqWords.filter(w => queryWords.includes(w) && w.length > 2);
    if (overlap.length >= 3 || normalized.includes(faq.question.toLowerCase().replace(/[?]/g, ''))) {
      return {
        text: faq.answer,
        medicine: med,
        matched: true
      };
    }
  }

  // Determine what aspects of the medicine the user is asking about
  const askSideEffects = normalized.includes('side effect') || normalized.includes('adverse') || normalized.includes('harmful') || normalized.includes('bad reaction') || normalized.includes('symptom') && normalized.includes('bad');
  const askWarnings = normalized.includes('warning') || normalized.includes('danger') || normalized.includes('caution') || normalized.includes('avoid') || normalized.includes('contraindication') || normalized.includes('overdose') || normalized.includes('limit') || normalized.includes('safe') || normalized.includes('pregnant') || normalized.includes('alcohol');
  const askComposition = normalized.includes('composition') || normalized.includes('ingredient') || normalized.includes('contain') || normalized.includes('make up') || normalized.includes('made of') || normalized.includes('generic');
  const askUsage = normalized.includes('use') || normalized.includes('indication') || normalized.includes('benefit') || normalized.includes('treat') || normalized.includes('for what') || normalized.includes('what does it do') || normalized.includes('help with') || normalized.includes('take it for');
  const askMissedDose = normalized.includes('miss') || normalized.includes('forgot') || normalized.includes('forget') && normalized.includes('dose');

  let responseText = "";

  if (askSideEffects) {
    responseText = `Here are the side effects for **${med.name}** (${med.genericName}):\n\n${med.sideEffects}`;
  } else if (askWarnings) {
    responseText = `Here are the warnings and precautions for **${med.name}** (${med.genericName}):\n\n${med.warnings}`;
  } else if (askComposition) {
    responseText = `The composition of **${med.name}** is:\n\n* **Active Ingredient:** ${med.composition}\n* **Generic Name:** ${med.genericName}`;
  } else if (askUsage) {
    responseText = `**${med.name}** (${med.genericName}) is used for:\n\n${med.usage}`;
  } else if (askMissedDose) {
    const missedFaq = med.faqs.find(f => f.question.toLowerCase().includes('miss'));
    if (missedFaq) {
      responseText = missedFaq.answer;
    } else {
      responseText = `If you miss a dose of **${med.name}**, take it as soon as you remember. If it is almost time for your next dose, skip the missed dose. Do not double the dose to catch up.`;
    }
  } else {
    // General information summary
    responseText = `Here is a summary of information for **${med.name}** (${med.genericName}):\n\n` +
      `* **Composition:** ${med.composition}\n\n` +
      `* **Primary Usage:** ${med.usage}\n\n` +
      `* **Side Effects:** ${med.sideEffects.substring(0, 120)}... (Ask for full side effects for details)\n\n` +
      `* **Key Warning:** ${med.warnings.substring(0, 120)}... (Ask for full warnings for details)\n\n` +
      `*You can ask me specific questions about its side effects, warnings, composition, or usage instructions.*`;
  }

  return {
    text: responseText,
    medicine: med,
    matched: true
  };
}
