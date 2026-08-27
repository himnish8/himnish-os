import { projects } from '@/content/projects';
import { capabilities } from '@/content/capabilities';
import { engineeringNotes } from '@/content/notes';
import { systemArchitectures } from '@/content/architecture';

export interface SearchResultItem {
  id: string;
  title: string;
  category: 'Project' | 'Architecture' | 'Capability' | 'Engineering Note' | 'Navigation';
  description: string;
  href: string;
  keywords: string[];
  metaBadge?: string;
}

export function getAllSearchItems(): SearchResultItem[] {
  const items: SearchResultItem[] = [
    // Navigation items
    {
      id: 'nav-home',
      title: 'Home (HIMNISH.OS)',
      category: 'Navigation',
      description: 'Himnish Wali portfolio workstation, capability network, and running systems monitor.',
      href: '/',
      keywords: ['home', 'overview', 'himnish', 'architect', 'builder', 'engineer', 'os', 'system']
    },
    {
      id: 'nav-work',
      title: 'All Systems / Projects',
      category: 'Navigation',
      description: 'Explore the complete engineering systems catalog across Enterprise, FinTech, and IoT.',
      href: '/work',
      keywords: ['work', 'projects', 'systems', 'portfolio', 'case studies', 'file system']
    },
    {
      id: 'nav-lab',
      title: 'Architecture Lab',
      category: 'Navigation',
      description: 'Interactive multi-tier system diagrams, failure mode simulations, and component inspector.',
      href: '/lab',
      keywords: ['architecture', 'lab', 'diagrams', 'nodes', 'system design', 'failure mode', 'experiments']
    },
    {
      id: 'nav-terminal',
      title: 'Command Terminal',
      category: 'Navigation',
      description: 'Interactive CLI shell environment with autocomplete and portfolio commands.',
      href: '/terminal',
      keywords: ['terminal', 'cli', 'command line', 'shell', 'bash', 'interactive']
    },
    {
      id: 'nav-notes',
      title: 'Engineering Notes',
      category: 'Navigation',
      description: 'Technical writing on fail-closed RBAC, offline sync resilience, and fixed-point FinTech.',
      href: '/notes',
      keywords: ['notes', 'articles', 'blog', 'technical writing', 'essays', 'deep dives']
    },
    {
      id: 'nav-about',
      title: 'About Himnish Wali',
      category: 'Navigation',
      description: 'Systems-thinking philosophy, engineering background, and areas of focus.',
      href: '/about',
      keywords: ['about', 'bio', 'philosophy', 'background', 'principles', 'himnish wali']
    },
    {
      id: 'nav-resume',
      title: 'Engineering Resume',
      category: 'Navigation',
      description: 'Dual-mode resume (Human View vs Machine JSON View) with print/PDF export.',
      href: '/resume',
      keywords: ['resume', 'cv', 'experience', 'skills', 'json', 'pdf']
    },
    {
      id: 'nav-contact',
      title: 'Contact & Inquiries',
      category: 'Navigation',
      description: 'Direct inquiry channel for complex engineering challenges, product architecture, and consulting.',
      href: '/contact',
      keywords: ['contact', 'email', 'reach out', 'hire', 'collaborate', 'message']
    }
  ];

  // Project items (4 official projects)
  projects.forEach((proj) => {
    items.push({
      id: `proj-${proj.slug}`,
      title: proj.title,
      category: 'Project',
      description: proj.summary,
      href: `/work/${proj.slug}`,
      keywords: [
        proj.name.toLowerCase(),
        proj.slug,
        proj.category.toLowerCase(),
        ...proj.technologies.map((t) => t.toLowerCase()),
        ...proj.domains.map((d) => d.toLowerCase()),
        'project',
        'system',
        'case study'
      ],
      metaBadge: proj.status
    });
  });

  // Architecture System & Nodes
  systemArchitectures.forEach((sys) => {
    items.push({
      id: `arch-${sys.id}`,
      title: sys.name,
      category: 'Architecture',
      description: sys.summary,
      href: `/lab?system=${sys.projectSlug}`,
      keywords: ['architecture', sys.name.toLowerCase(), sys.projectSlug, 'node diagram', sys.category.toLowerCase(), 'lab'],
      metaBadge: sys.category
    });

    sys.nodes.forEach((node) => {
      items.push({
        id: `node-${node.id}`,
        title: `${node.name} (${sys.name.split(' ')[0]})`,
        category: 'Architecture',
        description: node.description,
        href: `/lab?system=${sys.projectSlug}&node=${node.id}`,
        keywords: [
          node.name.toLowerCase(),
          node.id.toLowerCase(),
          node.type.toLowerCase(),
          ...(node.technology ? [node.technology.toLowerCase()] : []),
          'node',
          'component'
        ],
        metaBadge: node.type.toUpperCase()
      });
    });
  });

  // Capabilities
  capabilities.forEach((cap) => {
    items.push({
      id: `cap-${cap.id}`,
      title: `Capability: ${cap.title}`,
      category: 'Capability',
      description: cap.description,
      href: `/#capabilities`,
      keywords: [cap.title.toLowerCase(), cap.category.toLowerCase(), ...cap.coreConcepts.map((c) => c.toLowerCase()), 'capability', 'skill'],
      metaBadge: cap.category
    });
  });

  // Engineering Notes
  engineeringNotes.forEach((note) => {
    items.push({
      id: `note-${note.slug}`,
      title: note.title,
      category: 'Engineering Note',
      description: note.abstract,
      href: `/notes/${note.slug}`,
      keywords: [note.title.toLowerCase(), note.slug, ...note.tags.map((t) => t.toLowerCase()), note.category.toLowerCase(), 'note', 'article'],
      metaBadge: note.readTime
    });
  });

  return items;
}

export function searchItems(query: string): SearchResultItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];

  const all = getAllSearchItems();
  return all
    .filter((item) => {
      const matchTitle = item.title.toLowerCase().includes(normalized);
      const matchDesc = item.description.toLowerCase().includes(normalized);
      const matchKeywords = item.keywords.some((k) => k.includes(normalized));
      return matchTitle || matchDesc || matchKeywords;
    })
    .slice(0, 10);
}
