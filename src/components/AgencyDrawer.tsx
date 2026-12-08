import { FormEvent, useEffect, useState } from 'react';
import type { NavSection } from './Navbar';
import type { ActionPillTopic } from './Hero';

export type DrawerTopic = NavSection | ActionPillTopic;

interface AgencyDrawerProps {
  topic: DrawerTopic | null;
  onClose: () => void;
  onSwitchTopic: (topic: DrawerTopic) => void;
}

const PROJECTS = [
  {
    index: '01',
    title: 'Elakai Malai — Client Website',
    stack: 'Freelance Client Project · Web & UI/UX',
    detail:
      'Real-world freelance client website designed and built end-to-end with responsive layouts, clean product storytelling, and intuitive navigation.',
  },
  {
    index: '02',
    title: 'Note Management Application',
    stack: 'HTML · CSS · JavaScript · React · Java · SQL',
    detail:
      'Full-stack application to create, store, update, and manage notes using a React frontend paired with a Java and SQL backend implementing full CRUD operations.',
  },
  {
    index: '03',
    title: 'Pokémon Character Search Website',
    stack: 'HTML · CSS · JavaScript · REST API',
    detail:
      'Interactive character search website integrating an external API to retrieve and display dynamic character details with a user-friendly interface.',
  },
  {
    index: '04',
    title: 'Freelance Editing Projects',
    stack: 'Paid Freelance · Visual & Video Editing',
    detail:
      'Delivered small-scale paid freelance editing commissions for clients, producing polished visual cuts, clean pacing, and ready-to-publish assets.',
  },
];

const SKILL_GROUPS = [
  {
    category: 'Programming',
    items: 'Java, Python, C, C++, JavaScript',
  },
  {
    category: 'Web & Database',
    items: 'HTML, CSS, JavaScript, React, SQL',
  },
  {
    category: 'CS Fundamentals',
    items:
      'Data Structures & Algorithms, Computer Networks, OOP, Operating Systems, Artificial Intelligence & Machine Learning',
  },
  {
    category: 'Design & Tools',
    items: 'UI/UX Design, Editing, VS Code',
  },
  {
    category: 'Soft Skills',
    items: 'Teamwork, Leadership, Adaptability, Time Management, Quick Learning',
  },
];

const OPERATING_PRINCIPLES = [
  {
    index: '01',
    title: 'Fundamentals First',
    detail:
      'Ground every build in sound data structures, OOP design, and clean SQL/backend logic before styling.',
  },
  {
    index: '02',
    title: 'User-Centered Design',
    detail:
      'Combine UI/UX thinking and visual editing experience from Rotaract Club and freelance client work to keep interfaces clear and approachable.',
  },
  {
    index: '03',
    title: 'Collaborative Execution',
    detail:
      'Apply teamwork, rapid prototyping, and technical presentation skills honed through Smart India Hackathon (SIH) 2025.',
  },
];

const RESUME_ITEMS = [
  {
    label: 'Education',
    value:
      'B.E. Computer Science and Engineering — Prince Shri Venkateshwara Padmavathy Engineering College, Chennai (2024–2028) · 3rd Year (Pre-Final Year) · CGPA: 8.2/10',
  },
  {
    label: 'Higher Secondary (12th)',
    value: '80%',
  },
  {
    label: 'Certification',
    value: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
  },
  {
    label: 'Hackathon',
    value:
      'Smart India Hackathon (SIH) – 2025 — Team member; contributed to solution development, ideation, and technical presentation',
  },
  {
    label: 'Freelance & Leadership',
    value:
      'Freelance Web Developer (Elakai Malai Client Website) · Paid Freelance Editing · Associate Designer, Rotaract Club (2024–2025)',
  },
  {
    label: 'Languages',
    value: 'English (Proficient), Tamil (Fluent), Telugu (Fluent)',
  },
];

