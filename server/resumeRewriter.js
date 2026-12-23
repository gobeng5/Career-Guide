import { extractKeywords } from './xyzEngine.js';

// Without AI we can't reword safely, so the resume is returned exactly as written,
// with an honest keyword comparison. Nothing is ever added.
export function rewriteResume(resumeText, jobDescriptionText = '') {
  const keywords = extractKeywords(jobDescriptionText).slice(0, 25).map((k) => k.keyword);
  const lower = resumeText.toLowerCase();
  const match = keywords.length
    ? Math.round((keywords.filter((k) => lower.includes(k)).length / keywords.length) * 100)
    : 0;

  return {
    unchanged: true,
    targetRole: '',
    tailoredSummary: '',
    rewrittenMarkdown: resumeText,
    bulletsDiff: [],
    keywordsInjected: [],
    metrics: { beforeAtsScore: match, afterAtsScore: match, xyzAdherenceScore: 0, totalBulletsRewritten: 0 }
  };
}
