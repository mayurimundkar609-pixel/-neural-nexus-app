import { useState } from 'react';
import { motion } from 'motion/react';
import { SKILL_NODES, SkillNode } from '../data/portfolioData';

const CATEGORIES: Array<'All' | SkillNode['category']> = [
  'All',
  'Programming',
  'Computer Science',
  'Artificial Intelligence',
  'Development',
  'Emerging Technologies',
];

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillNode['category']>('All');
  const [activeSkillId, setActiveSkillId] = useState<string>(SKILL_NODES[0].id);

  const visibleSkills =
    selectedCategory === 'All'
      ? SKILL_NODES
      : SKILL_NODES.filter((s) => s.category === selectedCategory);

  const activeSkill =
    visibleSkills.find((s) => s.id === activeSkillId) || visibleSkills[0] || SKILL_NODES[0];

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="font-mono-tech text-xs text-[var(--nx-cyan)]">Technical Capabilities</p>
          <h2
            id="skills-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--nx-text)] sm:text-4xl [text-wrap:balance]"
          >
            Skills & Active Learning Nodes
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--nx-muted)] sm:text-base">
            Proficiency is represented transparently using honest learning stages rather than
            arbitrary percentage bars. Select any node to inspect current focus areas.
          </p>
        </div>

        {/* Category Segmented Filter */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--nx-border)] bg-[var(--nx-surface)] p-1.5"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(cat);
                  const firstMatch =
                    cat === 'All' ? SKILL_NODES[0] : SKILL_NODES.find((s) => s.category === cat);
                  if (firstMatch) setActiveSkillId(firstMatch.id);
                }}
                className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[var(--nx-muted)] hover:text-[var(--nx-text)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Interactive Skill Nodes Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {visibleSkills.map((skill, idx) => {
            const isSelected = activeSkill.id === skill.id;
            return (
              <motion.button
                key={skill.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
                onClick={() => setActiveSkillId(skill.id)}
                className={`group rounded-2xl p-5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[var(--nx-cyan)] ${
                  isSelected
                    ? 'nx-glass border-[var(--nx-cyan)] nx-glow-cyan'
                    : 'nx-glass hover:border-[var(--nx-cyan)]/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[var(--nx-muted)]">
                  <span>{skill.category}</span>
                  <span className="font-mono-tech font-medium text-[var(--nx-cyan)]">
                    {skill.level}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-[var(--nx-text)] group-hover:text-[var(--nx-cyan)]">
                  {skill.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--nx-muted)]">
                  {skill.description}
                </p>
              </motion.button>
            );
          })}
        </div>

        {/* Selected Node Inspector */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-2xl nx-glass p-6 sm:p-8">
            <p className="font-mono-tech text-xs text-[var(--nx-violet)]">
              Selected Node · {activeSkill.category}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-[var(--nx-text)]">
              {activeSkill.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-[var(--nx-cyan)]">
              Current Stage: {activeSkill.level}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[var(--nx-muted)]">
              {activeSkill.description}
            </p>

            <div className="mt-6 border-t border-[var(--nx-border)] pt-5">
              <p className="text-xs font-semibold text-[var(--nx-text)]">Core Focus Topics</p>
              <ul className="mt-3 space-y-2.5 text-sm text-[var(--nx-muted)]">
                {activeSkill.focusAreas.map((topic) => (
                  <li key={topic} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--nx-cyan)]" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-[var(--nx-border)] pt-5">
              <p className="text-xs text-[var(--nx-muted)]">
                Also exploring emerging technologies and Japanese language study alongside core CS
                coursework.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
