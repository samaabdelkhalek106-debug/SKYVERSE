'use server';
/**
 * @fileOverview An AI content moderation agent.
 *
 * - moderateContent - A function that handles the content moderation process.
 * - ContentModerationInput - The input type for the moderateContent function.
 * - ContentModerationOutput - The return type for the moderateContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContentModerationInputSchema = z.object({
  content: z.string().describe('The user-generated content to be moderated.'),
  contentType:
    z.string().describe('The type of content (e.g., "post", "comment", "fan letter").'),
  communityGuidelines:
    z.string().optional().describe(
      'Optional: Specific community guidelines to use for moderation. If not provided, general moderation principles will be applied.'
    ),
});
export type ContentModerationInput = z.infer<
  typeof ContentModerationInputSchema
>;

const ContentModerationOutputSchema = z.object({
  isFlagged:
    z.boolean().describe('True if the content should be flagged for admin review.'),
  reason:
    z.string().describe(
      'A concise reason for flagging the content, or "No violations detected" if not flagged.'
    ),
  suggestedAction:
    z.string().describe(
      'A suggested action for the admin (e.g., "Review manually", "Remove content", "Issue warning", "No action needed").'
    ),
  flaggingCategories:
    z.array(z.string()).describe(
      'A list of categories describing the violation (e.g., "HATE_SPEECH", "HARASSMENT", "SPAM", "GRAPHIC_VIOLENCE"). Empty if not flagged.'
    ),
});
export type ContentModerationOutput = z.infer<
  typeof ContentModerationOutputSchema
>;

export async function moderateContent(
  input: ContentModerationInput
): Promise<ContentModerationOutput> {
  return moderateContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contentModerationPrompt',
  input: {schema: ContentModerationInputSchema},
  output: {schema: ContentModerationOutputSchema},
  prompt: `You are an AI content moderator for the SKYVERSE platform. Your task is to evaluate user-generated content against community guidelines and identify any violations.

Community Guidelines (if provided):
{{#if communityGuidelines}}
{{{communityGuidelines}}}
{{else}}
Use general principles of online community safety and respect, including but not limited to:
- No hate speech, discrimination, or promotion of violence.
- No harassment, bullying, or personal attacks.
- No sexually explicit content.
- No spam, phishing, or deceptive practices.
- No illegal activities.
- No graphic violence or self-harm promotion.
- Respect privacy.
{{/if}}

Analyze the following {{contentType}} content and determine if it violates the community guidelines. Provide a clear reason if flagged, a suggested action, and a list of violation categories.

Content:
"""
{{{content}}}
"""

Your output must be a JSON object conforming to the ContentModerationOutputSchema.`,
});

const moderateContentFlow = ai.defineFlow(
  {
    name: 'moderateContentFlow',
    inputSchema: ContentModerationInputSchema,
    outputSchema: ContentModerationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