export function AgencyDrawer({
  topic,
  onClose,
  onSwitchTopic,
}: AgencyDrawerProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setError('');
    setSubmitted(false);
  }, [topic]);

  useEffect(() => {
    if (!topic) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [topic, onClose]);

  if (!topic) {
    return null;
  }

  const isFormTopic = topic === 'pitch' || topic === 'contact';

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please include a brief note before sending.');
      return;
    }

    setError('');
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  const titleMap: Record<DrawerTopic, string> = {
    projects: 'Projects',
    skills: 'Skills',
    about: 'About',
    resume: 'Resume',
    contact: 'Get in touch',
    pitch: 'Pitch an idea',
    operate: 'How I operate',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={titleMap[topic]}
      className="fixed inset-0 z-20 flex justify-end bg-black/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg h-full bg-neutral-950 text-white border-l border-white/15 px-6 sm:px-10 py-8 sm:py-10 overflow-y-auto flex flex-col justify-between shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-white/15">
            <h2 className="text-[24px] sm:text-[28px] tracking-tight font-normal text-white">
              {titleMap[topic]}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="text-[15px] text-white underline underline-offset-4 hover:opacity-60 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2"
            >
              Close
            </button>
          </div>

          {topic === 'projects' && (
            <div className="pt-8 space-y-8">
              <p className="text-[17px] leading-[1.45] text-white/85">
                Freelance client work and full-stack software builds by Ranalini.
              </p>
              <div className="divide-y divide-white/15 border-t border-b border-white/15">
                {PROJECTS.map((project) => (
                  <div key={project.index} className="py-5">
                    <div className="text-[13px] text-white/60 mb-1 tabular-nums">
                      {project.index} · {project.stack}
                    </div>
                    <div className="text-[18px] text-white mb-1.5">
                      {project.title}
                    </div>
                    <p className="text-[15px] leading-[1.45] text-white/75">
                      {project.detail}
                    </p>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onSwitchTopic('pitch')}
                className="inline-flex items-center justify-center bg-transparent text-white border border-white rounded-full text-[15px] px-5 py-2 hover:bg-white/15 transition-colors cursor-pointer"
              >
                Collaborate on a project
              </button>
            </div>
          )}

          {topic === 'skills' && (
            <div className="pt-8 space-y-8">
              <p className="text-[17px] leading-[1.45] text-white/85">
                Languages, web frameworks, core computer science, and design strengths.
              </p>
              <div className="divide-y divide-white/15 border-t border-b border-white/15">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.category} className="py-5">
                    <div className="text-[13px] text-white/60 mb-1.5">
                      {group.category}
                    </div>
                    <p className="text-[16px] leading-[1.5] text-white">
                      {group.items}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {topic === 'about' && (
            <div className="pt-8 space-y-6">
              <p className="text-[17px] leading-[1.5] text-white/90">
                I&apos;m Ranalini, a 3rd Year (Pre-Final Year) B.E. Computer Science and Engineering student at Prince Shri Venkateshwara Padmavathy Engineering College, Chennai (2024–2028, CGPA 8.2/10).
              </p>
              <p className="text-[15px] leading-[1.55] text-white/75">
                I build responsive web applications and full-stack tools—including the freelance client website Elakai Malai—alongside paid freelance editing work, backed by Microsoft Azure Fundamentals (AZ-900) certification and Smart India Hackathon (SIH) 2025 experience.
              </p>
              <div className="divide-y divide-white/15 border-t border-b border-white/15">
                <div className="py-4">
                  <div className="text-[13px] text-white/60 mb-1">
                    Leadership &amp; Activities
                  </div>
                  <div className="text-[15px] leading-[1.5] text-white/85">
                    Associate Designer, Rotaract Club (2024–2025) — collaborated with club members on design initiatives and visual content.
                  </div>
                </div>
                <div className="py-4">
                  <div className="text-[13px] text-white/60 mb-1">
                    Languages
                  </div>
                  <div className="text-[15px] leading-[1.5] text-white/85">
                    English (Proficient), Tamil (Fluent), Telugu (Fluent)
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSwitchTopic('contact')}
                className="inline-flex items-center justify-center bg-transparent text-white border border-white rounded-full text-[15px] px-5 py-2 hover:bg-white/15 transition-colors cursor-pointer"
              >
                Say hello
              </button>
            </div>
          )}

          {topic === 'resume' && (
            <div className="pt-8 space-y-8">
              <p className="text-[17px] leading-[1.45] text-white/85">
                Academic profile, certifications, hackathons, and experience.
              </p>
              <div className="divide-y divide-white/15 border-t border-b border-white/15">
                {RESUME_ITEMS.map((item) => (
                  <div key={item.label} className="py-4">
                    <div className="text-[13px] text-white/60 mb-1">
                      {item.label}
                    </div>
                    <div className="text-[15px] leading-[1.5] text-white">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onSwitchTopic('contact')}
                className="inline-flex items-center justify-center bg-transparent text-white border border-white rounded-full text-[15px] px-5 py-2 hover:bg-white/15 transition-colors cursor-pointer"
              >
                Get in touch
              </button>
            </div>
          )}

          {topic === 'operate' && (
            <div className="pt-8 space-y-8">
              <p className="text-[17px] leading-[1.45] text-white/85">
                How I approach software engineering, UI/UX craft, and client builds.
              </p>
              <div className="divide-y divide-white/15 border-t border-b border-white/15">
                {OPERATING_PRINCIPLES.map((item) => (
                  <div key={item.index} className="py-5">
                    <div className="text-[13px] text-white/60 mb-1 tabular-nums">
                      {item.index}
                    </div>
                    <div className="text-[18px] text-white mb-1.5">
                      {item.title}
                    </div>
                    <p className="text-[15px] leading-[1.45] text-white/75">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {isFormTopic && (
            <div className="pt-8">
              {submitted ? (
                <div className="py-6 border-t border-b border-white/15 space-y-3">
                  <div className="text-[20px] text-white">Note received.</div>
                  <p className="text-[15px] leading-[1.5] text-white/75">
                    Thank you for reaching out to Ranalini. I read every message directly and will get back to you soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-[15px] text-white underline underline-offset-4 hover:opacity-60 transition-opacity cursor-pointer"
                  >
                    Send another note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label
                      htmlFor="rn-name"
                      className="block text-[13px] text-white/70 mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="rn-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full bg-black/50 border border-white/25 rounded-lg px-3.5 py-2.5 text-[15px] text-white placeholder:text-white/40 focus:outline-none focus:border-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rn-email"
                      className="block text-[13px] text-white/70 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="rn-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-black/50 border border-white/25 rounded-lg px-3.5 py-2.5 text-[15px] text-white placeholder:text-white/40 focus:outline-none focus:border-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="rn-message"
                      className="block text-[13px] text-white/70 mb-1.5"
                    >
                      {topic === 'pitch' ? 'Idea & scope' : 'Message'}
                    </label>
                    <textarea
                      id="rn-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me what we are building."
                      className="w-full bg-black/50 border border-white/25 rounded-lg px-3.5 py-2.5 text-[15px] text-white placeholder:text-white/40 focus:outline-none focus:border-white resize-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-[14px] text-white underline">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center bg-transparent text-white border border-white rounded-full text-[15px] px-6 py-2.5 hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    Send to Ranalini
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        <div className="pt-8 mt-8 border-t border-white/15 flex items-center justify-between text-[13px] text-white/65">
          <span>Ranalini® · B.E. CSE (2024–2028)</span>
          <span>renalinir007@gmail.com</span>
        </div>
      </div>
    </div>
  );
}
