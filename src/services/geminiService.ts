// Simplified version without Gemini API
export const getKeywordSuggestions = async (subreddits: string): Promise<string[]> => {
  await new Promise(resolve => setTimeout(resolve, 1500));
  return [
    'looking for tools',
    'need automation', 
    'seeking developer',
    'how to build',
    'best solution for'
  ];
};

export const getOptimizationTips = async (config: {subreddits: string, keywords: string}): Promise<string> => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  return 'Try using action-oriented keywords like "looking for" or "need help with" to find users actively seeking solutions.';
};