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
  'AI Solutions & Business Systems': Blocks,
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
