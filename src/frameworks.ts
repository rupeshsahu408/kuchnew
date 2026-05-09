import type { Framework } from './types'

export const frameworks: Framework[] = [
  {
    id: 'first-principles',
    name: 'First Principles',
    tagline: 'Strip everything back to what is undeniably true.',
    description:
      'Deconstruct a problem to its foundational truths and rebuild from there. Used by physicists, engineers, and great thinkers to escape conventional thinking.',
    steps: [
      {
        id: 'what',
        question: 'What are you trying to figure out or decide?',
        hint: 'State it plainly, in one or two sentences. No framing yet — just the raw question.',
      },
      {
        id: 'assumptions',
        question: 'What assumptions are you making about this?',
        hint: 'List everything you are taking for granted. What do you believe to be true without having verified it?',
        followUp: 'Which of these assumptions, if wrong, would most change your thinking?',
      },
      {
        id: 'fundamentals',
        question: 'What do you know is absolutely, verifiably true about this situation?',
        hint: 'Strip away opinions and assumptions. What are the raw facts — the things that cannot be disputed?',
      },
      {
        id: 'rebuild',
        question: 'Starting only from those truths, how would you approach this from scratch?',
        hint: 'Pretend you came to this problem with no prior knowledge. What would you actually do if you built the answer from the ground up?',
      },
      {
        id: 'insight',
        question: 'What does this reveal that you had not seen before?',
        hint: 'What is different now? What assumption were you carrying that you can now put down?',
      },
    ],
  },
  {
    id: 'premortem',
    name: 'Pre-mortem',
    tagline: 'Imagine it failed. Now figure out why.',
    description:
      'Travel to the future where your plan has already gone wrong. Work backwards to find the cracks before they become breaks.',
    steps: [
      {
        id: 'plan',
        question: 'What is the plan or decision you are about to make?',
        hint: 'Describe it briefly — what are you about to do, build, or commit to?',
      },
      {
        id: 'failure',
        question: 'It is one year from now. This has failed completely. What happened?',
        hint: 'Do not be polite about it. Imagine the worst realistic outcome and describe it in detail. Be specific — what exactly went wrong?',
        followUp: 'What was the first sign that it was going wrong?',
      },
      {
        id: 'causes',
        question: 'What were the three most likely causes of that failure?',
        hint: 'Think about what you control and what you do not. Internal factors and external ones. Rank them by likelihood.',
      },
      {
        id: 'prevention',
        question: 'What could you do now to make each of those failures less likely?',
        hint: 'Concrete actions only. Not intentions — things you could actually do in the next week.',
      },
      {
        id: 'proceed',
        question: 'Knowing all of this, do you still want to proceed? What changes?',
        hint: 'Maybe nothing changes. Maybe everything does. Either answer is valid — the point is that it is now a conscious choice.',
      },
    ],
  },
  {
    id: 'socratic',
    name: 'Socratic Method',
    tagline: 'The right question is sharper than any answer.',
    description:
      'Follow a thread of questions that reveals what you actually believe — and whether those beliefs can hold their weight.',
    steps: [
      {
        id: 'claim',
        question: 'What do you believe is true, or what have you already decided?',
        hint: 'State your current position clearly. This is the claim we will examine.',
      },
      {
        id: 'evidence',
        question: 'What is your evidence for believing this?',
        hint: 'Where does this belief come from? Experience, reasoning, something someone told you? Be specific.',
        followUp: 'How reliable is each of those sources?',
      },
      {
        id: 'counter',
        question: 'What would someone who disagrees with you say? What is the best version of their argument?',
        hint: 'Do not use a weak version. Make the strongest case against your position.',
      },
      {
        id: 'test',
        question: 'What evidence would prove you wrong? Would you recognize it if you saw it?',
        hint: 'If there is no evidence that could change your mind, that is worth knowing.',
      },
      {
        id: 'refined',
        question: 'What do you now believe — and with how much confidence?',
        hint: 'Your view may be the same. Or it may be the same but held more carefully. Or something may have shifted. State where you actually land.',
      },
    ],
  },
  {
    id: 'devils-advocate',
    name: 'Devil\'s Advocate',
    tagline: 'Challenge every assumption. Including the ones you love.',
    description:
      'Take your plan, idea, or belief and argue vigorously against it. The goal is not to destroy it — it is to find out what is actually load-bearing.',
    steps: [
      {
        id: 'position',
        question: 'What is the idea, plan, or decision you want to stress-test?',
        hint: 'State it clearly. This is what we are about to push against.',
      },
      {
        id: 'against',
        question: 'Make the strongest possible argument against this. Why is it wrong?',
        hint: 'Do not be gentle. Argue as if you are trying to convince someone smart to reject it entirely.',
        followUp: 'What is the single most damaging objection?',
      },
      {
        id: 'weakest',
        question: 'What is the weakest part of your original thinking?',
        hint: 'Where were you least rigorous? Where did you skip over something because it was uncomfortable?',
      },
      {
        id: 'survive',
        question: 'What survives the scrutiny? What holds up even under the worst attack?',
        hint: 'This is what you can actually rely on. The rest may need more work — or may need to be let go.',
      },
      {
        id: 'refined',
        question: 'How would you revise your position now?',
        hint: 'A good idea survives challenge — but it rarely comes out unchanged. What is the improved version?',
      },
    ],
  },
  {
    id: '10-10-10',
    name: '10 / 10 / 10',
    tagline: 'How will you feel about this in 10 minutes, 10 months, 10 years?',
    description:
      'A decision that feels urgent often looks very different across three time horizons. This framework separates emotional immediacy from long-term consequence.',
    steps: [
      {
        id: 'decision',
        question: 'What decision are you trying to make?',
        hint: 'Name it simply. What are your options, or what are you weighing?',
      },
      {
        id: 'ten-minutes',
        question: 'In 10 minutes, how will you feel about each option?',
        hint: 'This is the emotional present — the relief, the anxiety, the excitement. What is the immediate feeling?',
      },
      {
        id: 'ten-months',
        question: 'In 10 months, how will you feel about each option?',
        hint: 'Now zoom out a little. In ten months, where will each path have taken you? What will you be dealing with that you are not dealing with now?',
        followUp: 'What will you have learned that you cannot know yet?',
      },
      {
        id: 'ten-years',
        question: 'In 10 years, how will you feel about each option?',
        hint: 'Now stand far back. Which choice aligns with who you want to be? Which one will you not remember — and which one will you?',
      },
      {
        id: 'clarity',
        question: 'What is the view from 10 years telling you that you cannot hear from the present moment?',
        hint: 'The future version of you has context you do not have. What would they want you to know right now?',
      },
    ],
  },
  {
    id: 'steel-man',
    name: 'Steel Man',
    tagline: 'Build the strongest version of the view you most want to dismiss.',
    description:
      'The opposite of a straw man. Take the position you resist and make it as strong as possible. Not to agree — but to think more clearly.',
    steps: [
      {
        id: 'oppose',
        question: 'What is the view, idea, or position you find yourself resisting or dismissing?',
        hint: 'Be honest. What is the thing you are most inclined to wave away?',
      },
      {
        id: 'steelman',
        question: 'Make the strongest possible case for that position. Argue it as if you believed it.',
        hint: 'Use their best evidence, their most coherent logic, their most compelling examples. Do not argue the weak version.',
        followUp: 'What is the strongest single point in favor of this view?',
      },
      {
        id: 'merit',
        question: 'What does this view get right that your position might be missing?',
        hint: 'There is almost always something true in a well-held opposing view. What is it in this case?',
      },
      {
        id: 'why',
        question: 'Why do intelligent, thoughtful people hold this view?',
        hint: 'If you cannot answer this honestly, you do not yet understand the position well enough to evaluate it.',
      },
      {
        id: 'revised',
        question: 'After building the strongest version of this view, where do you land?',
        hint: 'Your original position may be unchanged — but it should now be held with more awareness of what it is up against.',
      },
    ],
  },
]

export function getFramework(id: string): Framework | undefined {
  return frameworks.find((f) => f.id === id)
}
