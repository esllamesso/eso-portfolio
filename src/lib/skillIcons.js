import {
  Blocks,
  Bot,
  Boxes,
  BrainCircuit,
  Braces,
  Brush,
  Clapperboard,
  Component,
  Cpu,
  Film,
  FileSpreadsheet,
  GraduationCap,
  Languages,
  LayoutGrid,
  LayoutTemplate,
  Layers,
  Megaphone,
  MessageSquareText,
  MonitorSmartphone,
  Network,
  Palette,
  PenTool,
  Plug,
  Share2,
  Sparkles,
  SquareTerminal,
  Video,
  WandSparkles,
  Webhook,
  Workflow,
  Wrench,
  Zap,
} from 'lucide-react';

/*
 * Lucide line icons for skills that are not a brand (or whose brand icon is not
 * openly licensed — Java, Excel). Brand icons in brandIcons.js take precedence.
 */
export const SKILL_ICONS = {
  // Development
  'REST APIs': Network,
  'BLoC / Cubit': Boxes,
  'Responsive UI': MonitorSmartphone,
  'Clean Architecture': Layers,
  Java: Braces,
  'Custom Widgets': Component,
  MVC: LayoutGrid,
  Dio: Webhook,
  Localization: Languages,
  'Flutter DevTools': Wrench,

  // AI Solutions & Marketing
  'AI Engineering': BrainCircuit,
  'AI Business Solutions': Blocks,
  'AI Automation & Workflows': Workflow,
  'AI Model Development & Integration': Cpu,
  'AI Video Production': Film,
  'AI Training & Mentoring': GraduationCap,
  ChatGPT: Bot, // no openly licensed brand icon
  'AI Integration': Plug,
  'Social Media Content': Share2,
  'AI for Marketing': Sparkles,
  'AI-Powered Content Creation': WandSparkles,
  'Digital Marketing': Megaphone,
  'Marketing Automation': Zap,
  'Prompt Engineering': SquareTerminal,
  'Prompt Creation': MessageSquareText,
  'AI Workflow Design': Workflow,
  'AI-Assisted Content Production': WandSparkles,

  // Creative & Design
  'UI/UX Design': LayoutTemplate,
  'Video Creation': Video,
  'Video Editing': Clapperboard,
  'Graphic Design': PenTool,
  'Marketing Design': Palette,
  'Creative Content': Brush,

  // Tools
  Excel: FileSpreadsheet,
};

/*
 * A colour per line icon, so every skill icon is coloured like the brand icons (Flutter, Dart…).
 * Mid-tone shades that read on both the light cards and the dark hero.
 */
export const SKILL_ICON_COLORS = {
  // Development
  'REST APIs': '#0ea5e9',
  'BLoC / Cubit': '#3b82f6',
  'Responsive UI': '#14b8a6',
  'Clean Architecture': '#6366f1',
  Java: '#e76f00',
  'Custom Widgets': '#0284c7',
  MVC: '#8b5cf6',
  Dio: '#06b6d4',
  Localization: '#10b981',
  'Flutter DevTools': '#64748b',

  // AI Solutions & Marketing
  'AI Engineering': '#7c3aed',
  'AI Business Solutions': '#2563eb',
  'AI Automation & Workflows': '#ea580c',
  'AI Model Development & Integration': '#0891b2',
  'AI Video Production': '#dc2626',
  'AI Training & Mentoring': '#16a34a',
  ChatGPT: '#10a37f',
  'AI Integration': '#0d9488',
  'Social Media Content': '#e11d48',
  'AI for Marketing': '#db2777',
  'AI-Powered Content Creation': '#9333ea',
  'Digital Marketing': '#f59e0b',
  'Marketing Automation': '#d97706',
  'Prompt Engineering': '#4f46e5',
  'Prompt Creation': '#0ea5e9',
  'AI Workflow Design': '#f97316',
  'AI-Assisted Content Production': '#a855f7',

  // Creative & Design
  'UI/UX Design': '#a855f7',
  'Video Creation': '#ef4444',
  'Video Editing': '#f97316',
  'Graphic Design': '#ec4899',
  'Marketing Design': '#f59e0b',
  'Creative Content': '#8b5cf6',

  // Tools
  Excel: '#217346',
};
