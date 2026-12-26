(() => {
'use strict';
const icons={"CircuitBoard":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M11 9h4a2 2 0 0 0 2-2V3\"/><circle cx=\"9\" cy=\"9\" r=\"2\"/><path d=\"M7 21v-4a2 2 0 0 1 2-2h4\"/><circle cx=\"15\" cy=\"15\" r=\"2\"/>","Activity":"<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\"/>","ArrowDown":"<path d=\"M12 5v14\"/><path d=\"m19 12-7 7-7-7\"/>","ArrowDownRight":"<path d=\"m7 7 10 10\"/><path d=\"M17 7v10H7\"/>","ArrowLeft":"<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>","ArrowRight":"<path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/>","ArrowRightLeft":"<path d=\"m16 3 4 4-4 4\"/><path d=\"M20 7H4\"/><path d=\"m8 21-4-4 4-4\"/><path d=\"M4 17h16\"/>","ArrowUp":"<path d=\"m5 12 7-7 7 7\"/><path d=\"M12 19V5\"/>","ArrowUpRight":"<path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/>","BadgeCheck":"<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z\"/><path d=\"m9 12 2 2 4-4\"/>","Book":"<path d=\"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20\"/>","BookMarked":"<path d=\"M10 2v8l3-3 3 3V2\"/><path d=\"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20\"/>","BookOpen":"<path d=\"M12 7v14\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>","BookOpenCheck":"<path d=\"M12 21V7\"/><path d=\"m16 12 2 2 4-4\"/><path d=\"M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3\"/>","BookOpenText":"<path d=\"M12 7v14\"/><path d=\"M16 12h2\"/><path d=\"M16 8h2\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/><path d=\"M6 12h2\"/><path d=\"M6 8h2\"/>","Bookmark":"<path d=\"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z\"/>","BookmarkCheck":"<path d=\"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z\"/><path d=\"m9 10 2 2 4-4\"/>","Brain":"<path d=\"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z\"/><path d=\"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z\"/><path d=\"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4\"/><path d=\"M17.599 6.5a3 3 0 0 0 .399-1.375\"/><path d=\"M6.003 5.125A3 3 0 0 0 6.401 6.5\"/><path d=\"M3.477 10.896a4 4 0 0 1 .585-.396\"/><path d=\"M19.938 10.5a4 4 0 0 1 .585.396\"/><path d=\"M6 18a4 4 0 0 1-1.967-.516\"/><path d=\"M19.967 17.484A4 4 0 0 1 18 18\"/>","Cable":"<path d=\"M17 21v-2a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1\"/><path d=\"M19 15V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V9\"/><path d=\"M21 21v-2h-4\"/><path d=\"M3 5h4V3\"/><path d=\"M7 5a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1V3\"/>","Calculator":"<rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\"/><line x1=\"8\" x2=\"16\" y1=\"6\" y2=\"6\"/><line x1=\"16\" x2=\"16\" y1=\"14\" y2=\"18\"/><path d=\"M16 10h.01\"/><path d=\"M12 10h.01\"/><path d=\"M8 10h.01\"/><path d=\"M12 14h.01\"/><path d=\"M8 14h.01\"/><path d=\"M12 18h.01\"/><path d=\"M8 18h.01\"/>","CalendarDays":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"M8 14h.01\"/><path d=\"M12 14h.01\"/><path d=\"M16 14h.01\"/><path d=\"M8 18h.01\"/><path d=\"M12 18h.01\"/><path d=\"M16 18h.01\"/>","ChartColumn":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"M18 17V9\"/><path d=\"M13 17V5\"/><path d=\"M8 17v-3\"/>","ChartNoAxesColumn":"<line x1=\"18\" x2=\"18\" y1=\"20\" y2=\"10\"/><line x1=\"12\" x2=\"12\" y1=\"20\" y2=\"4\"/><line x1=\"6\" x2=\"6\" y1=\"20\" y2=\"14\"/>","Check":"<path d=\"M20 6 9 17l-5-5\"/>","CheckCheck":"<path d=\"M18 6 7 17l-5-5\"/><path d=\"m22 10-7.5 7.5L13 16\"/>","ChevronDown":"<path d=\"m6 9 6 6 6-6\"/>","ChevronLeft":"<path d=\"m15 18-6-6 6-6\"/>","ChevronRight":"<path d=\"m9 18 6-6-6-6\"/>","ChevronUp":"<path d=\"m18 15-6-6-6 6\"/>","Circle":"<circle cx=\"12\" cy=\"12\" r=\"10\"/>","CircleAlert":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\"/><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\"/>","CircleCheck":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m9 12 2 2 4-4\"/>","CircleHelp":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"/><path d=\"M12 17h.01\"/>","CirclePlay":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><polygon points=\"10 8 16 12 10 16 10 8\"/>","CircleX":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m15 9-6 6\"/><path d=\"m9 9 6 6\"/>","ClipboardCheck":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"m9 14 2 2 4-4\"/>","ClipboardList":"<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"M12 11h4\"/><path d=\"M12 16h4\"/><path d=\"M8 11h.01\"/><path d=\"M8 16h.01\"/>","Clock":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><polyline points=\"12 6 12 12 16 14\"/>","Clock3":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><polyline points=\"12 6 12 12 16.5 12\"/>","Compass":"<path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\"/><circle cx=\"12\" cy=\"12\" r=\"10\"/>","Copy":"<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\"/><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"/>","Cpu":"<rect width=\"16\" height=\"16\" x=\"4\" y=\"4\" rx=\"2\"/><rect width=\"6\" height=\"6\" x=\"9\" y=\"9\" rx=\"1\"/><path d=\"M15 2v2\"/><path d=\"M15 20v2\"/><path d=\"M2 15h2\"/><path d=\"M2 9h2\"/><path d=\"M20 15h2\"/><path d=\"M20 9h2\"/><path d=\"M9 2v2\"/><path d=\"M9 20v2\"/>","Database":"<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"/><path d=\"M3 5V19A9 3 0 0 0 21 19V5\"/><path d=\"M3 12A9 3 0 0 0 21 12\"/>","Download":"<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"7 10 12 15 17 10\"/><line x1=\"12\" x2=\"12\" y1=\"15\" y2=\"3\"/>","Ellipsis":"<circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"19\" cy=\"12\" r=\"1\"/><circle cx=\"5\" cy=\"12\" r=\"1\"/>","Equal":"<line x1=\"5\" x2=\"19\" y1=\"9\" y2=\"9\"/><line x1=\"5\" x2=\"19\" y1=\"15\" y2=\"15\"/>","ExternalLink":"<path d=\"M15 3h6v6\"/><path d=\"M10 14 21 3\"/><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"/>","Eye":"<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","EyeOff":"<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49\"/><path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\"/><path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\"/><path d=\"m2 2 20 20\"/>","File":"<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/>","FileDown":"<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M12 18v-6\"/><path d=\"m9 15 3 3 3-3\"/>","FileQuestion":"<path d=\"M12 17h.01\"/><path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z\"/><path d=\"M9.1 9a3 3 0 0 1 5.82 1c0 2-3 3-3 3\"/>","FileText":"<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M10 9H8\"/><path d=\"M16 13H8\"/><path d=\"M16 17H8\"/>","FileWarning":"<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>","Filter":"<polygon points=\"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3\"/>","FilterX":"<path d=\"M13.013 3H2l8 9.46V19l4 2v-8.54l.9-1.055\"/><path d=\"m22 3-5 5\"/><path d=\"m17 3 5 5\"/>","Flag":"<path d=\"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z\"/><line x1=\"4\" x2=\"4\" y1=\"22\" y2=\"15\"/>","FlaskConical":"<path d=\"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2\"/><path d=\"M6.453 15h11.094\"/><path d=\"M8.5 2h7\"/>","Focus":"<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/>","FolderOpen":"<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\"/>","Gauge":"<path d=\"m12 14 4-4\"/><path d=\"M3.34 19a10 10 0 1 1 17.32 0\"/>","GraduationCap":"<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\"/><path d=\"M22 10v6\"/><path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\"/>","Grid2X2":"<path d=\"M12 3v18\"/><path d=\"M3 12h18\"/><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/>","Hash":"<line x1=\"4\" x2=\"20\" y1=\"9\" y2=\"9\"/><line x1=\"4\" x2=\"20\" y1=\"15\" y2=\"15\"/><line x1=\"10\" x2=\"8\" y1=\"3\" y2=\"21\"/><line x1=\"16\" x2=\"14\" y1=\"3\" y2=\"21\"/>","Highlighter":"<path d=\"m9 11-6 6v3h9l3-3\"/><path d=\"m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4\"/>","History":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 7v5l4 2\"/>","House":"<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"/><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/>","Info":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4\"/><path d=\"M12 8h.01\"/>","Keyboard":"<path d=\"M10 8h.01\"/><path d=\"M12 12h.01\"/><path d=\"M14 8h.01\"/><path d=\"M16 12h.01\"/><path d=\"M18 8h.01\"/><path d=\"M6 8h.01\"/><path d=\"M7 16h10\"/><path d=\"M8 12h.01\"/><rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"/>","Layers":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\"/><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\"/><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\"/>","Layers3":"<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\"/><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\"/><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\"/>","LayoutDashboard":"<rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\"/>","Library":"<path d=\"m16 6 4 14\"/><path d=\"M12 6v14\"/><path d=\"M8 8v12\"/><path d=\"M4 4v16\"/>","LibraryBig":"<rect width=\"8\" height=\"18\" x=\"3\" y=\"3\" rx=\"1\"/><path d=\"M7 3v18\"/><path d=\"M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z\"/>","Lightbulb":"<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\"/><path d=\"M9 18h6\"/><path d=\"M10 22h4\"/>","Link":"<path d=\"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71\"/><path d=\"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71\"/>","Link2":"<path d=\"M9 17H7A5 5 0 0 1 7 7h2\"/><path d=\"M15 7h2a5 5 0 1 1 0 10h-2\"/><line x1=\"8\" x2=\"16\" y1=\"12\" y2=\"12\"/>","List":"<path d=\"M3 12h.01\"/><path d=\"M3 18h.01\"/><path d=\"M3 6h.01\"/><path d=\"M8 12h13\"/><path d=\"M8 18h13\"/><path d=\"M8 6h13\"/>","ListChecks":"<path d=\"m3 17 2 2 4-4\"/><path d=\"m3 7 2 2 4-4\"/><path d=\"M13 6h8\"/><path d=\"M13 12h8\"/><path d=\"M13 18h8\"/>","ListFilter":"<path d=\"M3 6h18\"/><path d=\"M7 12h10\"/><path d=\"M10 18h4\"/>","ListOrdered":"<path d=\"M10 12h11\"/><path d=\"M10 18h11\"/><path d=\"M10 6h11\"/><path d=\"M4 10h2\"/><path d=\"M4 6h1v4\"/><path d=\"M6 18H4c0-1 2-2 2-3s-1-1.5-2-1\"/>","Maximize":"<path d=\"M8 3H5a2 2 0 0 0-2 2v3\"/><path d=\"M21 8V5a2 2 0 0 0-2-2h-3\"/><path d=\"M3 16v3a2 2 0 0 0 2 2h3\"/><path d=\"M16 21h3a2 2 0 0 0 2-2v-3\"/>","Maximize2":"<polyline points=\"15 3 21 3 21 9\"/><polyline points=\"9 21 3 21 3 15\"/><line x1=\"21\" x2=\"14\" y1=\"3\" y2=\"10\"/><line x1=\"3\" x2=\"10\" y1=\"21\" y2=\"14\"/>","Menu":"<line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\"/><line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\"/><line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\"/>","MessageCircleQuestion":"<path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\"/><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"/><path d=\"M12 17h.01\"/>","Minus":"<path d=\"M5 12h14\"/>","Moon":"<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\"/>","MousePointer2":"<path d=\"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z\"/>","Network":"<rect x=\"16\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"2\" y=\"16\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"9\" y=\"2\" width=\"6\" height=\"6\" rx=\"1\"/><path d=\"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3\"/><path d=\"M12 12V8\"/>","Notebook":"<path d=\"M2 6h4\"/><path d=\"M2 10h4\"/><path d=\"M2 14h4\"/><path d=\"M2 18h4\"/><rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\"/><path d=\"M16 2v20\"/>","NotebookPen":"<path d=\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\"/><path d=\"M2 6h4\"/><path d=\"M2 10h4\"/><path d=\"M2 14h4\"/><path d=\"M2 18h4\"/><path d=\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\"/>","NotebookText":"<path d=\"M2 6h4\"/><path d=\"M2 10h4\"/><path d=\"M2 14h4\"/><path d=\"M2 18h4\"/><rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\"/><path d=\"M9.5 8h5\"/><path d=\"M9.5 12H16\"/><path d=\"M9.5 16H14\"/>","PanelLeft":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M9 3v18\"/>","PanelsTopLeft":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"M9 21V9\"/>","Pencil":"<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"/><path d=\"m15 5 4 4\"/>","PencilLine":"<path d=\"M12 20h9\"/><path d=\"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z\"/><path d=\"m15 5 3 3\"/>","Play":"<polygon points=\"6 3 20 12 6 21 6 3\"/>","Plus":"<path d=\"M5 12h14\"/><path d=\"M12 5v14\"/>","Presentation":"<path d=\"M2 3h20\"/><path d=\"M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3\"/><path d=\"m7 21 5-5 5 5\"/>","Printer":"<path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\"/><path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\"/><rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\"/>","Puzzle":"<path d=\"M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z\"/>","Radio":"<path d=\"M4.9 19.1C1 15.2 1 8.8 4.9 4.9\"/><path d=\"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5\"/><path d=\"M19.1 4.9C23 8.8 23 15.1 19.1 19\"/>","RefreshCw":"<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"/><path d=\"M8 16H3v5\"/>","Repeat":"<path d=\"m17 2 4 4-4 4\"/><path d=\"M3 11v-1a4 4 0 0 1 4-4h14\"/><path d=\"m7 22-4-4 4-4\"/><path d=\"M21 13v1a4 4 0 0 1-4 4H3\"/>","RotateCcw":"<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/>","Route":"<circle cx=\"6\" cy=\"19\" r=\"3\"/><path d=\"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15\"/><circle cx=\"18\" cy=\"5\" r=\"3\"/>","Ruler":"<path d=\"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z\"/><path d=\"m14.5 12.5 2-2\"/><path d=\"m11.5 9.5 2-2\"/><path d=\"m8.5 6.5 2-2\"/><path d=\"m17.5 15.5 2-2\"/>","Save":"<path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\"/><path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\"/><path d=\"M7 3v4a1 1 0 0 0 1 1h7\"/>","ScanLine":"<path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/><path d=\"M7 12h10\"/>","ScrollText":"<path d=\"M15 12h-5\"/><path d=\"M15 8h-5\"/><path d=\"M19 17V5a2 2 0 0 0-2-2H4\"/><path d=\"M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3\"/>","Search":"<circle cx=\"11\" cy=\"11\" r=\"8\"/><path d=\"m21 21-4.3-4.3\"/>","Settings2":"<path d=\"M20 7h-9\"/><path d=\"M14 17H5\"/><circle cx=\"17\" cy=\"17\" r=\"3\"/><circle cx=\"7\" cy=\"7\" r=\"3\"/>","Share2":"<circle cx=\"18\" cy=\"5\" r=\"3\"/><circle cx=\"6\" cy=\"12\" r=\"3\"/><circle cx=\"18\" cy=\"19\" r=\"3\"/><line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\"/><line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\"/>","ShieldCheck":"<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>","Shuffle":"<path d=\"m18 14 4 4-4 4\"/><path d=\"m18 2 4 4-4 4\"/><path d=\"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22\"/><path d=\"M2 6h1.972a4 4 0 0 1 3.6 2.2\"/><path d=\"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45\"/>","Sigma":"<path d=\"M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2\"/>","SlidersHorizontal":"<line x1=\"21\" x2=\"14\" y1=\"4\" y2=\"4\"/><line x1=\"10\" x2=\"3\" y1=\"4\" y2=\"4\"/><line x1=\"21\" x2=\"12\" y1=\"12\" y2=\"12\"/><line x1=\"8\" x2=\"3\" y1=\"12\" y2=\"12\"/><line x1=\"21\" x2=\"16\" y1=\"20\" y2=\"20\"/><line x1=\"12\" x2=\"3\" y1=\"20\" y2=\"20\"/><line x1=\"14\" x2=\"14\" y1=\"2\" y2=\"6\"/><line x1=\"8\" x2=\"8\" y1=\"10\" y2=\"14\"/><line x1=\"16\" x2=\"16\" y1=\"18\" y2=\"22\"/>","Sparkles":"<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\"/><path d=\"M20 3v4\"/><path d=\"M22 5h-4\"/><path d=\"M4 17v2\"/><path d=\"M5 18H3\"/>","SquareArrowOutUpRight":"<path d=\"M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6\"/><path d=\"m21 3-9 9\"/><path d=\"M15 3h6v6\"/>","SquareCheck":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"m9 12 2 2 4-4\"/>","SquareFunction":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\"/><path d=\"M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3\"/><path d=\"M9 11.2h5.7\"/>","SquareStack":"<path d=\"M4 10c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2\"/><path d=\"M10 16c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2\"/><rect width=\"8\" height=\"8\" x=\"14\" y=\"14\" rx=\"2\"/>","Star":"<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\"/>","StickyNote":"<path d=\"M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z\"/><path d=\"M15 3v4a2 2 0 0 0 2 2h4\"/>","Sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>","Target":"<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"6\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/>","Timer":"<line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\"/><line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\"/><circle cx=\"12\" cy=\"14\" r=\"8\"/>","Trash2":"<path d=\"M3 6h18\"/><path d=\"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6\"/><path d=\"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2\"/><line x1=\"10\" x2=\"10\" y1=\"11\" y2=\"17\"/><line x1=\"14\" x2=\"14\" y1=\"11\" y2=\"17\"/>","TriangleAlert":"<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>","Trophy":"<path d=\"M6 9H4.5a2.5 2.5 0 0 1 0-5H6\"/><path d=\"M18 9h1.5a2.5 2.5 0 0 0 0-5H18\"/><path d=\"M4 22h16\"/><path d=\"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22\"/><path d=\"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22\"/><path d=\"M18 2H6v7a6 6 0 0 0 12 0V2Z\"/>","Upload":"<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"17 8 12 3 7 8\"/><line x1=\"12\" x2=\"12\" y1=\"3\" y2=\"15\"/>","Waves":"<path d=\"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1\"/><path d=\"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1\"/><path d=\"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1\"/>","Waypoints":"<circle cx=\"12\" cy=\"4.5\" r=\"2.5\"/><path d=\"m10.2 6.3-3.9 3.9\"/><circle cx=\"4.5\" cy=\"12\" r=\"2.5\"/><path d=\"M7 12h10\"/><circle cx=\"19.5\" cy=\"12\" r=\"2.5\"/><path d=\"m13.8 17.7 3.9-3.9\"/><circle cx=\"12\" cy=\"19.5\" r=\"2.5\"/>","X":"<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>","Zap":"<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\"/>","ZoomIn":"<circle cx=\"11\" cy=\"11\" r=\"8\"/><line x1=\"21\" x2=\"16.65\" y1=\"21\" y2=\"16.65\"/><line x1=\"11\" x2=\"11\" y1=\"8\" y2=\"14\"/><line x1=\"8\" x2=\"14\" y1=\"11\" y2=\"11\"/>","ZoomOut":"<circle cx=\"11\" cy=\"11\" r=\"8\"/><line x1=\"21\" x2=\"16.65\" y1=\"21\" y2=\"16.65\"/><line x1=\"8\" x2=\"14\" y1=\"11\" y2=\"11\"/>"};
const CMAP={"Adobe-GB1-UCS2": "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WcwAAVnVAgRZ3gEBWeYAAlnpAAtZ7QECWfwCAVoKAANaDQEDWhQAAloZAAFaHQABWiEBAlomAAZaKgIEWjcAAlo9AANaQgABWkcACVpLAANaVgAGWlsAAVpjsQouAQFaaAFaawVabgFaeANaexFagAZakwpanAFaqAZaq6ErLj8BWrYAA1q5AAFavwAFWsMAAVrKAARazQICWtkAAlrdAQFa5AABWucBBFrsAAJa8gAEWvYAA1r8AAZbAQEIWw0BBlsaAAdbIgAEWysCAVs1AAZbOQAKW0EAAltNAwFbYAABW2cAAlttAgFbdgEBW3sEAVuNAAJbkAMCW6cAA1usAAFbsQECW7oAAVvAAQNbyAACW80BCFvUBQNb8QEBW/0BAVwCAwFcEgMDXB6xCi8NA1woA1wtAVwyAVw1AVxDAVxGAVxMAlxSAlxWA1xaoYN8LysCXGkCBlxyAANcewEEXIMAAlyJAAFcjgABXJIBA1ydAARcpAECXK4DA1y5AgFcwgAFXMUABVzMAAVc0wAGXNoAAVziAgFc6wABXO4AAlzxAQNc9wEDXP4AAV0EAARdCAAEXQ8BAl0YAAFdHAAEXR8CAV0qAARdLwAHXTUAB10/AAFdSAACXU0ABl1RAAFdWQEKXV4BAV1tAANdcAALXXUBAV2FAA5diAIBXZsAAV2eAAVdoQAOXagCB129AARdxgEDXc4BBV3VAQFd3wABXeMBAV3sAAFd9QAEXfgAAV3/AgJeCQABXg0AAV4SAQZeHgACXigBAV4vAQFeNAABXjkAAV4+AQVeRgAGXk0BAV5ZAAFeXAEGXmQABF5tAgJegQEBXogAAl6MBANeoQACXqgBBF6uAQNeugAJXr8ABV7LAAFe1AADXtcAAl7cAANe5AIFXu0BAV74AAJe+wACXwUBAl8MBAFfGQACXxwAA18hAQFfKwQCXzYBAl89AARfQQECX0kEAV9aAQJfXgIBX2cBAV9uAQJfdAICX30CAl+NAAFfkwEBX5oCBV+iAAFfqwAFX68CAV+6AARfvgABX8cAAV/KAQJf0wACX9oAAV/eAAFf4gABX+UAAV/oAQFf7wACX/IAAV/2AAFf+QECYAcAAWALAAFgEAEBYBcBAWAeAAJgIgACYCwABGAwAARgNgABYD0BBmBEAQFgTgEBYFMAAmBWAAFgWwADYF4AAWBlAQFgcQABYHQCAmCAAANghQABYIoAA2COAgJglwIBYKEAAWCkAQFgqQQBYLkAB2C9AAJgxwAEYMwAAmDSAAFg1gMDYOICAWD3AANg/AADYQIBAmEKAARhEAADYRYAAWEdAAFhIQECYSgAB2EsAAFhNQADYTgAAWE8AAdhQAIBYU8AAmFSAAFhVgEBYVsBAWFgAAFhZQEBYWwBAWFxAQlheAAGYYMAAWGMAgRhlQABYZsABWGeAAFhpQICYa8AAmGzAAVhuAACYb8AA2HDAANhzQEIYdUAAmHgAAFh5AEIYekAAWHzAwRiAQMCYhwDAWIoBAFiNQAEYjgBAmJEAQFiTwACYlUAAWJZAAZiXAABYmQBAWJxAAFidAABYncAAWJ6AQJigQADYoUABWKLAgJinAEBYqYAAWKpAANirQACYrIAAmK2AgFiwAUBYt0AAWLgAQFi6gMDYvgBA2MDAANjCgABYw8AA2MSAAFjFwIBYyYBAmMsAAFjMAAFYzMAAWM7AAJjPwEBY0cBA2NRAAdjVgECY2QCAWNvAAJjcwABY3gAA2N8AQFjhQMCY5MBBmOZBQFjsQABY7UEAmPBAQFjxwACY8oBAmPTAAJj1wACY9sCBGPkAAFj6wACY+8DA2P5AQFkAwAEZAYBAWQRAAFkFQACZBgCA2QiAAJkJwEFZC4BAmQ3AAFkOwIBZEIBBWRLAQJkVQACZFkBBmRgAQJkagECZHAAAWR0AQVkfAIHZIkBAWSXAANkmgACZKAAAmSmCQFkyAQBZNUBAmTbBARk5wABZO0BAWT1AAFk+AICZQEBAWUHAARlCgABZRAFA2UeAANlJgEDZTACAWU8AARlQAABZUYAAWVKAAFlTQECZVIDAmVfAAFlZAADZWcAAmVtAwhleQACZYQAAmWIAAJljQUBZZ0BAWWiBAVlsQEBZboAAmW+AQNlxwEBZdAAAmXTAAdl2AEBZeMAAWXqAANl8gABZfgABGX7AQFmBAACZgcCAmYQAAJmFgACZhoBA2YhAQNmKQIBZjIABGY3AQFmPwAGZkQAAWZNAAFmUAABZlgAAWZbAgFmYgIEZmkAAmZxAQFmeAACZnsAAmZ/AQFmhQABZooAA2aNAANmkgAEZpgAA2aeAQJmpAABZqkAAWasAARmrwADZrUAA2a6AARmvwILZsoAAWbXAQFm3gAEZuEAAWbnAAFm6gACZu0BAWb1AAFm+gEBZwEAA2cEAQFnDgACZxEBAmcYAgVnIAMBZzIAA2c2AAFnOwABZz4BAWdEAQFnSgIBZ1QABGdXAQJnYgABZ2YAAWdrAwNneAIBZ4IAAWeFAgNnjAADZ5EDAmefBQFnsQEHZ7kBCWfFAAJn1QMBZ+MAAmfmAAFn6gABZ+0BB2f1AQNoAQQBaBQABGgYAAJoHgAGaCIABmgrAAJoNAABaDoGCWhWAQdobAEIaHgCB2iHAAJokAACaJQAA2iZAQFooAACaKMAA2ipAQFosQEJaLYBBWjDAgNozgABaNMBA2jbAAFo4QACaOQABWjoAQJo8gACaPYBA2j9AAJpAgAEaQYCC2kTAAJpIQAHaSUAAWkuAAJpMQADaTUAAmk6AQFpQAAGaUMAB2lLAAFpVQABaVgAAWlbAQFpYQABaWQBAWlpAQFpbwACaXIBAWl6AAJpfQMCaYoABWmOAAFplgABaZkACWmdAgFprwABabIAAWm1AAJpuAACabwBB2nCAQJp0QAFadUAAWncAQVp4QAEaegAA2nuAAhp9AIBagMAA2oGAAdqCwACahQAA2oaAgNqJAEDaisBAmoyAAFqNgABajsABGo/AAFqRQABakkAA2pMAAZqUQECalwBAWpjAApqZgAGanIAAWp6AAJqfQACaoEAA2qFAANqigEBapIAAWqVAANqmAACap0BBGqkAQFqrQACarAAA2q0AAFquQAGarwADmrEAAVq1AEGauCxCTfEBWrtA2r0AWr5B2r8BGsFA2sLAWsQAmsTBmsXoU037gFrJQAJaygAA2szAwNrPwABa0QBAWtKAAJrTQAHa1EABGtaAQFraAAGa2sAA2tzAQNrfQMDa44AAWuUAgFrnAABa58AAWuiAARrpQABa6wAAWuwAQFruAACa7wBAWvDAANrxwIBa9ACBGvcAAdr4gACa+wAAmvwAQJr9gACa/oBBGwAAAJsCQMCbBwFAWw2AANsOQABbD4AAmxDAQRsSwACbFEBAmxYAAFsYgACbGUABGxrAwFsdwACbHoAAWx/AgFsigABbI0AAWyRAANslQECbJwEAWyvAANstAEDbMAAAmzGAQJszQABbNEAAmzYAAFs3AIBbOYBAWzsAwFs/wABbQIAAW0FAAJtCAECbQ8AA20TAQFtHAEEbSABAW0oAAFtLAABbS8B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mwABeagAAnmrAgR5tAMBecQAAXnHAgJ5zgABedMAAXnWAAV52QACeeAFBnnxAAF5+QEBef4BAXoEAAN6BwEBeg8AAnoRAAF6FQABehgAAnobAQF6IQAJeiQAAXovAQJ6NAMEekEABHpHAAF6TwAEelIACHpYAAV6YwEDemwAAnpxAQN6ewMDeokAAnqOAAF6kwACepkBA3qhAgN6rwABerQAAnq3AAN6uwADesACCXrMAAF61wADetoAAXrhAQJ65wABeusBBXrwAAF69wABevsBAnsAAwJ7DAEBexIAAnsWAQF7HAECeyEDAXsvAQN7NAMFez8CAXtNBQF7XgEDe2MABXtoAAF7bwABe3MDAXt8AQN7gQAEe4YBAXuOAAJ7kQEDe5gAAnueAAJ7owACe64AAXuyAAJ7tQAGe7kAAXvCAwN7zQEEe9QAAXvbAAJ73gABe+IAAXvnAAJ76wABe+8BAnv0AAN7+AIFfAEAAnwIAQV8EAAGfBcCAXwkAAF8KAALfCwAA3w5AQd8RAANfE4AAXxdAAJ8YQADfGUCAnxvAAV8dQAKfH4ABnyKAAF8kwECfJkAAXygAQN8pgACfKsAAXyvAAR8tAABfLoAAXy/AAJ8wgMGfM4BAXzaAAV84QAFfOkFAXz8BAF9DgABfRECAn0dAAN9IwACfSgAAn0sAAR9NAEBfT0DAn1HAAN9SgELfVEAAX1fAAJ9YwEEfWkAAX1vAAF9dAEGfXoBAX2EAQR9igACfZAAB32UAQJ9nwABfaQAA32nAQJ9tQEDfcAAAX3FAAF9yAAEfcwBAX3VAAJ92gIBfeQBAX3qAAF97QMBffcBC338AAN+DAAIfhIBAn4gAAJ+JAACfigBAX4vBAF+PwACfkIACX5IAQN+VgACflsAAn5fAAV+YwEBfnEABH50AAF+egACfn8ABH6DAwJ+kAIBfpkAAX6dAgF+uwkGfzsBBX9GAgF/UgIDf1sBBH9jAAJ/awIBf3UBA396AAF/fwACf4IEBH+PAAR/lQABf5sBAX+iAgR/qgEEf7MAAX+6AgJ/wgADf8YCAn/PAQF/1gAFf9kAAn/iAAF/5wADf+oCBH/0AQJ//QEDgAcAAYAOAgGAGgACgB0BAYAjAgGALwIBgDkCAYBAAAGARAACgEcAA4BOBAKAWwAJgF8AA4BrAgKAegABgIECBYCNAAGAlAQCgKYDAYC1AAGAuAIEgMcABoDPAQGA3wABgOIGA4D+AAGBAwABgQcAAYELAwGBHAAMgR8AAYEtAQKBMwEDgToABoE/BQGBVwAEgVsAAoFiBAGBcgACgXUBBIGDAQOBiwEFgZIBAYGeAAGBoQABgaQBB4GrAAWBtAEBgcQAAYHHAgeB0AEDgdsAAYHhAAKB5AIEge4ABIH1BAGCDgIFghUCA4IkBAGCPAAEgj8AAYJFAgKCTAAHglAAA4JbAAOCYAIBgmkAAYJsAAGCdQEBgnsAAYKAAQKChQMDgpMAAYKaAgGCogIBgrUCAYK/AAGCwgABgsUDAYLZAgKC6AACguwBAYLyAAGC9QIEgvwAAYMKAgGDEgEBgxgACYMdAAGDKQUCgz0AAYNBAAGDRAIDg0sBBINVAgaDcAABg3kABoN+AAGDhwACg4sAAoOPAAGDlAEBg5kDA4OjAAODrAIBg74AAoPCAQGDyAEBg80AA4PQAgKD2QECg+IAAoPmAAOD6wAEg/MAAoP6AAKD/gIBhAixDEZlBYQSAoQZBYQeAoQpA4QtAoQyAYQ2AoQ5B4Q+AYRHBoRKA4RToTdGmQOEXQIBhGcGBoR7AAOEgwIDhI8AAYSVAQGEmgADhJ0ADISiAAGEsAEChLUCAYTCAAOExQEBhM4BAYTUAAWE1wEBhOEBBITnAQqE8QEBhQAACYUCAAOFDQEBhRUAAYUYAAKFGwIBhSQAA4UnAAiFLgAChT4BAYVEAQKFSwAChU8CA4VaAAKFXwEChWUAAYVrAAOFbgEBhXUBAYV8AASFfwMBhY0BAYWSAAWFlQABhZ0AA4WgAgKFqwAFhbEBBYW7AAaFwgAChcoAAYXRAQWF1gAFhd4AAoXmAAiF67EKR54BhfcChfwDhgAChggEhgwDhhIChhcChhsChh8DhiOhIkfBAoYqAAmGLgIBhj0ADIZAAAGGUgADhlYCAYZgAAOGYwAChmgBAYZvAAaGcgAFhoMBBIaOAQWGlgAEhp4AAYalAQGGrQABhrIAAoa3AASGuwAChsECAYbMAAGG0gAChtUBAYbcAAOG4AADhuUAAobqAQKG9QAChvsCAYcEAAGHCwADhw4FAYcfsQlIVAKHJgOHKgGHLwGHMgGHNQKHOAGHPAaHQAGHSqGBI0hwA4dPAwWHWgABh2EABodnAQKHcQIBh3kAAod/AAGHhgABh4kBBIeOAAKHlAAFh5gAAYegAASHowABh6kBAoewAQOHtgEBh74AAofBAwGHzAABh88ABofUAAOH3AABh+EBA4fmAgGH8AACh/MAAYf3AQGH/AADh/8BAogHAASICwIDiBcAAogcAQeIJAAEiCwAAogzAAGINwECiD0AAohBAAKIRwEEiE4AAYhVAwKIXgABiGYEA4hzAQKIegIBiIYAAYiJAQOIjgACiJMABIiXAASInQEFiKUBAoiuAASIsgADiLgAA4i9AAGIwwABiMcAAojLAAGI0AEBiNYAAYjaAQGI4AABiOYABojpAQKI9QABiPoAAoj/AAOJAwABiQgABIkLAQSJFAAEiRwAAokiAAOJJgADiSwDAYk5AASJPAABiUIAAYlFAA2JSAAFiVcAAolhAQKJZwEBiW0AAYlwAAeJcwACiXwCAYmEAAOJhwACiYwAAomQAAGJlAEHiZkAA4miAAKJpwEBia0AAYmwAAOJswABibgAAYm7AwKJ0wACidcCA4nfAQOJ5wACiewAAonwAgaJ+QACigQEAYoRAgGKGQICiiABA4omAAGKKwACii4AAYoyAQKKNwACijsAAYo/AAOKQgEEikkDAYpWAAGKWQABilwAAYpfAAGKZAABimcDAop2AAGKegABin0AA4qAAQGKiwACio4BAYqWAQKKmwMCiqkAAoqtAQKKswABircAAYq6AAGKvQABisABAYrFBQKK0wACitgBAorfAgKK6AEBiu8BAYr0BgGLCAACiwsBAosRAwKLHgADiyIBAYspAASLLgAEizQAA4s6AAmLPwADi0oABYtQsQtK+gWLXQKLYwOLZwGLbQKLcQGLdQSLeAGLfgiLgQKLiwKLj6EBSyUEi5exDUs0CIw4A4xCAYxKAoxNA4xRA4xWBYxbBoxjBoxsA4x0Box7AYyDAoyGoRBLcwaMjQACjJUAA4yZAQOMowABjK0GBYzLAQOM1gQBjOgABYzuAASM9QAEjP8AAY0GAwSNEQADjRcBAY1RAwKNaLENS8cBjW4BjXEIjXgBjYIDjYYEjYwBjZICjZYEjZoCjaADjaQHjakBjbahH0v9Ao3AAQONxwIDjdIAAY3YAQKN4AACjeUBAY3tAAKN8AMGjf4AAo4GAQGODQACjhEAB44VAAGOIAAEjiQDAY4yAAKONgABjjsAAY4+AQGORQADjk0AAY5TAAKOVgAIjloAAY5kAAGOZwABjmoEAo53AQGOfQECjoIEBI6VsQlMfAGOnwKOogKOpwGOrQGOsAaOswSOuwiOwQKOz6EITKEFjtUAAo7cAAOO4AAFjuUABY7sAASO8wEDjv8DBo8LsQlMzwSPFgSPIAGPJwOPKwKPMAOPNAGPOQGPPAGPQKFBTO0Bj0cAAo9KAASPTwAIj1UJAo+gAAGPpAMCj7MAAY+3AAKPugABj78CBI/JAgGP1gEBj+AEAY/xAAGP9QACj/oAAY/+AAGQBwUBkCQABZAnAAGQMAABkDMBAZA5AQGQPwEBkEUAApBIAgGQWQQBkGYAApBqAAKQbwUBkIUBApCMBgKQngABkKQAApCnBAGQvAABkL8AAZDCAQGQyAACkMsBApDUAAKQ2AICkOMAAZDpAgOQ8AABkPYAA5D5AAKQ/wIBkQcAB5EKAgGRFwADkRoAApEfAAKRJAAEkSgDAZE3AAeROwABkUQCA5FTAAGRWAABkVsAAZFfAAKRZgMCkXoABJGAsQlN9gGRjgKRkwKRlwGRnQKRnwWRpAORsAORtgSRu6GBXE4cAZHaAASR3gABkeUBCpHqAgSR+wABkgIAApIFAAKSCgEBkhIAB5IWAAOSHwEFkigBAZIxAAGSNQABkjsAA5JBAAGSRgACkkoAApJOAAKSUgEBklgAAZJcAAKSXwACkmMABJJnAAWSbgACknUBApJ8AAGSgQEHkoYAAZKPAQGSlAMCkp0AAZKhAwGSrwAEkrICA5K9AwKSyQABks0AAZLQAAmS0wECkuACAZLrAAOS8gECkvkAA5L9AAOTAgAGkwkBAZMTAAGTFgACkxwBApMjAQGTKQABkywAAZMwAAGTNAEEkzkCAZNEAAKTSAEFk04AApNVAAGTWQAHk1wAApNmAQKTbQADk3EAApN3AAKTewACk38BAZOFAAGTiAADk4sABZOQAQiTmQABk6QEAZOxAQGTtgAFk7kAApPAAAKTxAICk84AA5PSAAKT2QICk+UAC5PpAgiT+gAGlAQAA5QMAQKUFQAClBoAAZQeAASUIQAElCkAApQvAQGUNgEClDsAA5RAAASURQEElE0BCpRVAAGUYQEElGYBAZRuAQOUcwEBlHoABJSABQGU0w8BlXQABpV4AQGVhAABlYcEApWVAAeVmQEBlaYBA5WuAAKVswABlbcBApXAAAGVxAIClc0AApXRAASV1wEBld8AAZXjAAGV5ggGliMAApYrAAGWLwADljcEAZZOAAKWUQABllYAAZZZAwGWZQEClm0BA5Z5AAaWfgMClpECCZadAQSWqwUBlsIBAZbKAAGW0AABltMAAZbXAQKW3QEDluQAA5brAAGW8AABlvQCAZb8AQGXAgEClwoAApcQAAGXFAAElxcBB5cfAAGXKAABlysAAZcuAQSXMwAClzoAApc/AQKXRQAIl0kAAZdUAAGXVwABl1wBAZdjAAGXZgAIl2oBBJd3AAeXfQAEl4YEApeVAAaXmQABl6EAAZekAAOXpwIBl7ABB5e1AASXvgABl8QAAZfHAQWXzQAEl9QAAZfaAQaX3wEEl+4BB5f3BQKYFAACmBkAA5gdAAGYIgEFmCcAAZguAAWYMQABmDkBB5g+AASYRwADmE8AAphVAQGYXAACmF8AAZhjAQKYaAABmG0HBJipAgGYtAAEmLcABpi9AgSYyQABmM8BAZjWAAGY3AEDmOMCAZjwAQaY9QADmP8BApkGsQtR7AGZDgOZFAGZGQGZHAGZHwWZIgGZKQKZKwOZLwKZNAOZOKFeUg8CmUABAZlGAAOZTQIDmVgBAplfAwGZeAIBmYIDCpmaAAGZpgACmakAAZmvAQuZtQANmcIBAZnWBAmZ4wACme4ADJnyAQKaAgAGmgYABZoQAAGaFwAQmhoCBJoxAASaOQEDmkYAAZpLAQSaUAEBmlgAAppcAAGaYAEDmmYEAZqNAAGalAIFmqkAA5qyAgKavQABmsMABJrGAAGazQIFmtkBA5riAAOa5wEEmvAAA5r1AQaa/AABmwQBA5sJAQKbEAAFmxQAA5sbAAGbIAMDmyoBB5szAAObPQECm0oBAZtSAAKbVQETm1sAA5twAAGbdQAIm3gBCZuEAQabkwABm5sACpufARCbrwAEm8IBCJvLAQOb1wECm94BAZvlAQOb7AACm/EAB5v1AQecAAACnAoAAZwOAQucFAABnCEBAZwmAAKcKgACnC4EAZw8AAWcPwABnEYAB5xKAgOcWQEGnGAABJxoAAmcbgIBnH0BAZyDAAGciQMDnJaxCVQwBJy+AZzIAZzRAZzaAZzgAZzjApzmAZzqBZztoUpUSw6c9wEKnQoABJ0WAgKdIAABnSQBBZ0pAAmdMQACnTwAAZ1AAA2dQwAHnVQAAZ1eAAedYgEBnW0AAZ1wABOdcwEInYoAA52UAQmdmwACnaYABJ2qAAOdsAAFnbUAAp29Ag2dxQEBndUBCZ3bAAed5wABnfAAA530ABCd+wAHng0AA54WBgGeOwMCnlIDA55fAQGebgICnnYBAZ6AAAOegwABnokABZ6MAAKelAAEnpgBBJ6gAAGepwAEnqoAA56wAAGetgABnrkBBJ6/AAOexQABnsoBAZ7SAAKe1QABntkBAZ7jAQOe6wABnvABAZ71AgifAAMBnxEDBZ8aAQifIwABny0ABp8wAwSfPwAEn0UAAp9MAQOfVQABn1oAAZ9dAQGfZAACn2exCVXuBJ9tA59zBp94AZ+BAZ+OAp+RAp+WAZ+dBJ+hoRNWEAL6DQEB+hMBAvofAAH6IwAC+icWAZ+2DAEuthEBSYIAAUmFBwJMnwIGTRMCXgAgBC0AIQAvAE87ATD1DgIwMwACMDgAAjEqABcxoLENV50BLoICLoUBLokJLo0BLpgLLpsBLqgCLqsDLq8BLrQCLrgNLrwnLsuxM1gBRjQAKjRIgQw0dIEcNQFiNZ8LNgIKNg+BaDYbgX83BIF/OAQTOQRUORlfOW8NOdEoOeBpOgmBFTp0QzsKgTs7T2I8C3A8bys84YF/PQ2Bfz4NgX8/DUhADYE2QFdQQQ6BLkFggX9CDydDD3NDOANDrSpDsjRD3oFCRBM8RNeBf0UUN0YUE0ZNgTNGYgxHFgRHJFFHKg9HfYELR46Bf0gaLEkaMUlIAUl7A0l+sQxtZhNJhwJJnBVJoGxJuIF/SiWBf0slUUwlJkx4bkykF00ae00yBk2voQdxiHegAACBf6B4AIF/oXgAgX+ieACBf6N4ABSkeAA2pJA="};

// base
const $=(s,n=document)=>n.querySelector(s), $$=(s,n=document)=>Array.from(n.querySelectorAll(s));
const {chapters:CH,lessons:LS,docs:DOC,exercises:EX,terms:TERMS=[],papers:PAPERS=[],extra:EXTRA={},routes:ROUTES=[]}=window.IC_COURSE;
const QS=LS.flatMap(l=>(l.tests||[]).map(q=>({...q,lesson:l.id,ch:l.ch}))), get=(a,id)=>a.find(t=>String(t.id)===String(id)), ls=id=>get(LS,id), ex=id=>get(EX,id), qby=id=>get(QS,id), by=c=>LS.filter(l=>l.ch===+c),forEx=l=>EX.filter(e=>e.related?.includes(l.id));
const Z=n=>String(n).padStart(2,'0'),cn='零一二三四五六七八九十',chap=i=>+i?'第'+cn[+i]+'章':'预备知识',sec=l=>l.ch+'.'+Number(l.id.slice(1)),percent=(a,b)=>b?Math.round(100*a/b):0,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),unique=a=>[...new Set(a)],sum=a=>a.reduce((s,v)=>s+v,0);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[j],a[i]]=[a[i],a[j]]}return a};
const esc=x=>String(x??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c])),R=String.raw;
const A=(p,s,cls='',attrs='')=>`<a href="#${esc(p)}" class="${cls}" ${attrs}>${s}</a>`, B=(act,s,cls='',v='',attrs='')=>`<button type="button" class="${cls}" data-act="${act}" data-v="${esc(v)}" ${attrs}>${s}</button>`;
const ext=(p,s,cls='textlink')=>`<a href="${esc(p)}" target="_blank" rel="noopener noreferrer" class="${cls}">${s}${I('ExternalLink',14)}</a>`;
const I=(name,n=18)=>{if(!icons[name])console.warn('缺少图标',name);return `<svg class="ico" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]||''}</svg>`};
const ib=(act,icon,title,v='',cls='')=>B(act,I(icon,19),'iconbtn '+cls,v,`aria-label="${esc(title)}" title="${esc(title)}"`);
const MCache=new Map();
function tex(s,block=false){
 const key=(block?'D':'I')+s;
 if(MCache.has(key))return MCache.get(key);
 if(block&&/[,，]\s*\\q{1,2}uad(?![a-zA-Z])/.test(s)){
  const terms=s.split(/[,，]\s*\\q{1,2}uad(?![a-zA-Z])\s*/g);
  if(terms.every(t=>t.trim()&&(t.match(/{/g)||[]).length===(t.match(/}/g)||[]).length&&(t.match(/\\begin/g)||[]).length===(t.match(/\\end/g)||[]).length&&(t.match(/\\left(?![a-zA-Z])/g)||[]).length===(t.match(/\\right(?![a-zA-Z])/g)||[]).length)){
   const row='<div class="splitmath">'+terms.map(t=>tex(t,true)).join('')+'</div>';MCache.set(key,row);return row
  }
 }
 let formula;
 try{formula=katex.renderToString(s,{throwOnError:true,displayMode:block,strict:'ignore',trust:false,output:'htmlAndMathml'})}
 catch(e){console.warn('公式',s,e.message);formula=esc(s)}
 const res=block?`<div class="formula" tabindex="0">${formula}</div>`:`<span class="imath">${formula}</span>`;
 if(MCache.size>1400)MCache.clear();MCache.set(key,res);return res
}
const M=s=>String(s??'').split(/(\$\$[\s\S]*?\$\$|\$[^$\n]+\$)/g).map((v,i)=>i%2?(v.startsWith('$$')?tex(v.slice(2,-2),true):tex(v.slice(1,-1))):esc(v).replace(/\n/g,'<br>')).join('');
const P=s=>`<div class="prose">${M(s)}</div>`,body=arr=>arr.map(P).join(''),steps=arr=>`<ol class="steps">${arr.map(s=>`<li>${P(s)}</li>`).join('')}</ol>`;
const heads=(t,s='',tools='',tag='')=>`<div class="pagehead"><div>${tag?`<div class="eyetag">${tag}</div>`:''}<h1>${t}</h1>${s?`<p>${s}</p>`:''}</div>${tools?`<div class="actions">${tools}</div>`:''}</div>`;
const section=(t,tools='',sub='')=>`<div class="section-title"><div><h2>${t}</h2>${sub?`<p>${sub}</p>`:''}</div>${tools}</div>`;
const badge=(s,cls='')=>`<span class="pill ${cls}">${s}</span>`,bar=(a,b)=>`<div class="bar" aria-label="进度 ${percent(a,b)}%"><span style="width:${percent(a,b)}%"></span></div>`;
const empty=(t,s,tools='')=>`<div class="empty">${I('BookOpenCheck',30)}<h3>${t}</h3><p>${s}</p>${tools}</div>`;
const call=(s,type='')=>`<div class="callout ${type}">${I(type?'TriangleAlert':'Lightbulb')}<div>${s}</div></div>`;
const details=(t,html,open=false,cls='')=>`<details class="fold ${cls}" ${open?'open':''}><summary>${t}${I('ChevronDown',16)}</summary><div class="foldbody">${html}</div></details>`;
const tabbar=(items,p)=>`<div class="tabs ictabs">${items.map(([id,text])=>A(id,text,'chip '+(id===p?'active':''),id===p?'aria-current="page"':'')).join('')}</div>`;
const ctabs=(base,c,prep=true)=>tabbar([[base,'全部'],...CH.slice(prep?0:1).map(ch=>[base+'/'+ch.id,chap(ch.id)])],base+(c!==undefined?'/'+c:''));
const lt=(id,t='')=>ls(id)?A('lesson/'+id,t||sec(ls(id))+' '+ls(id).title,'ref lesson-ref ch'+ls(id).ch):'';
const pdf=(i,p,t,cls='ref')=>B('openpdf',I('BookOpen',15)+esc(t||DOC[i].title+' · '+p+' 页'),cls,i+'-'+p);
const sourceRefs=l=>l.pages.split(',').map(ps=>pdf(l.ch,+ps.split('-')[0],(l.ch?'课件':'计划')+' '+ps.replace('-','–')+' 页')).join('')+pdf(21,l.book+19,'教材 p.'+l.book);
const repo='https://github.com/ZiQuanWW/BUAA-2026-IC',host='https://ziquanww.github.io/BUAA-2026-IC/';
const offline=()=>!!$('#reader64'),pathNow=()=>{try{return decodeURIComponent(location.hash.slice(1))||'home'}catch{return 'home'}};
let route='home',args=[],toastTimer,stickySpy,clockTimer,latestPath='',pageSeq=0;
function toast(s){const el=$('#toast');el.textContent=s;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),3000)}
function go(p){if(p===pathNow())render();else location.hash=p}
function mod(t,html,cls='',sub=''){
 const el=$('#modal');el.className=cls;
 el.innerHTML=`<header class="modalhead"><div><h2 id="dialog-title">${t}</h2>${sub?`<small>${sub}</small>`:''}</div>${ib('close','X','关闭')}</header><div class="modalbody">${html}</div>`;
 if(!el.open)el.showModal();el.scrollTop=0
}
function closeMod(){if($('#modal').open)$('#modal').close()}
function theme(){document.documentElement.dataset.theme=S.theme;document.documentElement.style.setProperty('--reading',S.size+'rem');$('meta[name=theme-color]').content=S.theme==='dark'?'#101623':'#f6f8fc'}
function fitMath(n=document){
 if(!n)return;
 const all=$$('.formula,.imath',n);
 for(const el of all){el.style.removeProperty('--math-scale');el.classList.remove('panmath')}
 const wide=all.map(el=>[el,el.clientWidth,el.scrollWidth]).filter(([el,w,r])=>w&&r>w+1);
 for(const [el,w,r] of wide)el.style.setProperty('--math-scale',Math.max(.8,(w-7)/r));
 const more=wide.filter(([el])=>el.scrollWidth>el.clientWidth+1);
 for(const [el] of more)el.classList.add('panmath')
}
const sections=[
 [['home','LayoutDashboard','学习总览'],['start','Route','零基础入门'],['map','Network','知识图谱'],['lab','FlaskConical','互动实验']],
 [['case','Route','一题串联九章'],['scope','ClipboardCheck','考点清单'],['check','PencilLine','换题自检'],['formula','SquareFunction','公式与方法'],['recall','PanelsTopLeft','闭卷回忆'],['quiz','ListChecks','随堂自测'],['exam','ScrollText','作业与课堂题'],['papers','Timer','限时练习']],
 [['experiments','Activity','实验要求'],['saved','Bookmark','错题与收藏'],['library','LibraryBig','资料库']]
];
const navNames={...Object.fromEntries(sections.flat().map(([k,i,v])=>[k,v])),chapter:'章节学习',lesson:'小节精讲',questions:'作业与课堂题',examq:'作业与课堂题',train:'变式计算',practice:'随堂自测',paper:'限时练习',progress:'学习记录',read:'资料库'};
function logo(){return `<svg class="brandmark" viewBox="0 0 40 40" aria-hidden="true"><rect x="0" y="0" width="40" height="40" fill="#345be5" rx="11"/><g stroke="#fff" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.1"><path d="M12 10L30 20 12 30Z M6.8 15H12 M6.8 25H12 M30 20H34 M15 16H18 M15 23.5H18 M16.5 22V25"/></g></svg>`}
function side(){
 const el=$('#sidebar'),top=el.scrollTop,cl=route==='lesson'?ls(args[0])?.ch:route==='chapter'?+args[0]:null;
 const item=([p,i,t])=>{const active=navNames[route]===t||(p==='quiz'&&route==='train');return A(p,I(i,18)+`<span>${t}</span>`+(p==='saved'&&wrong().length?`<small>${wrong().length}</small>`:''),'navlink '+(active?'active':''),active?'aria-current="page"':'')};
 const n=readCount(),m=LS.length;
 el.innerHTML=`<div class="brandrow">${A('home',logo()+'<b>集成电路</b>','brand')}\n${ib('menu','X','收起菜单','','menu')}</div>
 <nav aria-label="课程导航"><div class="navgroup">${sections[0].map(item).join('')}</div>
 <div class="navgroup"><h3>章节学习</h3>${CH.map(c=>A('chapter/'+c.id,`<i>${c.id?Z(c.id):I('BookOpen',16)}</i><span>${c.name}</span>${readCount(c.id)===by(c.id).length?I('Check',13):''}`,'navlink chlink ch'+c.id+(c.id===cl?' active':''),c.id===cl?'aria-current="page"':'')).join('')}</div>
 <div class="navgroup"><h3>复习与检测</h3>${sections[1].map(item).join('')}</div>
 <div class="navgroup"><h3>资料与记录</h3>${sections[2].map(item).join('')}</div></nav>
 <footer>${A('progress',`<div class="spread"><b>${I('ChartNoAxesColumn',17)}学习记录</b><span>${percent(n,m)}%</span></div>${bar(n,m)}<div class="caption">已读 ${n} / ${m} 节</div>`,'sideprogress'+(route==='progress'?' active':''))}</footer>`;
 el.scrollTop=top;
 const a=$('nav .active',el);
 if(a&&a.offsetTop+a.offsetHeight>el.clientHeight+top-120)el.scrollTop=a.offsetTop-el.clientHeight*.52;
 else if(a&&a.offsetTop<top+45)el.scrollTop=a.offsetTop-82;
}
function topLine(){
 const l=route==='lesson'&&ls(args[0]),ch=route==='chapter'&&CH[+args[0]],e=route==='examq'&&ex(args[0]);
 let sub=l?A('chapter/'+l.ch,CH[l.ch].name):e?A('exam','作业与课堂题'):'',t=l?.title||ch?.name||(e?e.id+' '+e.title:route==='scope'&&args[0]==='plan'?'按教学计划核对复习范围':route==='check'&&get(TRAN,args[0])?get(TRAN,args[0]).title:route==='start'&&pathItem(args[0])?pathItem(args[0]).title:navNames[route]||'学习总览');
 const slash='<span class="slash">/</span>';
 $('#top').innerHTML=`<div class="topinner">${ib('menu','Menu','展开课程目录','','menu')}<div class="crumb">${route!=='home'?A('home','学习总览')+slash:''}${sub?sub+slash:''}<b>${esc(t)}</b></div><div class="toptools">${A('library/source',I('LibraryBig',18)+'<span>资料库</span>','top-library iconbtn','aria-label="课程资料库" title="课程资料库"')}${B('search',I('Search',17)+'<span>搜索知识点、题目</span><kbd>⌘ K</kbd>','searchbtn','','aria-label="搜索"')}${ib('theme',S.theme==='dark'?'Sun':'Moon',S.theme==='dark'?'切换浅色':'切换深色')}${ib('settings','Settings2','阅读设置与进度备份')}</div></div>`;
 document.title=(route==='home'?'集成电路与系统分析设计方法 · 北航 2026':t+' · 集成电路与系统分析设计方法')
}

const norm=t=>String(t).toLowerCase().normalize('NFKC').replace(/[\s.\-—−–_\\$·^{}()（）,，·、\/]/g,'').replaceAll('米勒','密勒').replaceAll('射级','射极').replaceAll('晶体三极管','晶体管').replaceAll('奈奎斯特','奈氏').replaceAll('奈魁斯特','奈氏');

const chTitle=c=>c.id?chap(c.id)+' · '+c.name:c.name;


// art
const pal=['#647aa4','#345ceb','#009c91','#8252ec','#ea6a2c','#2486d5','#d64c78','#5b55d9','#0a9a83','#c65a27'];
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const round=x=>Math.round(x*100)/100;
const pathFn=(n,x,y)=>seq(n+1,i=>(i?'L':'M')+round(x(i/n))+' '+round(y(i/n)));
const stroke=(d,color='currentColor',w=1.7,attrs='')=>`<path d="${d}" stroke="${color}" fill="none" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${attrs}/>`;
const dot=(x,y,r=3,c='currentColor')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const label=(x,y,t,size=13,anchor='middle',c='currentColor')=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${c}">${t}</text>`;
function grid(x,y,w,h,step=16,opacity=.15){return `<g opacity="${opacity}">${stroke(seq(Math.floor(w/step)+1,i=>`M${x+i*step} ${y}v${h}`)+seq(Math.floor(h/step)+1,i=>`M${x} ${y+i*step}h${w}`),'currentColor',.62)}</g>`}
function opamp(x,y,w=68){
 return `<g transform="translate(${x} ${y}) scale(${w/76})"><path d="M0 -43L76 0 0 43Z" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" fill="var(--artfill,#ebf2ff)"/>${stroke('M8 -17h10m-5 -5v10M8 17h10','currentColor',1.8)}</g>`
}
function resistor(x,y,len=54,vert=false){
 const start=5,g=(len-2*start)/12;
 return `<g transform="translate(${x} ${y}) rotate(${vert?90:0})">${stroke('M0 0L'+start+' 0'+seq(6,i=>`L${start+(2*i+1)*g} ${i%2?5:-5}`)+'L'+(len-start)+' 0H'+len)}</g>`
}
const ground=(x,y)=>stroke(`M${x-9} ${y}h18m-15 4h12m-9 4h6`);
function heroGraphic(r=50){
 const v=.1*(1+r/10),amp=n=>clamp(v*Math.sin(n*4*Math.PI),-1.2,1.2),wave=(x,y,f,w,h,c,sw)=>stroke(pathFn(210,t=>x+t*w,t=>y-h*f(t)),c,sw);
 return `<svg viewBox="0 0 528 228" class="ic-hero-plot" role="img" aria-label="同相放大器。左侧为 0.1 V 峰值输入，右侧为放大后的输出，输出限制在正负 1.2 V。">
 <defs><linearGradient id="wash" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#3766f5" stop-opacity=".27"/><stop offset="1" stop-color="#3766f5" stop-opacity=".04"/></linearGradient></defs>
 <g color="var(--trace)">${grid(10,9,510,210,15,.115)}
 <g opacity=".6">${stroke('M22 82H124 M356 102H503','currentColor',1,'stroke-dasharray="3 3"')}</g>
 <path d="${pathFn(200,t=>357+144*t,t=>102-46*amp(t))}V102H357Z" fill="url(#wash)"/>
 ${wave(20,82,t=>Math.sin(4*Math.PI*t)*.1,100,46,'var(--trace)',2.2)}
 ${wave(357,102,amp,144,46,v>1.20001?'var(--orange)':'var(--trace)',2.75)}
 ${stroke('M120 82H181 M181 122H153V180H202 M266 180H326V102 M270 102H357 M153 180H118 M54 180H36V198','currentColor',2.05)}
 ${opamp(181,102,89)}${resistor(202,180,64)}${resistor(54,180,64)}
 ${ground(36,198)}${dot(153,180,3.6)}${dot(326,102,3.6)}
 ${label(73,51,'输入 100 mV',13)}${label(430,24,'输出 '+(v>1.20001?'削顶':Math.round(v*1000)+' mV'),13)}
 ${label(86,161,'10 kΩ',14)}${label(234,203,'Rf = '+r+' kΩ',14)}${label(217,107,'A',17)}
 ${v>1.20001?stroke('M356 46.8H503M356 157.2H503','var(--orange)',.9,'stroke-dasharray="4 4"'):''}
 </g></svg>`
}
function heroUpdate(){
 const r=+$('#gainSlide').value;
 $('#heroArt').innerHTML=heroGraphic(r);$('#gainValue').textContent=(1+r/10)+' 倍';$('#gainNote').textContent=r>110?'已削顶':'同相';$('#gainSlide').setAttribute('aria-valuetext',r+' 千欧，理想增益 '+(1+r/10)+' 倍');
}
function heroHelp(){
 mod('把一只电阻变成增益旋钮',P('这是同相运放，信号加在正输入端。负输入端通过两只电阻取得输出电压的一部分。若运放在线性负反馈状态，两输入电压近似相等。')+tex(R`A_v=1+\frac{R_f}{10\,\mathrm{k\Omega}}`,true)+P('蓝色正弦的输入峰值固定为 100 mV。本图把输出限制在 ±1.2 V，并省略动态效应。把反馈电阻调到 110 kΩ 时，理想输出刚好触及上限。继续调大就会看到波顶变平，虚短条件随之失效。')+`<div class="actions">${lt('606') +lt('802')}</div>`)
}
function miniArt(ch){
 let art='',c=pal[ch],s=stroke,curve=(f,a=1,w=1.6)=>s(pathFn(120,t=>31+t*208,t=>121-f(t)),c,w,'opacity="'+a+'"');
 if(ch===1){
  art=grid(30,27,210,98,14)+s('M30 20V125H248 M26 25l4 -5 4 5 M243 121l5 4 -5 4',c,1.3)+seq(6,i=>{
   const m=.14+i*.096,h=9+Math.pow(i/5,1.75)*80;
   return curve(t=>h*(t<m?2*t/m-(t/m)**2:1+.14*(t-m)),.45+i*.105,1.8)})+s('M57 113Q105 97 159 32',c,1.1,'stroke-dasharray="4 3"')+label(219,21,'Iᴅ',14)+label(241,142,'Vᴅs',13)
 }else if(ch===2){
  const block=(x,y,w,h,z,a)=>`<g transform="translate(${x} ${y})" stroke="${c}" stroke-linejoin="round" stroke-width="1.1" fill="${c}"><path d="M0 0l${w} ${w*.24}v${z}L0 ${z}Z" fill-opacity="${a*.5}"/><path d="M${w} ${w*.24}l${h} -${h*.5}v${z}l-${h} ${h*.5}Z" fill-opacity="${a*.95}"/><path d="M0 0l${h} -${h*.5}l${w} ${w*.24}l-${h} ${h*.5}Z" fill="var(--tint)"/><path d="M0 0l${h} -${h*.5}l${w} ${w*.24}l-${h} ${h*.5}Z" fill-opacity="${a*.36}"/></g>`;
  art=block(23,74,148,72,25,.36)+block(31,72,34,60,10,.42)+block(134,96,34,60,10,.42)+block(70,77,60,70,7,.2)+block(82,56,36,70,23,.56)+block(48,55,20,22,14,.77)+block(151,80,20,22,14,.77)+label(69,42,'S')+label(155,19,'G')+label(182,62,'D')
 }else if(ch===3||ch===4){
  const mirror=ch===4;
  art=s('M74 61v32M196 61v32M74 68l23 -14V44M74 86l23 14v10H173V100l23 -14M196 68l-23 -14V44M74 77H34 M196 77H236',c,1.9)+s('M86 97l8 -5 1 7ZM184 97l-8 -5 -1 7Z',c)+dot(34,77)+dot(236,77);
  if(mirror)art+=s('M97 44V22M173 44V22M34 77V48H97M34 77V15H236V77M135 110V126',c)+ground(135,126)+dot(97,48)+dot(173,22)+label(78,34,'Iᵣ')+label(194,34,'Iₒ')
  else art+=s('M97 15V22M173 15V22M85 15H185M97 49H73M173 49H197M135 110v5M135 135v6',c)+resistor(97,22,22,true)+resistor(173,22,22,true)+`<circle fill="none" stroke="${c}" cx="135" cy="125" r="10"/>`+s('M135 119v12l-4 -5m4 5 4 -5')+dot(97,49)+dot(173,49)+dot(135,110)+label(29,68,'+')+label(241,68,'−')+label(151,128,'I',11)
 }else if(ch===5){
  art=grid(31,22,208,104,13)+s('M22 74H250',c,1.1)+seq(4,i=>curve(t=>47+40*Math.sign(Math.sin(3*Math.PI*t))*Math.max(0,Math.abs(Math.sin(3*Math.PI*t))-.145*i),1-.18*i,2))+label(186,32,'AB')
 }else if(ch===6||ch===8||!ch){
  art=s('M43 54H88M43 84H88 M154 69H226',c,2)+opamp(88,69,66)+dot(43,54)+dot(43,84)+dot(226,69);
  if(ch===8)art+=s('M63 84V119H100M158 119H204V69',c,1.9)+resistor(100,119,58)+dot(63,84)+dot(204,69)+label(129,140,'β',14);
  else art+=s('M165 39h8v-14h24v14h13 M165 99h8v14h24V99h13',c,1.4)+label(123,74,'A',15)+label(213,57,'vₒ',14);
 }else if(ch===7){
  art=grid(31,18,208,112,16)+s('M31 20V126H246M31 38H119L225 119',c,1,'stroke-dasharray="4 3"')+seq(4,i=>curve(t=>83-16*Math.log(1+Math.exp(6*(t-.41+i*.08))),1-i*.18,2))+dot(119,49,3)+label(138,29,'−20 dB/dec',12);
 }else{
  art=grid(28,20,216,108,12)+s('M21 74H251M113 15V138',c,1.1)+seq(4,i=>{let a=1-i*.17;return s(pathFn(160,t=>113+118*a*Math.cos(3*Math.PI*t)/(1+7*t*t),t=>74+62*a*Math.sin(3*Math.PI*t)/(1+7*t*t)),c,1.8,'opacity="'+a+'"')})+s('M50 70l8 8M58 70l-8 8',c,2)+label(50,96,'−1',13)
 }
 return `<svg class="mini-art" role="img" aria-label="${CH[ch].name}示意图" viewBox="0 0 270 150" color="${c}" style="--artfill:var(--card)">${art}</svg>`
}


// learn
const unitCount=()=>sum(LS.map(l=>l.units?.length||0)),exampleCount=()=>sum(LS.map(l=>l.examples?.length||0));
const chapterCard=c=>{
 const n=readCount(c.id),m=by(c.id).length;
 return A('chapter/'+c.id,`<div class="chapart"><span>${chap(c.id)}</span>${miniArt(c.id)}</div><div class="chapcopy"><h3>${c.name}</h3><p>${c.intro}</p><div class="spread caption"><span>${m} 个小节</span><span>已读 ${n}/${m}</span></div>${bar(n,m)}</div>`,'chapter-card ch'+c.id)
};
const quick=(p,icon,t,sub)=>A(p,`<i>${I(icon,22)}</i><div><h3>${t}</h3><p>${sub}</p></div>`,'quick');
function home(){
 const last=ls(S.last);
 return `<section class="hero"><div class="hero-copy"><div class="eyetag"><span class="line"></span>集成电路与系统分析设计方法</div>
 <h1>从晶体管到稳定反馈</h1><p>第一次学电路，先从电源、电阻和一根导线开始。沿着信号往下走，看晶体管怎样放大它，反馈又怎样让它稳定下来。</p>
 <div class="actions">${last?A('lesson/'+last.id+(S.anchor?'/'+S.anchor:''),I('BookOpen')+'继续学习 '+sec(last),'btn primary')+A('start',I('Route')+'零基础入门','btn light'):A('start',I('Route')+'零基础入门','btn primary')+A('lesson/101',I('BookOpen')+'开始第一章','btn light')}</div>
 ${last?A('chapter/'+last.ch,'上次读到 · '+last.title,'textlink resumenote'):''}</div>
 <div class="hero-art"><div id="heroArt">${heroGraphic()}</div>
 <div class="hero-control"><label for="gainSlide">反馈电阻 <i>R<sub>f</sub></i></label><input type="range" id="gainSlide" min="0" max="160" step="10" value="50"><output id="gainValue" for="gainSlide">6 倍</output>${B('hero',`<span id="gainNote">同相</span>${I('CircleHelp',15)}`,'inline explainbtn','','aria-label="查看同相比例放大器的原理"')}</div></div></section>
 ${section('章节路线',A('quiz/diag',I('ListChecks',16)+'入门自测','textlink')+A('map',I('Network',16)+'查看知识图谱','textlink'))}
 <div class="chapcards">${CH.slice(1).map(chapterCard).join('')}</div>
 ${section('复习工具',A('library/source',I('LibraryBig',16)+'资料与来源','textlink'))}
 <div class="quickgrid">
 ${quick('case','Route','一题串联九章','把 10 mV 的传感器信号送入 ADC')}
 ${quick('formula','SquareFunction','公式与方法','从题设出发，检查条件和量纲')}
 ${quick('exam','ScrollText','作业与课堂题','58 道书后题，20 组练习与思考题')}
 ${quick('lab','SlidersHorizontal','互动实验','拖动参数，看波形和工作点怎样变')}
 ${quick('experiments','Activity','实验要求','四个实验的测量步骤与报告核对')}
 ${quick('scope','ClipboardCheck','考点清单','逐项检查能否独立列式和复算')}
 </div>
 ${section('课程资料',A('chapter/0','回顾预备知识 '+I('ArrowRight',16),'textlink'))}
 <div class="card coursefiles"><div><b>北航 · 2026 年秋季</b><p>教学计划列出的成绩构成为平时作业 20 分、四个实验 20 分、开卷期末考试 60 分。</p></div><div class="actions">${pdf(0,6,'教学计划')+pdf(21,14,'教材目录')+pdf(10,1,'作业总册')+pdf(22,1,'实验安排')}</div></div>
 <div class="homefoot">${ext(repo,'GitHub 仓库')}<span>·</span>${A('library/source','资料说明与离线版','textlink')}<span>·</span>${A('progress','本机学习记录','textlink')}</div>`
}
const lessonRow=l=>A('lesson/'+l.id,`<i class="unitno">${sec(l)}</i><span><b>${l.title}</b><small>${l.ask}</small></span><div class="tailmeta">${done(l)?I('CircleCheck',18,'pass'):S.read[l.id]?I('BookOpenCheck',18):I('ChevronRight',16)}</div>`,'lessrow ch'+l.ch);
const exRow=e=>A('examq/'+e.id,`<i class="unitno">${e.id}</i><span><b>${esc(e.title)}</b><small>${chap(e.ch)} · ${e.doc===20?'课堂附册':'书后作业'}第 ${e.page} 页</small></span>${S.grade[e.id]==='yes'?I('CircleCheck',17):I('ChevronRight',16)}`,'lessrow ch'+e.ch);
const chQuiz=c=>A('quiz/'+c,I('ListChecks',16)+'本章自测','btn small');
function chapter(n){
 const c=CH[n],arr=by(n),start=arr.find(l=>!S.read[l.id])||arr[0],m=readCount(n),e=EX.filter(e=>e.ch===n);
 return `<div class="chapter-page ch${n}"><section class="card chapterintro"><div><div class="eyetag">${chap(n)} · ${arr.length} 个小节</div>
 <h1>${c.title}</h1><p>${c.q}${c.guide}</p>
 <div class="actions">${A('lesson/'+start.id,I('BookOpen',17)+(m&&m<arr.length?'继续本章':'开始学习'),'btn primary')}${chQuiz(n)}${pdf(n,1,n?'本章课件':'教学计划','btn small')}</div></div><div class="bigchapterart">${miniArt(n)}</div></section>
 <div class="fp-chapter">${introductionLink(n)}${n?JOURNEY.filter(a=>a.ch===n).slice(1).map(a=>A('start/'+a.id,I('Route',17)+'<span>新手带练 · '+esc(a.title)+'</span>'+I('ChevronRight',15),'first-route')).join(''):''}</div><div class="twocol"><div>${section('学习路线',A('map/'+n,I('Network',16)+'本章图谱','textlink'))}
 <div class="card grouped">${arr.map(lessonRow).join('')}</div>
 ${n?transPanel(n):''}
 ${e.length?section('对应练习',A('exam/ch'+n,'筛选本章题目 '+I('ArrowRight',15),'textlink'))+'<div class="card grouped">'+e.map(exRow).join('')+'</div>':baseAgenda()}</div>
 <aside class="rightcol"><div class="card rail"><h3>${I('ChartNoAxesColumn')}本章进度</h3>${bar(m,arr.length)}
 <div class="spread caption">已读 ${m}/${arr.length}<span>自测通过 ${arr.filter(done).length}/${arr.length}</span></div>
 ${A('scope/'+n,'逐项检查考点','textlink')+A('formula/'+n,'公式与方法','textlink')+A('recall/ch'+n,'闭卷回忆','textlink')+A('lab/'+n,'互动实验','textlink')}</div>
 <div class="card rail"><h3>${I('Waypoints')}接下来</h3><p>${CH[n+1]?.q||'把九章连起来，检验一个放大电路能否同时满足输入、输出、带宽和稳定性要求。'}</p>
 ${CH[n+1]?A('chapter/'+(n+1),CH[n+1].name+' '+I('ArrowRight',15),'textlink'):A('case','综合设计题 '+I('ArrowRight',16),'textlink')}</div>
 <div class="card rail"><h3>${I('LibraryBig')}资料定位</h3>${pdf(21,n?[0,1,74,161,240,328,383,461,523,587][n]+19:14,n?'教材本章起页':'教材目录')+pdf(0,n?15+n:6,n?'教学计划题单':'成绩与课程要求')+(n?pdf(10+n,1,'分章作业 PDF'):'')}</div></aside></div></div>`
}
function baseAgenda(){
 return section('课程安排')+`<div class="card rail"><p>教学计划给出 48 学时。平时作业占 20 分，专题实验 20 分，开卷期末考试 60 分。四项实验均须完成，具体操作以实验安排为准。</p><div class="actions">${pdf(0,6,'评分细则')+pdf(0,16,'作业题单')+A('experiments','四项实验','ref')}</div></div>`
}
function mapPage(c){
 const ch=CH[c],cols=ch?by(c):CH;
 return heads('知识图谱','从一章进入各节，再从知识点直接跳到推导。选择下方任意路线，可以跨章节复习同一个问题。',A('case',I('Route')+'一题串联九章','btn primary'))+ctabs('map',c)+
 `<div class="card mindcard ch${ch?.id||1}"><div class="mindmap"><div class="maproot">${ch?A('chapter/'+c,`<b>${ch.name}</b><small>${ch.q}</small>`):'<b>集成电路</b><small>从器件到系统</small>'}</div>
 <div class="mapbranches">${cols.map(it=>`<div class="mapbranch ch${ch?it.ch:it.id}"><div class="mapnode">${A(ch?'lesson/'+it.id:'map/'+it.id,`<small>${ch?sec(it):chap(it.id)}</small>${it.title&&ch?it.title:it.name}`)}</div>
 <div class="mapleaves">${ch?(it.units||[]).map((u,i)=>A('lesson/'+it.id+'/u'+i,u.title,'mapleaf')).join(''):by(it.id).map(l=>A('lesson/'+l.id,l.title,'mapleaf')).join('')}</div></div>`).join('')}</div></div></div>`
 +section('跨章节的六条线索')+`<div class="linkroutes">${connections.filter(r=>!ch||r[2].some(id=>ls(id)?.ch===+c)).map(([t,s,ids])=>`<section class="card"><h3>${t}</h3><p>${s}</p><div class="trail">${ids.map(id=>lt(id)).join(I('ArrowRight',14))}</div></section>`).join('')}</div>`
}
const connections=[
 ['一股电流能换来多少增益？','电流先确定跨导，跨导和负载决定单级增益，多级组合以后再校验闭环误差。',['002','101','302','404','609','802']],
 ['哪只电容拖慢了响应？','器件几何决定电荷存储。跨接在反相节点之间的电容会被放大，补偿时也可以利用这种作用。',['102','205','706','707','905']],
 ['为什么差分输入能抑制干扰？','从电流转向开始，比较共模和差模边界，检查镜像负载与失配对输出的影响。',['308','309','310','405','602']],
 ['接上负载后还剩多少电压？','从端口电阻和跟随器到末级电流限制，最后判断反馈环能改善哪部分阻抗。',['003','304','306','501','506','808']],
 ['速度受带宽还是电流限制？','先在线性小信号下看波特图，再用输出峰值检查压摆率和建立时间。',['004','603','703','710','901','908']],
 ['温度、电源与工艺会改变什么？','同一套参数在不同环境下会移动工作点。识别源头，再选择补偿或反馈。',['001','105','208','408','504','601','805']]
];
function jumpBtn(l,id,icon,t,cl='railitem'){return B('jump',I(icon,16)+`<span>${t}</span>`,cl,id)}
function lessonsNav(l){
 const toc=[['begin','Lightbulb','零基础起步'],['intro','Route','本节路线'],...l.units.map((u,i)=>['u'+i,'BookOpen',u.title]),...l.examples.map((v,i)=>['x'+i,'PencilLine',v.title]),['model','FlaskConical','互动实验'],['method','SquareFunction','方法与易错点'],['test','ListChecks','随堂自测'],['related','LibraryBig','相关题目与资料']];
 return toc.map(([id,icon,t])=>jumpBtn(l,id,icon,t,'railitem '+(id.charAt(0)==='u'||id.charAt(0)==='x'?'lt-unit':'lt-major'))).join('')
}
function markBtn(k,txt=false){
 const on=!!S.marks[k];
 return B('mark',I(on?'BookmarkCheck':'Bookmark',17)+(txt?(on?'已收藏':'收藏'):''),(txt?'btn subtle small':'iconbtn')+(on?' marked':''),k,`aria-label="${on?'取消收藏':'收藏'}" aria-pressed="${!!on}"`)
}
function noteBtn(k){return B('note',I('NotebookPen',17)+(S.notes[k]?'我的笔记':'笔记'),'btn subtle small',k)}
function partFlag(id){
 return B('master',I(S.master[id]?'CircleCheck':'Circle',16)+(S.master[id]?'已掌握':'标记掌握'),'inline partflag'+(S.master[id]?' pass':''),id,`aria-pressed="${!!S.master[id]}"`)
}
const lItems=l=>[...l.units.map((u,i)=>['u'+i,u]),...l.examples.map((v,i)=>['x'+i,v])];
function readButton(l){return B('read',I(S.read[l.id]?'CheckCheck':'Check',17)+(S.read[l.id]?'已读完本节':'标为已读'),'btn small '+(S.read[l.id]?'':'primary'),l.id)}
function lesson(l){
 const i=LS.indexOf(l),prev=LS[i-1],next=LS[i+1],e=forEx(l),terms=TERMS.filter(t=>t.links.includes(l.id)),routes=connections.filter(r=>r[2].includes(l.id)),units=lItems(l);
 const key='l:'+l.id,tools=markBtn(key,true)+noteBtn(key)+ib('print','Printer','打印本节');
 const sectionNav=(d,heading,inner,cls='')=>`<section class="card reader learnblock ${cls}" id="${d}">${heading?`<h2>${heading}</h2>`:''}${inner}</section>`;
 const jump=(id,ic,t)=>jumpBtn(l,id,ic,t,'learnJump lCount');
 return `<div class="learning ch${l.ch}"><header class="lesson-head">
 <div class="spread"><div class="eyetag">${A('chapter/'+l.ch,chap(l.ch)+(l.ch?' · '+CH[l.ch].name:''))}<span>/</span> ${sec(l)}</div><div class="inline lesson-tools">${tools}</div></div>
 <h1>${l.title}</h1>
 <div class="lessonCounts">${jump('begin','Lightbulb','起步题')+jump('u0','BookOpen',l.units.length+' 个知识点')+jump('x0','PencilLine',l.examples.length+' 道例题')+jump('test','ListChecks',l.tests.length+' 道自测')+(e.length?jump('related','ScrollText',e.length+' 组配套题'):'')+jump('model','FlaskConical','互动实验')+A('recall/'+l.id,I('PanelsTopLeft',15)+'闭卷回忆','learnJump on')}</div></header>
 <div class="twocol"><article class="lessonbody">
 ${sectionNav('begin','',firstLesson(l),'fp-begin')}
 ${sectionNav('intro','',`<div class="spread"><h2>${I('Route')}本节学习路线</h2>${B('hideEg',I(S.hide?'Eye':'EyeOff',15)+(S.hide?'显示例解':'先隐藏例解'),'inline hide-examples')}</div>
 <ul class="objectives">${l.units.map((u,i)=>`<li>${I('Check',15)}${B('jump',esc(u.title),'intro-unit','u'+i)}</li>`).join('')}</ul>
 <h3 class="lessonAsk">${l.ask}</h3>${P(l.lead)}
 ${terms.length?details(I('BookMarked',16)+'本节符号与先修知识 · '+terms.length,terms.map(termRow).join('')):''}
 ${details(I('Network',16)+'这节与前后内容怎么连起来',routes.map(([t,s,ids])=>`<h4>${t}</h4>${P(s)}<div class="trail">${ids.filter(x=>x!==l.id).map(x=>lt(x)).join('')}</div>`).join('')+(!routes.length?P(CH[l.ch].guide):'')+`<div class="trail">${[prev,next].filter(Boolean).map(v=>lt(v.id)).join('')}</div>`)}`,'lesson-lead')}
 ${units.map(([id,v],k)=>{
 const isExample=!!v.steps,number=isExample?k-l.units.length+1:k+1,pk=l.id+'/'+id;
 return sectionNav(id,'',`<div class="spread">${badge(I(isExample?'PencilLine':'BookOpen',15)+(isExample?'例题 ':'知识点 ')+sec(l)+'.'+number)}${markBtn('p:'+pk)}</div><h2>${v.title}</h2>
 ${isExample?P(v.q)+details(I('Eye',16)+'分步解答',steps(v.steps),!S.hide,'worked-steps'):pointCheck(l,id,v)}
 <footer class="partfoot">${partFlag(pk)}${B('copy',I('Link',15)+'复制定位链接','inline copylink','lesson/'+pk)}</footer>`,isExample?'worked-example':'point')
 }).join('')}
 ${sectionNav('model',I('FlaskConical')+'互动实验',labWidget(l.lab,l.id))}
 ${sectionNav('method',I('SquareFunction')+'方法与易错点',`<div class="mathband">${tex(l.formula,true)}</div>${P(l.method)}${call(M(l.risk),'caution')}<div class="actions">${A('formula/'+l.ch,'本章公式','textlink')+A('scope/'+l.ch,'考点清单','textlink')+A('recall/'+l.id,'闭卷回忆','textlink')}</div>`)}
 ${sectionNav('test',I('ListChecks')+'随堂自测',`<div id="inlineTests">${inlineTests(l)}</div>`)}
 ${sectionNav('related',I('LibraryBig')+'相关题目与资料',`${e.length?'<div class="card grouped">'+e.map(exRow).join('')+'</div>':''}<div class="actions">${sourceRefs(l)+(l.ch?A('exam/ch'+l.ch,'本章作业','ref'):'')}</div>`)}
 <div class="card nextcard"><div class="spread"><h3>现在能独立回答了吗？</h3>${readButton(l)}</div>${P(l.ask)}<div class="actions">${noteBtn(key)+A('quiz/l'+l.id,'重做本节自测','btn small')+(next?A('lesson/'+next.id,'下一节 '+I('ArrowRight',16),'btn primary small'):A('case','综合设计','btn primary small'))}</div></div>
 <nav class="lessonprevnext">${prev?A('lesson/'+prev.id,'<small>上一节</small>'+prev.title):'<span></span>'}${next?A('lesson/'+next.id,'<small>下一节</small>'+next.title):''}</nav>
 </article>
 <aside class="card pin readpin"><div class="spread pinhead"><h3>本节目录</h3><small id="masterTotal">已掌握 ${units.filter(([id])=>S.master[l.id+'/'+id]).length} / ${units.length}</small></div><div class="lesson-index">${lessonsNav(l)}</div><div class="pin-foot">${A('chapter/'+l.ch,I('ArrowLeft',15)+'本章目录','textlink')}${readButton(l)}</div></aside></div>
 ${B('contents',I('List',17)+'本节目录','btn small mobile-contents')}</div>`
}
function watchReader(l){
 const blocks=$$('.learnblock');
 const select=()=>{
  const id=blocks.filter(b=>b.getBoundingClientRect().top<(innerWidth>675?160:122)).at(-1)?.id||'begin';
  if($('.lesson-index .on')?.dataset.v!==id){
   $$('.lesson-index button').forEach(b=>b.classList.toggle('on',id===b.dataset.v));
   const active=$('.lesson-index .on'),parent=$('.lesson-index');
   if(active&&parent.clientHeight){const r=active.getBoundingClientRect(),p=parent.getBoundingClientRect();if(r.top<p.top||r.bottom>p.bottom)parent.scrollTop+=r.top-p.top-p.height*.4}
  }
  if(S.anchor!==id||S.last!==l.id){S.last=l.id;S.anchor=id;save()}
 };
 let pending=false;
 stickySpy=()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;if(route==='lesson'&&ls(args[0])===l)select()})}};
 addEventListener('scroll',stickySpy,{passive:true});select()
}

function pointCheck(l,id,u){
 return `<div class="point-copy" id="copy-${id}">${body(u.body)+diagramFor(l,id)}</div>
 <div class="try-point"><div class="spread"><b>${I('Brain',16)}试着回答</b>${B('coverPoint',I('EyeOff',15)+'遮住讲解','inline',id,`aria-controls="copy-${id}" aria-expanded="true"`)}</div>${P(u.ask)}</div>`
}
function coverPoint(b,id){
 let pane=document.getElementById('copy-'+id);if(!pane)return;
 const hide=pane.classList.toggle('covered');
 b.setAttribute('aria-expanded',String(!hide));
 b.innerHTML=hide?I('Eye',15)+'展开核对':I('EyeOff',15)+'遮住讲解';
 if(!hide){fitMath(pane);loadVisibleSources(pane)}
 jumpTo(id)
}


// lab
const LABS=Object.create(null),LABCOL=['var(--blue)','var(--orange)','var(--green)','var(--indigo)'];
const labdef=(id,title,prompt,params,calc)=>{LABS[id]={id,title,prompt,params:params.map(([t,u,a,b,s,v])=>({t,u,a,b,s,v})),calc,lessons:LS.filter(l=>l.lab===id)}};
const plot=(x,y,lines,metrics,msg,opt={})=>({x,y,lines,metrics,msg,...opt});
const par=(a,b)=>a*b/(a+b),pi=Math.PI,twopi=2*Math.PI,db=a=>20*Math.log10(Math.max(1e-15,Math.abs(a))),sine=t=>Math.sin(twopi*t),sq=n=>n*n,rad=a=>a*pi/180,angle=x=>180/pi*Math.atan(x);
function fmt(x,k=4){
 if(typeof x!=='number')return String(x);
 if(!Number.isFinite(x))return x===Infinity?'∞':x===-Infinity?'−∞':'—';
 if(Math.abs(x)<1e-13)return '0';
 return ((Math.abs(x)>=1e5||Math.abs(x)<.0001)?x.toExponential(k-1).replace(/(\.\d*?)0+e/,'$1e').replace('.e','e').replace('e+','e'):(+x.toPrecision(k)).toString()).replace('-','−')
}
const axisVal=x=>fmt(x,3);
let labChart=null,labFocus=null;
function labWidget(id,lid=''){
 const c=LABS[id];
 if(!c)return '';
 return `<div class="iclab" id="labRoot" data-model="${id}" data-lesson="${lid}">
 <div class="spread labhead"><h3>${c.title}</h3><div class="inline">${lid?A('lab/'+id,I('Maximize2',16),'iconbtn','aria-label="打开独立实验页" title="打开独立实验页"'):markBtn('b:'+id)}${ib('labReset','RotateCcw','恢复默认参数',id)}</div></div>
 ${P(c.prompt)}
 <div class="labgraph"><div id="labLegend"></div><div id="labSvg"></div><div id="probeData"></div></div>
 <div class="labsliders">${c.params.map(({t,u,a,b,s,v},i)=>{
   const val=S.labs[id]?.[i]??v;
   return `<div><div class="spread"><label for="lp${i}">${t}</label><output id="lv${i}" for="lp${i}">${fmt(val)} ${u}</output></div><input type="range" data-lab-input id="lp${i}" min="${a}" max="${b}" step="${s}" value="${clamp(val,a,b)}"></div>`
  }).join('')}</div>
 <div id="labMetrics" class="exp-eval"></div><div id="labInfo"></div>
 <div class="actions labend">${B('snapLab',I('NotebookPen',16)+'记录这组参数','btn small',id)}${B('labReset',I('RotateCcw',15)+'重置','btn small',id)}${S.notes['b:'+id]?noteBtn('b:'+id):''}</div></div>`
}
function labPage(k){
 const c=LABS[k];
 if(c){
  const idx=Object.keys(LABS).indexOf(k),next=Object.values(LABS)[(idx+1)%Object.keys(LABS).length],ch=c.lessons[0].ch;
  return heads(c.title,'拖动参数观察变化。在曲线上移动指针或触摸读数，键盘可用左右方向键。',A('lab/'+ch,'同章实验','btn small')+A('lab/'+next.id,'下一项 '+I('ArrowRight',15),'btn small'),chap(ch)+' · 实验 '+Z(idx+1))+
  `<div class="twocol labdetail ch${ch}"><div class="card reader">${labWidget(k)}<h3 style="margin-top:22px">对照公式</h3>${c.lessons[0].formula?'<div class="mathband">'+tex(c.lessons[0].formula,true)+'</div>':''}</div>
  <aside class="rightcol"><div class="card rail"><h3>${I('BookOpen')}关联小节</h3>${c.lessons.map(l=>lt(l.id)).join('')}</div>
  <div class="card rail"><h3>${I('Lightbulb')}做一次对照</h3><p>先写下预测，记录默认值。只改变一项参数，把结果追加到同一份实验笔记，再用本节公式解释差异。</p>${noteBtn('b:'+k)}<p>这些图使用题设下的解析模型，用于检查量纲、趋势和近似条件。课程中的四项仿真实验另有要求。</p>${A('experiments','课程实验要求','textlink')}</div></aside></div>`
 }
 const list=CH.filter(x=>k==null||+k===x.id);
 return heads('互动实验',`${Object.keys(LABS).length} 个可调模型。先预测曲线的走向，再改变一个参数，观察工作点、波形和计算结果。`,A('experiments',I('ClipboardList',17)+'四项课程实验','btn'))+ctabs('lab',k)+
 list.map(ch=>section(chTitle(ch),A('chapter/'+ch.id,'本章目录 '+I('ArrowRight',15),'textlink'))+`<div class="labcards ch${ch.id}">${unique(by(ch.id).map(l=>l.lab)).map(id=>LABS[id]).filter(Boolean).map(c=>{
   const p=c.calc(...c.params.map(v=>v.v));
   return A('lab/'+c.id,`<div class="labmini">${drawChart(p,true)}</div><div class="labcardbody"><small>${c.lessons.map(sec).join(' / ')}${S.labs[c.id]?' · 已调整':''}</small><h3>${c.title}</h3><p>${c.lessons[0].ask}</p></div>`,'card labcard')
 }).join('')}</div>`).join('')
}
function drawChart(p,mini=false){
 if(p.nyquist)return drawNyquist(p,mini);
 const [xmin,xmax,xt,xpoint=xmin+(xmax-xmin)*.5]=p.x;
 const log=!!p.log,ratio=x=>log?Math.log(x/xmin)/Math.log(xmax/xmin):(x-xmin)/(xmax-xmin),value=r=>log?xmin*Math.pow(xmax/xmin,r):xmin+(xmax-xmin)*r;
 const n=mini?72:(p.samples||320);
 const data=p.lines.map(([t,f])=>Array.from({length:n+1},(_,j)=>f(value(j/n))));
 const finite=data.flat().filter(Number.isFinite);
 let lo=Math.min(...finite,0),hi=Math.max(...finite,0);
 if(p.tight){lo=Math.min(...finite);hi=Math.max(...finite)}
 if(hi-lo<1e-12){hi+=1;lo-=1}
 const gap=.09*(hi-lo);
 const min=p.min??(lo>=0&&!p.tight?0:lo-gap),max=p.max??(hi<=0&&!p.tight?0:hi+gap),w=mini?312:676,h=mini?116:334,
 a=mini?14:79,b=mini?w-15:w-41,top=mini?12:40,bot=mini?h-14:h-69,
 X=r=>a+(b-a)*r,Y=y=>bot-(bot-top)*(clamp(y,min,max)-min)/(max-min);
 const gx=mini?8:5,gy=4;
 let s=`<svg class="plot-svg" viewBox="0 0 ${w} ${h}" ${mini?'aria-hidden="true"':'aria-label="'+esc(xt+' 与 '+p.y+' 的关系，可用左右键读数')+'" tabindex="0" role="slider" aria-valuemin="'+xmin+'" aria-valuemax="'+xmax+'"'}>`;
 s+=stroke(seq(gx+1,i=>'M'+X(i/gx)+' '+top+'V'+bot)+seq(gy+1,i=>'M'+a+' '+Y(min+(max-min)*i/gy)+'H'+b),'var(--graph)',mini?.8:1);
 if(max>=0&&min<=0)s+=stroke('M'+a+' '+Y(0)+'H'+b,'var(--soft)',mini?.8:1.2);
 if(xmin<=0&&xmax>=0&&!p.parametric)s+=stroke('M'+X(ratio(0))+' '+top+'V'+bot,'var(--soft)',1.1);
 if(!mini){
  s+=label(a,23,esc(p.y),17,'start','var(--text)')+label(b,h-11,esc(xt+(log?' · 对数':'')),17,'end','var(--text)');
  s+=seq(gx+1,i=>label(X(i/gx),bot+25,axisVal(value(i/gx)),16,'middle','var(--muted)'))+
     seq(gy+1,i=>{const y=min+(max-min)*i/gy;return label(a-12,Y(y)+5,axisVal(y),16,'end','var(--muted)')});
 }
 p.lines.forEach(([name,f],j)=>{
   const d=pathFn(n,r=>X(r),r=>Y(data[j][Math.round(n*r)]));
   s+=stroke(d,LABCOL[j],mini?2.5:3.25,j===1?'stroke-dasharray="8 5"':j===2?'stroke-dasharray="3 6"':'')
 });
 if(!mini){
  labChart={p,xmin,xmax,xpoint,value,ratio,n,a,b,top,bot,X,Y,min,max};
  s+='<g id="labPointer" pointer-events="none"></g>'
 }
 return s+'</svg>'
}
function readChart(r){
 if(!labChart||!$('#labPointer'))return;
 r=clamp(r,0,1);labFocus=r;
 const {p,X,Y,value,top,bot,min,max}=labChart;
 const x=X(r),v=value(r),vals=p.lines.map(([t,f])=>[t,f(v)]);
 $('#labPointer').innerHTML=p.nyquist?dot(X(vals[0][1]),Y(vals[1][1]),9,'var(--card)')+dot(X(vals[0][1]),Y(vals[1][1]),6,LABCOL[0]):stroke('M'+x+' '+top+'V'+bot,'var(--soft)',1.7,'stroke-dasharray="5 4"')+vals.map(([t,y],j)=>y<min||y>max?'':dot(x,Y(y),7,'var(--card)')+dot(x,Y(y),4.7,LABCOL[j])).join('');
 const el=$('#probeData');
 el.innerHTML=`<span>${esc(p.x[2])} <b>${fmt(v)}</b></span>`+vals.map(([t,y],j)=>`<span style="color:${LABCOL[j]}">${esc(t)} <b>${fmt(y)}</b></span>`).join('');
 const svg=$('#labSvg svg');svg.setAttribute('aria-valuenow',String(v));svg.setAttribute('aria-valuetext',el.textContent)
}
function updateLab(saveIt){
 const k=$('#labRoot')?.dataset.model,c=LABS[k];if(!c)return;
 const values=$$('[data-lab-input]').map((el,i)=>{
  const val=+el.value,u=c.params[i].u;
  $('#lv'+i).textContent=fmt(val,6)+(u?' '+u:'');el.setAttribute('aria-valuetext',$('#lv'+i).textContent);return val
 });
 const p=c.calc(...values);
 if(saveIt){S.labs[k]=values;save()}
 $('#labLegend').innerHTML=(p.nyquist?[['正频支路'],['负频支路'],['临界点 −1']]:p.lines).map(([t],i)=>`<span><i style="color:${LABCOL[i]}"></i>${esc(t)}</span>`).join('');
 $('#labMetrics').innerHTML=p.metrics.map(([t,v,u=''])=>`<div><small>${esc(t)}</small><strong>${esc(fmt(v))}<em>${esc(u)}</em></strong></div>`).join('');
 $('#labInfo').innerHTML=call(M(p.msg));
 $('#labSvg').innerHTML=drawChart(p);
 readChart(labChart.ratio(labChart.xpoint));
 const svg=$('#labSvg svg');
 const read=e=>{const r=svg.getBoundingClientRect();const x=(e.clientX-r.left)*676/r.width;readChart(labChart.nearest?labChart.nearest(x,(e.clientY-r.top)*354/r.height):(x-labChart.a)/(labChart.b-labChart.a))};
 svg.onpointermove=e=>{if(e.pointerType==='mouse'||e.buttons)read(e)};svg.onpointerdown=read;
 svg.onkeydown=e=>{const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:1,ArrowDown:-1}[e.key];if(d){e.preventDefault();readChart(labFocus+d*(e.shiftKey?.1:.01))}else if(['Home','End'].includes(e.key)){e.preventDefault();readChart(e.key==='Home'?0:1)}};
 fitMath($('#labInfo'))
}
function mountLab(){updateLab(false)}
function labAction(a,v){
 const c=LABS[v];if(!c)return false;
 if(a==='labReset'){delete S.labs[v];save();c.params.forEach((p,i)=>$('#lp'+i).value=p.v);updateLab(false);toast('已恢复默认参数')}
 else if(a==='snapLab'){
  const key='b:'+v,values=$$('[data-lab-input]').map(i=>+i.value),p=c.calc(...values);
  const line=c.params.map(({t,u},i)=>t+' '+fmt(values[i])+u).join('，')+'\n'+p.metrics.map(([t,z,u])=>t+' '+fmt(z)+(u||'')).join('，');
  note(key);const el=$('#memo');el.value=(el.value?el.value+'\n\n':'')+c.title+' · '+new Date().toLocaleDateString('zh-CN')+'\n'+line+'\n我的观察　';el.scrollTop=el.scrollHeight;el.focus()
 }else return false;
 return true
}

// Positive and negative frequency traces, drawn on the complex plane at equal scales.
function drawNyquist(p,mini){
 const [xmin,xmax,xt,xpoint]=p.x,fx=p.lines[0][1],fy=p.lines[1][1],w=mini?312:676,h=mini?116:354;
 const limit=Math.max(1.25,Math.ceil(-fy(xmin)*4+.5)/4),min=-limit,max=limit,top=mini?5:36,bot=h-(mini?5:48),scale=(bot-top)/(2*limit);
 const center=Math.min(-.76,fx(xmin)/2),X=x=>w/2+(x-center)*scale,Y=y=>(top+bot)/2-y*scale;
 const a=mini?18:74,b=w-(mini?18:40),ratio=x=>(x-xmin)/(xmax-xmin),value=r=>xmin+r*(xmax-xmin),n=mini?130:580;
 const id=mini?'nyqThumb':'nyqGraph',ticks=mini?1:.5;
 let s=`<svg class="plot-svg" viewBox="0 0 ${w} ${h}" ${mini?'aria-hidden="true"':'tabindex="0" role="slider" aria-label="奈奎斯特复平面图。左右键改变正频标记" aria-valuemin="'+xmin+'" aria-valuemax="'+xmax+'"'}><defs><clipPath id="${id}"><rect x="${a}" y="${top}" width="${b-a}" height="${bot-top}"/></clipPath></defs>`;
 for(let i=-14;i<=9;i++){
  const t=ticks*i,x=X(t),y=Y(t),c=i?'var(--graph)':'var(--soft)';
  if(x>=a&&x<=b)s+=stroke('M'+x+' '+top+'V'+bot,c,i?1:1.4)+(mini?'':label(x,bot+22,axisVal(t),15,'middle','var(--muted)'));
  if(y>=top&&y<=bot)s+=stroke('M'+a+' '+y+'H'+b,c,i?1:1.4)+(mini?'':label(a-11,y+5,axisVal(t),15,'end','var(--muted)'));
 }
 if(!mini)s+=label(a,23,'Im T',17,'start','var(--text)')+label(b,h-6,'Re T',17,'end','var(--text)');
 s+='<g clip-path="url(#'+id+')">';
 const f=r=>1.4*Math.pow(60,r);
 for(const sign of [-1,1]){
  const c=LABCOL[sign>0?0:1];
  s+=stroke(pathFn(n,r=>X(fx(f(r))),r=>Y(sign*fy(f(r)))),c,mini?2:3,sign<0?'stroke-dasharray="7 5"':'');
  if(!mini){
   const u=3.02,x=X(fx(u)),y=Y(sign*fy(u)),angle=Math.atan2(-sign*(fy(u+.01)-fy(u)),fx(u+.01)-fx(u))*180/pi;
   s+=`<path transform="translate(${x} ${y}) rotate(${angle})" d="M10 0L-7 -6 -4 0 -7 6Z" fill="${c}"/>`
  }
 }
 const x1=X(-1),y0=Y(0),r=mini?3:6;
 s+='</g>'+stroke(`M${x1-r} ${y0-r}l${2*r} ${2*r}m0 -${2*r}l-${2*r} ${2*r}`,LABCOL[2],mini?2:3);
 if(!mini){
  s+=label(x1,y0-15,'−1',16,'middle',LABCOL[2])+'<g id="labPointer" pointer-events="none"></g>';
  labChart={p,xmin,xmax,xpoint,value,ratio,n,a,b,top,bot,X,Y,min,max,nearest:(x,y)=>{
   let err=Infinity,d=0;
   for(let i=0;i<=300;i++){const v=value(i/300),e=sq(X(fx(v))-x)+sq(Y(fy(v))-y);if(e<err){err=e;d=i/300}}
   return d
  }}
 }
 return s+'</svg>'
}


// models
labdef('system','信号增益与削顶','把输入信号逐步调大。哪一刻放大器给出的波形开始碰到 ADC 的可用范围？假设对称摆幅为 ±1 V。',[['输入峰值','mV',1,40,1,12],['电压增益','倍',1,120,1,50],['直流偏差','V',-.6,.6,.05,.1]],(a,g,o)=>{
 const u=t=>o+a*g*sine(t)/1000,m=1-Math.abs(o),v=a*g/1000;
 return plot([0,2,'时间 / 周期',.25],'输入 ADC 的电压 / V',[['实际输出',t=>clamp(u(t),-1,1)],['理想输出',u]],[['理想交流峰值',v,'V'],['允许增益',1000*m/a,'倍'],['剩余裕量',m-v,'V']],v>m?'直流偏差占用了一侧的摆幅。降低增益或调整参考电平可以避免削顶。':'输出在量程内。直流偏差越小，对称信号可用的余量越大。')
});
labdef('bias','静态值与交流增量','直流电压决定波形中心。独立调整直流值和正弦幅度，观察峰值与峰峰值。',[['偏置','V',0,3,.1,1.5],['交流峰值','mV',10,800,10,150]],(o,a)=>plot([0,2,'时间 / 周期',.25],'节点电压 / V',[['总电压',t=>o+a*sine(t)/1000],['工作点',()=>o]],[['最大值',o+a/1000,'V'],['最小值',o-a/1000,'V'],['峰峰值',2*a,'mV']],'移走直流偏置后，峰峰值不变。若节点只能在 0 到 3.3 V 之间摆动，还要检查最高和最低电压。',{tight:true}));
labdef('load','两端口的加载损失','设开路电压增益为 100 倍，负载为 10 kΩ。调节源电阻、输入电阻和输出电阻，观察从信号源到负载损失了多少增益。',[['源电阻','kΩ',.1,20,.1,5],['输入电阻','kΩ',.5,50,.5,10],['输出电阻','kΩ',.1,30,.1,5]],(s,i,o)=>{
 const a=i/(s+i),b=10/(10+o);
 return plot([.1,100,'负载 / kΩ',10],'带载增益 / 倍',[['源到负载',x=>100*a*x/(x+o)],['输入端到负载',x=>100*x/(x+o)]],[['输入分压',100*a,'%'],['输出分压',100*b,'%'],['实际增益',100*a*b,'倍']],'曲线右端接近开路。若输入端已经损失一半电压，单独增大负载也不能把总增益恢复到 100。',{log:true})
});
labdef('rc','RC 低通的幅相变化','正弦源串联电阻，电容接地，从电容两端取样。试着提高频率，找出幅值约为输入 70.7% 的位置。',[['电阻','kΩ',1,20,.5,5],['电容','nF',1,20,.5,5],['频率','kHz',.2,50,.2,6.4]],(r,c,f)=>{
 const fc=1000/(twopi*r*c),z=f/fc,h=1/Math.hypot(1,z);
 return plot([0,2,'时间 / 周期',.25],'归一化电压',[['电容输出',t=>h*Math.sin(twopi*t-Math.atan(z))],['正弦输入',sine]],[['截止频率',fc,'kHz'],['幅值比',h],['相移',-angle(z),'°']],'横轴按输入周期归一化。当频率等于截止频率，波形滞后八分之一个周期。')
});
labdef('bjt','指数特性与切线','固定温度，改变偏置电流，再用扰动幅度选择读数点。看清切线在哪个范围内贴近真实曲线。',[['静态电流','mA',.1,3,.1,1],['基射扰动','mV',-40,40,1,8],['热电压','mV',22,35,.5,26]],(i,v,t)=>{
 const exact=x=>i*Math.exp(x/t),linear=x=>i*(1+x/t);
 return plot([-40,40,'基射扰动 / mV',v],'集电极电流 / mA',[['指数模型',exact],['小信号切线',linear]],[['跨导',1000*i/t,'mS'],['精确增量',1000*(exact(v)-i),'μA'],['线性增量',1000*i*v/t,'μA']],Math.abs(v)>.4*t?'扰动已与热电压同量级。负向延伸的切线甚至会给出负电流，超出了线性模型范围。':'切线斜率取决于静态点。先比较电流增量，再比较总量，能更清楚地看出近似误差。')
});
labdef('hybrid','耗尽电容和扩散电容','假设基射耗尽电容为 2 pF，室温热电压为 26 mV。改变电流和正向渡越时间，观察输入电容中的主导成分。',[['偏置电流','mA',.05,3,.05,.5],['渡越时间','ns',.1,2,.05,.4],['集电结反偏','V',0,10,.2,2]],(i,t,v)=>{
 const c=x=>1000*x*t/26;
 return plot([0,3,'集电极电流 / mA',i],'输入电容 / pF',[['总输入电容',x=>2+c(x)],['扩散项',c],['耗尽项',()=>2]],[['扩散项',c(i),'pF'],['基射总电容',c(i)+2,'pF'],['集电结电容',1/Math.sqrt(1+v/.7),'pF']],'集电结另取零偏 1 pF、内建电势 0.7 V、突变结。它接在基极和集电极之间，改变反偏只影响第三个读数。')
});
labdef('ft','偏置电流与特征频率','固定耗尽电容总量，提高集电极电流。为什么特征频率的增幅越来越小？',[['集电极电流','mA',.01,3,.01,.5],['渡越时间','ns',.1,2,.05,.5],['固定电容','pF',.5,10,.5,3]],(i,t,c)=>{
 const f=x=>1000*x/(twopi*(x*t+c*.026)),lim=1000/(twopi*t);
 return plot([.01,5,'集电极电流 / mA',i],'特征频率 / MHz',[['一阶近似',f],['渐近上限',()=>lim]],[['特征频率',f(i),'MHz'],['理论上限',lim,'MHz'],['达到上限',100*f(i)/lim,'%']],'热电压取 26 mV。高电流下扩散电容随跨导一起变大。这里固定渡越时间，未计入高注入导致的速度下降。',{log:true})
});
labdef('mos','MOS 的线性区与饱和区','固定过驱动，扫描漏源电压。把读数点从膝点左侧移动到右侧，判断输出电导怎样变化。',[['过驱动','V',.1,2,.05,.8],['漏源电压','V',0,3,.05,1.2],['工艺与尺寸系数','mA/V²',.5,5,.25,2]],(v,d,k)=>{
 const f=x=>x<v?k*(v*x-x*x/2):k*v*v/2;
 return plot([0,3,'漏源电压 / V',d],'漏极电流 / mA',[['漏极电流',f],['饱和值',()=>k*v*v/2]],[['工作区',d<v?'三极区':d===v?'边界':'饱和区'],['漏极电流',f(d),'mA'],['增量跨导',k*Math.min(d,v),'mS']],'此处使用理想长沟道平方律，忽略沟道长度调制。膝点随过驱动向右移动，增大电流也可能消耗更多摆幅。')
});
labdef('body','源衬偏置与体效应','取零体偏阈值 0.5 V、两倍费米势 0.6 V，尺寸与工艺系数为 1 mA/V²。保持栅源电压，逐步加深源衬反偏。',[['源衬反偏','V',0,4,.05,.8],['栅源电压','V',.6,2,.05,1.2],['体效应系数','√V',.1,.8,.05,.45]],(s,g,b)=>{
 const t=x=>.5+b*(Math.sqrt(.6+x)-Math.sqrt(.6)),f=x=>500*sq(Math.max(0,g-t(x))),gm=1000*Math.max(0,g-t(s));
 return plot([0,4,'源衬反偏 / V',s],'饱和漏流 / μA',[['含体效应',f],['固定阈值',()=>f(0)]],[['阈值',t(s),'V'],['漏流',f(s),'μA'],['体跨导',gm*b/(2*Math.sqrt(.6+s)),'μS']],gm?'源衬反偏增大时，阈值升高。体跨导取正幅值，控制电压采用体对源。':'过驱动不再为正，强反型模型将电流置零。实际器件仍有亚阈值电流。')
});
labdef('mosft','加宽晶体管的代价','保持电流和沟道长不变。设长 1 μm、单位面积栅电容 2 fF/μm²、两侧重叠合计 0.4 fF/μm，工艺跨导系数 100 μA/V²。',[['栅宽','μm',2,100,1,20],['偏置电流','μA',10,200,5,50],['额外负载','fF',0,100,1,20]],(w,i,l)=>{
 const gm=x=>Math.sqrt(2*100*x*i),c=x=>(4/3+.4)*x,f=(x,a)=>gm(x)/(twopi*(c(x)+a));
 return plot([2,100,'栅宽 / μm',w],'跨导与电容之比 / 2π · GHz',[['计入负载',x=>f(x,l)],['本征近似',x=>f(x,0)]],[['跨导',gm(w),'μS'],['栅总电容',c(w),'fF'],['计入负载',f(w,l),'GHz']],'固定电流下，宽度增大时跨导按平方根增长，电容近似按宽度增长。带负载的比值是速度估计量，不能直接视为整级带宽。')
});
labdef('eff','每单位电流能换来多少跨导','用反型程度连续变化的近似关系，观察弱反型的效率上限。横轴是电流与参考电流之比。',[['归一化电流','',.01,20,.01,1],['亚阈值因子','',1,2,.05,1.4],['热电压','mV',22,35,.5,26]],(i,n,t)=>{
 const a=1000/(n*t),f=x=>a*(1-Math.exp(-Math.sqrt(x)))/Math.sqrt(x);
 return plot([.001,100,'归一化电流',i],'跨导效率 / V⁻¹',[['连续近似',f],['弱反型极限',()=>a]],[['效率',f(i),'V⁻¹'],['效率上限',a,'V⁻¹'],['上限占比',100*f(i)/a,'%']],R`采用饱和区正向电流归一化模型 $g_m/I_D=(1-e^{-\sqrt i})/(nV_T\sqrt i)$。弱反型时效率高，绝对跨导还取决于可用电流。`,{log:true})
});
labdef('process','扩散深度的时间尺度','同一边界条件下比较深度与时间。把时间从 20 min 增大到 80 min，检查扩散深度是否翻倍。',[['处理时间','min',1,120,1,30],['扩散系数','μm²/min',.001,.1,.001,.02]],(t,d)=>{
 const f=x=>Math.sqrt(d*x);
 return plot([0,120,'时间 / min',t],'特征长度 / μm',[['扩散尺度',f],['参考工艺',x=>Math.sqrt(.02*x)]],[['特征长度',f(t),'μm'],['双倍时间',f(2*t),'μm'],['双倍深度需时',4*t,'min']],R`这里画的是 $\sqrt{Dt}$。冶金结的实际深度还需指定表面浓度、背景浓度与边界条件。`)
});
labdef('sheet','数方块与并联分流','保持材料厚度不变。比较单条电阻和两条相同电阻并联的阻值，再看加宽的作用。',[['长度','μm',1,100,1,40],['宽度','μm',1,20,1,4],['方阻','Ω/□',5,200,5,50]],(l,w,r)=>{
 const f=x=>r*x/w;
 return plot([0,100,'电流路径长度 / μm',l],'电阻 / Ω',[['单条',f],['双条并联',x=>f(x)/2]],[['方数',l/w],['单条电阻',f(l),'Ω'],['单条面积',l*w,'μm²']],'在相同材料内，电阻由长宽比决定。图中忽略端点、接触、拐角和横向电流拥挤。')
});
labdef('junc','面积与侧壁的结电容','底面电容密度 1 fF/μm²，侧壁密度 0.25 fF/μm。把一个正方形结划为多个不共享边缘的小正方形，保持总面积。',[['总面积','μm²',10,500,10,100],['独立块数','块',1,16,1,4],['反偏','V',0,10,.1,2]],(a,n,v)=>{
 const c=(x,k)=>(a+Math.sqrt(a*k))/Math.sqrt(1+x/.7);
 return plot([0,10,'反偏 / V',v],'耗尽电容 / fF',[['分块后',x=>c(x,n)],['整块',x=>c(x,1)]],[['总周长',4*Math.sqrt(a*n),'μm'],['总电容',c(v,n),'fF'],['分块增幅',(c(v,n)/c(v,1)-1)*100,'%']],'底面和侧壁均按突变结、内建电势 0.7 V 近似。分块时周长按块数的平方根增大，反偏越高耗尽层越宽。')
});
labdef('oxide','氧化层厚度与栅电容','设栅宽 10 μm，忽略漏端夹断引起的长度变化。改变氧化层厚度和横向扩散，比较总栅面积电容与饱和区沟道的栅源电容。',[['氧化层厚度','nm',2,50,.5,10],['画出长度','μm',1,5,.1,2],['单侧横向扩散','μm',0,.4,.01,.1]],(t,l,d)=>{
 const le=l-2*d,c=x=>34.53*10*le/x;
 return plot([2,50,'氧化层厚度 / nm',t],'电容 / fF',[['有效栅面积电容',c],['饱和沟道栅源项',x=>2*c(x)/3]],[['有效长度',le,'μm'],['单位面积',34.53/t,'fF/μm²'],['沟道栅源项',2*c(t)/3,'fF']],'二氧化硅相对介电常数取 3.9。饱和区反型电荷沿沟道分布不均，栅源沟道项约占三分之二。实际还要加重叠电容。')
});
labdef('wire','长互连的延迟','在理想驱动下，均匀导线末端接固定负载。看随长度增加，哪一项最先成为主要延迟。',[['长度','mm',.1,10,.1,4],['单位长度电阻','Ω/mm',10,200,5,50],['末端电容','pF',0,2,.05,.5]],(l,r,c)=>{
 const self=x=>.1*r*x*x,load=x=>r*x*c;
 return plot([0,10,'长度 / mm',l],'一阶矩 / ps',[['合计',x=>self(x)+load(x)],['线本身',self],['末端负载',load]],[['线电阻',l*r,'Ω'],['线电容',.2*l,'pF'],['一阶矩',self(l)+load(l),'ps']],'每毫米电容取 0.2 pF。线本身贡献半个总 RC，末端电容要通过整条线充电。这里给出一阶矩，未将它等同于 50% 传播延迟。')
});
labdef('yield','一片还是两片','设每晶圆可用面积一千万平方密耳，晶圆成本 100 元，切割收益 90%，终测良率 80%。只比较单片和两颗等面积芯片的总价。',[['系统总面积','千 mil²',5,60,1,40],['特征面积','千 mil²',12,50,1,21],['单颗封装费','元',.1,3,.05,.6]],(a,s,p)=>{
 const f=x=>(100*x*Math.exp(x/s)/(10000*.9)+p)/.8;
 return plot([5,60,'系统总面积 / 千 mil²',a],'每套系统 / 元',[['单片',f],['拆成两片',x=>2*f(x/2)]],[['单片良率',100*Math.exp(-a/s),'%'],['单片成本',f(a),'元'],['双片总价',2*f(a/2),'元']],(f(a)<2*f(a/2)?'当前单片较便宜。':'当前拆片较便宜。')+'模型忽略晶圆边缘损失与新增互连面积，采用指数成品率。题给图表与实际毛片数时优先按图计算。')
});
labdef('thermal','结温预算与功耗降额','设最高结温为 150 ℃，结到壳热阻是 30 ℃/W。拖动环境温度和散热条件，寻找给定损耗的临界环境。',[['环境温度','℃',0,150,1,25],['壳到环境热阻','℃/W',5,80,1,20],['芯片损耗','W',.1,4,.1,2]],(a,r,p)=>{
 const f=x=>(150-x)/(30+r),j=a+p*(30+r);
 return plot([0,150,'环境温度 / ℃',a],'功率 / W',[['允许功耗',f],['实际损耗',()=>p]],[['最高允许损耗',f(a),'W'],['结温',j,'℃'],['结温余量',150-j,'℃']],j>150?'已超过结温限制。降低损耗或热阻，再检查两条线的交点。':`两条线在环境温度 ${fmt(150-p*(30+r))} ℃ 相交。再升温就需要降额。`)
});

labdef('ce','共射级负载线与工作点','电源为 5 V，发射极接地，取 0.2 V 作为饱和压降的简化下限。改变集电极电阻和偏置，观察可用的双向摆幅。',[['集电极电阻','kΩ',1,8,.25,3],['目标电流','mA',.05,2,.05,.8],['交流负载','kΩ',1,50,.5,10]],(r,i,l)=>{
 const v=Math.max(.2,5-i*r),q=(5-v)/r,R=par(r,l);
 return plot([0,5,'集射电压 / V',v],'集电极电流 / mA',[['直流负载线',x=>(5-x)/r],['交流负载线',x=>Math.max(0,q+(v-x)/R)]],[['静态电压',v,'V'],['线性增益',i*r>=4.8?'已饱和':-i*R/.026,''],['双向余量',Math.min(v-.2,q*R),'V']],i*r>=4.8?'目标电流与负载线不相容。图中将静态点近似限制在饱和边缘，此时放大区增益不能使用。':'负载通过电容耦合，改变交流斜率，直流点保持不变。向上摆幅在截止时由静态电流乘交流等效电阻决定。')
});
labdef('base','共栅的电流缓冲','固定栅电压，体端接源，漏电阻 4 kΩ。改变跨导和源内阻，比较低输入电阻下的两种电压增益。',[['跨导','mS',.5,10,.1,4],['源电阻','Ω',0,2500,10,800],['器件输出电阻','kΩ',10,200,5,100]],(g,s,r)=>{
 const ri=(r+4)/(1+g*r),a=(g+1/r)*par(r,4),f=x=>a*ri/(ri+x/1000);
 return plot([0,2500,'源电阻 / Ω',s],'同相增益 / 倍',[['源到输出',f],['端口到输出',()=>a]],[['输入电阻',ri*1e3,'Ω'],['端口增益',a,'倍'],['实际增益',f(s),'倍']],'栅极不取电流，源端信号电流主要到达负载。若用电压源驱动，低输入电阻会带来分压。')
});
labdef('follower','插入跟随器有用吗','考虑输入电阻很大的 MOS 源随器，忽略输出电导。比较直接带载和加入源随器后到达负载的电压。',[['源内阻','kΩ',.1,30,.1,10],['负载','kΩ',.1,30,.1,1],['跨导','mS',.2,10,.2,4]],(s,l,g)=>{
 const f=x=>g*x/(1+1.2*g*x),u=x=>x/(s+x);
 return plot([.1,100,'负载 / kΩ',l],'电压增益 / 倍',[['源随器',f],['直接连接',u]],[['直接驱动',u(l),'倍'],['经跟随器',f(l),'倍'],['输出电阻',1e3/(1.2*g),'Ω']],'假定体跨导为栅跨导的 20%。在负载足够轻时，直接连接损失很小，源随器自身的跟随误差就显得明显。',{log:true})
});
labdef('degen','负反馈压低跨导变化','固定负载为 5 kΩ，忽略输出电导与体效应。比较器件跨导变化与电压增益变化。',[['源极电阻','Ω',0,2000,10,900],['跨导','mS',.5,20,.5,10]],(r,g)=>{
 const f=x=>5*x/(1+x*r/1000);
 return plot([0,20,'器件跨导 / mS',g],'增益幅值 / 倍',[['有退化',f],['无退化',x=>5*x]],[['有效跨导',f(g)/5,'mS'],['电压增益',-f(g),'倍'],['相对灵敏度',1/(1+g*r/1000)]],'曲线越平，增益受器件差异的影响越小。加大退化电阻还会占用直流裕量。')
});
labdef('cascade','两级之间的分压','两级开路增益均为 −20，第二级输出电阻为 10 kΩ。第一级输入由理想源驱动，调节中间节点和末端负载。',[['一级输出电阻','kΩ',1,50,1,10],['二级输入电阻','kΩ',1,100,1,10],['外接负载','kΩ',1,100,1,30]],(o,i,l)=>{
 const a=x=>20*x/(x+o),b=20*l/(l+10);
 return plot([1,100,'二级输入电阻 / kΩ',i],'两级增益 / 倍',[['带载乘积',x=>a(x)*b],['开路乘积',()=>400]],[['一级带载',-a(i),'倍'],['二级带载',-b,'倍'],['总增益',a(i)*b,'倍']],'第一级的负载是第二级输入电阻。末级的负载是外部接入的电阻，让每一级只分压一次。')
});
labdef('cascode','叠接管提高输出电阻','两只 MOS 管的输出电阻相等。以叠接结构的输出电阻为基准，观察外部负载把它限制到什么程度。',[['单管输出电阻','kΩ',10,200,5,100],['上管跨导','mS',.2,5,.1,2],['外接负载','MΩ',.05,10,.05,1]],(r,g,l)=>{
 const f=x=>(2*x+g*x*x)/1000;
 return plot([10,200,'单管输出电阻 / kΩ',r],'输出电阻 / MΩ',[['叠接',f],['接负载后',x=>par(f(x),l)],['单管',x=>x/1000]],[['内部电阻',f(r),'MΩ'],['提升倍数',1000*f(r)/r,'倍'],['带载电阻',par(f(r),l),'MΩ']],'忽略体效应时，内部电阻含有上管跨导乘两个输出电阻的乘积。电流镜还要同时检查最小输出电压。')
});
labdef('pair','尾电流怎样换边','给匹配 BJT 对加差分电压。先找两条支路电流曲线的交点，再看电流达到九比一时的输入。',[['差模电压','mV',-150,150,1,30],['尾电流','mA',.1,2,.1,1],['热电压','mV',22,35,.5,26]],(v,i,t)=>{
 const f=x=>i/(1+Math.exp(-x/t));
 return plot([-150,150,'差模电压 / mV',v],'集电极电流 / mA',[['左支路',f],['右支路',x=>i-f(x)]],[['左侧电流',f(v),'mA'],['右侧电流',i-f(v),'mA'],['电流差',2*f(v)-i,'mA']],`忽略基流，两支始终相加为 ${fmt(i)} mA。使左侧占 90% 约需 ${fmt(t*Math.log(9))} mV。`)
});
labdef('diff','单端、双端与镜像相加','取两只匹配管，扫过差模输入。比较左侧电流、两侧之差和右端汇合的净电流，留意输出方向。',[['跨导','mS',.2,5,.1,2],['镜像传输比','倍',.5,1.2,.01,1],['差模电压','mV',-10,10,.5,4]],(g,k,v)=>{
 const f=x=>g*x/2;
 return plot([-10,10,'差模电压 / mV',v],'信号电流 / μA',[['镜像汇合',x=>(1+k)*f(x)],['左支增量',f],['右支增量',x=>-f(x)]],[['左侧电流',f(v),'μA'],['两侧之差',2*f(v),'μA'],['镜像净电流',(1+k)*f(v),'μA']],'采用小信号斜率，镜像比只用于交流增量。右侧向上供应的电流增大、向下吸收的电流减小，净效应相加。实际输出电压还取决于输出节点电阻。')
});
labdef('offset','共模、失调和微弱差模','将输入失调与共模泄漏都折算为等效差模电压。假设二者正方向相同，移动共模电压，观察哪一项可以用固定调零抵消。',[['共模电压','V',-5,5,.1,2],['共模抑制比','dB',40,120,2,80],['输入失调','μV',-500,500,10,100]],(v,c,o)=>{
 const f=x=>x*1e6/10**(c/20);
 return plot([-5,5,'共模电压 / V',v],'等效输入误差 / μV',[['合计误差',x=>f(x)+o],['共模泄漏',f],['固定失调',()=>o]],[['线性抑制比',10**(c/20)],['共模折算',f(v),'μV'],['合计误差',f(v)+o,'μV']],'提高 CMRR 会减小斜率。调零可以抵消某一共模工作点的误差，但共模变化仍然会引入增量。')
});

labdef('mirror','电流镜的输出特性','参考电流 100 μA，参考管漏压 0.8 V，过驱动 0.2 V。扫描输出漏压，观察饱和前后的差异。',[['输出与参考尺寸比','',.5,4,.25,2],['输出漏压','V',0,3,.05,1.5],['沟道调制系数','V⁻¹',0,.2,.01,.05]],(k,v,l)=>{
 const f=x=>100*k*(x<.2?1-sq(1-x/.2):1)*(1+l*x)/(1+l*.8);
 return plot([0,3,'输出电压 / V',v],'输出电流 / μA',[['器件模型',f],['理想参考倍数',()=>100*k]],[['输出电流',f(v),'μA'],['比例误差',f(v)/k-100,'%'],['工作区',v<.2?'三极区':'饱和区']],'低于过驱动时，输出管无法维持目标电流。两管漏压相同且都在饱和区时，一阶沟道调制的比例误差消失。')
});
labdef('beta','基流补偿前后','参考侧一只管，输出侧并联相同的单位管。观察辅助射随器能将复制误差降低多少。',[['电流增益','',10,300,5,100],['输出管数','只',1,8,1,1],['参考电流','μA',10,200,5,100]],(b,n,i)=>{
 const f=x=>100*(n+1)/(x+n+1),h=x=>f(x*(x+1));
 return plot([10,300,'电流增益 β',b],'相对损失 / %',[['直接连接',f],['辅助射随器',h]],[['直接损失',f(b),'%'],['补偿后损失',h(b),'%'],['补偿后输出',i*n*(1-h(b)/100),'μA']],'假设各管电流增益相同，忽略厄利效应。辅助管将主电流镜所需的基流再除以 β + 1。',{log:true})
});
labdef('active','有源负载的高增益区','固定偏置使输出静态电压为 1.5 V。两只管的输出电阻相等，比较电流源负载与二极管连接负载。',[['输入管跨导','mS',.2,5,.1,1],['单管输出电阻','kΩ',20,300,10,200],['输入扰动','mV',-20,20,.5,5]],(g,r,v)=>{
 const a=g*r/2,b=g/(1+2/r),f=x=>clamp(1.5-x*a/1000,.2,2.8);
 return plot([-20,20,'输入扰动 / mV',v],'输出电压 / V',[['固定偏置负载',f],['二极管负载',x=>1.5-b*x/1000]],[['中段增益',-a,'倍'],['二极管负载',-b,'倍'],['当前输出',f(v),'V']],'二极管负载跨导固定为 1 mS。两条曲线均在相同静态点附近线性化，第一条用 0.2 V 和 2.8 V 限幅示意余量，并非完整的器件直流扫描。')
});
labdef('widlar','微电流源与峰值源','两种结构只改变电阻所在支路。依次把电阻调到 13.8 kΩ 和 191 kΩ，比较给定输入下的输出与整条曲线的峰值。',[['电阻','kΩ',1,250,.1,13.8],['输入电流','μA',.01,20,.01,10],['热电压','mV',22,35,.5,26]],(r,i,t)=>{
 const peak=x=>x*Math.exp(-x*r/t),wid=x=>{let a=0,b=x;for(let j=0;j<55;j++){const m=(a+b)/2;if(m*r>t*Math.log(x/m))b=m;else a=m}return (a+b)/2};
 return plot([.01,30,'输入电流 / μA',i],'输出电流 / μA',[['峰值电流源',peak],['Widlar',wid]],[['峰值源当前值',peak(i)*1000,'nA'],['峰值上限',t/(Math.E*r)*1000,'nA'],['Widlar 输出',wid(i),'μA']],`峰值源在输入 ${fmt(t/r)} μA 时达到极大值。Widlar 支路由输出自身造成压降，用对数方程数值求根。`,{log:true})
});
labdef('start','自偏置的两个交点','观察简化 MOS 恒跨导偏置。令镜像两支等流，比较电阻压降和两管过驱动之差。',[['尺寸倍数','倍',2,10,1,4],['电阻','kΩ',1,10,.25,4],['第一管系数','mA/V²',.2,4,.1,1]],(k,r,g)=>{
 const i=2*sq(1-1/Math.sqrt(k))/(g*r*r),f=x=>Math.sqrt(2*x/1000/g)*(1-1/Math.sqrt(k))*1000;
 return plot([0,i*2000,'偏置电流 / μA',i*1000],'回路压降 / mV',[['电阻压降',x=>x*r],['过驱动之差',f]],[['非零解',1000*i,'μA'],['跨导',Math.sqrt(2*g*i),'mS'],['压降',r*i*1e3,'mV']],'两条曲线在原点和非零工作点相交。平方律只描述导通一侧的近似，真实全关断状态仍要靠启动支路排除。')
});
labdef('bandgap','把温度斜率调到零','取 27 ℃ 时基射电压 0.65 V，局部斜率 −1.85 mV/K。调节压差放大倍数，试着把合成电压曲线调平。',[['电流密度比','倍',2,16,1,8],['压差系数','倍',0,32,.05,10.3],['环境温度','℃',-40,125,1,27]],(n,k,t)=>{
 const s=.08617*Math.log(n),be=x=>650-1.85*(x-27),pt=x=>k*s*(x+273.15);
 return plot([-40,125,'温度 / ℃',t],'电压 / mV',[['基准电压',x=>be(x)+pt(x)],['基射电压',be],['加权压差',pt]],[['当前基准',(be(t)+pt(t))/1000,'V'],['合成斜率',(k*s-1.85)*1e3,'μV/K'],['理想系数',1.85/s,'倍']],'合成斜率为零时，两项反向变化相互抵消。图中采用一阶温度模型，未加入基射压降的曲率、电阻温漂和运放失调。')
});

labdef('power','功率与峰值电流','在纯阻负载上比较理想功率和限流前的最大可用正弦功率。设电压余量足够。',[['要求峰值','V',.2,5,.1,2],['负载','Ω',4,128,2,32],['电流上限','mA',10,250,5,50]],(v,r,i)=>{
 const req=x=>500*v*v/x,avail=x=>500*sq(Math.min(v,x*i/1e3))/x;
 return plot([4,128,'负载电阻 / Ω',r],'正弦功率 / mW',[['可用功率',avail],['要求功率',req]],[['要求电流',1e3*v/r,'mA'],['所需功率',req(r),'mW'],['可用功率',avail(r),'mW']],v/r*1e3>i?'输出会先达到电流限制。可用曲线按降低输入直至恰好不削顶计算。':'当前驱动能力足够。继续减小负载，电压受限最终会变成电流受限。',{log:true})
});
labdef('classa','甲类跟随器的负向削波','设双电源 ±15 V，可用电压峰值 14.8 V，静态输出为零。理想恒流源下拉，改变负载观察负峰先何时触底。',[['静态电流','mA',.5,8,.02,2.86],['负载','kΩ',.5,15,.25,2],['目标峰值','V',1,18,.5,10]],(i,l,v)=>{
 const m=Math.min(14.8,i*l),x=t=>v*sine(t);
 return plot([0,2,'时间 / 周期',.75],'输出电压 / V',[['实际波形',t=>clamp(x(t),-m,14.8)],['理想波形',x]],[['负向边界',-m,'V'],['无削顶峰值',m,'V'],['最大正弦效率',100*sq(m)/(2*l*30*i),'%']],`电流限制对应 ${fmt(i*l)} V。最佳负载约 ${fmt(14.8/i)} kΩ，此时正、负摆幅限制刚好相遇。忽略偏置支路耗电。`)
});
labdef('cross','过零缺口与偏置','用 0.7 V 的分段导通模型观察交越。逐步增加两基极之间的偏置，或减小信号峰值，比较过零附近的波形。',[['输入峰值','V',.2,4,.1,1.8],['基极间偏置','V',0,1.4,.05,.4],['单管门槛','V',.6,.8,.01,.7]],(v,b,h)=>{
 const a=Math.max(h-b/2,0),x=t=>v*sine(t);
 return plot([0,2,'时间 / 周期',.5],'电压 / V',[['输出',t=>Math.sign(x(t))*Math.max(0,Math.abs(x(t))-a)],['输入',x]],[['总死区',2*a,'V'],['输出峰值',Math.max(0,v-a),'V'],['死区占周期',200*Math.asin(Math.min(1,a/v))/pi,'%']],b>=2*h?'理想化门槛已被抵消。再加偏置可能引起过大的贯通电流，本分段图不估算其幅值。':'阈值模型把转折画成尖角。真实器件在过零附近会有一个跨导逐渐变化的过渡区。',{samples:600})
});
labdef('classb','响度、效率与器件发热','横轴为正弦输出峰值。比较电源功率、负载功率与两只管子的合计平均损耗，试着找到发热最大的位置。',[['每轨电压','V',3,20,.5,10],['负载','Ω',4,100,2,8],['幅度占电源','%',0,100,1,64]],(e,l,q)=>{
 const s=x=>2*e*x/(pi*l),p=x=>x*x/(2*l),a=e*q/100;
 return plot([0,e,'输出峰值 / V',a],'周期平均功率 / W',[['两管合计',x=>s(x)-p(x)],['电源输入',s],['负载所得',p]],[['效率',q>0?pi*q/4:'—','%'],['当前每管耗散',(s(a)-p(a))/2,'W'],['最热时峰值',2*e/pi,'V']],'理想乙类没有静态功耗，零信号时效率比值无定义。每管的最坏周期平均损耗为 '+fmt(e*e/(pi*pi*l))+' W。')
});
labdef('limit','限流值与管耗','输出级正轨 12 V，保护管在采样电阻上约 0.6 V 时导通。考虑驱动级电流上限，扫描负载电流指令。',[['采样电阻','Ω',5,50,1,15],['驱动上限','mA',10,150,5,80],['负载电压','V',0,10,.1,2]],(r,d,v)=>{
 const m=Math.min(600/r,d),f=x=>Math.min(m,x);
 return plot([0,160,'要求电流 / mA',m],'输出电流 / mA',[['实际电流',f],['仅驱动限流',x=>Math.min(x,d)]],[['保护阈值',600/r,'mA'],['可供电流',m,'mA'],['上管耗散',(12-v-r*m/1000)*m,'mW']],(d<600/r?'驱动级先达到上限。':'采样保护先限制电流。')+'耗散按可供的最大电流估计。把负载电压降至零，可检查对地短路时的电压和电流组合。')
});
labdef('swing','对比上拉管的电压余量','同一电源和过驱动下，比较上拉源随器与高端 PMOS 共源级在放大区可达到的高端电压。',[['正电源','V',1.2,5,.1,1.8],['源随器阈值','V',.25,.75,.05,.45],['过驱动','V',.05,.45,.01,.2]],(v,t,o)=>{
 const f=x=>Math.max(0,x-t-o),g=x=>x-o;
 return plot([1.2,5,'正电源 / V',v],'最高输出 / V',[['源随器',f],['共源饱和边界',g],['正电源',x=>x]],[['源随输出',f(v),'V'],['共源上限',g(v),'V'],['差额',g(v)-f(v),'V']],'源随器最高栅压取正电源。共源管在三极区还能更靠近电源轨，此时要用实际导通电阻与负载电流估算压降。')
});

labdef('error','偏置电流的平衡电阻','反相级输入电阻 10 kΩ，反馈电阻 100 kΩ。同相、反相端分别流入 80 nA 和 90 nA。改变同相端对地电阻，找出平均偏流的抵消点。',[['同相端电阻','kΩ',0,20,.01,9.09],['输入失调','μV',-500,500,10,100]],(r,u)=>{
 const f=x=>9-.88*x,g=x=>f(x)+.011*u;
 return plot([0,20,'同相端电阻 / kΩ',r],'输出误差 / mV',[['总偏差',g],['偏置电流项',f],['等偏流基线',x=>8-.88*x]],[['偏流贡献',f(r),'mV'],['失调贡献',.011*u,'mV'],['合计输出',g(r),'mV']],'平衡电阻 9.09 kΩ 使相等的两股偏置电流贡献抵消。此时仍会留下两端偏流之差和输入电压失调。')
});
labdef('slew','线性带宽与摆率限制','输入一个阶跃。比较理想单极点曲线与额外受到充电电流限制的曲线。初始斜率越大，越容易出现一段直线。',[['目标阶跃','V',.1,10,.1,4],['闭环带宽','MHz',.1,5,.1,1],['摆率','V/μs',.2,20,.2,4]],(v,b,s)=>{
 const t=1/(twopi*b),r=Math.min(v,s*t),a=(v-r)/s,f=x=>x<a?s*x:v-r*Math.exp(-(x-a)/t),h=x=>v*(1-Math.exp(-x/t)),settle=r>v*.001?a+t*Math.log(r/(v*.001)):.999*v/s;
 return plot([0,1.12*settle,'时间 / μs',a>0?a:t],'输出阶跃 / V',[['限摆率',f],['仅带宽限制',h]],[['所需初始斜率',v/t,'V/μs'],['直线时长',a,'μs'],['0.1% 建立',settle,'μs']],a>0?'先以最大摆率充电，剩余误差降到一个时间常数内可修正的电压后转为指数段。':'摆率储备充足，两条曲线重合。此时缩短建立时间需要提高闭环带宽。')
});
labdef('noise','低频拐点与白噪声','白噪声幅度谱为 10 nV/√Hz。叠加功率谱与频率成反比的低频噪声，计算给定频带内的噪声有效值。',[['低频拐点','Hz',1,500,1,50],['频带下限','Hz',1,100,1,5],['频带上限','kHz',1,20,.5,10]],(c,l,h)=>{
 const a=100*(1000*h-l),b=100*c*Math.log(1000*h/l),f=x=>10*Math.sqrt(1+c/x);
 return plot([1,20000,'频率 / Hz',c],'幅度谱密度 / nV·Hz⁻¹ᐟ²',[['合成',f],['白噪声',()=>10],['闪烁项',x=>10*Math.sqrt(c/x)]],[['白噪声',Math.sqrt(a),'nV'],['闪烁噪声',Math.sqrt(b),'nV'],['合计有效值',Math.sqrt(a+b),'nV']],'曲线展示整个频段，读数按指定上下限积分。拐点处两份功率谱相等，合成幅度谱是白噪声平台的 √2 倍。',{log:true})
});
labdef('sourceNoise','源阻抗与输入噪声','加入 300 K 源电阻的热噪声。把放大器的电流噪声换为电压，观察什么时候可以忽略它。',[['源电阻','kΩ',.1,100,.1,3],['串联电压噪声','nV/√Hz',1,20,.5,4],['并联电流噪声','pA/√Hz',.1,5,.1,2]],(r,e,i)=>{
 const th=x=>Math.sqrt(16.568*x),f=x=>Math.hypot(th(x),e,i*x);
 return plot([.1,100,'源电阻 / kΩ',r],'输入噪声 / nV·Hz⁻¹ᐟ²',[['均方根合成',f],['电流压降',x=>i*x],['源热噪声',th]],[['总幅度谱',f(r),'nV/√Hz'],['两项相等处',e/i,'kΩ'],['电流项占方差',100*sq(i*r/f(r)),'%']],'串联电压噪声与电流噪声贡献相等的阻值为电压噪声密度除以电流噪声密度。这里假定所有源互不相关。',{log:true})
});
labdef('op','有限开环增益的误差','反相比例放大器输入电阻 10 kΩ，输出限幅 ±5 V。降低开环增益，观察真实输出与理想直线的差异。',[['反馈电阻','kΩ',10,200,5,90],['开环增益','dB',20,120,2,46],['输入电压','V',-.5,.5,.01,.25]],(r,d,v)=>{
 const a=10**(d/20),k=r/10,h=k/(1+(1+k)/a),f=x=>clamp(-x*h,-5,5);
 return plot([-.5,.5,'输入电压 / V',v],'输出电压 / V',[['含限幅',f],['理想增益',x=>-k*x]],[['线性增益',-h,'倍'],['线性误差',100*(1-h/k),'%'],['实际输出',f(v),'V']],Math.abs(h*v)>5?'已超过输出余量，线性误差公式不再描述当前工作点。':'有限开环增益的修正取决于噪声增益，即 1 加上反馈与输入电阻之比。')
});
labdef('sum','两路信号的加权与抵消','两个相差可调的 1 V 峰值正弦分别通过输入电阻，送入理想反相求和器，反馈电阻固定为 10 kΩ。',[['第一路电阻','kΩ',5,40,1,10],['第二路电阻','kΩ',5,40,1,10],['相位差','°',0,360,5,120]],(a,b,d)=>{
 const x=t=>-10/a*sine(t),y=t=>-10/b*sine(t+d/360),p=Math.hypot(10/a+10/b*Math.cos(rad(d)),10/b*Math.sin(rad(d)));
 return plot([0,2,'时间 / 周期',.25],'对输出的贡献 / V',[['总输出',t=>x(t)+y(t)],['第一路',x],['第二路',y]],[['第一路权重',-10/a],['第二路权重',-10/b],['输出峰值',p,'V']],'两路信号同频且有关联，必须按带相位的瞬时值求和。两个权重相同、相差 180° 时可完全抵消。')
});
labdef('integrator','方波怎样积成三角波','输入对称方波在 ±1 V 之间切换，反相积分器初始输出为零，实际输出限制在 ±5 V 内。',[['输入频率','kHz',.5,10,.5,2],['输入电阻','kΩ',1,40,1,10],['反馈电容','nF',1,40,1,10]],(f,r,c)=>{
 const h=500/(f*r*c),wave=x=>{let z=x*f%1;return -h*2*Math.min(z,1-z)};
 return plot([0,2/f,'时间 / ms',.5/f],'电压 / V',[['理想积分',wave],['输入方波',x=>x*f%1<.5?1:-1]],[['时间常数',r*c,'μs'],['半周变化',h,'V'],['首次触轨',h>=5?5*r*c:'未触及',h>=5?'μs':'']],h>=5?'曲线按理想积分外推。实际在达到 −5 V 时停止线性积分，后续还与饱和恢复有关。':'每半周输出变化为输入幅值乘半周期再除 RC。保持 RC 不变并加倍频率，电压变化减半。',{samples:600})
});
labdef('twostage','两级开环增益与带载损失','第一级等效跨导 0.4 mS，第二级 2 mS。逐步加重输出负载，比较各级增益的分贝值。',[['一级节点电阻','kΩ',20,400,10,240],['二级节点电阻','kΩ',20,300,10,100],['外接负载','kΩ',1,1000,1,100]],(a,b,l)=>{
 const x=.4*a,y=t=>2*par(t,b);
 return plot([1,1000,'负载 / kΩ',l],'开环增益幅值 / dB',[['两级级联',t=>db(x*y(t))],['一级',()=>db(x)],['二级',t=>db(y(t))]],[['一级幅值',x,'倍'],['二级幅值',y(l),'倍'],['合计开环增益',db(x*y(l)),'dB']],'固定偏置并忽略第二级栅极的直流加载。线性增益幅值相乘，分贝值相加，符号由实际信号方向另判。',{log:true})
});
labdef('biaschain','741 的参考与微电流支路','简化 741 偏置链中，参考支路包含两个 0.7 V 结和 39 kΩ。下方 Widlar 镜的微电流由哪两个压降的交点决定？',[['每轨电源','V',5,18,.5,15],['射极电阻','kΩ',2,10,.25,5],['热电压','mV',22,35,.5,26]],(v,r,t)=>{
 const ref=(2*v-1.4)*1000/39,h=x=>t*Math.log(ref/x);
 let lo=.01,hi=ref;for(let j=0;j<50;j++){const m=(lo+hi)/2;if(h(m)>r*m)lo=m;else hi=m}
 return plot([1,70,'微电流支路 / μA',lo],'电压 / mV',[['基射压差',h],['电阻压降',x=>r*x]],[['参考电流',ref,'μA'],['微电流',lo,'μA'],['上镜 3/4 支路',.75*ref,'μA']],'交点对应满足两管指数比和电阻压降的同一股电流。图中忽略基流、厄利效应和参考支路基射压降随温度的变化。')
});

const low1=(x,p)=>1/Math.hypot(1,x/p);
labdef('passband','找出两个半功率点','先看高通、低通两段的乘积。两处拐点相距很近时，比较标称中频与真实峰值。',[['下方折点','Hz',10,1000,10,100],['上方折点','kHz',1,100,1,10],['通带增益','dB',10,60,1,40]],(l,h,g)=>{
 h*=1000;const peak=g+db(h/(l+h)),f=x=>g+db(low1(l,x)*low1(x,h)),delta=Math.hypot(l+h,2*Math.sqrt(l*h)),a=(delta-l-h)/2,b=(delta+l+h)/2;
 return plot([1,1e6,'频率 / Hz',Math.sqrt(l*h)],'增益 / dB',[['准确幅频',f],['峰值减 3 dB',()=>peak-10*Math.log10(2)]],[['峰值',peak,'dB'],['下限',a,'Hz'],['上限',b/1000,'kHz']],'按实际峰值下降 3.0103 dB 求交点。两段各自的拐点不一定等于串联后的通频带边界。',{log:true,tight:true})
});
labdef('pole','复极点如何留下振铃','固定初值与最终值，观察共轭极点由远离虚轴到接近虚轴时，过冲、频率与包络怎样变化。',[['自然频率','kHz',.5,10,.5,2],['阻尼比','',.05,.99,.01,.3]],(f,z)=>{
 const w=twopi*f,d=Math.sqrt(1-z*z),h=x=>Math.exp(-z*w*x)/d,y=x=>1-h(x)*Math.sin(w*d*x+Math.acos(z)),tp=pi/(w*d);
 return plot([0,Math.max(4/f,1.5*tp),'时间 / ms',tp],'单位阶跃响应',[['二阶低通',y],['阻尼包络',x=>1+h(x)],['最终值',()=>1]],[['实部',-z*w,'krad/s'],['振铃频率',d*f,'kHz'],['相对过冲',100*Math.exp(-pi*z/d),'%']],'标准无零点二阶低通，实部绝对值决定衰减速度。保持阻尼比不变，调高自然频率主要缩短时间尺度。')
});
labdef('bode','用折线拼波特图','低频增益为 40 dB。先调一个极点和一个左半平面零点，再把它们移到同一频率，观察幅相是否同时抵消。',[['极点','kHz',1,100,1,5],['零点','kHz',1,100,1,40],['读数频率','kHz',.5,200,.5,10]],(p,z,f)=>{
 const h=x=>40+db(low1(x,p)/low1(x,z)),g=x=>40+db(Math.max(1,x/z)/Math.max(1,x/p));
 return plot([.1,1000,'频率 / kHz',f],'电压增益 / dB',[['精确曲线',h],['渐近折线',g]],[['精确增益',h(f),'dB'],['折线误差',g(f)-h(f),'dB'],['总相位',angle(f/z)-angle(f/p),'°']],'低频增益取正。左半平面极点造成滞后，左半平面零点产生超前，相同频率的一对因子在这个理想模型中完全约去。',{log:true,tight:true})
});
labdef('multif','相同低通级的级联','每级均为单极点归一化低通，级间没有额外相互加载。逐级增加级数，比较准确带宽和只保留分母一次项的估计。',[['级数','级',1,8,1,2],['单级带宽','MHz',.5,10,.5,1]],(n,b)=>{
 const h=x=>low1(x,b)**n,a=b*Math.sqrt(2**(1/n)-1);
 return plot([0,2*b,'频率 / MHz',a],'归一化幅值',[['精确级联',h],['一次项估计',x=>low1(x,b/n)],['半功率线',()=>Math.SQRT1_2]],[['准确带宽',a,'MHz'],['一次项估计',b/n,'MHz'],['保留带宽',100*a/b,'%']],'极点重合时不能用单主极点描述整个级联。光标默认指向准确曲线下降 3 dB 的位置。')
});
labdef('oct','两节点带宽估计的误差','两只独立实极点。不改变第一节点，逐步把第二节点变快，比较开路时间常数估计与真实半功率点。',[['节点一时间','ns',10,500,5,100],['节点二时间','ns',1,500,1,100]],(a,b)=>{
 const p=1000/(twopi*a),q=1000/(twopi*b),u=p*p+q*q,c=Math.sqrt(2*sq(p*q)/(u+Math.hypot(u,2*p*q))),est=1000/(twopi*(a+b));
 return plot([0,3*c,'频率 / MHz',c],'归一化幅值',[['二阶精确',x=>low1(x,p)*low1(x,q)],['时间常数法',x=>low1(x,est)],['半功率线',()=>Math.SQRT1_2]],[['精确带宽',c,'MHz'],['时间常数法',est,'MHz'],['相对低估',(1-est/c)*100,'%']],'两项时间接近时，二次项对截止频率有可见影响。一个节点的时间远大于另一个节点时，两条曲线趋于重合。')
});
labdef('miller','跨接电容放大了几倍','反相级的输入端已有 4 pF。保持电容不变，把电压增益幅值从 1 调到 50，观察输入极点的变化。',[['反相增益幅值','倍',1,100,1,50],['跨接电容','pF',.1,5,.1,1],['输入电阻','kΩ',1,50,1,10]],(g,c,r)=>{
 const f=x=>c*(1+x),h=x=>1000/(twopi*r*(4+f(x)));
 return plot([1,100,'局部反相增益幅值',g],'等效电容 / pF',[['输入附加',f],['输出附加',x=>c*(1+1/x)]],[['总输入电容',4+f(g),'pF'],['输出附加',c*(1+1/g),'pF'],['输入极点',h(g),'MHz']],'假定跨接两端的局部增益在目标频段内保持实数。增益为负，因此输入附加项为原电容乘一加增益幅值。')
});
labdef('bridge','跨接电容的两端测试','输入、输出节点本来各有 5 pF、2 pF，另有 1 pF 跨接电容。比较完整测试电阻与忽略受控源的估计。',[['输入电阻','kΩ',.5,10,.5,2],['输出电阻','kΩ',2,50,1,10],['跨导','mS',.5,10,.5,5]],(i,o,g)=>{
 const rf=x=>i+o+x*i*o,b=5*i+2*o+rf(g),s=17*i*o;
 return plot([0,10,'跨导 / mS',g],'跨接端电阻 / kΩ',[['含受控源',rf],['两电阻之和',()=>i+o]],[['跨接项',rf(g),'ns'],['总时间',b,'ns'],['估计带宽',1000/(twopi*b),'MHz']],`跨接项占总时间的 ${fmt(100*rf(g)/b)}%。二阶分母中 4b₂/b₁² 约为 ${fmt(4*s/sq(b))}，越接近零越适合分离极点。`)
});
labdef('buffer','射随器的极点和前馈零点','简化横向 PNP 射随器，电流 300 μA，β 为 50，特征频率 4 MHz。忽略集电结电容、外接电容和输出电导。',[['内基极外侧总电阻','Ω',100,3000,10,450],['发射极负载','kΩ',.5,10,.1,4]],(s,r)=>{
 const g=.3/26,p=g/50,rc=1000*r,c=g/(twopi*4e6),z=(g+p)/c/twopi/1e6,b=(1+rc*(g+p)+s*p)/(rc+s)/c/twopi/1e6,h=rc*(g+p)/(1+rc*(g+p)+s*p),hi=rc/(rc+s);
 return plot([.01,100,'频率 / MHz',b],'电压增益 / 倍',[['一极一零',x=>h*low1(x,b)/low1(x,z)],['高频极限',()=>hi],['半功率线',()=>h*Math.SQRT1_2]],[['极点',b,'MHz'],['零点',z,'MHz'],['高频极限',hi,'倍']],hi>=h*Math.SQRT1_2?'在此近似下高频极限没有降到半功率线，不能直接把极点标为带宽。':'此时极点与零点的间隔使幅度降到半功率线以下，可从交点读取带宽。',{log:true,tight:true})
});
labdef('node','找出最慢的内部节点','节点甲的电阻固定为 500 kΩ，节点乙固定为 50 kΩ。只调电容，检查高阻节点何时不再决定带宽。',[['甲节点电容','pF',.1,2,.1,.2],['乙节点电容','pF',1,20,.5,8]],(a,b)=>{
 const t=500*a+50*b;
 return plot([.1,2,'甲节点电容 / pF',a],'开路时间常数 / ns',[['甲节点',x=>500*x],['乙节点',()=>50*b],['合计',x=>500*x+50*b]],[['甲节点占比',50000*a/t,'%'],['乙节点占比',5000*b/t,'%'],['估计带宽',1000/(twopi*t),'MHz']],(500*a>50*b?'优先检查甲节点。':500*a<50*b?'优先检查乙节点。':'两个节点的时间贡献相等。')+'本图只比较一次项，真实极点相近时还要检验二次项。')
});
labdef('rise','阶跃的 10% 与 90%','调整单极点带宽。观察幅度改变时，10% 到 90% 的时间是否跟着改变。',[['带宽','MHz',.5,20,.5,5],['阶跃幅值','V',.1,3,.1,1]],(f,v)=>{
 const t=1000/(twopi*f),a=-Math.log(.9)*t,b=Math.log(10)*t;
 return plot([0,6*t,'时间 / ns',b],'输出电压 / V',[['阶跃响应',x=>v*(1-Math.exp(-x/t))],['10% 电平',()=>.1*v],['90% 电平',()=>.9*v]],[['10% 时间',a,'ns'],['90% 时间',b,'ns'],['上升时间',b-a,'ns']],'线性单极点模型下，上升时间乘带宽约为 0.35。若实测上升时间随幅度明显变化，应检查摆率与削顶。')
});

labdef('loop','闭环增益与灵敏度','调节前向增益和反馈系数。再假设前向增益有一定偏移，比较精确闭环变化与微分近似。',[['前向增益','倍',10,1000,10,200],['反馈系数','',.01,.5,.01,.05],['前向变化','%',-70,70,1,10]],(a,b,d)=>{
 const t=a*b,f=x=>x/(1+t*(1+x/100));
 return plot([-70,70,'前向增益变化 / %',d],'闭环增益变化 / %',[['精确相对变化',f],['微分近似',x=>x/(1+t)]],[['环路增益',t],['闭环增益',a/(1+t),'倍'],['闭环变化',f(d),'%']],'采用低频负反馈约定。前向增益下降很多时，反馈深度也变小，按原始灵敏度进行的一阶估计误差会增大。')
});
labdef('topology','四种组态怎样改变阻抗','输入用 0 代表串联、1 代表并联。输出用 0 代表电压取样、1 代表电流取样。调整反馈深度，观察两端电阻相对开环的变化。',[['输入混合 0/1','',0,1,1,0],['取样类型 0/1','',0,1,1,0],['反馈深度','倍',1,51,1,11]],(a,b,d)=>{
 const i=x=>a?-db(x):db(x),o=x=>b?db(x):-db(x),kind=(b?'电流':'电压')+(a?'并联':'串联');
 return plot([1,51,'反馈深度 / 倍',d],'阻抗变换比 / dB',[['输入电阻比',i],['输出电阻比',o]],[['反馈组态',kind],['输入比',a?1/d:d,'倍'],['输出比',b?d:1/d,'倍']],kind+'反馈适于'+[['电压放大','跨导放大'],['跨阻放大','电流放大']][a][b]+'。纵轴为阻抗比的 20 倍常用对数，0 dB 表示阻值不变。两端变化一致时曲线重叠。')
});
labdef('resistance','电压串联反馈的两端电阻','改变环路增益，比较串联输入阻抗的提高和电压输出阻抗的降低。用分贝表示两端各自相对开环阻抗的变化。',[['输入电阻','kΩ',1,10,.5,2],['输出电阻','kΩ',1,20,1,10],['环路增益','',0,100,1,50]],(i,o,t)=>{
 const f=x=>i*(1+x),g=x=>1000*o/(1+x);
 return plot([0,100,'环路增益',t],'相对初值 / dB',[['输入阻抗',x=>db(f(x)/i)],['输出阻抗',x=>db(g(x)/(o*1000))]],[['深度',t+1,'倍'],['闭环输入',f(t),'kΩ'],['闭环输出',g(t),'Ω']],'假设两次端口测量采用相同反馈深度。输入、输出基准电阻只改变下方实际数值，图中显示相对变化。')
});
labdef('suppress','同一干扰加在不同位置','用 1 mV 低频干扰比较三种注入位置。先保持基本放大器增益为 100，再改变反馈深度。',[['基本增益','倍',10,200,10,100],['反馈深度','倍',1,100,1,10],['干扰幅度','mV',.1,2,.1,1]],(a,d,n)=>{
 const f=x=>db(a/x),g=x=>-db(x);
 return plot([1,100,'反馈深度 / 倍',d],'干扰到输出的增益 / dB',[['信号入口',f],['环内输出端',g],['取样点外',()=>0]],[['加在输入',a*n/d,'mV'],['加在环内输出',n/d,'mV'],['取样点之后',n,'mV']],'在同一个信号入口加入的干扰与信号一起被放大。取样点之后附加的扰动不会进入比较端。',{log:true})
});
labdef('ab','反馈网络的双端加载','输入、输出之间跨接反馈电阻。用单向反相跨导源表示基本级，比较保留加载和直接删除负载两种计算结果。',[['原输入电阻','kΩ',1,100,1,20],['原输出电阻','kΩ',1,100,1,5],['反馈电阻','kΩ',1,100,1,10]],(i,o,r)=>{
 const a=x=>par(i,x),b=x=>par(o,x);
 return plot([1,100,'反馈电阻 / kΩ',r],'基本端口电阻 / kΩ',[['输入加载后',a],['输出加载后',b]],[['基本输入',a(r),'kΩ'],['基本输出',b(r),'kΩ'],['互导幅值',1/r,'mS']],`两端都受加载，加载后跨阻幅值相对完全删除电阻的计算为 ${fmt(100*a(r)*b(r)/(i*o))}%。这里忽略反馈网络的前向馈通。`)
});
labdef('transimp','跨阻与源电压增益','反相比例电路中，输入电阻同时充当电压源变换成诺顿电流源的内阻。扫源内阻，比较有限开环增益与深反馈近似。',[['源电阻','kΩ',.5,20,.5,2],['反馈电阻','kΩ',2,100,1,20],['开环增益','倍',10,2000,10,1000]],(s,r,a)=>{
 const f=x=>-r/x/(1+(1+r/x)/a);
 return plot([.5,20,'源电阻 / kΩ',s],'发生器到输出 / 倍',[['有限增益',f],['深反馈极限',x=>-r/x]],[['跨阻',f(s)*s,'kΩ'],['电压增益',f(s),'倍'],['相对损失',100*(1+f(s)*s/r),'%']],'发生器电压相同，源电阻越小，相应诺顿电流越大。闭环跨阻和电压增益的数值不能直接比较。',{log:true})
});
labdef('boundary','在串联电阻前后取样','把相同的保护电阻移到反馈取样点两侧，暂设两种接法的深度相同。观察反馈加深时哪个结果先遇到阻值下限。',[['基本输出电阻','Ω',100,2000,50,1000],['串联保护','Ω',1,100,1,22],['反馈深度','倍',1,200,1,100]],(r,s,d)=>{
 const f=x=>r/x+s,g=x=>(r+s)/x;
 return plot([1,200,'反馈深度 / 倍',d],'外部输出电阻 / Ω',[['保护在环外',f],['保护在环内',g],['保护电阻',()=>s]],[['取样前端',f(d),'Ω'],['远端取样',g(d),'Ω'],['差额',f(d)-g(d),'Ω']],'前端取样时串联保护电阻的压降没有反馈，外部输出阻抗不能低于它。远端取样时还应重新核实环路增益与稳定性。',{log:true})
});
labdef('blackman','开路返回比与短路返回比','选择固定的受控源，分别设定待测端口开路、短路时的返回比。观察它们相等的特殊位置。',[['基准阻抗','kΩ',1,50,1,12],['短路返回比','',0,60,1,0],['开路返回比','',0,60,1,59]],(r,s,o)=>{
 const f=x=>r*(1+s)/(1+x);
 return plot([0,60,'开路返回比',o],'端口阻抗 / kΩ',[['实际阻抗',f],['基准值',()=>r]],[['阻抗比',f(o)/r,'倍'],['实际端口',f(o),'kΩ'],['方向',s===o?'不变':s>o?'升高':'降低']],'短路返回比进入分子，开路返回比进入分母。两者相等时阻抗恢复到基准值，其他传递参数仍可能改变。')
});

const findCross=(m,lo,hi)=>{for(let j=0;j<72;j++){const x=(lo+hi)/2;if(m(x)>1)lo=x;else hi=x}return (lo+hi)/2};
const threePoles=(a,b,c,k)=>{
 const mag=x=>k*low1(x,a)*low1(x,b)*low1(x,c),phase=x=>-angle(x/a)-angle(x/b)-angle(x/c),x180=Math.sqrt(a*b+b*c+c*a),u=findCross(mag,0,Math.max(a,b,c)*k);
 return {mag,phase,u,x180,pm:180+phase(u),gm:-db(mag(x180))}
};
labdef('gbw','闭环极点怎样向右移动','主极点运放的低频开环增益为 10 000。增大反馈系数，对照增益下降与带宽扩展。',[['主极点','Hz',10,500,10,100],['反馈系数','',.01,1,.01,.1]],(f,b)=>{
 const d=1+1e4*b,h=d*f,a=1e4/d;
 return plot([1,1e8,'频率 / Hz',h],'电压增益 / dB',[['开环',x=>db(1e4*low1(x,f))],['闭环',x=>db(a*low1(x,h))]],[['闭环增益',a,'倍'],['闭环带宽',h/1000,'kHz'],['增益带宽积',a*h/1000,'kHz']],'横轴按对数展开。主极点模型中，闭环平台每下降 20 dB，拐点就右移约一个十倍频。',{log:true})
});
labdef('margin','在两个交越点读 PM 与 GM','三个实极点初始为 1、2、4 MHz。固定前向低频增益为 200，调节反馈比例和第三极点。相位曲线按每格 10° 折到同一纵轴。',[['反馈比例','',.01,.12,.001,.05],['第三极点','MHz',3,30,.5,4]],(b,c)=>{
 const z=threePoles(1,2,c,200*b);
 return plot([.1,100,'频率 / MHz',z.u],'幅值 / dB 或相位 / 10°',[['环路幅值',x=>db(z.mag(x))],['相位 ÷ 10',x=>z.phase(x)/10],['−180° 参考',()=>-18]],[['增益交越',z.u,'MHz'],['相位裕度',z.pm,'°'],['增益裕度',z.gm,'dB']],`在 ${fmt(z.x180)} MHz 时总相位为 −180°，幅值为 ${fmt(-z.gm)} dB。${z.pm>0?'此三极点模型闭环稳定。':'相位裕度不足，须降低环路增益或重新补偿。'}`,{log:true})
});
labdef('nyquist','奈奎斯特轨迹与临界点','采用书后 9.1 的三个实极点 1、2、4 MHz。改变直流环路增益，观察轨迹穿越负实轴时是否越过 −1。下图放大临界点附近。两支箭头沿频率绝对值增大的方向，指针跟随正频支路。',[['直流环路增益','倍',2,20,.25,10],['标记频率','MHz',2.5,8,.05,3.75]],(k,v)=>{
 const z=threePoles(1,2,4,k),x=f=>z.mag(f)*Math.cos(rad(z.phase(f))),y=f=>z.mag(f)*Math.sin(rad(z.phase(f)));
 return plot([2.5,8,'频率 / MHz',v],'复平面',[['实部',x],['虚部',y]],[['负实轴交点',-z.mag(z.x180)],['相位裕度',z.pm,'°'],['判断',Math.abs(k-11.25)<.0001?'临界':k<11.25?'稳定':'不稳定']],`开环没有右半平面极点，负频支路与正频支路关于实轴对称。负实轴交点为 −K/11.25，临界直流增益是 11.25。光标给出正频支路的实部、虚部。`,{nyquist:true})
});
labdef('dominant','用新主极点替换第二极点','按第九章课堂题，保留 10⁴ 与 10⁶ rad/s 两个极点，直流环路增益为 100。拖动新的主极点，找出 PM 接近 45° 的位置。',[['新主极点','rad/s',30,350,.1,143.2],['直流环路增益','倍',50,200,5,100]],(a,k)=>{
 const z=threePoles(a,1e4,1e6,k),p=threePoles(1e4,1e5,1e6,k);
 return plot([10,1e7,'角频率 / rad·s⁻¹',z.u],'环路增益 / dB',[['移位后',x=>db(z.mag(x))],['移位前',x=>db(p.mag(x))],['交越基准',()=>0]],[['补偿前 PM',p.pm,'°'],['补偿后 PM',z.pm,'°'],['新交越',z.u,'rad/s']],'默认是精确幅相解。把新极点改到 100 rad/s，比较课堂折线估计与真实交越位置。为便于对照，改变增益时两条曲线同时变化。',{log:true})
});
labdef('split','两个极点怎样分离','取两节点电阻分别为 200 kΩ 与 100 kΩ，节点电容 1 pF 与 10 pF。拖动跨接电容，按完整二阶分母求极点。',[['补偿电容','pF',0,20,.1,5],['二级跨导','mS',.2,3,.1,1]],(c,g)=>{
 const roots=x=>{const a=1200+(300+g*20000)*x,b=20000*(10+11*x),s=(a+Math.sqrt(Math.max(0,a*a-4*b)))/2;return [1000/(twopi*s),1e3*s/(twopi*b)]},p=x=>roots(x)[0],q=x=>roots(x)[1];
 return plot([0,20,'补偿电容 / pF',c],'极点频率 · log₁₀(f / Hz)',[['慢极点',x=>6+Math.log10(p(x))],['快极点',x=>6+Math.log10(q(x))]],[['主极点',1000*p(c),'kHz'],['非主极点',q(c),'MHz'],['间隔',q(c)/p(c),'倍']],'纵轴每增加 1 代表频率提高 10 倍。这里只追踪分母的根，前馈零点另在调零电阻实验中分析。',{tight:true})
});
labdef('nulling','调零电阻把零点移到哪里','补偿电容为 10 pF。先令调零电阻为 0，再尝试跨导的倒数以及更大的电阻。观察前馈零点单独贡献的相位。',[['二级跨导','mS',.2,2,.05,1],['串联电阻','kΩ',0,8,.05,1],['交越频率','MHz',.5,20,.5,5]],(g,r,u)=>{
 const e=r-1/g,z=Math.abs(e)<1e-9?Infinity:1000/(twopi*10*Math.abs(e)),p=x=>Math.sign(e)*angle(x/z);
 return plot([.1,500,'频率 / MHz',u],'零点的相位贡献 / °',[['调零后',p],['无串联电阻',x=>-angle(twopi*x*10/(1000*g))]],[['临界电阻',1/g,'kΩ'],['零点频率',z,'MHz'],['交越处相位',p(u),'°']],(z===Infinity?'一阶前馈零点移至无穷远。':e>0?'零点进入左半平面，产生相位超前。':'零点仍在右半平面，增加滞后。')+'串联电阻引入的额外极点未在本图计入。',{log:true,min:-90,max:90})
});
labdef('loadpole','电容负载对两种结构的影响','比较单增益级与密勒补偿两级运放。取单位反馈，单级跨导 0.2 mS，内部极点 20 MHz。两级的目标交越为 4 MHz，二级跨导 1 mS。',[['负载电容','pF',2,100,1,10],['单级内部极点','MHz',5,80,1,20]],(c,p)=>{
 const f=x=>90-angle(200/(twopi*x*p)),h=x=>90-angle(4*twopi*x/1000);
 return plot([2,100,'总负载电容 / pF',c],'估计相位裕度 / °',[['单级输出主极点',f],['两级输出次极点',h]],[['单级 PM',f(c),'°'],['两级 PM',h(c),'°'],['两级次极点',1000/(twopi*c),'MHz']],'采用主极点渐近交越并忽略零点。单级的负载使交越降低，两级的负载主要把次极点下移。曲线用于比较趋势，接近临界时须重求实际交越。')
});


// circuits

// Original, selectable circuit fragments. Geometry is shared across topologies.
const wire=d=>stroke(d,'currentColor',2.05),pt=(x,y,r=3.5)=>dot(x,y,r);
const ring=(x,y,r=4)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="var(--card)" stroke="currentColor" stroke-width="2"/>`;
const ct=(x,y,t,anchor='middle',size=17)=>label(x,y,esc(t),size,anchor);
const port=(x,y,t,side='end')=>ring(x,y)+ct(x+(side==='end'?-10:10),y+5,t,side);
const cap=(x,y,l=54,vertical=false)=>`<g transform="translate(${x} ${y}) rotate(${vertical?90:0})">${wire(`M0 0H${l/2-4}m0 -15v30m8 0v-30m0 15H${l}`)}</g>`;
const tri=(x,y,angle=0,r=1)=>`<path transform="translate(${x} ${y}) rotate(${angle}) scale(${r})" d="M0 0L-12 -5 -10 0 -12 5Z" stroke="none" fill="currentColor"/>`;
const farrow=(x,y,dx,dy)=>wire('M'+x+' '+y+'l'+dx+' '+dy)+tri(x+dx,y+dy,Math.atan2(dy,dx)*180/pi);
const supply=(x,y,t,up=true)=>wire(`M${x-13} ${y}h26`)+ct(x,y+(up?-10:23),t);
function transistor(x,y,type='n',flip=1){
 const p=type==='p'||type==='pm',mos=type.length===2;
 let s=wire('M-30 0H'+(type==='pm'?-10:0));
 if(mos)s+=wire('M0 -23V23 M10 -26V26 M10 -23H42V-48 M10 23H42V48')+(type==='pm'?ring(-5,0,5):'');
 else s+=stroke('M0 -25V25','currentColor',3.4)+wire('M0 -12L42 -43V-48 M0 12L42 43V48')+(p?tri(12,21,216.4):tri(36,38.5,36.4));
 return `<g transform="translate(${x} ${y}) scale(${flip} ${p?-1:1})">${s}</g>`
}
function iSource(x,y,down=1,controlled=false){
 return wire(`M${x} ${y-34}v14M${x} ${y+20}v14`)+(controlled?wire(`M${x} ${y-20}l18 20 -18 20 -18 -20Z`):ring(x,y,20))+farrow(x,y-11*down,0,22*down)
}
const net=(ix,s)=>`<g data-net="${ix}">${s}</g>`;
const blk=(x,y,w,h,t,font=18)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" stroke="currentColor" stroke-width="1.9" fill="var(--card)"/>${ct(x+w/2,y+h/2+6,t,'middle',font)}`;
const schema=(title,h,markup,hints,w=520)=>({title,h,markup,hints,w});
const CIRCUIT=Object.create(null);
function register(ids,def){for(const key of ids.split(' '))CIRCUIT[key]=def}
function singleStage(type){
 const mos=['cs','cg','sf','ds'].includes(type),follow=['ef','sf'].includes(type),base=['cb','cg'].includes(type),degen=['de','ds'].includes(type);
 const title=({ce:'共射',cs:'共源',cb:'共基',cg:'共栅',ef:'射极跟随器',sf:'源极跟随器',de:'射极退化',ds:'源极退化'})[type];
 const a=mos?'栅':'基',b=mos?'源':'射',c=mos?'漏':'集';
 let w=transistor(210,155,mos?'nm':'n')+ct(274,160,mos?'M₁':'Q₁','start')+supply(252,37,mos?'VDD':'VCC');
 const input=base?wire('M252 203V222H110')+port(110,222,'vi'):wire('M180 155H105')+port(105,155,'vi');
 const fixed=base?wire('M180 155H105')+port(105,155,mos?'VG':'VB'):follow?wire('M252 37V107'):degen?'':wire('M252 203V282')+ground(252,282);
 const output=follow?wire('M252 203V216H410')+pt(252,216)+port(410,216,'vo','start'):wire('M252 37V45M252 96V107M252 101H410')+resistor(252,45,51,true)+pt(252,101)+ct(271,76,mos?'RD':'RC','start')+port(410,101,'vo','start');
 const em=degen||follow?wire('M252 '+(degen?203:216)+'V226M252 274V282')+resistor(252,226,48,true)+ct(271,256,mos?'RS':'RE','start')+ground(252,282):base?pt(252,222)+wire('M252 222V231')+resistor(252,231,42,true)+ct(271,258,mos?'RS':'RE','start')+wire('M252 273V282')+ground(252,282):'';
 w+=net(0,input)+net(1,fixed+em)+net(2,output);
 return schema(title+' · 直流偏置未全部画出',312,w,[
  ['输入端',base?`信号从${b}极送入。${a}极交流固定时，输入上升会减小控制电压，管内电流下降。`:`输入送到${a}极。先看${a}极与${b}极之间的电压，再决定管内电流如何变。`],
  [base?'固定偏置':follow?'公共端':degen?'局部反馈':'公共端',base?`偏置端的直流值可以非零，但小信号电位固定，${a}极因此叫公共端。`:follow?`电源是交流地，${c}极对小信号固定。${b}极电阻和外部负载一起决定输出变化。`:degen?`电流增加抬高${b}极，抵消一部分输入。退化电阻若被大电容旁路，这种反馈会随频率改变。`:`${b}极处在交流地，输入增量完整地加到控制端。求增益时将电源也视为交流地。`],
  ['输出端',follow?`${b}极向输入方向移动，控制电压的变化被缩小。电压增益通常接近 1，输出驱动能力提高。`:base?`电流减小，负载电阻压降减小，${c}极电位上升。输入和输出同相。`:`电流增大，负载电阻压降变大，${c}极电位下降。输入和输出反相。`]
 ])
}
register('101/u0 104/u0 302/u0',singleStage('ce'));
register('104/u2 302/u2',singleStage('cs'));
register('303/u0',singleStage('cb'));
register('708/u3',singleStage('cg'));
register('304/u0',singleStage('ef'));
register('304/u2',singleStage('sf'));
register('305/u0 808/u3',singleStage('de'));
register('305/u1',singleStage('ds'));
function hybridDiagram(mos=false){
 const t=mos?'G':'B′',o=mos?'D':'C′',e=mos?'S':'E′';
 let s=net(0,port(70,118,t)+wire('M70 118H186M102 118V145M102 209V233')+(mos?cap(102,145,64,true):resistor(102,145,64,true))+pt(102,118)+pt(102,233)+ct(82,181,mos?'Cgs':'rπ','end')+(!mos?wire('M186 118V145M186 209V233')+cap(186,145,64,true)+pt(186,118)+pt(186,233)+ct(206,158,'Cπ','start'):ct(165,143,'vgs')));
 s+=net(1,wire('M139 118V60H211M283 60H385V118')+cap(211,60,72)+pt(139,118)+pt(385,118)+ct(247,32,mos?'Cgd':'Cμ'));
 s+=net(2,wire('M308 118H448M308 118V143M308 211V233M404 118V145M404 209V233')+iSource(308,177,1,true)+pt(308,233)+pt(404,118)+pt(404,233)+resistor(404,145,64,true)+ct(279,184,mos?'gm vgs':'gm vπ','end',16)+ct(423,181,'ro','start')+port(448,118,o,'start'));
 s+=wire('M102 233H404M247 233V261')+pt(247,233)+port(247,261,e,'start');
 return schema((mos?'共源管':'混合 π')+' · 高频模型的主路径',289,s,[
 ['输入支路',mos?'栅电流主要由电容充放电产生。图中体端与源端等电位，忽略体跨导支路与体结电容。':'内基极到内发射极并联输入电阻和基射电容。此图省略外引线电阻、衬底结和极大反向电阻。'],
 ['跨接电容',mos?'栅漏电容直接连接两个活动节点。输出反相时，输入要补充比接地电容更多的电荷。':'基集电容跨越输入和输出。算短路电流增益时，输出交流接地，它才与基射电容共同加载输入。'],
 ['受控输出','菱形源描述控制电压引起的输出电流，输出电阻并在同一对节点之间。固定控制量，就能单独测到这条电阻支路。']])
}
register('102/u0 103/u0 707/u0',hybridDiagram());
register('105/u3 106/u0',hybridDiagram(true));
function rcDiagram(high=false){
 let s=net(0,port(77,84,'vi')+wire('M77 84H149M227 84H326')+(high?cap(149,84,78):resistor(149,84,78))+ct(188,58,high?'C':'R'));
 s+=net(1,wire('M326 84V124M326 192V225')+ground(326,225)+(high?resistor(326,124,68,true):cap(326,124,68,true))+ct(351,163,high?'R':'C','start'));
 s+=net(2,wire('M326 84H431')+pt(326,84)+port(431,84,'vo','start'));
 return schema(high?'一阶高通 · 在电阻两端取输出':'一阶低通 · 在电容两端取输出',264,s,[
  ['串联支路',high?'直流时电容开路，信号传不到右侧。频率上升，串联电容阻抗下降。':'输入电流经过串联电阻，向右侧电容充放电。频率升高时，同样电压变化需要更大电流。'],
  ['并联支路',high?'电阻为右侧提供直流参考。电容与它形成高通，增大阻值会把转折频率移低。':'电容对地阻抗随频率升高而减小。高频时输出节点被电容拉向交流地。'],
  ['观察输出','用输出所跨元件的阻抗除以两元件阻抗之和。两者阻抗幅值相等时，输出为通带的 $1/\\sqrt2$。']])
}
register('004/u2 701/u1 710/u0',rcDiagram());
register('702/u1 710/u1',rcDiagram(true));
function loadDiagram(){
 let s=net(0,ring(54,154,20)+ct(54,159,'∼')+ct(24,159,'vs')+wire('M54 134V90H89M147 90H196V123M196 184V220M54 174V220H196')+resistor(89,90,58)+ct(119,69,'Rs')+resistor(196,123,61,true)+ct(184,158,'Ri','end')+pt(196,90)+ct(196,69,'vi')+ground(54,220));
 s+=net(1,wire('M301 134V90H337M301 174V220')+ground(301,220)+wire('M301 134l21 20 -21 20 -21 -20Z')+ct(301,149,'+')+ct(301,169,'−')+ct(271,161,'Avo vi','end'));
 s+=net(2,resistor(337,90,56)+ct(365,69,'Ro')+wire('M393 90H451V123M451 184V220H301')+resistor(451,123,61,true)+ct(470,159,'RL','start')+pt(451,90)+ct(451,69,'vo'));
 s+='<rect x="149" y="33" width="263" height="210" rx="10" stroke="var(--soft)" stroke-dasharray="6 5" stroke-width="1.4" fill="none"/>'+ct(285,264,'单向电压放大模型');
 return schema('两次分压 · 信号源与负载',288,s,[
  ['源到输入','从信号源到端口，先乘 $R_i/(R_s+R_i)$。控制受控源的是输入端电压。'],
  ['开路放大','虚线框内把放大器化为输入电阻与受控电压源串联输出电阻。开路时输出电阻上没有压降。'],
  ['输出到负载','接上负载后再乘 $R_L/(R_o+R_L)$。把负载换成下一级输入电阻，即可分析级间加载。']])
}
register('003/u2 301/u2 306/u0',loadDiagram());
function cascodeDiagram(mirror=false){
 let s=net(0,transistor(220,235,'nm')+wire('M190 235H103M262 283V302')+port(103,235,mirror?'VG':'vi')+ground(262,302)+ct(285,241,'M₁','start'));
 s+=net(1,transistor(220,107,'nm')+wire('M190 107H103M262 155V187')+port(103,107,'VB')+pt(262,171)+ct(278,178,'x','start')+ct(285,113,'M₂','start'));
 s+=net(2,wire('M262 59V34H404')+port(404,34,'vo','start')+farrow(295,45,0,37)+ct(319,67,'io','start'));
 return schema(mirror?'串接电流源的输出支路':'共源与共栅串接',331,s,[
  [mirror?'下管偏置':'共源管',mirror?'下管栅压由镜像参考支路提供，设定所复制的电流。上方串接管保护下管的漏端电位。':'下管接收信号，先把栅电压变化变为漏电流增量。'],
  ['中间节点','上管栅极交流固定，其源极向下看见输入管的漏端。反向从节点 x 看入上管源端，低阻使 x 的电压变化受限。'],
  ['输出端','输出电压的变化主要落在上管，等效输出电阻因而提高。两管同时饱和需要给中间节点和输出端都留出余量。']])
}
register('307/u0',cascodeDiagram());
register('403/u0',cascodeDiagram(true));

function mirrorDiagram(mos,widlar){
 const m=mos?'nm':'n',T=mos?'M':'Q',base=mos?'栅':'基',em=mos?'源':'射',height=widlar?335:286;
 let s=net(0,supply(141,38,mos?'VDD':'VCC')+wire('M141 38V48M141 106V133M141 119H260V181')+resistor(141,48,58,true)+ct(124,82,'R','end')+farrow(181,50,0,46)+ct(198,81,'Iref','start')+pt(141,119)+pt(260,181)+transistor(183,181,m,-1)+ct(104,187,T+'₁'));
 s+=net(1,wire('M213 181H307')+transistor(337,181,m)+ct(417,187,T+'₂')+wire('M379 133V65')+port(379,65,'vo','start')+farrow(344,75,0,43)+ct(329,102,'Io','end'));
 s+=net(2,wire(`M141 229V${height-35}H379V${widlar?291:229}M260 ${height-35}v12`)+pt(260,height-35)+ground(260,height-23)+(widlar?wire('M379 229V238')+resistor(379,238,53,true)+ct(404,270,mos?'RS':'RE'):''));
 return schema((mos?'NMOS':'NPN')+(widlar?' · Widlar 小电流源':' · 基本电流镜'),height,s,[
 ['设定参考',`左管${base}极和${mos?'漏':'集'}极相连。电阻给出参考电流，左管把电流约束转换成一个共享的${base}极电位。${mos?'':'参考电流还要供给两只管的基流。'}`],
 ['复制电流',`右管与左管共${base}极。${widlar?'两管的控制电压还取决于各自的'+em+'极电位。':'同温同偏置下，可用'+(mos?'宽长比之比':'发射区面积之比')+'估计电流比。'}输出端还需满足${mos?'饱和区':'正向放大区'}条件。`],
 [widlar?'退化电阻':'公共参考点',widlar?`输出电流越大，电阻压降越大，右管的控制电压越小。用两管的控制电压之差除以电阻，就得到${em}极电流。`:`两管${em}极等电位，控制电压相等。若在输出管底部串入电阻，电流将产生额外压降，镜像比例随之改变。`]])
}
register('401/u1 402/u0',mirrorDiagram(false,false));
register('401/u2',mirrorDiagram(true,false));
register('406/u0',mirrorDiagram(false,true));
register('406/u1',mirrorDiagram(true,true));
function diffDiagram(mos=false,active=false){
 const m=mos?'nm':'n',T=mos?'M':'Q',y=active?243:177;
 const add=active?'左侧电流增加使镜像支路向右侧提供更多电流，右侧输入管又少吸收同样大小的增量。输出电位上升。':'电阻负载把两边相反的电流变化变成一降一升的电压。若取左输出减右输出，差模增益带负号。';
 let s=net(0,transistor(115,y,m)+transistor(405,y,m,-1)+port(55,y,'v₁')+wire(`M55 ${y}H85M435 ${y}H465`)+port(465,y,'v₂','start')+ct(186,y+6,T+'₁')+ct(334,y+6,T+'₂'));
 s+=net(1,wire(`M157 ${y+48}v8H363v-8M260 ${y+56}v8M260 ${y+132}v6`)+pt(260,y+56)+iSource(260,y+98)+ct(296,y+104,'I尾','start')+supply(260,y+138,mos?'VSS':'−VEE',false));
 s+=net(2,supply(260,34,mos?'VDD':'VCC')+pt(260,43)+wire('M260 34V43M157 43H363')+(active?
 transistor(199,98,'pm',-1)+transistor(321,98,'pm')+wire('M157 43V50M363 43V50M157 146V195M363 146V195M229 98H291M260 98V165H157M363 165H451')+pt(260,98)+pt(157,165)+ct(121,104,'M₃')+ct(399,104,'M₄')+port(451,165,'vo','start')+pt(363,165):
 wire('M157 43V50M363 43V50M157 106V129M363 106V129M157 118H75M363 118H445')+resistor(157,50,56,true)+resistor(363,50,56,true)+ct(180,84,mos?'RD':'RC','start')+ct(340,84,mos?'RD':'RC','end')+pt(157,118)+pt(363,118)+port(75,118,'vo1')+port(445,118,'vo2','start')));
 return schema(active?'镜像负载 · 两支电流在右端相加':(mos?'MOS':'BJT')+' 差分对 · 左侧输入比右侧高',y+176,s,[
 ['两只输入管','匹配时两路输入相等，各分一半尾电流。左端相对升高后，左支分得更多，右支分得更少。'],
 ['公共尾端','理想尾源固定总电流。对称小信号差模激励下，公共端是交流虚地。若两输入同升，公共端会跟着移动。'],
 [active?'镜像合流':'输出取向',add]])
}
register('308/u0 309/u1 310/u0',diffDiagram());
register('308/u2',diffDiagram(true));
register('405/u0 609/u0',diffDiagram(true,true));
function activeLoad(diode=false){
 let s=net(0,transistor(218,237,'nm')+ct(294,243,'M₁')+wire('M188 237H84M260 285V304')+port(84,237,'vi')+ground(260,304));
 s+=net(1,transistor(218,105,'pm')+ct(294,111,'M₂')+supply(260,37,'VDD')+wire('M260 37V57')+(diode?wire('M188 105H138V171H260'):wire('M188 105H84')+port(84,105,'VB')));
 s+=net(2,wire('M260 153V189M260 171H411')+pt(260,171)+port(411,171,'vo','start'));
 return schema(diode?'二极管连接的 PMOS 负载':'共源级与固定偏置 PMOS 负载',335,s,[
 ['下拉管','输入上升，NMOS 向下吸取的电流增加，输出电位随之下降。'],
 ['上拉管',diode?'上管栅漏相连，输出降低会加大上管源栅电压。上管立刻补充电流，限制了输出变化。':'上管源栅电压固定，低频增量电流只通过输出电导随输出变化。'],
 ['增益',diode?'上管的小信号负载约为跨导的倒数，所以增益常受两管跨导之比限制。':'两管饱和时，输出端看见两个较大的输出电阻并联。还应验算两管保持饱和所需的电压范围。']])
}
register('404/u1',activeLoad());
register('404/u2',activeLoad(true));


function outputStage(mode){
 const a=mode==='A',ab=mode==='AB',mos=mode==='C';
 const emf=(x,y)=>ring(x,y,18)+ct(x,y-1,'+')+ct(x,y+13,'−')+ct(x-25,y+6,'VBB/2','end',16);
 let s=net(0,transistor(236,103,mos?'pm':'n')+wire('M278 55V36M278 151V174')+supply(278,36,mos?'VDD':'+VCC')+ct(320,109,mos?'MP':'QN')+farrow(357,68,0,65));
 s+=net(1,(a?iSource(278,245)+wire('M278 174V211M278 279V313')+ct(317,251,'IQ'):transistor(236,245,mos?'nm':'p')+wire('M278 174V197M278 293V313')+ct(320,251,mos?'MN':'QP'))+supply(278,313,mos?'VSS':'−VEE',false)+farrow(357,213,0,64));
 s+=net(2,pt(278,174)+wire('M278 174H452M429 174V212M429 279V303')+port(452,174,'vo','start')+resistor(429,212,67,true)+pt(429,174)+ct(450,252,'RL','start')+ground(429,303));
 s+=net(3,(a?port(78,103,'vi')+wire('M78 103H206'):mos?port(78,103,'vp')+port(78,245,'vn')+wire('M78 103H206M78 245H206'):port(78,174,'vi')+pt(155,174)+wire('M78 174H155M206 103H155V245H206')+(ab?emf(155,136)+emf(155,212):'')));
 return schema(({A:'甲类 · 恒流下拉',B:'乙类 · 互补跟随',AB:'甲乙类 · 两个偏置压降',C:'互补共源输出 · 分别驱动'})[mode],352,s,[
  ['上支路',a?'静态时上管已经导通。输出升高，它需同时供给静态恒流源和负载。':mos?'上管栅电位降低会增大源栅电压。PMOS 上拉增强，向负载供电。':'正半周上管导通，把正电源的电流送往负载。上管电流增大时还要留出基极驱动余量。'],
  ['下支路',a?'恒流源吸收的电流不变。输出变负时负载向节点供电，上管所需电流随之减少，直到接近截止。':mos?'下管栅电位升高会增强下拉。输出接近负电源时，需检查下管是否离开饱和区。':'负半周下管从输出端吸收电流，电流经下管流向负电源。负载电压和负载电流同时为负。'],
  ['负载',a?'对输出节点列电流方程，上支路供给量等于下拉电流与负载电流的代数和。':'分别画出上下支路电流，再相减得到负载电流。取流向地为正时，它等于输出电压除以负载电阻。'],
  ['驱动方式',ab?'两只理想电压源表示实际偏置网络的作用。两基极间有预设压差，过零时能让两管都保留少量电流。':a?'输入驱动上管基极，输出从发射极取出。输入还需包含使静态输出为零的直流偏置。':mos?'两路栅压由前级和静态控制产生。跟随输入同向改变两路栅压时，共源输出会反相。':'两基极直接相连。输入幅度小而两管导电能力都很弱时，输出出现交越失真。']])
}
register('502/u0',outputStage('A'));
register('503/u1 505/u0',outputStage('B'));
register('504/u0',outputStage('AB'));
register('507/u1',outputStage('C'));
function oaDiagram(kind){
 const noninv=kind==='non',adder=kind==='add',diff=kind==='diff',int=kind==='int'||kind==='lossy',shunt=kind==='lossy',sub=kind==='sub';
 let top=wire('M255 106H213'),inpt='';
 if(noninv)top+=wire('M213 106H63')+port(63,106,'vi');
 else if(sub)top+=wire('M63 106H99M158 106H213V41H258M321 41H361V59')+port(63,106,'v₂')+resistor(99,106,59)+ct(128,88,'R₃')+resistor(258,41,63)+ct(289,23,'R₄')+pt(213,106)+ground(361,59);
 else top+=wire('M213 106V76H167V88')+ground(167,88);
 if(noninv)inpt+=ground(63,161)+wire('M63 161V140H99');
 else inpt+=port(63,140,adder||sub?'v₁':'vi')+wire('M63 140H99');
 inpt+=(diff?cap(99,140,59):resistor(99,140,59))+ct(128,sub?165:122,diff?'C':adder||sub?'R₁':int?'R':'Rg')+wire('M158 140H213');
 if(adder)inpt+=wire('M63 207H99M158 207H213')+resistor(99,207,59)+ct(128,189,'R₂')+port(63,207,'v₂')+pt(213,207);
 let s=net(0,top+inpt);
 s+=net(1,opamp(255,123,76)+wire('M213 140H255M331 123H446')+pt(213,140)+port(446,123,'vo','start')+ct(230,163,'v−')+pt(393,123));
 s+=net(2,wire('M213 140V222H267M339 222H393V123')+(int?cap(267,222,72):resistor(267,222,72))+ct(303,200,int?'C':sub?'R₂':'Rf')+(shunt?wire('M213 222V284H267M339 284H393V222')+resistor(267,284,72)+ct(303,266,'Rf')+pt(213,222)+pt(393,222):''));
 const [title,src,ret]=({
 inv:['反相比例','信号经输入电阻到求和点，同相端接地。输入电流约为输入电压除以输入电阻。','输出降低才能把输入送来的正电流经反馈电阻引走。因此增益为负，幅值为反馈电阻与输入电阻之比。'],
 non:['同相比例','输入直接接到同相端，理想输入电流为零。反相端通过两个电阻感知输出。','反相端电压是输出的分压值。令它接近输入，就得到 $1+R_f/R_g$。'],
 add:['反相求和','两个信号各有一只输入电阻。先分别求电流，再在同一个节点相加。','反馈电阻承担两路输入电流的和。增大某一路的输入电阻，只会降低该路权重。'],
 sub:['四电阻差分','同相端先取第二路分压，随后用这一电位计算第一路输入电流。','若 $R_2/R_1=R_4/R_3=k$，输出为 $k(v_2-v_1)$。电阻比稍有不等，共模就可能漏到输出。'],
 int:['理想积分','输入电阻将电压变为电流。电容保留上一时刻的电荷，解题时还要给定初始输出。','正的恒定输入电流给电容充电，输出以恒定负斜率移动。纯电容反馈没有直流泄放路径。'],
 lossy:['实用积分','直流时电容开路，先看输出会被偏置推向哪里。频率足够高时电容阻抗才更小。','并联电阻提供直流通路。超过 $1/(2\\pi R_f C)$ 后，电容分流逐渐占主导。'],
 diff:['理想微分','输入电容响应变化率，输入保持不变时无持续电流。','反馈电阻把输入电流转换成反相输出。理想微分器对高频噪声十分敏感。']})[kind];
 return schema(title+' · 先写反相端电流方程',shunt?315:259,s,[
 ['信号输入',src],['运放端口','先验证负反馈、线性输出范围和环路增益。条件成立时两端电位近似相等，理想输入端均不吸电流。'],['反馈支路',ret]])
}
register('606/u1 807/u1',oaDiagram('inv'));
register('606/u2 807/u0',oaDiagram('non'));
register('607/u0',oaDiagram('add'));
register('607/u1',oaDiagram('sub'));
register('608/u0',oaDiagram('int'));
register('608/u1',oaDiagram('lossy'));
register('608/u2',oaDiagram('diff'));


function feedbackDiagram(dist=false){
 let s=net(0,port(49,94,'xs')+farrow(53,94,48,0)+ring(121,94,20)+ct(121,101,'Σ')+ct(87,82,'+')+ct(102,134,'−')+(dist?ct(121,27,'ni')+farrow(121,34,0,40)+ct(140,60,'+'):''));
 s+=net(1,farrow(141,94,66,0)+ct(173,80,'xd')+blk(207,62,88,64,'A',23)+(dist?farrow(295,94,44,0)+ring(359,94,20)+ct(359,101,'Σ')+ct(359,27,'no')+farrow(359,34,0,40)+ct(377,60,'+')+ct(325,81,'+')+wire('M379 94H452'):wire('M295 94H452'))+port(452,94,'xo','start'));
 s+=net(2,pt(408,94)+wire('M408 94V194H349')+farrow(349,194,-54,0)+blk(207,164,88,60,'B',23)+wire('M207 194H121')+ct(161,181,'xf')+farrow(121,194,0,-80));
 return schema(dist?'噪声从哪里进入反馈环':'负反馈环路 · 约定返回量在输入端相减',252,s,[
 ['比较端',dist?'输入噪声和信号一起进入比较点。增大环路增益不会改善这两项之间的信噪比。':'比较点把反馈量从输入量中扣除，之后才由放大器处理。正负号已体现在比较点。'],
 ['前向通路',dist?'附加输出噪声在放大器之后、取样点之前进入。保持输入为零列式，得到它到输出的传递函数为 $1/(1+AB)$。':'前向网络放大的是两者之差。把输出代回输入侧并整理，闭环增益为 $A/(1+AB)$。'],
 ['返回通路',dist?'把输出噪声源移到取样点之后，反馈网络就无法感知它，分析时应先圈出取样位置。':'从输出出发沿 B 回到比较点，再沿 A 返回输出。检查 $AB$ 是否无量纲，并在高频考虑它的相位。']])
}
register('801/u0 802/u0 901/u0',feedbackDiagram());
register('805/u0',feedbackDiagram(true));
function twoNodeDiagram(zero=false){
 let s=net(0,wire('M53 131H172M92 131V173M92 241V273M172 131V173M172 241V273')+resistor(92,173,68,true)+cap(172,173,68,true)+pt(92,131)+ct(75,214,'R₁','end')+ct(203,214,'C₁')+port(53,131,'vx')+ground(92,273)+ground(172,273));
 s+=net(1,pt(172,131)+pt(379,131)+(zero?wire('M172 131V57H194M249 57H301M355 57H379V131')+resistor(194,57,55)+ct(222,35,'Rz')+cap(301,57,54)+ct(328,27,'Cc'):wire('M172 131V57H232M319 57H379V131')+cap(232,57,87)+ct(276,27,'Cc'))+farrow(241,93,69,0));
 s+=net(2,wire('M290 131H461M290 131V173M290 241V273M356 131V173M356 241V273M425 131V173M425 241V273')+iSource(290,207,1,true)+ct(282,162,'gm₂ vx','end')+ground(290,273)+resistor(356,173,68,true)+pt(356,131)+ct(336,214,'R₂')+ground(356,273)+cap(425,173,68,true)+pt(425,131)+ct(457,214,'C₂')+ground(425,273)+port(461,131,'vo','start'));
 return schema(zero?'两级运放 · 串联调零电阻':'两级运放 · 从第一级输出看米勒补偿',301,s,[
 ['第一级输出','左端是第一级的输出节点，其对地电阻和电容分别归入 $R_1$、$C_1$。外部驱动电流未画出。'],
 [zero?'调零支路':'跨接支路',zero?'串入电阻后，直接从左侧送往右端的电流受到限制。若 $R_z=1/g_{m2}$，理想两节点模型的有限零点移到无穷远。':'箭头表示跨接电流的参考方向。米勒放大和前馈零点来自同一只电容，只做对地等效会丢失前馈通路。'],
 ['第二级输出','令输出电压为零，右端对地电阻、电容的电流也为零。求跨接电流与受控源下拉电流恰好相等的复频率，就能找到零点。']])
}
register('706/u0 905/u0 906/u0',twoNodeDiagram());
register('906/u1',twoNodeDiagram(true));
function thermalDiagram(){
 let s=net(0,iSource(67,137,-1)+wire('M67 103V66H121M67 171V196')+ct(38,143,'P')+ground(67,196)+port(67,66,'Tj'));
 s+=net(1,resistor(121,66,85)+ct(163,41,'θJC')+wire('M206 66H259')+pt(232,66)+ct(232,95,'TC'));
 s+=net(2,resistor(259,66,77)+ct(298,41,'θCS')+wire('M336 66H384')+pt(360,66)+ct(360,95,'TS')+resistor(384,66,72)+ct(420,41,'θSA')+wire('M456 66H472V117M472 157V196')+ring(472,137,20)+ct(472,135,'+')+ct(472,152,'−')+ct(437,143,'TA')+ground(472,196));
 return schema('稳态热路 · 温度对应电位，功耗对应电流',232,s,[
 ['结区','器件耗散功率从左端注入。温升是结温与环境温度之差，理想模型的参考地表示温标零点。'],
 ['结到外壳','若主要热流沿这条串联路径传递，结温与壳温差为功耗乘结壳热阻。'],
 ['界面和散热器','界面和散热器串联到环境。热流另有并行路径时要重新列热路，不能再把全部热阻直接相加。']])
}
register('208/u1',thermalDiagram());
function diagramFor(l,id){
 const key=l.id+'/'+id,c=CIRCUIT[key];if(!c)return guideFor(l,id);
 return `<figure class="circuit" data-circuit="${key}" data-step="0"><figcaption>${I('CircuitBoard',18)}${esc(c.title)}</figcaption>
 <svg viewBox="0 0 ${c.w} ${c.h}" role="img" aria-label="${esc(c.title+'。可用下方按钮高亮'+c.hints.map(h=>h[0]).join('、'))}" class="schematic">${c.markup}</svg>
 <div class="circuit-tabs" aria-label="分步读图">${c.hints.map(([t],k)=>B('circuitStep',`<i>${k+1}</i>${esc(t)}`,'chip'+(k?'':' on'),k,`aria-pressed="${!k}"`)).join('')}</div>
 <div class="net-note" aria-live="polite">${P(c.hints[0][1])}</div><ol class="circuit-paper">${c.hints.map(([t,v])=>`<li><b>${t}</b>　${M(v)}</li>`).join('')}</ol></figure>`
}
function circuitStep(b,v){
 const f=b.closest('[data-circuit]'),c=CIRCUIT[f.dataset.circuit];
 if(!c?.hints[v])return;
 f.dataset.step=v;$$('[data-act="circuitStep"]',f).forEach(t=>{let on=t.dataset.v===v;t.classList.toggle('on',on);t.setAttribute('aria-pressed',String(on))});
 let note=$('.net-note',f);note.innerHTML=P(c.hints[v][1]);fitMath(note)
}


function guideFor(l,id){
 const u=l.units[+id.slice(1)];if(!u?.guide)return '';
 const [title,how,doc,p,t,b,a,w,key]=u.guide;
 const width=clamp(Math.round(w*(doc<10?1.36:2.1)),320,676);
 return `<div class="guided"><h3>${I('ScanLine',17)}${esc(title)}</h3><div class="guided-figure" style="max-width:${width}px">${preview(doc,p,t,b,(key?key+' · ':'')+bookShort(doc),a,w)}</div>${P(how)}${key?A('examq/'+key,'练这道题 · '+key+I('ArrowRight',14),'textlink'):''}</div>`
}


// practice

const gradeNames={yes:'能独立完成',seen:'看懂了解法',redo:'还需重做'};
const gradeIcon={yes:'CircleCheck',seen:'Eye',redo:'Repeat'};
const commonData={'1.9':['1.8'],'1.10':['1.8','1.9'],'1.16':['1.15'],'2.16':['2.15'],'3.22':['3.21'],'4.2':['4.1'],'4.13':['4.12'],'5.2':['5.1'],'5.4':['5.1','5.2'],'5.5':['5.1'],'5.6':['5.1'],'6.5':['6.4'],'7.9':['7.8'],'7.38':['7.37'],'8.8':['8.7'],'8.9':['8.7'],'8.14':['8.13'],'9.22':['9.16','6.15','9.21'],'9.23':['9.21'],'9.24':['6.15','9.23'],'B4':['A8']};
const originName=e=>e.doc!==20?'书后作业':({A:'课堂练习与小测',B:'思考题与比较表',C:'补充课堂问答'}[e.id[0]]);
let examFilter={query:'',source:'',grade:'',part:''},shownEx=[];
function examPage(k=''){
 const n=/^ch[1-9]$/.test(k)?+k[2]:0;
 if(examFilter.part!==k)examFilter={query:'',source:'',grade:k==='redo'?'redo':'',part:k};
 const opts=(items,val)=>items.map(([id,t])=>`<option value="${id}" ${val===id?'selected':''}>${t}</option>`).join('');
 return heads('作业与课堂题','58 道书后题与 20 组课堂练习、思考题。先看题图独立列式，卡住时只展开提示，最后对照完整题解。',pdf(10,1,'书后作业总册','btn small')+pdf(20,1,'课堂附册','btn small'))+
 tabbar([['exam','全部'],...CH.slice(1).map(c=>['exam/ch'+c.id,chap(c.id)])],n?'exam/ch'+n:'exam')+
 `<div class="examfilters"><input type="search" aria-label="筛选作业" placeholder="题号、电路或条件" id="examText" value="${esc(examFilter.query)}">
 <select aria-label="题目类型" id="examSource">${opts([['','全部题型'],['book','书后作业'],['class','全部课堂题'],['A','A · 课堂练习与小测'],['B','B · 思考题与比较表'],['C','C · 补充问答']],examFilter.source)}</select>
 <select aria-label="完成情况" id="examGrade">${opts([['','全部进度'],['new','未自评'],...Object.entries(gradeNames)],examFilter.grade)}</select>
 ${B('randomEx',I('Shuffle',15)+'随机一题','btn small')}</div>
 <div id="examList" data-ch="${n}"></div>`
}
function filterEx(){
 const box=$('#examList');if(!box)return;
 const n=+box.dataset.ch,query=$('#examText').value,source=$('#examSource').value,grade=$('#examGrade').value;
 Object.assign(examFilter,{query,source,grade});
 const words=query.trim().split(/\s+/).map(norm);
 const list=EX.filter(e=>(!n||e.ch===n)&&(!source||(source==='class'?e.doc===20:source==='book'?e.doc!==20:source===e.id[0]))&&(!grade||(S.grade[e.id]||'new')===grade)&&words.every(k=>norm([e.id,e.title,e.stem.join(''),e.hint,...e.related.map(id=>ls(id).title)].join(' ')).includes(k)));
 const groups=CH.slice(1).map(c=>[c,list.filter(e=>e.ch===c.id)]).filter(([c,a])=>a.length);
 shownEx=groups.flatMap(([c,a])=>a.map(e=>e.id));
 box.innerHTML=`<div class="spread smallnote"><span>找到 ${list.length} 组 · 独立完成 ${list.filter(e=>S.grade[e.id]==='yes').length} 组 · 待重做 ${list.filter(e=>S.grade[e.id]==='redo').length} 组</span>${B('clearEx','清除筛选','textlink')}</div>`+
 (groups.map(([c,arr])=>section(chTitle(c),pdf(c.id+10,1,'分章 PDF','textlink'))+
 `<div class="card grouped qcatalog ch${c.id}">${arr.map(e=>A('examq/'+e.id,`<i class="unitno">${e.id}</i><span><b>${esc(e.title)}</b><small>${originName(e)} · ${e.book?'教材 p.'+e.book+' · ':''}课件 ${e.slides} 页</small></span><em class="gstatus g${S.grade[e.id]||''}">${gradeNames[S.grade[e.id]]||'未自评'}</em>${I('ChevronRight',16)}`,'lessrow')).join('')}</div>`).join('')||empty('没有匹配的题目','试试更短的关键词，或清除题型和进度筛选。'))
}
function questionBlock(e,j){
 const [p,a,b,t,left,width]=e.parts[j],graph=preview(e.doc,p,a,t,(e.doc===20?'课件':'教材')+'原题',left,width);
 const figs=e.figures[j],labels=figs.map(([from,to,l,w],ix)=>'<div style="max-width:'+Math.max(285,Math.min(690,Math.round(w*2.11)))+'px">'+preview(e.doc,p,from,to,e.id+' · '+(e.doc===20?'课堂题图':'题图与条件')+(figs.length>1?' '+(ix+1):''),l,w)+'</div>');
 return `<section class="questionpart">${e.parts.length>1?'<h3>第 '+(j+1)+' 组</h3>':''}${P(e.stem[j])}${labels.length?'<div class="exfigs f'+figs.length+'">'+labels.join('')+'</div>':''}${e.id==='C3'&&j===1?'':details(I('ScanLine',16)+'核对原题与原注',graph,false,'delayed sourceoriginal')}</section>`
}
function selfButtons(e){
 const v=S.grade[e.id];
 return `<div class="actions">${Object.entries(gradeNames).map(([g,t])=>B('assess',I(gradeIcon[g],16)+t,'btn small '+(v===g?'primary':''),g,'aria-pressed="'+(v===g)+'"')).join('')}</div>
 <p class="smallnote" role="status">${v?'已记录为“'+gradeNames[v]+'”。再次点击可以撤销。':'选择“还需重做”会将本题加入错题本。'}</p>`
}
function examDetail(e){
 const key='e:'+e.id,links=commonData[e.id]||[],opt=shownEx.includes(e.id)&&shownEx.length>1?shownEx:EX.map(t=>t.id),i=opt.indexOf(e.id);
 const prev=ex(opt[i-1]),next=ex(opt[i+1]),back=shownEx.includes(e.id)?'exam'+(examFilter.part?'/'+examFilter.part:''):'exam/ch'+e.ch;
 const refs=(e.total?pdf(10,e.total,'总册第 '+e.total+' 页'):'')+pdf(e.doc,e.page,(e.doc===20?'附册':'分章')+'第 '+e.page+(e.page===e.end?'':'–'+e.end)+' 页')+(e.book?pdf(21,parseInt(e.book)+19,'教材 p.'+e.book):'')+e.slides.split('、').map(ps=>pdf(e.ch,parseInt(ps),'课件 '+ps+' 页')).join('');
 const c=ls(e.related[0]);
 return `<div class="ch${e.ch} questionpage">`+heads(esc(e.id)+'　'+esc(e.title),'',markBtn(key,true)+noteBtn(key)+ib('copy','Link','复制题目链接','examq/'+e.id),A(back,I('ArrowLeft',15)+' 题目列表')+'　/　'+chap(e.ch)+' · '+originName(e))+
 `<div class="twocol"><article>
 <div class="card reader"><div class="spread"><h2>${I('ScrollText')}题目</h2>${pdf(e.doc,e.page,'打开原页','textlink')}</div>
 ${e.parts.map((p,j)=>questionBlock(e,j)).join('')}
 ${questionParams(e)}
 ${links.length?details(I('Link2',16)+'前题中的电路与条件 · '+links.length,links.map(id=>'<h3>'+A('examq/'+id,id+' '+ex(id).title,'textlink')+'</h3>'+questionBlock(ex(id),0)).join(''),false,'delayed'):''}
 ${coachDetail(e)}
 ${details(I('PencilLine',16)+'写下我的解法',`<textarea id="examDraft" aria-label="我的解法" rows="6" maxlength="18000" placeholder="已知量、模型假设、关键方程与最后的数值……">${esc(S.notes[key])}</textarea><small class="smallnote">和本题笔记同步，输入时自动保存在本机。</small>`)}
 ${details(I('Lightbulb',16)+'起手提示',call(M(e.hint)),false,'exhint')}
 ${details(I('Target',16)+'核对结论与适用条件',P(e.key),false,'exkey')}
 ${details(I('BookOpenCheck',16)+'分步解答与原图',`<p class="smallnote">下方直接显示题解。点击任一页可放大阅读。</p>`+e.answer.map(([p,a,b])=>preview(e.doc,p,a,b,e.id+' · 解题过程')).join('')+`<div class="actions">${pdf(e.doc,e.page,'阅读完整 PDF','btn small')+B('dlPDF',I('Download',16)+'下载该册','btn small',e.doc)}</div>`,false,'delayed longanswer')}
 </div>
 <section class="card reader assessment"><h2>这道题能独立完成吗？</h2><div id="gradeTools">${selfButtons(e)}</div></section>
 <nav class="lessonprevnext">${prev?A('examq/'+prev.id,'<small>上一题</small>'+prev.id+' '+prev.title):A(back,'返回题目列表')}${next?A('examq/'+next.id,'<small>下一题</small>'+next.id+' '+next.title):A('progress','查看学习记录')}</nav></article>
 <aside class="rightcol"><div class="card rail"><h3>${I('Network')}对应知识点</h3>${e.related.map(id=>lt(id)).join('')}${A('lab/'+c.lab,I('FlaskConical',16)+LABS[c.lab].title,'ref')}</div>
 <div class="card rail"><h3>${I('LibraryBig')}原文位置</h3>${refs}${A('library/fix','题面疑点与处理','textlink')}</div>
 <div class="card rail"><h3>继续练习</h3>${A('exam/ch'+e.ch,'本章作业','textlink')+A('quiz/l'+c.id,'相关自测','textlink')+A('saved/wrong','查看错题','textlink')}</div></aside></div></div>`
}
function afterPage(){filterEx();if(typeof mountWork==='function')mountWork()}
function workAction(a,v,b){
 if(a==='assess'&&ex(args[0])&&gradeNames[v]){
  const id=args[0];if(S.grade[id]===v)delete S.grade[id];else S.grade[id]=v;save();side();$('#gradeTools').innerHTML=selfButtons(ex(id))
 }else if(a==='randomEx'){if(shownEx.length)go('examq/'+shuffle(shownEx)[0]);else toast('请先清除筛选')}
 else if(a==='clearEx'){examFilter={query:'',source:'',grade:'',part:''};if(args[0])go('exam');else render()}
 else if(typeof expAction==='function'&&expAction(a,v,b))return true;
 else return false;
 return true
}
function workInput(b){
 if(['examText','examSource','examGrade'].includes(b.id))filterEx();
 if(b.id==='examDraft'){
  const key='e:'+args[0];if(b.value.trim())S.notes[key]=b.value;else delete S.notes[key];save();
  const noteEl=$('[data-act=note]');if(noteEl&&noteEl.dataset.v===key&&noteEl.textContent!==(S.notes[key]?'我的笔记':'笔记'))noteEl.outerHTML=noteBtn(key)
 }
 if(typeof expInput==='function')expInput(b);
 if(typeof paperInput==='function')paperInput(b)
}

function questionParams(e){
 const x=e.id,unit=R`本题按室温 $V_T=26\,\mathrm{mV}$。`;
 let text='',refs='',img='';
 const tag=(n,t)=>pdf(21,n+19,t+' · p.'+n);
 if(x==='2.6'){text=R`高电流估算取基区方阻约 $100\,\Omega/\square$，埋层方阻约 $20\,\Omega/\square$，外延层电阻率 $5\,\Omega\cdot\mathrm{cm}$。版图刻度以微米计。`;refs=tag(93,'标准管的估算')+tag(97,'寄生电容')}
 if(['2.19','2.20','2.21'].includes(x)){
  text='图 2.68 横轴单位为千平方密耳，纵轴是百分数。图 2.69 为双对数坐标，4 英寸晶圆对应同一面积下模片总数最少的直线。';
  img=preview(21,165,250,603,'教材图 2.68 · 面积与成品率',99,403)+preview(21,166,94,426,'教材图 2.69 · 每片晶圆上的模片数',136,330)
 }
 if(['3.10','4.1','4.2','4.12','4.13','4.16'].includes(x)){
  text=unit+R`高压 npn 参数取 $\beta_F=200$、$V_A=130\,\mathrm V$、$I_S=5\times10^{-15}\,\mathrm A$。高压 pnp 取 $\beta_F=50$、$\lvert V_A\rvert=50\,\mathrm V$、$I_S=2\times10^{-15}\,\mathrm A$。若题目指定忽略某项，按题设简化。`;refs=tag(99,'图 2.30')+tag(105,'图 2.35')
 }
 if(['2.15','2.16','4.23','4.36','6.15','9.22','9.23','9.24'].includes(x)){
  text=R`教材表 2.4 取 $t_{ox}=8\,\mathrm{nm}$，电子、空穴迁移率分别为 450、150 cm²/(V·s)，侧向扩散 $L_d=0.09\,\mu\mathrm m$，$V_{tn}=0.6\,\mathrm V$，$V_{tp}=-0.8\,\mathrm V$。题目另给的量优先。`;img=preview(21,146,88,746,'教材表 2.4 · CMOS 工艺参数',40,515)
 }
 if(x==='5.20'){text='按题图覆盖双极管电流增益和 PMOS 工艺跨导系数。';refs=tag(101,'图 2.32')+tag(126,'表 2.3')}
 if(x==='9.21'){text=R`图 9.60 配表 2.1。$k'_n\approx60.4$、$k'_p\approx30.2\,\mu\mathrm{A/V^2}$，$V_{tn}=\lvert V_{tp}\rvert=0.7\,\mathrm V$。`;refs=tag(124,'表 2.1')+tag(130,'有效沟道长')}
 if(x==='A3'){text=unit+'若采用课堂例题的输入电流，取 10 μA。同时可以考虑将整条特性曲线的最大值定为 50 nA。'}
 return text?details(I('Database',16)+'题中用到的数据与图表',P(text)+(refs?'<div class="trail">'+refs+'</div>':'')+img,false,'delayed parameters'):''
}


// review

const chapterSet=k=>/^\d$/.test(k)?[CH[+k]]:CH;
const navTotal=(labels)=>`<div class="statline">${labels.map(([t,x,n])=>`<div><span>${t}</span><b>${x}<small> / ${n}</small></b>${bar(x,n)}</div>`).join('')}</div>`;
const scopeKeys=list=>list.flatMap(l=>lItems(l).map(([id])=>l.id+'/'+id));
function scopePage(k){
 if(k==='plan')return coveragePage();
 const items=chapterSet(k).flatMap(c=>by(c.id));
 return heads('考点清单','逐条判断自己能否解释原理、画出等效电路、独立复算。每一项都能跳到对应推导，掌握标记与正文同步。',A('formula'+(k?'/'+k:''),I('SquareFunction',16)+'公式与方法','btn small')+ib('print','Printer','打印本页'))+
 scopeFirst(k)+ctabs('scope',k)+`<div id="scopeStat" class="card"></div><div class="studyfilters"><input type="search" id="scopeText" placeholder="查考点、题型或小节" aria-label="搜索考点"><select id="scopeType" aria-label="考点类型"><option value="">全部条目</option><option value="u">知识点</option><option value="x">例题</option></select><select id="scopeStatus" aria-label="掌握情况"><option value="">全部进度</option><option value="new">待掌握</option><option value="yes">已掌握</option></select>${B('scopeAll','全部展开','btn small')+B('scopeNone','全部收起','btn small')}</div><div class="smallnote" id="scopeCount"></div><div class="iscope">`+
 chapterSet(k).map(c=>`<section class="isch ch${c.id}" data-sg="${c.id}">${section(chTitle(c),A('chapter/'+c.id,'本章目录 '+I('ArrowRight',15),'textlink'))}<div class="card grouped">`+by(c.id).map((l,j)=>{
  const exercises=forEx(l),num=numerical.some(([id])=>l.id===id);
  return `<details class="scopelesson" data-slesson="${l.id}" ${k!==undefined||j===0?'open':''}>
  <summary><i class="unitno">${sec(l)}</i><span>${l.title}</span><small data-stotal="${l.id}"></small>${I('ChevronDown',16)}</summary>
  <div class="scbody">${P(l.ask)}${A('lesson/'+l.id+'/begin',I('Calculator',15)+'起步题 · '+firstTag(l.id),'textlink')}<div class="scunits">${lItems(l).map(([id,u])=>{
   const key=l.id+'/'+id;
   return `<div class="scunit" data-sunit="${key}">${A('lesson/'+key,'<small>'+(id[0]==='u'?'知识':'例题')+' '+(+id.slice(1)+1)+'</small><b>'+esc(u.title)+'</b>')+partFlag(key)}</div>`
  }).join('')}</div>
  <div class="trail">${A('lesson/'+l.id+'/method','方法与易错点','ref')+A('lab/'+l.lab,I('FlaskConical',14)+'互动图','ref')+A('quiz/l'+l.id,'自测 '+answersOf(l.tests)+'/'+l.tests.length,'ref')+(num?A('train/'+l.id,'变式计算','ref'):'')+exercises.map(e=>A('examq/'+e.id,e.id,'ref','title="'+esc(e.title)+'"')).join('')}</div></div></details>`
 }).join('')+'</div></section>').join('')+'</div>'+call('清单按教学计划、九章课件和练习编排。实际考试范围以课程通知为准。')
}
const partLookup=Object.fromEntries(LS.flatMap(l=>lItems(l).map(([id,u])=>[l.id+'/'+id,{l,id,u,t:norm([u.title,sec(l),l.title,l.ask,u.ask,u.q].join(' '))}])));
function refreshScope(reason=''){
 if(!$('#scopeStat'))return;
 const txt=norm($('#scopeText').value),type=$('#scopeType').value,status=$('#scopeStatus').value;
 let count=0;
 const lessons=chapterSet(args[0]).flatMap(c=>by(c.id)),keys=scopeKeys(lessons);
 const arr=NS=>[NS.filter(id=>S.master[id]).length,NS.length];
 $('#scopeStat').innerHTML=navTotal([['掌握知识点',...arr(keys.filter(id=>id.includes('/u')))],['能独立做例题',...arr(keys.filter(id=>id.includes('/x')))],['已读小节',lessons.filter(l=>S.read[l.id]).length,lessons.length],['答对自测',answersOf(lessons.flatMap(l=>l.tests)),lessons.length*4]]);
 for(const section of $$('[data-sg]')){
  let m=0;
  for(const el of $$('[data-slesson]',section)){
   const id=el.dataset.slesson,nodes=$$('[data-sunit]',el);
   let n=0,done=0;
   for(const node of nodes){
    const key=node.dataset.sunit,z=partLookup[key],v=!!S.master[key];if(v)done++;
    node.hidden=!!((type&&z.id[0]!==type)||(status&&v!==(status==='yes'))||(txt&&!z.t.includes(txt)));
    if(!node.hidden)n++
   }
   el.hidden=!n;if(n&&(reason==='all'||(reason==='filter'&&(txt||type||status))))el.open=true;
   if(reason==='none')el.open=false;
   const tag=$('[data-stotal]',el);tag.textContent=done+' / '+nodes.length;tag.classList.toggle('pass',done===nodes.length);m+=n
  }
  section.hidden=!m;count+=m
 }
 $('#scopeCount').textContent=count?'当前显示 '+count+' 项，同一小节右侧数字为已掌握项数。':'当前筛选下没有条目，请尝试其他条件。'
}
function formulaPage(k){
 return heads('公式与方法','按题目要解决的问题查公式。先确定模型和假设，代入后再检查单位、符号和极限情况。',A('library/term','符号速查','btn small')+B('print',I('Printer',16)+'打印筛选结果','btn small'))+
 ctabs('formula',k)+`<div class="studyfilters"><input type="search" id="formulaText" placeholder="输入 g_m、跨导、截止频率、反馈……" aria-label="搜索公式与方法"><select aria-label="显示内容" id="formulaMode"><option value="">公式、方法与易错点</option><option value="short">只看公式</option><option value="marks">已收藏的公式</option></select><small id="formulaCount"></small></div><div id="formulaList"></div>`
}
function filterFormula(){
 const box=$('#formulaList');if(!box)return;
 const txt=$('#formulaText').value.split(/\s+/).map(norm),mode=$('#formulaMode').value;
 let count=0;
 box.innerHTML=chapterSet(args[0]).map(c=>{
  const arr=by(c.id).filter(l=>{
   const s=norm([l.formula,l.title,sec(l),l.ask,l.method,l.risk,l.units.map(u=>u.title).join(' ')].join(' '));
   return txt.every(t=>s.includes(t))&&(mode!=='marks'||S.marks['f:'+l.id])
  });count+=arr.length;
  if(!arr.length)return '';
  return `<section class="ch${c.id} formulaGroup">${section(chTitle(c),A('scope/'+c.id,'考点清单 '+I('ArrowRight',15),'textlink'))}<div class="fgrid">`+arr.map(l=>{
   const key='f:'+l.id;
   return `<article class="card icformula" id="formula-${l.id}"><div class="spread">${A('lesson/'+l.id+'/method','<i class="unitno">'+sec(l)+'</i> <b>'+l.title+'</b>','formulalink')}<div class="inline">${markBtn(key)}</div></div>
   <div class="mathband">${tex(l.formula,true)}</div>${mode==='short'?'':P(l.method)+call(M(l.risk),'caution')+`<div class="trail">${lt(l.id,'查看推导')+A('lab/'+l.lab,'调参数','ref')+(numerical.some(z=>z[0]===l.id)?A('train/'+l.id,'变式计算','ref'):'')+forEx(l).slice(0,4).map(e=>A('examq/'+e.id,e.id,'ref')).join('')}</div>`}</article>`
  }).join('')+'</div></section>'
 }).join('')||empty('没有匹配的公式','更换关键字或筛选条件，点击书签可收藏公式。');
 $('#formulaCount').textContent=count+' 项';fitMath(box)
}
function resolveKey(key){
 const [type,id]=key.split(':');let l=ls(id),u=partLookup[id],q=qby(id),e=ex(id),b=LABS[id];
 if(type==='l'&&l)return {title:sec(l)+' '+l.title,url:'lesson/'+l.id,kind:'小节',text:l.ask,ch:l.ch};
 if(type==='p'&&u?.l)return {title:u.u.title,url:'lesson/'+id,kind:u.id[0]==='x'?'例题':'知识点',text:u.u.q||u.l.title,ch:u.l.ch};
 if(type==='f'&&l)return {title:sec(l)+' '+l.title,url:'lesson/'+id+'/method',kind:'公式',text:'$$'+l.formula+'$$',ch:l.ch};
 if(type==='q'&&q)return {title:sec(ls(q.lesson))+' '+ls(q.lesson).title+' · 第 '+q.id.split('-')[1]+' 题',url:'quiz/'+q.id,kind:'自测',text:q.q,ch:q.ch};
 if(type==='e'&&e)return {title:e.id+' '+e.title,url:'examq/'+id,kind:originName(e),text:e.stem[0],ch:e.ch};
 if(type==='b'&&b)return {title:b.title,url:'lab/'+id,kind:'互动模型',text:b.prompt,ch:b.lessons[0].ch};
 if(type==='exp'&&/^[1-4]$/.test(id)&&EXTRA.experiments?.[+id-1])return {title:EXTRA.experiments[+id-1].title,url:'experiments/'+id,kind:'实验要求',text:'实验 '+id+' · 数据、操作与总结'};
 if(type==='case'&&CH[id]?.id)return {title:EXTRA.case[+id-1].title,url:'case/'+id,kind:'综合题',text:CH[id].name,ch:+id};
 if(type==='t'&&TERMS[id]?.links){const t=TERMS[id];return {title:t.title,url:'library/term/'+t.links[0][0]+'/'+id,kind:'符号',text:t.symbol+'　'+t.meaning,ch:+t.links[0][0]}}
 return null
}
function savedPage(k='wrong'){
 if(!['wrong','mark','note','past'].includes(k))k='wrong';
 const past=QS.filter(q=>S.answers[q.id]?.ok&&S.answers[q.id].miss).map(q=>'q:'+q.id),list={wrong:wrong(),mark:Object.keys(S.marks).sort((a,b)=>S.marks[b]-S.marks[a]),note:Object.keys(S.notes).reverse(),past};
 const count=name=>list[name].length,paths={wrong:'待订正',mark:'收藏',note:'笔记',past:'已订正自测'};
 const arr=list[k].map(id=>[id,resolveKey(id)]).filter(z=>z[1]),nw=arr.filter(([id])=>id.startsWith('q:')).length;
 return heads('错题与收藏','自测按最近一次答案归类。作业选择“还需重做”后会出现在这里，完成后可回题目重新自评。',A('progress','学习记录','btn small')+B('backup',I('Download',16)+'备份','btn small'))+
 tabbar(Object.keys(paths).map(s=>['saved/'+s,paths[s]+' · '+count(s)]),'saved/'+k)+
 (arr.length?`<div class="studyfilters"><input type="search" id="savedFilter" placeholder="按关键字或题号筛选" aria-label="搜索记录">${k==='wrong'&&nw?A('quiz/wrong',I('Repeat',15)+'重练自测 · '+nw,'btn small primary'):''}${k==='wrong'&&nw<arr.length?A('exam/redo','重做作业 · '+(arr.length-nw),'btn small'):''}${k==='note'?B('exportNotes',I('Download',15)+'导出笔记','btn small'):''}</div><div class="saveditems">`+
 arr.map(([id,t])=>{
  const prev=id.startsWith('q:')&&S.answers[id.slice(2)],n=S.notes[id];
  return `<section class="card savedentry ch${t.ch??1}" data-save-id="${esc(id)}"><div class="spread"><div class="inline">${badge(t.kind)}${prev?'<small>已答 '+prev.count+' 次 · 曾错 '+prev.miss+' 次</small>':''}</div>${markBtn(id)}</div><h3>${A(t.url,esc(t.title))}</h3><div class="saveteaser">${M(t.text)}</div>
   ${n?'<div class="notetext">'+esc(n)+'</div>':''}<div class="actions">${A(t.url,(k==='wrong'?'重新练习':'打开')+I('ArrowRight',15),'btn small')+noteBtn(id)}</div></section>`
 }).join('')+'</div><div id="savedEmpty" hidden>'+empty('没有匹配的记录','换一个关键词或清空搜索框。')+'</div>':
 empty(['wrong','past'].includes(k)?'这里暂时没有题目':k==='note'?'还没有笔记':'还没有收藏',k==='wrong'?'做一次入门自测，答错的题会自动收进来。':k==='note'?'在小节、互动实验和作业里写下你的推导或观察。':'学习时用书签标记值得再看的内容。',A('quiz/diag','入门自测','btn primary')+A('chapter/1','开始学习','btn')))
}
function exportNotes(){
 const md=Object.entries(S.notes).map(([id,v])=>{const t=resolveKey(id);return t?'## ['+t.title+']('+host+'#'+t.url+')\n\n'+v.split('\n').map(x=>'> '+x).join('\n'):''}).filter(Boolean);
 download('# 集成电路与系统分析设计方法 · 我的笔记\n\n'+md.join('\n\n')+'\n','集成电路-学习笔记.md','text/markdown;charset=utf-8')
}

const deckKinds={p:'知识点',x:'例题',f:'方法',t:'符号',e:'作业与课堂题'};
const CARDS=[
 ...LS.flatMap(l=>[
  ...lItems(l).map(([id,u])=>({id:'p:'+l.id+'/'+id,kind:u.steps?'x':'p',title:u.title,lid:l.id,ch:l.ch,u,l})),
  {id:'f:'+l.id,kind:'f',title:l.title,lid:l.id,ch:l.ch,l}
 ]),
 ...TERMS.map((t,i)=>({id:'t:'+i,kind:'t',title:t.title,lid:t.links[0],ch:+t.links[0][0],t})),
 ...EX.map(e=>({id:'e:'+e.id,kind:'e',title:e.id+' '+e.title,lid:e.related[0],ch:e.ch,e}))
];
const CARDINDEX=Object.fromEntries(CARDS.map(c=>[c.id,c]));
const isDue=c=>S.recall[c.id]?.due<=Date.now(),hasRecall=c=>!!S.recall[c.id],comfortable=c=>S.recall[c.id]?.level===2;
const deckName=k=>({all:'全课回忆',mix:'随机 15 张',due:'到期复习',retry:'需要再想'}[k]||deckKinds[k]||ls(k)?.title||(/^ch[0-9]$/.test(k)?chap(+k[2])+' · '+CH[k[2]].name:'闭卷回忆'));
function deckCards(k){
 if(k==='due')return CARDS.filter(isDue);
 if(k==='retry')return CARDS.filter(c=>S.recall[c.id]?.level===0);
 if(k==='all'||k==='mix')return CARDS;
 if(ls(k))return CARDS.filter(c=>c.kind==='t'?c.t.links.includes(k):c.kind==='e'?c.e.related.includes(k):c.lid===k);
 if(/^ch[0-9]$/.test(k))return CARDS.filter(c=>c.ch===+k[2]);
 if(own(deckKinds,k))return CARDS.filter(c=>c.kind===k);
 return []
}
function startDeck(k,random=false){
 let a=deckCards(k);
 if(k==='mix'||random)a=shuffle(a);
 else a=a.map((c,i)=>[c,isDue(c)?0:!hasRecall(c)?1:2,i]).sort((x,y)=>x[1]-y[1]||x[2]-y[2]).map(x=>x[0]);
 if(k==='mix')a=a.slice(0,15);
 if(!a.length){delete S.deck[k];save();return null}
 const d={ids:a.map(c=>c.id),i:0,scores:{},changed:Date.now()};
 S.deck[k]=d;save();return d
}
let prevDeckEntry='';
function recallPage(k){
 if(!k){
  const done=CARDS.filter(hasRecall).length,due=CARDS.filter(isDue).length,r=deckCards('retry').length;
  const cont=Object.entries(S.deck).filter(([id,d])=>d.i&&d.i<d.ids.length).sort((a,b)=>b[1].changed-a[1].changed);
  return heads('闭卷回忆',`共 ${CARDS.length} 张卡。把解法说出来或在纸上写完，翻面核对后再决定什么时候重做。`,A('recall/mix',I('Shuffle',17)+'随机 15 张','btn primary'))+
  `<div class="card deckintro"><div class="spread"><h3>已练 ${done} / ${CARDS.length} 张</h3><small>能独立回答 ${CARDS.filter(comfortable).length} 张</small></div>${bar(done,CARDS.length)}
  <div class="actions">${A('recall/all','所有卡片','btn small')+A('recall/due','到期复习 · '+due,'btn small')+A('recall/retry','需要再想 · '+r,'btn small')}</div>
  <p class="smallnote">未想起的卡片 10 分钟后到期，看提示才想起的次日到期。独立回答的卡片从 3 天开始，连续答对后逐步延长到 30 天。自评只影响复习安排。</p></div>`+
  (cont.length?section('继续上次的练习')+'<div class="trail">'+cont.map(([id,d])=>A('recall/'+id,esc(deckName(id))+' · '+d.i+'/'+d.ids.length,'ref')).join('')+'</div>':'')+
  section('按内容选择')+'<div class="trail">'+Object.entries(deckKinds).map(([t,name])=>A('recall/'+t,name+' · '+deckCards(t).length,'chip')).join('')+'</div>'+
  section('分章回忆',A('scope','考点清单 '+I('ArrowRight',15),'textlink'))+
  `<div class="plain-grid">${CH.map(c=>{
    const k='ch'+c.id,a=deckCards(k),n=a.filter(hasRecall).length;
    return `<div class="card ch${c.id}"><div class="spread"><div><small class="eyetag">${chap(c.id)} · 已练 ${n}/${a.length}</small><h3>${c.name}</h3></div>${A('recall/'+k,'开始 '+I('ArrowRight',15),'btn small')}</div>${bar(n,a.length)}${details('按小节回忆',by(c.id).map(l=>A('recall/'+l.id,'<b>'+sec(l)+' '+l.title+'</b><small>'+deckCards(l.id).length+' 张</small>','qsmallrow')).join(''))}</div>`
  }).join('')}</div>`
 }
 if(!/^(?:all|mix|retry|due|[pxfte]|ch\d|\d{3})$/.test(k))return '';
 let d=S.deck[k];
 if(!d||(['due','retry','mix'].includes(k)&&d.i>=d.ids.length&&d.reviewed&&prevDeckEntry!==k))d=startDeck(k);
 prevDeckEntry=k;
 if(!d)return empty(k==='due'?'当前没有到期的卡片':'暂无需要重做的卡片','可以开始新一组，或者选择一个章节复习。',A('recall','选择卡组','btn primary'));
 const head=heads(esc(deckName(k)),'',A('recall',I('ArrowLeft',15)+'全部卡组','btn small')+B('deckShuffle',I('Shuffle',15)+'打乱余下卡片','btn small',k),'闭卷回忆');
 if(d.i>=d.ids.length){
  d.reviewed=true;save();
  const again=d.ids.filter(i=>d.scores[i]===0),tip=d.ids.filter(i=>d.scores[i]===1),yes=d.ids.filter(i=>d.scores[i]===2);
  return heads('本轮已完成',esc(deckName(k))+' · '+d.ids.length+' 张',A('recall','全部卡组','btn small')+B('deckAgain',I('Repeat',15)+'新一轮','btn primary',k))+
  `<div class="card"><h2>独立回答 ${yes.length} 张</h2>${bar(yes.length,d.ids.length)}<p class="smallnote">看提示才想起 ${tip.length} 张，未想起 ${again.length} 张。自评结果已计入到期复习。</p>
  <div class="actions">${again.length+tip.length?B('deckRepeat','只练不熟的卡片','btn primary',k):A('quiz/mix','混合自测','btn primary')}</div></div>`+
  (again.length+tip.length?section('回头看')+'<div class="card grouped">'+[...again,...tip].map(id=>{const c=CARDINDEX[id],link=resolveKey(id);return A(link.url,`<i class="unitno">${deckKinds[c.kind]}</i><span><b>${esc(c.title)}</b><small>${d.scores[id]?'有印象':'未想起'}</small></span>${I('ArrowRight',16)}`,'lessrow')}).join('')+'</div>':'')
 }
 const id=d.ids[d.i],c=CARDINDEX[id];if(!c)return '';
 const {kind,t,l,u,e}=c;
 let front='',back='';
 if(kind==='t'){front=`<div class="symbolprompt">${M(t.symbol)}</div>`+P('这个符号或缩写代表什么？它在电路里用来判断什么？');back='<h3>'+t.title+'</h3>'+P(t.meaning)}
 if(kind==='p'){front='<h2>'+u.title+'</h2>'+P(u.ask);back=body(u.body)+diagramFor(l,id.split('/')[1])}
 if(kind==='x'){front='<h2>'+u.title+'</h2>'+P(u.q);back=steps(u.steps)}
 if(kind==='f'){front='<h2>'+l.ask+'</h2>'+P('写出本节的关键关系，再指出一个会使它失效的条件。');back='<div class="mathband">'+tex(l.formula,true)+'</div>'+P(l.method)+call(M(l.risk),'caution')}
 if(kind==='e'){front='<h2>'+esc(c.title)+'</h2>'+e.parts.map((_,i)=>questionBlock(e,i)).join('')+questionParams(e);back=P(e.hint)+call(M(e.key))}
 const tgt=resolveKey(id);
 return head+`<div class="deckwrap ch${c.ch}"><article class="card reader deckcard"><div class="spread"><small class="eyetag">${chap(c.ch)} · ${deckKinds[kind]} · ${d.i+1}/${d.ids.length}</small><div class="inline">${noteBtn(id)+markBtn(id)}</div></div>${bar(d.i,d.ids.length)}
 <section class="deckfront">${front}</section><div id="deckReveal" class="actions">${B('deckShow',I('Eye',17)+'翻面核对','btn primary')+B('deckSkip','稍后再看','btn small',k,d.ids.length-d.i<=1?'disabled':'')}</div>
 <section id="deckBack" hidden><h3>核对思路</h3>${back}<div class="trail">${A(tgt.url,(kind==='e'?'完整题解':'查看讲解')+I('ArrowRight',15),'textlink')}${kind==='t'?t.links.map(x=>lt(x)).join(''):''}</div>
 <div class="deckgrades">${['没想起','提示后想起','能独立回答'].map((t,i)=>B('deckGrade','<b>'+t+'</b><small>'+['10 分钟后','1 天后',deckDays(id)+' 天后'][i]+'</small>','btn dg'+i,i)).join('')}</div></section></article>
 <footer class="deckfoot"><span>空格翻面 · 1 / 2 / 3 自评</span><div class="inline">${B('deckBack',I('ArrowLeft',14)+'上一张','textlink',k,!d.i?'disabled':'')+B('deckNew',I('RotateCcw',14)+'重新开始','textlink',k)}</div></footer></div>`
}
const deckDays=id=>Math.min(30,3*2**(S.recall[id]?.streak||0));
function deckKeyPress(a,v){
 const k=args[0],d=S.deck[k];if(!d)return;
 const id=d.ids[d.i];
 if(a==='deckShow'){
  $('#deckReveal').hidden=true;$('#deckBack').hidden=false;fitMath($('#deckBack'));loadVisibleSources($('#deckBack'));$('#content').focus({preventScroll:true});
  const box=$('#deckBack');if(box.getBoundingClientRect().bottom>innerHeight-15)box.scrollIntoView({block:'start'});return
 }
 if(a==='deckNew'){mod('从头练习这一组？',P('保留各卡片的历史自评和复习日期。')+'<div class="actions">'+B('deckAgain','开始新一轮','btn primary',k)+B('close','继续练习','btn')+'</div>');return}
 if(a==='deckGrade'){
  if(!id||$('#deckBack')?.hidden||![0,1,2].includes(+v))return;
  const prev=S.recall[id],now=Date.now();
  const interval=[6e5,864e5,864e5*deckDays(id)][+v];
  S.recall[id]={level:+v,time:now,due:now+interval,streak:+v===2?Math.min(5,1+(prev?.streak||0)):0,n:1+(prev?.n||0)};
  d.scores[id]=+v;d.i++
 }else if(a==='deckBack'&&d.i){d.i--}
 else if(a==='deckSkip'&&id&&d.i+1<d.ids.length)d.ids.push(...d.ids.splice(d.i,1));
 else if(a==='deckNew'||a==='deckAgain')startDeck(k,true);
 else if(a==='deckShuffle')d.ids=[...d.ids.slice(0,d.i),...shuffle(d.ids.slice(d.i))];
 else if(a==='deckRepeat'){d.ids=d.ids.filter(i=>d.scores[i]!==2);d.scores={};d.i=0}
 d.changed=Date.now();save();render()
}
function recallKey(e){
 if(e.repeat||!$('#deckBack'))return;
 if(e.code==='Space'&&$('#deckBack').hidden){e.preventDefault();deckKeyPress('deckShow')}
 if(['1','2','3'].includes(e.key)&&!$('#deckBack').hidden){e.preventDefault();deckKeyPress('deckGrade',String(+e.key-1))}
}

function progressPage(){
 const keys=scopeKeys(LS),attempted=QS.filter(q=>S.answers[q.id]),ok=answersOf(attempted),eok=EX.filter(e=>S.grade[e.id]==='yes').length;
 const chapterData=CH.map(c=>{
  const list=by(c.id),parts=scopeKeys(list),e=EX.filter(e=>e.ch===c.id),q=QS.filter(q=>q.ch===c.id),right=answersOf(q),a=q.filter(q=>S.answers[q.id]);
  return {c,list,parts,e,q,right,a,miss:a.length-right}
 });
 const weak=chapterData.filter(z=>z.miss).sort((a,b)=>b.miss-a.miss||b.miss/b.a.length-a.miss/a.a.length).slice(0,3);
 const last=ls(S.last),next=LS.find(l=>!S.read[l.id]),due=CARDS.filter(isDue).length;
 const trainings=Object.values(S.training),attempts=sum(trainings.map(t=>t.attempts||0)),solved=sum(trainings.map(t=>t.solved||0));
 return heads('学习记录','阅读、掌握和答题分别记录。重做题目后按最近一次结果统计，笔记和进度只保存在当前浏览器中。',B('backup',I('Download',16)+'导出备份','btn small primary')+B('settings',I('Upload',16)+'导入与设置','btn small'))+
 `<div class="card">${navTotal([['已读小节',readCount(),LS.length],['掌握知识与例题',keys.filter(k=>S.master[k]).length,keys.length],['已答对自测',ok,QS.length],['独立完成作业',eok,EX.length]])}
 <div class="smallnote statdetail">自测已做 ${attempted.length} 题，${attempted.length?'已答题正确率 '+percent(ok,attempted.length)+'%。':'答题后显示正确率。'}变式计算已提交 ${attempts} 次，答对 ${solved} 组。已练 ${CARDS.filter(hasRecall).length} 张回忆卡，${due} 张到期。</div><div class="tx-badge">${A('start','起步题独立算对 '+firstPass(Object.keys(FIRST))+' / '+Object.keys(FIRST).length,'textlink')+A('check','换题自检独立答对 '+transPassed()+' / '+TRAN.length,'textlink')}</div></div>`+
 section('下一步',A('saved','错题与收藏 '+I('ArrowRight',15),'textlink'))+
 `<div class="quickgrid">${last?quick('lesson/'+last.id+(S.anchor?'/'+S.anchor:''),'BookOpen','上次读到 '+sec(last),last.title):quick('lesson/101','BookOpen','从第一章开始',ls('101').title)}
 ${wrong().length?quick('saved/wrong','Repeat','待订正 '+wrong().length+' 项','先写错因，再独立复算'):next?quick('lesson/'+next.id,'BookOpenCheck','下一节未读内容',sec(next)+' '+next.title):quick('case','Route','串联九章','从指标复查整条信号链')}
 ${due?quick('recall/due','Brain','复习 '+due+' 张到期卡','翻面前先回想条件和关键步骤'):quick(attempted.length?'recall/mix':'quiz/diag','Target',attempted.length?'闭卷随机回忆':'做入门自测',attempted.length?'15 张卡片，覆盖不同类型':'20 道题初步定位薄弱环节')}</div>`+
 (weak.length?section('优先复习',A('quiz/wrong','重练错题','textlink'))+`<div class="card grouped">${weak.map(({c,a,miss})=>A('quiz/'+c.id,`<i class="unitno">${Z(c.id)}</i><span><b>${c.name}</b><small>已做 ${a.length} 题，当前错 ${miss} 题</small></span>${I('ArrowRight',16)}`,'lessrow ch'+c.id)).join('')}</div>`:'')+
 section('按章核对',A('scope','逐项检查 '+I('ArrowRight',15),'textlink'),'点开数字，直接回到相关复习页。')+`<div class="card grouped progtable"><div class="prrow prhead"><span>章节</span><span>已读</span><span>掌握</span><span>答对</span><span>作业</span></div>`+
 chapterData.map(({c,list,parts,e,q,right})=>{
  const cell=(path,n,m,t)=>A(path,`<b>${n}<small>/${m}</small></b>${bar(n,m)}`,'prcell','aria-label="'+esc(c.name+t+n+'项，共'+m+'项')+'"');
  return `<div class="prrow ch${c.id}">${A('chapter/'+c.id,'<i class="unitno">'+Z(c.id)+'</i><b>'+c.name+'</b>')+cell('chapter/'+c.id,readCount(c.id),list.length,'已读')+cell('scope/'+c.id,parts.filter(p=>S.master[p]).length,parts.length,'掌握')+cell('quiz/'+c.id,right,q.length,'答对')+(e.length?cell('exam/ch'+c.id,e.filter(z=>S.grade[z.id]==='yes').length,e.length,'作业'):'<small>—</small>')}</div>`
 }).join('')+'</div>'+
 section('限时练习与实验')+`<div class="quickgrid">${quick('papers','Timer','限时练习',Object.values(S.paper).filter(x=>x.end).length+' 份已交卷')+quick('experiments','Activity','课程实验',Object.keys(S.checks).filter(x=>S.checks[x]).length+' 项实验任务已核对')+quick('saved/note','NotebookPen','我的笔记',Object.keys(S.notes).length+' 份，可检索与导出')}</div>`+
 section('最近阅读的资料',A('library/source','资料库 '+I('ArrowRight',15),'textlink'))+
 `<div class="trail">${Object.entries(S.bookpages).filter(([id])=>DOC[id]).map(([id,n])=>pdf(+id,n,bookShort(+id)+' · '+n+' 页')).join('')||'<small>在资料库打开文件后，这里会保留每份资料的最近阅读位置。</small>'}</div>`
}
function mountReview(){
 refreshScope();filterFormula();
 if($('#formulaList')&&args[1]&&ls(args[1]))requestAnimationFrame(()=>jumpTo('formula-'+args[1]));
}
function reviewAction(a,v){
 if(a==='scopeAll')refreshScope('all');
 else if(a==='scopeNone')refreshScope('none');
 else if(a==='exportNotes')exportNotes();
 else if(a.startsWith('deck'))deckKeyPress(a,v);
 else return false;
 return true
}
function reviewInput(b){
 if(['scopeText','scopeType','scopeStatus'].includes(b.id))refreshScope('filter');
 if(['formulaText','formulaMode'].includes(b.id))filterFormula();
 if(b.id==='savedFilter'){
  const q=norm(b.value);
  const all=$$('[data-save-id]');
  all.forEach(el=>el.hidden=!norm(el.innerText+el.dataset.saveId+el.textContent).includes(q));
  $('#savedEmpty').hidden=all.some(el=>!el.hidden)
 }
}


// quiz
const inlineOrder=new Map(),inlineReset=new Set();
const answersOf=qs=>qs.filter(q=>S.answers[q.id]?.ok).length;
const quizGroup=id=>({diag:'入门自测',wrong:'错题重练',mix:'全课混合',new:'未做过的题'}[id]||(/^l\d{3}$/.test(id)&&ls(id.slice(1))?ls(id.slice(1)).title:/^\d$/.test(id)?chap(+id)+' · '+CH[id].name:qby(id)?'单题复习':'随堂自测'));
function chooseQs(id){
 if(id==='diag')return ['001-1','004-2','101-1','104-1','205-2','208-1','302-1','309-1','401-1','404-1','503-1','505-1','603-1','606-1','701-1','706-1','802-1','803-1','902-1','905-1'].map(qby).filter(Boolean);
 if(id==='mix')return shuffle(CH.flatMap(c=>shuffle(QS.filter(q=>q.ch===c.id)).slice(0,2)));
 if(id==='wrong')return shuffle(QS.filter(q=>S.answers[q.id]&&!S.answers[q.id].ok));
 if(id==='new')return shuffle(QS.filter(q=>!S.answers[q.id])).slice(0,20);
 if(/^l\d{3}$/.test(id))return QS.filter(q=>q.lesson===id.slice(1));
 if(/^\d$/.test(id))return shuffle(QS.filter(q=>q.ch===+id));
 return qby(id)?[qby(id)]:[]
}
function recordChoice(id,idx){
 const prev=S.answers[id]||{};
 S.answers[id]={idx,ok:idx===0,count:(prev.count||0)+1,miss:(prev.miss||0)+(idx===0?0:1),time:Date.now()};
 inlineReset.delete(id)
}
function optionsHtml(q,order,pick,act,show=true){
 const lock=show&&pick!=null;
 return `<div class="qoptions">${order.map((v,n)=>{
  const chosen=pick===v,good=lock&&v===0,tone=good?' passq':lock&&chosen?' missq':chosen?' pickedq':'';
  return B(act,`<i>${String.fromCharCode(n+65)}</i><span>${M(q.choices[v])}</span>${good?I('CircleCheck',19):lock&&chosen?I('CircleX',19):''}`,'qoption'+tone,q.id+':'+v,`aria-pressed="${chosen}" ${lock?'disabled':''}`)
 }).join('')}</div>`
}
function feedbackHtml(q,order,pick){
 if(pick==null)return '';
 return `<div role="status" class="qfeedback ${pick===0?'qok':'qno'}"><b>${pick===0?I('Check',17)+' 回答正确':I('CircleAlert',17)+' 正确答案为 '+String.fromCharCode(65+order.indexOf(0))}</b>${P(q.why)}</div>`
}
function inlineOne(q,n){
 if(!inlineOrder.has(q.id))inlineOrder.set(q.id,shuffle([0,1,2]));
 const o=inlineOrder.get(q.id),p=inlineReset.has(q.id)?null:S.answers[q.id]?.idx;
 return `<div class="qblock" data-inline="${q.id}"><div class="spread"><b>第 ${n+1} 题</b>${markBtn('q:'+q.id)}</div>${P(q.q)}${optionsHtml(q,o,p,'inlinePick')}${feedbackHtml(q,o,p)}${p!=null?B('resetInline',I('RotateCcw',15)+'再答一次','textlink',q.id):''}</div>`
}
function inlineStatus(l){return `<div class="spread caption"><span>本节已答对 ${answersOf(l.tests)} / ${l.tests.length} 题</span>${A('quiz/l'+l.id,'单独练习 '+I('ArrowRight',15),'textlink')}</div>${bar(answersOf(l.tests),l.tests.length)}`}
function inlineTests(l){return `<div id="inlineStatus">${inlineStatus(l)}</div>`+l.tests.map(inlineOne).join('')}
function updateInline(id){
 const l=ls(qby(id).lesson),n=l.tests.findIndex(q=>q.id===id);
 const box=$('[data-inline="'+id+'"]');
 box.outerHTML=inlineOne(l.tests[n],n);
 $('#inlineStatus').innerHTML=inlineStatus(l);side();
 const next=$('[data-inline="'+id+'"]');fitMath(next);
 const reply=$('.qfeedback',next);if(reply&&reply.getBoundingClientRect().bottom>innerHeight-40)reply.scrollIntoView({block:'nearest'})
}
function newSet(id,qs){
 const ids=qs.map(q=>q.id);
 if(!ids.length)return;
 S.sets[id]={ids,index:0,picks:{},order:Object.fromEntries(ids.map(q=>[q,shuffle([0,1,2])])),start:Date.now()};
 save()
}
const setOn=t=>t&&t.index<t.ids.length;
function quizPage(id){
 if(id)return practicePage(id);
 const bad=QS.filter(q=>S.answers[q.id]&&!S.answers[q.id].ok).length,count=QS.filter(q=>S.answers[q.id]).length,
 open=Object.entries(S.sets).filter(([i,v])=>setOn(v)&&v.ids.length>1).sort((a,b)=>b[1].start-a[1].start);
 return heads('随堂自测',`共 ${QS.length} 道单选题。交卷前逐题看解析，选错的题会进入错题本，再次答对后移出。`,A('train',I('Calculator',17)+'变式计算','btn primary')+A('papers',I('Timer',17)+'限时练习','btn'))+
 `<div class="quickgrid">${quick('quiz/diag','Compass','入门自测',chooseQs('diag').length+' 题，定位薄弱环节')}${quick('quiz/mix','Shuffle','全课混合','每章随机 2 题，含预备知识')}${quick('quiz/wrong','Repeat','错题重练',bad+' 道自测需要再答一次')}${quick('quiz/new','FileQuestion','继续新题',(QS.length-count)+' 题未做，每组最多 20 题')}${quick('train','Calculator','变式计算',numerical.length+' 类题，换一组数重新算')}${quick('recall','Brain','闭卷回忆','先自己复述，再翻面核验')}</div>`+
 (open.length?section('继续未完成的自测')+'<div class="trail">'+open.map(([i,v])=>A('practice/'+i,esc(quizGroup(i))+' · '+Object.keys(v.picks).length+'/'+v.ids.length,'ref')).join('')+'</div>':'')+
 section('分章练习',A('progress','查看学习记录 '+I('ArrowRight',15),'textlink'))+
 `<div class="plain-grid">${CH.map(c=>{
  const arr=QS.filter(q=>q.ch===c.id),ok=answersOf(arr);
  return `<section class="card ch${c.id}"><div class="spread"><div><small class="eyetag">${chap(c.id)} · ${arr.length} 题</small><h3>${c.title}</h3></div>${A('quiz/'+c.id,'练习 '+I('ArrowRight',15),'btn small')}</div>
  <p>已答对 ${ok} 题，待订正 ${arr.filter(q=>S.answers[q.id]&&!S.answers[q.id].ok).length} 题</p>${bar(ok,arr.length)}
  ${details('按小节选题',by(c.id).map(l=>A('quiz/l'+l.id,`<b>${sec(l)} ${l.title}</b><small>${answersOf(l.tests||[])} / ${l.tests?.length||0}</small>`,'qsmallrow')).join(''))}</section>`
 }).join('')}</div>`
}
function setReport(id,t){
 const arr=t.ids.map(qby),bad=arr.filter(q=>t.picks[q.id]!==0),n=arr.length-bad.length;
 return heads(esc(quizGroup(id))+' · 本轮结果','每题按本轮第一次选择判定。下方的建议按答错的知识点排列。',A('quiz','所有自测','btn')+B('againSet',I('RefreshCw')+'再来一轮','btn primary',id))+
 `<section class="card gradebox"><div class="spread"><div><div class="eyetag">本轮答对 ${n} / ${arr.length} 题</div><h2>${percent(n,arr.length)}%</h2></div>${I(bad.length?'Target':'Trophy',42)}</div>${bar(n,arr.length)}
 ${bad.length?'<p>建议先回看这些内容，再单独重做错题。</p><div class="trail">'+unique(bad.map(q=>q.lesson)).map(id=>lt(id)).join('')+'</div><div class="actions">'+B('repeatMiss','重练本轮错题','btn primary small',id)+'</div>':'<p>全部答对。可以试着不看选项复述推导，或改做带单位的计算题。</p><div class="actions">'+A('train','变式计算','btn small')+A('exam','作业与课堂题','btn small')+'</div>'}</section>`+
 section('逐题回顾')+arr.map((q,i)=>details(`<span class="${t.picks[q.id]===0?'pass':'fail'}">${t.picks[q.id]===0?'✓':'×'} ${i+1}. ${M(q.q)}</span>`,optionsHtml(q,t.order[q.id],t.picks[q.id],'',true)+feedbackHtml(q,t.order[q.id],t.picks[q.id])+`<div class="actions">${lt(q.lesson)+markBtn('q:'+q.id,true)+noteBtn('q:'+q.id)}</div>`,bad.includes(q),'quizreview')).join('')
}
function practicePage(id){
 if(!id)return quizPage();
 let t=own(S.sets,id)&&S.sets[id];
 if(!t||(!setOn(t)&&typeof t.end==='number'&&route==='quiz'&&t.summarySeen)){
  const qs=chooseQs(id);
  if(!qs.length)return empty(id==='wrong'?'暂无待订正的自测题':id==='new'?'已经做过全部题目':'没有匹配的练习','可以从下方选择其他练习。',A('quiz','随堂自测','btn primary')+A('saved','错题与收藏','btn'));
  newSet(id,qs);t=S.sets[id]
 }
 if(!setOn(t)){t.summarySeen=true;save();return setReport(id,t)}
 const q=qby(t.ids[t.index]),o=t.order[q.id],p=t.picks[q.id],n=Object.keys(t.picks).length;
 return heads(esc(quizGroup(id)),`第 ${t.index+1} / ${t.ids.length} 题 · 本轮已作答 ${n} 题`,A('quiz','返回自测','btn small')+B('restartSet',I('RotateCcw',15)+'重新开始','btn small',id))+
 `<div class="twocol setpage"><section class="card qsheet"><div class="spread">${lt(q.lesson)}<div class="inline">${markBtn('q:'+q.id)+noteBtn('q:'+q.id)}</div></div>${bar(n,t.ids.length)}
 <div class="qtitle">${P(q.q)}</div>${optionsHtml(q,o,p,'setPick')+feedbackHtml(q,o,p)}
 <div class="spread qnav">${B('setMove',I('ChevronLeft',17)+'上一题','btn small',t.index-1,t.index?'':'disabled')}${p!=null?B('setNext',(n===t.ids.length?'本轮结果':'下一题')+I('ArrowRight',17),'btn primary',id):'<small>选择后显示解析</small>'}</div></section>
 <aside class="card rail"><h3>答题卡</h3><div class="qmatrix">${t.ids.map((k,i)=>B('setMove',String(i+1),'qtile '+(t.picks[k]===0?'qtgood':t.picks[k]!=null?'qtbad':'')+(i===t.index?' active':''),i,'aria-label="第 '+(i+1)+' 题"')).join('')}</div>
 <p>点击题号可切换题目。退出后保留本轮进度。</p>${n===t.ids.length?B('setNext','本轮结果','btn primary',id):''}</aside></div>`
}
function quizAction(a,v,b){
 const id=args[0],t=S.sets[id], [key,val]=v.split(':');
 if(a==='inlinePick'){recordChoice(key,+val);save();updateInline(key)}
 else if(a==='resetInline'){inlineReset.add(v);inlineOrder.delete(v);updateInline(v)}
 else if(a==='setPick'){
  if(!setOn(t)||t.ids[t.index]!==key||t.picks[key]!=null)return true;
  t.picks[key]=+val;recordChoice(key,+val);save();render(true);
  if($('.qnav').getBoundingClientRect().bottom>innerHeight-12)$('.qnav').scrollIntoView({block:'nearest'})
 }
 else if(a==='setMove'&&t){t.index=clamp(+v,0,t.ids.length-1);save();render()}
 else if(a==='setNext'&&t){
  const next=t.ids.findIndex((k,i)=>i>t.index&&t.picks[k]==null),other=t.ids.findIndex(k=>t.picks[k]==null);
  t.index=next>=0?next:other>=0?other:t.ids.length;
  if(!setOn(t))t.end=Date.now();
  save();render()
 }else if(a==='restartSet')mod('重新开始本轮？',P('本轮答题卡会重置。错题本与以往作答次数会保留。')+`<div class="actions">${B('againSet','重新开始','btn primary',v)+B('close','继续本轮','btn')}</div>`);
 else if(a==='againSet'||a==='repeatMiss'){
  const old=S.sets[v],qs=a==='repeatMiss'?old.ids.filter(k=>old.picks[k]!==0).map(qby):chooseQs(v);
  newSet(v,qs.length?qs:old.ids.map(qby));render()
 }else if(a==='freshNum'){nextNum(v);render(true)}
 else if(a==='retryNum'){const h=S.training[v];delete h.result;delete h.entry;save();render(true);$('#numEntry').focus()}
 else return false;
 return true
}

const rounded=(n,d=4)=>+(n.toPrecision(d)),numtask=(q,y,unit,tip,why)=>({q,y,unit,tip,why});
const numerical=[
 ['101','电流换跨导',pick=>{const i=pick(13,26,39,52,65,78,104,130,156,208,260,390)*10;
 return numtask(R`室温 $V_T=26$ mV，正向放大 BJT 的 $I_C=${i}$ μA，求跨导。`,i/26,'mS',R`$g_m=I_C/V_T$`,R`μA 除以 mV 直接得到 mS。$g_m=${i}/26$ mS。`)}],
 ['103','短路电流增益带宽',pick=>{const gm=pick(4,6,8,12,18,20,24,40),cp=pick(1,2,3,4,5),cm=pick(.1,.2,.3,.4);
 return numtask(R`$g_m=${gm}$ mS，$C_\pi=${cp}$ pF，$C_\mu=${cm}$ pF。忽略其他寄生，按单极点近似求 $f_T$。`,1e3*gm/(2*Math.PI*(cp+cm)),'MHz',R`先求角频率，再除 $2\pi$。`,R`$f_T\simeq g_m/[2\pi(C_\pi+C_\mu)]$。mS 除 pF 得到 $10^9\,\mathrm{s^{-1}}$ 的量级。`)}],
 ['105','饱和区的过驱动',pick=>{const k=pick(.5,1,1.5,2,3,4),i=pick(10,20,30,50,80,100,120,150);
 return numtask(R`长沟道管 $k=\mu C_{\rm ox}W/L=${k}$ mA/V²，$I_D=${i}$ μA，忽略沟道长度调制，求饱和区过驱动。`,Math.sqrt(2000*i/k),'mV','平方律中含有二分之一。',R`$V_{\rm OV}=\sqrt{2I_D/k}=\sqrt{2\times ${i}/(1000\times ${k})}$ V。`)}],
 ['202','数方块',pick=>{const r=pick(25,40,60,80,120,160),L=pick(20,35,50,72,80,95),w=pick(2,3,4,5);
 return numtask(`扩散电阻长 ${L} μm、宽 ${w} μm，方阻 ${r} Ω/□。忽略端点和接触，求直流阻值。`,r*L/w,'Ω','沿电流方向取长度。',R`$R=R_\square L/W=${r}\times ${L}/${w}$ Ω。`)}],
 ['207','成品成本',pick=>{const cw=pick(120,150,170,240,300),n=pick(300,450,500,600),y=pick(.5,.6,.65,.7,.8,.9),p=pick(.3,.4,.5,.6);
 return numtask(`每张晶圆 ${cw} 元，排下 ${n} 颗，封装前综合良率 ${Math.round(100*y)}%，每颗封装测试费 ${p} 元，终测良率 90%。求每颗合格品成本。`,(cw/n/y+p)/.9,'元','每个被封装的芯片只需分担一份封装费。',R`先求每颗进入封装的成本，再折算终测损失。$C=(${cw}/(${n}\times ${y})+${p})/0.9$。`)}],
 ['208','热阻与降额',pick=>{const a=pick(25,35,45,55,65,75,85),j=pick(125,135,150),r=pick(20,25,35,45,55);
 return numtask(`环境 ${a} ℃，结温上限 ${j} ℃，总热阻 ${r} ℃/W，求稳态允许的最大损耗。`,(j-a)/r,'W','把剩余温差除以热阻。',R`$P_{\max}=(${j}-${a})/${r}$ W。`)}],
 ['302','带载共射增益',pick=>{const g=pick(2,3,4,6,8,10),r=pick(2,3,4,5,6),l=pick(3,4,6,8,12);
 return numtask(R`射极交流接地，$g_m=${g}$ mS，$R_C=${r}$ kΩ，$R_L=${l}$ kΩ，忽略 $r_o$。求基极到集电极的电压增益，保留符号。`,-g*r*l/(r+l),'V/V','先并联两个负载，再根据组态判符号。',R`$A_v=-g_m(R_C\parallel R_L)=-${g}\times ${r}\times ${l}/(${r}+${l})$。`)}],
 ['305','退化后的跨导',pick=>{const g=pick(2,4,5,6,8,10),r=pick(100,150,200,250,500,750,1000);
 return numtask(R`共源级 $g_m=${g}$ mS，未旁路源极电阻 ${r} Ω。忽略 $r_o$ 和体效应，求栅压到漏流的有效跨导。`,g/(1+g*r/1e3),'mS','源电压随电流上升，压低栅源增量。',R`$G_m=g_m/(1+g_mR_S)=${g}/(1+${g}\times ${r}/1000)$ mS。`)}],
 ['309','单端差模增益',pick=>{const i=pick(104,208,260,390,520,780),r=pick(2,3,4,5,6,8);
 return numtask(R`匹配 BJT 差分对，尾电流 ${i} μA，单侧 $R_C=${r}$ kΩ。忽略基流和 $r_o$，$V_T=26$ mV，求 $v_{o1}/(v_1-v_2)$。`,-i*r/104,'V/V','电流平分一次，差模输入在半电路中再平分一次。',R`$g_m=I_T/(2V_T)$，单端 $A_d=-g_mR_C/2=-${i}\times ${r}/104$。`)}],
 ['402','电流镜基流误差',pick=>{const b=pick(40,50,60,80,100,120,150),n=pick(1,2,3,4),i=pick(50,100,125,150,200);
 return numtask(R`简单 BJT 电流镜参考电流 ${i} μA，输出管面积是参考管的 ${n} 倍，两管 $\beta=${b}$，忽略厄利效应。求输出电流。`,n*i/(1+(1+n)/b),'μA','参考电流同时供应两只管的基流。',R`$I_o=${n}I_{\rm ref}/[1+(1+${n})/${b}]$，先求参考管集电极电流，再按面积比放大。`)}],
 ['408','带隙基准比例',pick=>{const n=pick(2,3,4,5,8,10,12,16),s=pick(1.6,1.8,2,2.2);
 return numtask(R`两管电流密度比 ${n}，$V_{BE}$ 温度系数为 −${s} mV/K，$k/q=86.17$ μV/K。求一阶温漂抵消所需的 $\Delta V_{BE}$ 放大倍数。`,s*1e3/(86.17*Math.log(n)),'倍','两项温度系数的和应为零。',R`$K=${s}\times1000/(86.17\ln ${n})$，注意 mV 与 μV 相差一千倍。`)}],
 ['501','正弦负载功率',pick=>{const v=pick(.5,1,1.2,1.5,2,2.5,3,4),r=pick(8,16,32,50,100,150);
 return numtask(`纯电阻负载 ${r} Ω 两端正弦电压峰值 ${v} V，无直流分量，求平均功率。`,500*v*v/r,'mW','峰值除以根号二才是有效值。',R`$P_L=V_p^2/(2R_L)=${v}^2/(2\times ${r})$ W。`)}],
 ['505','乙类的最坏总管耗',pick=>{const v=pick(3,4,5,6,8,9,10,12),r=pick(8,16,32,50,100);
 return numtask(R`理想乙类互补推挽，电源 $\pm ${v}$ V，负载 ${r} Ω。改变正弦幅度，求两管合计平均损耗的最大值。`,2000*v*v/(Math.PI**2*r),'mW',R`极值发生在 $V_p=2V_{CC}/\pi$。`,R`$P_{D,\max}=2V_{CC}^2/(\pi^2R_L)=2\times ${v}^2/(\pi^2\times ${r})$ W，两管各承担一半。`)}],
 ['603','满功率带宽',pick=>{const sr=pick(.5,1,2,3,4,5,8,10),v=pick(.5,1,1.5,2,2.5,3);
 return numtask(`运放摆率 ${sr} V/μs，输出正弦峰值 ${v} V。只考虑摆率限制，求最高频率。`,1000*sr/(2*Math.PI*v),'kHz','最大斜率出现在正弦过零处。',R`$2\pi f V_p=SR$，代入相除得到 MHz，再乘 1000 得 kHz。`)}],
 ['604','电阻热噪声',pick=>{const r=pick(1,2,5,10,20,50,100),b=pick(1,5,10,20,40,100);
 return numtask(R`300 K 时，${r} kΩ 电阻开路，在理想矩形带宽 ${b} kHz 内的热噪声有效值是多少？取 $k=1.38\times10^{-23}$ J/K。`,Math.sqrt(4*1.38e-23*300*r*1e3*b*1e3)*1e6,'μV','功率谱密度积分后再开平方。',R`$v_n=\sqrt{4kTRB}$，电阻换成 Ω，带宽换成 Hz，最后把 V 换成 μV。`)}],
 ['606','有限增益闭环误差',pick=>{const a=pick(500,1000,1500,2000,5000),g=pick(5,10,11,15,20,50);
 return numtask(`运放开环增益 ${a}，同相比例电路理想增益 ${g}。忽略负载，实际直流增益比理想值小百分之几？`,100/(1+a/g),'%','取反馈系数为理想增益的倒数。',R`相对误差 $1/(1+A\beta)$，得到 $100/(1+${a}/${g})$ %。`)}],
 ['704','相同极点的级联带宽',pick=>{const f=pick(10,20,40,50,80,100,120),n=pick(2,3,4,5);
 return numtask(`${n} 个互不加载的一阶低通级串联，每级截止频率 ${f} kHz。求总幅度降至中频的 1/√2 时的频率。`,f*Math.sqrt(2**(1/n)-1),'kHz','把每级幅值平方相乘后令其等于 1/2。',R`$f_H=${f}\sqrt{2^{1/${n}}-1}$ kHz，小于单级带宽。`)}],
 ['706','反相跨接电容',pick=>{const a=pick(2,4,8,12,20,40,60),c=pick(.2,.5,1,1.5,2,3);
 return numtask(R`输入和输出之间跨接 ${c} pF，电压增益为 $-${a}$。用密勒近似求它对输入节点贡献的等效电容。`,c*(1+a),'pF','保留增益的负号。',R`$C_{\rm in}=C(1-A_v)=${c}(1+${a})$ pF。`)}],
 ['802','闭环灵敏度',pick=>{const a=pick(100,200,400,500,800,1000),b=pick(.01,.02,.04,.05,.1);
 return numtask(R`负反馈系统 $A=${a}$、$\beta=${b}$，反馈网络固定。开环增益增加 2%，用微分近似计算闭环增益的相对增幅。`,2/(1+a*b),'%','把开环相对变化除以反馈深度。',R`$\mathrm dA_f/A_f=(\mathrm dA/A)/(1+A\beta)$，用百分数代入得 $2/(1+${a}\times ${b})$ %。`)}],
 ['804','反馈后的端口阻抗',pick=>{const t=pick(4,9,19,24,49,99),r=pick(10,20,25,50,75,100);
 return numtask(R`并联混合的负反馈，环路增益 $T=${t}$。含反馈网络加载的开环输入电阻 ${r} kΩ，求闭环求和端口的输入电阻。`,r/(1+t),'kΩ','并联混合会使输入电阻下降。',R`$R_{if}=R_i/(1+T)=${r}/(1+${t})$ kΩ。`)}],
 ['901','单极点闭环带宽',pick=>{const f=pick(1,2,4,5,8,10),a=pick(100,200,400,500,800),b=pick(.02,.05,.1,.2);
 return numtask(R`开环直流增益 ${a}，单一极点在 ${f} kHz，固定负反馈系数 ${b}。求闭环 −3 dB 带宽。`,f*(1+a*b),'kHz','从分母归一化得到新的极点。',R`$f_{Hf}=f_p(1+A_0\beta)=${f}(1+${a}\times ${b})$ kHz。`)}],
 ['902','双极点相位裕度',pick=>{const f1=pick(.1,.2,.5,1,2),f2=pick(15,20,25,50,100),u=pick(10,15,25,40,60,80);
 return numtask(`两个实极点在 ${f1} 和 ${f2} kHz，除此无额外相移。已知环路单位增益交越位于 ${u} kHz，求相位裕度。`,180-180/Math.PI*(Math.atan(u/f1)+Math.atan(u/f2)),'°','在幅值交越处求相位，两个反正切都要算。',R`$\mathrm{PM}=180^\circ-\arctan(${u}/${f1})-\arctan(${u}/${f2})$，反正切换为度。`)}],
 ['905','补偿电容的初选',pick=>{const gm=pick(50,80,100,150,200,300,500),f=pick(1,2,3,4,6,8,10);
 return numtask(R`两级密勒补偿运放输入跨导 ${gm} μS，目标单位增益频率 ${f} MHz。按 $f_u\simeq g_{m1}/(2\pi C_c)$ 初选电容。`,gm/(2*Math.PI*f),'pF','μS 除以 MHz 的量纲可直接写成 pF。',R`$C_c=${gm}/(2\pi\times ${f})$ pF。实际设计还要复查相位裕度与摆率。`)}],
 ['908','大信号充电时间',pick=>{const c=pick(5,8,10,15,20,25,40),v=pick(.5,1,1.5,2,2.5,3),i=pick(10,20,25,30,50,80,100);
 return numtask(`用恒定 ${i} μA 给 ${c} pF 补偿电容充电，电压改变 ${v} V 的最短时间是多少？`,1000*c*v/i,'ns',R`$\Delta Q=C\Delta V$，再除以可用电流。`,R`$\Delta t=${c}\times ${v}/${i}$ μs，乘 1000 得 ns。这只计恒流阶段。`)}]
];
function nextNum(id){
 const h=S.training[id]||{};
 S.training[id]={seed:Math.floor(Math.random()*2**31),attempts:h.attempts||0,solved:h.solved||0};save()
}
function makeNum(id){
 const c=numerical.find(z=>z[0]===id);if(!c)return null;
 if(!S.training[id])nextNum(id);
 let s=S.training[id].seed;
 const pick=(...a)=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return a[Math.floor(s/4294967296*a.length)]};
 return c[2](pick)
}
function trainPage(id){
 const p=makeNum(id);
 if(!p)return heads('变式计算','每一类都可换参数反复练习。按题目指定的单位输入数值，允许 1% 的相对误差。',A('quiz','返回自测','btn')+A('train/'+shuffle(numerical)[0][0],I('Shuffle',16)+'随机一题','btn primary'))+
 `<div class="plain-grid">${CH.slice(1).map(ch=>`<div class="card grouped"><div class="numhead">${chap(ch.id)} · ${ch.name}</div>${numerical.filter(x=>ls(x[0]).ch===ch.id).map(([k,t])=>A('train/'+k,`<i class="unitno">${sec(ls(k))}</i><span><b>${t}</b><small>${S.training[k]?.solved||0} 组已算对</small></span>${I('ChevronRight',16)}`,'lessrow ch'+ch.id)).join('')}</div>`).join('')}</div>`;
 const c=numerical.find(z=>z[0]===id),h=S.training[id],r=h.result,done=r!=null;
 return heads(c[1],`已提交 ${h.attempts||0} 次，累计算对 ${h.solved||0} 组。`,A('train','全部题型','btn small')+B('freshNum',I('RefreshCw',16)+'换一组数','btn small',id),'变式计算 · '+sec(ls(id)))+
 `<section class="card reader numcard">${P(p.q)}<form id="numberForm" class="actions"><label><input id="numEntry" name="number" autocomplete="off" placeholder="输入数值" aria-label="计算答案" value="${esc(h.entry??'')}" required ${done?'disabled':''}><span>${p.unit}</span></label>${done?'':'<button class="btn primary">核对结果</button>'}</form>
 <p class="smallnote">只填数字，可用科学计数法。相对误差不超过 1% 即通过。</p>
 ${done?`<div role="status" class="qfeedback ${r?'qok':'qno'}"><b>${r?'回答正确':'请检查单位和符号'} · 参考值 ${rounded(p.y,6)} ${p.unit}</b>${P(p.why)}</div><div class="actions">${r?B('freshNum','再算一组','btn primary',id):B('retryNum','重新计算','btn primary',id)}${A('train/'+numerical[(numerical.indexOf(c)+1)%numerical.length][0],'下一类 '+I('ArrowRight',16),'btn')}</div>`:details('需要提示',P(p.tip))}
 <div class="trail">${lt(id)+A('lab/'+ls(id).lab,'互动实验','ref')+noteBtn('l:'+id)}</div></section>`
}
function handleForm(form){
 if(form.id!=='numberForm')return;
 const id=args[0],h=S.training[id],input=$('#numEntry'),entry=input.value.normalize('NFKC').trim().replace('−','-'),v=Number(entry);
 if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(entry)||!Number.isFinite(v)){toast('请按右侧单位填写数字，如 −2.5 或 1e3');input.focus();return}
 const y=makeNum(id).y;
 h.result=Math.abs(v-y)<=.010000001*Math.abs(y);h.entry=entry;h.attempts=(h.attempts||0)+1;if(h.result)h.solved=(h.solved||0)+1;
 save();render(true)
}
function quizInput(b){if(b.id==='numEntry'){S.training[args[0]].entry=b.value.slice(0,120);save()}}


// papers

const paperLength=p=>p.ids.length+p.written.length,paperDone=t=>!!t?.end;
const workScore=t=>sum(Object.values(t.grades)),testScore=t=>2*t.ids.filter(id=>t.answers[id]===0).length;
const secsLeft=t=>Math.max(0,Math.ceil((t.limit-Date.now())/1000)),timeStr=s=>Z(Math.floor(s/60))+':'+Z(s%60);
const assigned=(p,t,i)=>i<p.ids.length?t.answers[p.ids[i]]!=null:!!t.notes[i-p.ids.length]?.trim();
const filled=(p,t)=>Array.from({length:paperLength(p)},(_,i)=>assigned(p,t,i)).filter(Boolean).length;
const markedCount=p=>sum(p.written.map(q=>q.rubric.length));
function newPaper(p){
 const prev=S.paper[p.id];
 if(prev?.end){
  S.history.unshift({id:p.id,time:prev.end,mc:testScore(prev),work:workScore(prev),marked:Object.keys(prev.grades).length===markedCount(p)});
  S.history=S.history.slice(0,60)
 }
 const start=Date.now();
 S.paper[p.id]={start,limit:start+60000*p.minutes,ids:p.ids.slice(),order:Object.fromEntries(p.ids.map(id=>[id,shuffle([0,1,2])])),i:0,answers:{},notes:{},grades:{}};
 save()
}
function finishPaper(p,auto=false){
 const t=S.paper[p.id];if(!t||t.end)return;
 t.end=Math.min(t.limit,Date.now());t.auto=auto;
 for(const id of t.ids)if(t.answers[id]!=null)recordChoice(id,t.answers[id]);
 save()
}
function completeExpired(){
 for(const p of PAPERS){
  const t=S.paper[p.id];if(t&&!t.end&&!secsLeft(t))finishPaper(p,true)
 }
}
function paperCard(p){
 const t=S.paper[p.id],ended=paperDone(t),n=t?filled(p,t):0,full=ended&&Object.keys(t.grades).length===markedCount(p);
 return `<section class="card paperentry"><div class="spread"><span class="eyetag">${p.title}</span>${badge(ended?(full?'已核对':'待自评'):t?'计时中':'未开始',full?'good':'')}</div>
 <h2>${p.topic}</h2><p>${p.intro}</p>
 <div class="paperinfo"><span>${I('Clock3',15)}${p.minutes} 分钟</span><span>${paperLength(p)} 题</span><span>${p.points} 分</span></div>
 ${t?`<div class="smallnote">${ended?(full?'共得 '+(testScore(t)+workScore(t))+' / '+p.points+' 分':'选择题得 '+testScore(t)+' 分，计算题待核对'):'已填 '+n+' / '+paperLength(p)+' 题'}</div>`:''}
 <div class="actions">${A('paper/'+p.id,(t?(ended?'查看结果':'继续答题'):'查看说明')+I('ArrowRight',15),'btn small '+(t&&!ended?'primary':''))}${t?.end?B('paperConfirm','重做','btn small',p.id):''}</div></section>`
}
function papersPage(){
 completeExpired();
 const past=S.history.filter(h=>get(PAPERS,h.id));
 return heads('限时练习','按九章课件与作业范围自编。两套综合练习各 60 分，三套专题各 20 分。时长与分值用于自测，不代表正式考试题型或时间。',pdf(0,6,'课程评分说明','btn small'))+
 call('单选题从本手册自测库选取，交卷后自动判分。16 道计算与设计题另行编写，先记录关键步骤，交卷后对照分项标准自评。')+
 section('全课综合')+`<div class="plain-grid">${PAPERS.slice(0,2).map(paperCard).join('')}</div>`+
 section('分段专题')+`<div class="papergrid">${PAPERS.slice(2).map(paperCard).join('')}</div>`+
 (past.length?section('过往练习','', '重做后保留上一轮得分摘要，最近一轮的完整答题记录从上方进入。')+`<div class="card grouped">${past.map(h=>{const p=get(PAPERS,h.id);return `<div class="paperpast"><div><b>${p.title}</b>　<small>${new Date(h.time).toLocaleString('zh-CN')}</small></div><span>${h.marked?h.mc+h.work+' / '+p.points+' 分':'单选 '+h.mc+' 分 · 自评未完成'}</span></div>`}).join('')}</div>`:'')
}
function paperPage(k){
 const p=get(PAPERS,k);if(!p)return '';
 completeExpired();
 const t=S.paper[p.id];
 if(!t)return heads(p.title+' · '+p.topic,p.intro,A('papers','全部练习','btn small'),'自编练习 · 建议 '+p.minutes+' 分钟')+
 `<article class="card paperstart"><h2>开始前</h2><div class="paperstats">${[['单选题',p.ids.length+' 题',p.ids.length*2+' 分'],['计算与设计',p.written.length+' 题',sum(p.written.map(x=>x.points))+' 分'],['合计',paperLength(p)+' 题',p.points+' 分']].map(([s,v,t])=>`<div><small>${s} · ${v}</small><b>${t}</b></div>`).join('')}</div>
 ${steps(['可按开卷条件查阅公式或资料。计时从点击“开始答题”算起，离开页面也会继续。','单选题可改答案。计算题可以在纸上完成，并在输入框留下关键步骤和数值。所有答案保存在本浏览器。','交卷或时间到后锁定答案。选择题自动进入答题记录，未作答得零分。计算题可按每一步的分值自评。'])}
 <div class="actions">${B('paperStart',I('Play',16)+'开始答题 · '+p.minutes+' 分钟','btn primary',k)+A('formula','公式与方法','btn small')+A('library/source','资料库','btn small')}</div></article>`;
 if(t.end)return paperResults(p,t);
 const i=t.i,isQ=i<t.ids.length,j=i-t.ids.length,q=isQ?qby(t.ids[i]):p.written[j],n=filled(p,t),total=paperLength(p);
 const test=isQ?P(q.q)+optionsHtml(q,t.order[q.id],t.answers[q.id],'paperPick',false):`<h2>${q.title}</h2>${P(q.q)}<label class="expfree">我的解题过程<textarea id="paperDraft" class="freeanswer" rows="7" maxlength="6000" placeholder="写出已知条件、公式、代入结果与单位。如在纸上作答，可简记关键结论。">${esc(t.notes[j])}</textarea></label><small>自动保存在本机，交卷后核对步骤。</small>`;
 return `<div class="paperhead"><div><div class="eyetag">${esc(p.title)} · 第 ${i+1} / ${total} 题</div><h1>${p.topic}</h1></div><div class="timerbox">${I('Timer',18)}<span id="paperTime" role="timer">${timeStr(secsLeft(t))}</span></div></div>
 <div class="twocol paperstage"><article class="card reader papersheet">
 <div class="spread"><b>${isQ?'单项选择 · 2 分':'计算与设计 · '+q.points+' 分'}</b>${badge('可修改')}</div>
 <div class="paperquery">${test}</div>
 <div class="spread papernav">${B('paperMove',I('ArrowLeft',15)+'上一题','btn small',i-1,i?'':'disabled')+B('paperMove','下一题'+I('ArrowRight',15),'btn small',i+1,i<total-1?'':'disabled')+B('paperEnd','交卷','btn primary small',k)}</div></article>
 <aside class="card rail"><h3>${I('ListChecks')}答题卡</h3><div class="spread caption"><span id="paperFilled">已记录 ${n} / ${total} 题</span><span>${p.points} 分</span></div><div id="paperBar">${bar(n,total)}</div>
 ${['单项选择','计算与设计'].map((title,r)=>`<small>${title}</small><div class="qmatrix">${seq(r?p.written.length:p.ids.length,x=>{const m=r?x+p.ids.length:x;return B('paperMove',m+1,'qtile '+(assigned(p,t,m)?'qtgood':'')+(m===i?' active':''),m,'aria-label="第 '+(m+1)+' 题"')})}</div>`).join('')}
 <p>已填的题号会变色，点击可跳转。计时持续到交卷或截止时刻。</p>
 <div class="actions">${A('papers','练习列表','textlink')+A('formula','公式与方法','textlink')}</div>
 </aside></div>`
}
function pScore(p,t){
 const a=testScore(t),b=workScore(t),n=Object.keys(t.grades).length,m=markedCount(p),full=n===m,elapsed=timeStr(Math.round((t.end-t.start)/1000));
 return `<div class="card pageresult"><div class="spread"><div><div class="eyetag">${t.auto?'到时交卷':'已交卷'} · 用时 ${elapsed}</div><h2>${full?'本轮得分 '+(a+b)+' / '+p.points:'单选题 '+a+' / '+2*p.ids.length+' 分'}</h2></div>${I(full?'CircleCheck':'ClipboardCheck',33)}</div>
 ${bar(a+b,p.points)}
 <p class="smallnote">${full?'选择题 '+a+' 分，计算与设计自评 '+b+' 分。':'计算与设计已核对 '+n+' / '+m+' 个评分点，暂得 '+b+' 分。逐步选分后显示总分。'}未填 ${paperLength(p)-filled(p,t)} 题。</p></div>`
}
function paperResults(p,t){
 const missed=t.ids.filter(id=>t.answers[id]!==0);
 return heads(p.title+' · 逐题核对',p.topic,A('papers','全部练习','btn small')+B('paperConfirm',I('RotateCcw',15)+'重做本卷','btn small',p.id))+
 `<div id="paperScore">${pScore(p,t)}</div>`+
 (missed.length?`<div class="trail"><small>优先复习</small>${unique(missed.map(x=>qby(x).lesson)).map(id=>lt(id)).join('')}</div>`:'')+
 section('计算与设计',B('jump','查看单选解析 '+I('ArrowDown',14),'textlink','paperMC'),'对照自己的过程给每步打分，没做到的步骤选 0 分。答案与自评保存在本机。')+
 p.written.map((q,j)=>{
  const body=q.rubric.map(([n,s],i)=>{
   const id=j+'-'+i;
   return `<div class="scorestep"><div class="spread"><b>第 ${i+1} 步 · ${n} 分</b><label class="inline"><small>自评</small><select aria-label="计算题 ${j+1} 的第 ${i+1} 步得分" data-paper-score="${id}"><option value="">待评分</option>${seq(n+1,m=>`<option value="${m}" ${t.grades[id]===m?'selected':''}>${m} 分</option>`)}</select></label></div>${P(s)}</div>`
  }).join('');
  return `<article class="card reader scorecard"><div class="spread"><small class="eyetag">第 ${t.ids.length+j+1} 题 · ${q.points} 分</small><b id="score-${j}">${partialMark(q,t,j)}</b></div><h2>${q.title}</h2>${P(q.q)}<div class="notetext"><small>我的答案</small><div>${esc(t.notes[j]||'本机没有记录答案。如在纸上完成，可按纸面过程评分。')}</div></div>
  ${body}<div class="trail">${q.links.map(id=>lt(id)).join('')}</div></article>`
 }).join('')+
 `<div id="paperMC">${section('单选题解析',A('saved/wrong','查看错题本','textlink'),(t.ids.length-missed.length)+' / '+t.ids.length+' 题答对，未填项不计入错题记录。')}</div><div class="card paperchoices">`+
 t.ids.map((id,i)=>{
  const q=qby(id),v=t.answers[id],order=t.order[id],bad=v!==0;
  return details(`<span class="${bad?'fail':'pass'}">${v==null?'未填':bad?'×':'✓'}　${i+1}. ${M(q.q)}</span>`,
  optionsHtml(q,order,v??-1,'paperLock')+(v==null?'<p class="smallnote">本题未作答。</p>':'')+feedbackHtml(q,order,v??-1)+`<div class="trail">${lt(q.lesson)+A('quiz/'+id,'再答一次','ref')+markBtn('q:'+id)+noteBtn('q:'+id)}</div>`,bad,'quizreview')
 }).join('')+'</div>'+`<div class="actions">${B('jump',I('ArrowUp',15)+'查看总分','btn primary','paperScore')+A('papers','返回练习列表','btn')}</div>`
}
function partialMark(q,t,j){
 const a=q.rubric.map((r,k)=>t.grades[j+'-'+k]).filter(Number.isInteger);
 return a.length===q.rubric.length?sum(a)+' / '+q.points+' 分':'已评 '+a.length+' / '+q.rubric.length+' 步'
}
function mountPapers(){
 if(route!=='paper'||!$('#paperTime'))return;
 const p=get(PAPERS,args[0]),t=S.paper[p.id],el=$('#paperTime');
 const tick=()=>{const left=secsLeft(t);if(!left){clearInterval(clockTimer);finishPaper(p,true);render();return}el.textContent=timeStr(left);el.parentElement.classList.toggle('urgent',left<=120)};
 clockTimer=setInterval(tick,500);tick()
}
function paperAction(a,v){
 if(!a.startsWith('paper'))return false;
 const p=get(PAPERS,route==='paper'?args[0]:v);if(!p)return false;
 const t=S.paper[p.id];
 if(a==='paperStart'){newPaper(p);closeMod();go('paper/'+p.id);return true}
 if(a==='paperConfirm'){mod('重做本卷？',P('会保留上轮得分摘要，原有作答内容与逐步评分将被新一轮替换。新一轮立即开始计时。')+'<div class="actions">'+B('paperStart','开始新一轮','btn primary',p.id)+B('close','取消','btn')+'</div>');return true}
 if(!t||t.end)return true;
 if(!secsLeft(t)){finishPaper(p,true);render();return true}
 if(a==='paperPick'){
  const [key,ix]=v.split(':');
  if(t.ids[t.i]!==key)return true;
  t.answers[key]=+ix;save();render(true)
 }else if(a==='paperMove'){t.i=clamp(+v,0,paperLength(p)-1);save();render()}
 else if(a==='paperEnd'){
  const blank=paperLength(p)-filled(p,t);
  mod('确认交卷？',P((blank?'还有 '+blank+' 题未填。':'已记录全部题目的答案。')+'交卷后锁定本轮答案，单选自动判分，计算与设计可按步骤自评。')+'<div class="actions">'+B('paperSubmit','交卷并核对','btn primary',p.id)+B('close','继续答题','btn')+'</div>')
 }else if(a==='paperSubmit'){finishPaper(p);render()}
 return true
}
function paperInput(b){
 if(route!=='paper')return;
 const p=get(PAPERS,args[0]),t=p&&S.paper[p.id];if(!t)return;
 if(b.id==='paperDraft'&&!t.end){
  if(!secsLeft(t)){finishPaper(p,true);render();return}
  t.notes[t.i-t.ids.length]=b.value.slice(0,6000);save();
  const count=filled(p,t),n=paperLength(p);
  $('#paperFilled').textContent='已记录 '+count+' / '+n+' 题';$('#paperBar').innerHTML=bar(count,n);
  $('.qmatrix .active')?.classList.toggle('qtgood',!!b.value.trim())
 }
 if(b.dataset.paperScore&&t.end){
  const id=b.dataset.paperScore,j=+id.split('-')[0];
  if(b.value==='')delete t.grades[id];else t.grades[id]=+b.value;save();
  $('#score-'+j).textContent=partialMark(p.written[j],t,j);$('#paperScore').innerHTML=pScore(p,t)
 }
}


// coursework

const caseParams=[['输入峰值','mV',1,30,1,10],['目标倍率','倍',1,200,1,100],['信号频率','kHz',1,120,1,10],['第二极点','MHz',1,32,.25,12],['摆率','V/μs',.05,2,.05,.5],['输入失调','μV',0,400,1,200]];
function casePage(k){
 const list=EXTRA.case;
 return heads('把 10 mV 的传感器信号送入 ADC','一题串联九章。先用默认条件完成估算，再改变一个参数，观察哪些结论需要重算。',B('print',I('Printer',15)+'打印推导','btn small'),'综合设计 · 自编案例')+
 `<article class="card reader caseboard" id="caseTop">
 <div class="spread"><h2>${I('SlidersHorizontal')}设计台</h2>${B('caseReset',I('RotateCcw',15)+'还原题设','btn small')}</div>
 ${P('假设 3.3 V 单电源、1.65 V 偏置中心，输出线性区为 0.2 至 3.1 V。12 位 ADC 以 100 kS/s 采样。开环低频增益为 100000，主极点为 100 Hz，反馈为纯电阻。')}
 <div class="designlinks">${[['001','输入'],['308','差分与镜像'],['609','两级增益'],['507','输出缓冲'],['802','反馈网络'],['902','稳定性']].map(([id,t])=>A('lesson/'+id,'<small>'+sec(ls(id))+'</small>'+t,'siglink ch'+ls(id).ch)).join(I('ArrowRight',15))}</div>
 <div class="casecols"><div class="casegraph"><div id="caseSvg"></div><div class="keywaves"><span>理想目标</span><span>线性预测</span><span>输出边界</span></div></div>
 <div class="casecontrols">${caseParams.map(([t,u,a,b,s,v],i)=>`<div><div class="spread"><label for="ci${i}">${t}</label><output for="ci${i}" id="co${i}"></output></div><input type="range" id="ci${i}" min="${a}" max="${b}" step="${s}" data-case="${i}" value="${S.labs.design?.[i]??v}"></div>`).join('')}</div></div>
 <div class="trail presets"><small>试一下</small>${[['clip','让输出削顶'],['alias','提高信号频率'],['pm','改为单位增益'],['bias','抵消输入失调']].map(([id,s])=>B('casePreset',s,'chip',id)).join('')}</div>
 <div id="caseResults" class="casemetrics" aria-live="polite"></div>
 <div id="caseExplain"></div>
 ${details('模型怎样计算',P(R`设 $A(s)=10^5/[(1+s/\omega_1)(1+s/\omega_2)]$，$B=1/G$。用 $A/(1+AB)$ 的复数幅相求正弦响应，以直流闭环增益放大静态失调。图中虚线表示理想输出，越界处按给定摆幅截断。高频时可见相移与幅度误差。`)+P(R`交越由 $\lvert AB\rvert=1$ 精确求解。摆率按目标正弦峰值核对，图中未模拟限流过程、采样回冲或噪声。相位裕度 60°、直流增益相对误差 0.1% 和偏移半格是本例的设计目标。`))}
 </article>
 ${section('按默认条件逐步推导',A('map','知识图谱 '+I('ArrowRight',15),'textlink'),'以下静态算例对应初始参数，不随上方滑块变化。每一步先想一想反问，再展开核对。')}
 <div class="casesteps twocol"><article>${list.map((d,i)=>{
   const n=i+1,key='case:'+n;
   return `<section class="card reader learnblock ch${n}" id="cs${n}"><div class="spread"><div class="eyetag">${chap(n)} · ${CH[n].name}</div><div class="inline">${noteBtn(key)+markBtn(key)}</div></div><h2>${d.title}</h2><h3>${d.q}</h3>${P(d.a)}<div class="mathband">${tex(d.formula,true)}</div>${P(d.b)}${details(I('Brain',16)+d.check,P(d.why))}<div class="trail">${d.links.map(id=>lt(id)).join('')}</div></section>`
 }).join('')}</article>
 <aside class="card pin casepin"><h3>九次设计判断</h3>${list.map((d,i)=>A('case/'+(i+1),'<small>'+Z(i+1)+'</small>'+d.title,'csrow ch'+(i+1))).join('')}${B('jump',I('ArrowUp',15)+'回到设计台','textlink','caseTop')}</aside></div>
 <section class="card reader caseend"><h2>交付前还差哪些检查？</h2>${P('要决定能否接进系统，还需考虑真实传感器内阻、运放输入范围、温度与失配、采样电容充电、抗混叠以及校准后的最坏误差。这里建立一条可复算的估算链，尚未做晶体管级验证。')}<div class="actions">${A('papers','做一次限时练习','btn primary')+A('experiments','查看实验要求','btn')}</div></section>`
}
function caseCalc([vin,G,f,p2,sr,os]){
 const k=1e5/G,p=100,q=p2*1e6,w=f*1000;
 const a=1+k-w*w/(p*q),b=w/p+w/q,H=1e5/Math.hypot(a,b),ph=-Math.atan2(b,a),G0=1e5/(1+k),peak=H*vin/1000,target=G*vin/1000,offset=G0*os*1e-6;
 const a2=sq(1/p)+sq(1/q),b2=1/sq(p*q),u=Math.sqrt(2*(k*k-1)/(a2+Math.sqrt(a2*a2+4*b2*(k*k-1))));
 const pm=180-angle(u/p)-angle(u/q),need=twopi*w*target/1e6,err=100/(1+k),bias=offset*4096/3.3,max=1.65+offset+peak,min=1.65+offset-peak;
 const can=min>=.2&&max<=3.1,below=f<50;
 return {vin,G,f,p2,sr,os,H,ph,G0,peak,target,offset,u,pm,need,err,bias,max,min,can,below}
}
function caseGraph(z){
 const {target,peak,ph,offset,can}=z,x=r=>62+r*506,y=t=>282-69*t;
 const top=3.1,bot=.2,time=2e3/z.f;
 let s=`<svg viewBox="0 0 600 345" role="img" aria-label="输出电压与时间，比较理想目标正弦、计入增益误差与相位的输出和摆幅极限">`;
 s+=label(14,25,'输出 / V',16,'start','var(--muted)')+label(566,335,'时间 / μs',16,'end','var(--muted)');
 s+=stroke(seq(9,i=>'M'+x(i/8)+' 42V282')+seq(5,i=>'M62 '+y(i*3.3/4)+'H568'),'var(--graph)',1.1);
 s+=seq(3,i=>label(53,y(1.65*i)+5,axisVal(i*1.65),16,'end','var(--muted)'))+seq(5,i=>label(x(i/4),307,axisVal(time*i/4),16,'middle','var(--muted)'));
 s+=stroke('M62 '+y(top)+'H568M62 '+y(bot)+'H568','var(--orange)',1.8,'stroke-dasharray="8 4"');
 s+=label(565,y(top)-6,'3.1',14,'end','var(--orange)')+label(565,y(bot)+17,'0.2',14,'end','var(--orange)');
 s+=`<defs><clipPath id="caseClip"><rect x="62" width="506" y="42" height="240"/></clipPath></defs><g clip-path="url(#caseClip)">`;
 s+=stroke(pathFn(360,x,t=>y(1.65+target*sine(2*t))),'var(--soft)',2.8,'stroke-dasharray="7 6"');
 s+=stroke(pathFn(480,x,t=>y(clamp(1.65+offset+peak*Math.sin(2*twopi*t+ph),.2,3.1))),'var(--blue)',3.8);
 return s+'</g></svg>'
}
function updateCase(store){
 const values=caseParams.map(([t,u],i)=>{
  const val=+$('#ci'+i).value,unit=fmt(val)+' '+u;$('#co'+i).textContent=unit;$('#ci'+i).setAttribute('aria-valuetext',unit);return val
 });
 if(store){S.labs.design=values;save()}
 const z=caseCalc(values);
 $('#caseSvg').innerHTML=caseGraph(z);
 const checks=[
  ['摆幅',fmt(z.min,3)+' ~ '+fmt(z.max,3)+' V',z.can,'目标 0.2 到 3.1 V','缩小输入峰值或降低闭环增益，避免削顶。',5],
  ['正弦摆率',fmt(z.need,3)+' V/μs',z.need<=z.sr,'需小于额定摆率','目标斜率超过摆率，实际波形还会受充放电电流限制。',7],
  ['采样',fmt(z.f)+' kHz',z.below,'信号频率低于 50 kHz','信号频率已经达到或超过采样率的一半，存在混叠风险。',7],
  ['直流增益误差',fmt(z.err,3)+'%',z.err<=.1,'目标 ≤ 0.1%','低频环路增益不足，需提高开环增益或放宽目标倍率。',8],
  ['输入失调折合',fmt(z.bias,3)+' 格',z.bias<=.5,'目标 ≤ 0.5 格','先校准直流偏移或选择低失调输入级。',6],
  ['相位裕度',fmt(z.pm,3)+'°',z.pm>=60,'目标 ≥ 60°','降低交越或把非主极点上移，再检查带宽。',9]
 ];
 $('#caseResults').innerHTML=checks.map(([t,v,ok,sub,,i])=>A('case/'+i,`<small>${I(ok?'CircleCheck':'TriangleAlert',15)}${t}</small><b>${v}</b><span>${sub}</span>`,ok?'ok':'warn')).join('');
 const issues=checks.filter(z=>!z[2]);
 $('#caseExplain').innerHTML=`<p class="smallnote">当前正弦增益 ${fmt(z.H)} 倍，相位 ${fmt(180*z.ph/pi,3)}°。增益交越频率为 ${fmt(z.u/1000,4)} kHz。摆幅列出限幅前预测的最低与最高电位。</p>`+
 call(issues.length?issues.map(z=>z[4]).join(''):'列出的六项条件均满足。还要检查带内幅值误差、噪声和采样瞬态，才能判断系统精度。',issues.length?'caution':'')
}


const expCount=(n,d=EXTRA.experiments[n-1])=>d.tasks.filter((s,i)=>S.checks[n+'-'+i]).length;
const expLinks=k=>tabbar([['experiments','实验总览'],...EXTRA.experiments.map((d,i)=>['experiments/'+(i+1),'实验'+cn[i+1]])],k?'experiments/'+k:'experiments');
function experimentsPage(k){
 const all=EXTRA.experiments,n=+k,d=all[n-1];
 if(!d){
  const tot=sum(all.map(d=>d.tasks.length)),ok=sum(all.map((d,i)=>expCount(i+1,d)));
  return heads('实验要求','2026 年秋季共四项实验，均须完成，合计 20 分。按原件整理操作与报告要点，记录表可按实际测量填写。',pdf(22,1,'打开实验安排','btn primary small')+B('dlPDF',I('Download',16)+'下载 PDF','btn small',22))+
  expLinks()+`<section class="card expdates"><div class="spread"><h2>${I('CalendarDays')}原定安排 · F529</h2><small>核对进度 ${ok} / ${tot} 项</small></div>
  <div class="exp-eval">${[17,24,31].map((v,i)=>`<div><small>第 ${15+i} 周 · 周四</small><strong>12 月 ${v} 日</strong><small>14:00 – 18:00</small></div>`).join('')}</div>
  ${P('安排表列出线下 92 人、线上 46 人。除杭州校区外，原要求到 F529 参加，特殊情况向任课教师申请。若有变动，以教师最新通知为准。')}</section>`+
  section('四项实验',A('progress','查看学习记录','textlink'))+`<div class="plain-grid">${all.map((e,i)=>`<article class="card expcard ch${[3,4,7,8][i]}"><div class="spread"><small class="eyetag">实验${cn[i+1]} · 第 ${e.start}–${e.end} 页</small><small>${expCount(i+1)} / ${e.tasks.length} 项</small></div><h3>${e.title}</h3><p>${e.intro}</p>${bar(expCount(i+1),e.tasks.length)}<div class="actions">${A('experiments/'+(i+1),'要求与记录 '+I('ArrowRight',16),'btn primary small')+pdf(22,e.start,'原始要求','btn small')}</div></article>`).join('')}</div>`+
  section('共用测量方法')+`<div class="card reader">${expMethods()}</div>`
 }
 const key='exp:'+n;
 return heads('实验'+cn[n]+' · '+d.title,d.intro,pdf(22,d.start,'实验要求 '+d.start+'–'+d.end+' 页','btn small')+noteBtn(key)+markBtn(key))+expLinks(k)+
 `<div class="twocol expwork ch${[0,3,4,7,8][n]}"><article><section class="card reader" id="expSetup"><div class="spread"><h2>${I('CircuitBoard')}电路和测量顺序</h2>${B('jump','直接填数据 '+I('ArrowDown',14),'textlink','expRecord')}</div>
 ${n===4?call(esc(d.guide[0]),'caution'):P(d.guide[0])}
 <div class="explainfigs">${d.images.map(([p,a,b,x,w,t])=>preview(22,p,a,b,t,x,w)).join('')}</div>
 ${body(d.guide.slice(1))}
 ${n===4?details('原要求中的元件值',P('电阻按 kΩ 计。RP1、RP2、RP3 依次为 470、2.2、47。R1 为 1。R3 至 R14 依次为 20、16、1、51、1.8、5.1、6.8、6.8、1、0.2、0.68、2.4。原表未列 R2。')+P('C1 至 C5 依次为 10、10、33、10、33 μF。')+pdf(22,9,'查看元件表原页')):''}
 ${details('测量输入电阻、输出电阻与频响',expMethods())}</section>
 <section class="card reader" id="expTodo"><div class="spread"><h2>${I('ClipboardCheck')}操作与报告清单</h2><span class="expstatus" id="expCheckCount">${expCount(n,d)} / ${d.tasks.length} 项</span></div>
 <div id="expCheckBar">${bar(expCount(n,d),d.tasks.length)}</div><div class="exptasks">${d.tasks.map((t,i)=>`<label><input type="checkbox" data-exp-task="${n}-${i}" ${S.checks[n+'-'+i]?'checked':''}><span>${M(t)}</span></label>`).join('')}</div></section>
 <section class="card reader" id="expRecord"><div class="spread"><h2>${I('NotebookPen')}测量记录</h2>${B('expMD',I('Download',15)+'导出记录','btn small',n)}</div>
 <p class="smallnote">表格使用实际读数。留空的量不参与计算，蓝色列由网页换算。记录会自动保存在本机，导出为 Markdown 后可补上自己的原理图和波形。</p>
 ${expSheets(n).map((s,i)=>sheetView(n,s,i)).join('')}
 <label class="expfree">观察、条件与误差分析<textarea data-exp-note="${n}-comment" rows="5" maxlength="9000" placeholder="仪表与量程、读数条件、测量结果和观察到的差异……">${esc(S.labdata[n+'-comment'])}</textarea></label>
 <div class="actions">${B('expMD',I('Download',15)+'导出记录与清单','btn small primary',n)+B('backup','备份全部进度','btn small')}</div></section>
 <section class="card reader" id="expFAQ"><h2>${I('Lightbulb')}思考与核对</h2>${d.faq.map(([q,a])=>details(q,P(a))).join('')}</section>
 <nav class="lessonprevnext">${A(n===1?'experiments':'experiments/'+(n-1),n===1?'实验总览':'上一项 · 实验'+cn[n-1])}${A(n===4?'progress':'experiments/'+(n+1),n===4?'检查学习记录':'下一项 · 实验'+cn[n+1])}</nav></article>
 <aside class="rightcol"><div class="card rail"><h3>${I('List')}本页目录</h3>${[['expSetup','电路与顺序'],['expTodo','操作与清单'],['expRecord','测量记录'],['expFAQ','思考与核对']].map(([id,t])=>B('jump',t,'textlink',id)).join('')}</div>
 <div class="card rail"><h3>${I('Network')}回顾原理</h3>${d.links.map(k=>lt(k)).join('')}</div>
 <div class="card rail"><h3>原件定位</h3>${seq(d.end-d.start+1,i=>pdf(22,d.start+i,'第 '+(d.start+i)+' 页'))}</div></aside></div>`
}
function expMethods(){
 return details('输入端 · 用同一端口的交流电压与电流',P(R`选无明显失真的中频点，交流电压表接输入端，交流电流表串在输入支路。理想化设置下电压表内阻很大、电流表内阻很小。按同一幅值口径取 $\lvert Z_i\rvert=U_i/I_i$。若用已知串联测试电阻且端口近似纯阻，$R_i=R_sU_i/(U_s-U_i)$。注意实际输入端与信号源端的区别。`))+
 details('输出端 · 空载和带载对照',P(R`保持输入端电压、频率、偏置不变，先读空载 $U_{oc}$，再接已知 $R_L$ 读 $U_L$。中频输出近似纯阻且保持线性时，$R_o=R_L(U_{oc}/U_L-1)$。若输入因带载改变，应恢复原输入。明显电抗或失真时仅靠幅度比不能恢复完整输出阻抗。`))+
 details('频率响应 · 交流扫频与示波器',P(R`仪器法将幅相测量仪的参考与测量端接入输入、输出，设置相同扫频范围。交流分析用同一对节点，画出比值的分贝幅度和相角。用标尺读相对中频低 3 dB 的两点。示波器测正弦同方向过零点，若输出晚到 $\Delta t$，则 $\varphi=-360^\circ f\Delta t$。比较前将相位换到同一连续分支。`))
}
const vRatio=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&b!==0?a/b:null;
const vrdb=(a,b)=>{const v=vRatio(a,b);return v>0?db(v):null};
const fv=x=>Number.isFinite(x)?fmt(x,5):'—';
function expSheets(n){
 const dc=(rows)=>({name:'静态工作点',labels:['VB / V','VE / V','VC / V','IC / mA'],derived:['VCE / V','VBE / V'],rows,calc:([b,e,c])=>[e!=null&&c!=null?c-e:null,b!=null&&e!=null?b-e:null]});
 const port=(rows)=>({name:'输入端测量',labels:['Ui / mV','Ii / μA'],derived:['|Zi| / kΩ'],rows,calc:([u,i])=>[vRatio(u,i)]});
 const out=(rows)=>({name:'输出端测量',labels:['空载 / mV','带载 / mV','RL / kΩ'],derived:['Ro / kΩ'],rows,calc:([u,v,r])=>[u>=v&&v>0&&r>0?r*(u/v-1):null]});
 const gain=(rows,t='中频电压增益',a='Ui / mV')=>({name:t,labels:[a,'Uo / mV'],derived:['幅值比','增益 / dB'],rows,calc:([u,v])=>[vRatio(v,u),vrdb(v,u)]});
 const bw=rows=>({name:'截止频率与带宽',labels:['下限 / Hz','上限 / Hz'],derived:['带宽 / Hz'],rows,calc:([a,b])=>[a!=null&&a>=0&&b>a?b-a:null]});
 const sweep={name:'逐点幅频测量',labels:['频率 / Hz','Ui / mV','Uo / mV'],derived:['幅值比','增益 / dB'],rows:Array.from({length:12},(_,i)=>Z(i+1)),calc:([f,u,v])=>[vRatio(v,u),vrdb(v,u)],sweep:true};
 const freq={name:'指定频点的幅相',labels:['Ui / mV','Uo / mV','滞后 / μs'],derived:['增益 / dB','相位 / °'],rows:['30 Hz','1 kHz','100 kHz','4 MHz','100 MHz'],calc:([u,v,t],i)=>[vrdb(v,u),t!=null?-360e-6*[30,1e3,1e5,4e6,1e8][i]*t:null]};
 const temp={name:'温度扫描对照',labels:['温度 / °C','差动直流 / V','单管直流 / V','差动峰峰 / mV','单管峰峰 / mV'],rows:Array.from({length:7},(_,i)=>Z(i+1))};
 const multi={name:'两级增益对照',labels:['Ui / mV','Uo1 / mV','Uo2 / mV'],derived:['|Au1|','|Au2|','|Au|'],rows:['空载','接入 R14'],calc:([a,b,c])=>[vRatio(b,a),vRatio(c,b),vRatio(c,a)]};
 if(n===1)return [dc(['原始偏置','截止失真','饱和失真']),port(['共射']),out(['共射']),freq,bw(['仪器','交流分析'])];
 if(n===2){const r=['电阻负载','恒流负载'];return [dc(r),port(r),out(r),gain(r),bw(['电阻 · 仪器','电阻 · 交流分析','恒流 · 仪器','恒流 · 交流分析']),{name:'改变外接负载',labels:['RL / Ω','图 2 输出 / mV','运放输出 / mV'],rows:Array.from({length:7},(_,i)=>Z(i+1))},{name:'耦合电容对照',labels:['尾端电位 / V','恒流支路 / mA','输出 / mV'],rows:['不加','仅输入','仅输出','两端同时']}]}
 if(n===3)return [dc(['图 3 · Q1','图 3 · Q2','图 4 · 单管']),{name:'尾电流检查',labels:['实测尾流 / mA','IE1 / mA','IE2 / mA'],derived:['差额 / μA'],rows:['图 3'],calc:([a,b,c])=>[[a,b,c].every(Number.isFinite)?(a-b-c)*1000:null]},port(['差动']),out(['单端']),gain(['图 3 单端','图 5 跨 R5'],'差模电压增益','Uid / mV'),bw(['仪器','交流分析']),temp];
 return [dc(['单级','两级 · 第一级','两级 · 第二级']),gain(['单级空载','单级带载'],'单级增益对照'),multi,sweep,bw(['逐点法'])]
}
function dataValues(n,s,i,j){
 return s.labels.map((t,k)=>{
  const v=String(S.labdata[[n,i,j,k].join('-')]??'').normalize('NFKC').trim().replace('−','-');
  return v&&Number.isFinite(+v)?+v:null
 })
}
function calcSheet(n,s,i,j){return s.calc?s.calc(dataValues(n,s,i,j),j).map(fv):[]}
function sheetView(n,s,i){
 return `<div class="measureset"><h3>${s.name}</h3><div class="sheetwrap" tabindex="0" aria-label="${s.name}，可横向滑动"><table class="measures"><thead><tr><th>条件</th>${s.labels.map(t=>'<th>'+esc(t)+'</th>').join('')}${(s.derived||[]).map(t=>'<th class="calcval">'+esc(t)+'</th>').join('')}</tr></thead>
 <tbody>${s.rows.map((row,j)=>`<tr><th scope="row">${row}</th>${s.labels.map((l,k)=>{const id=[n,i,j,k].join('-');return `<td><input type="text" inputmode="decimal" maxlength="22" autocomplete="off" data-measure="${id}" aria-label="${esc(s.name+' '+row+' '+l)}" placeholder="—" value="${esc(S.labdata[id])}"></td>`}).join('')}${calcSheet(n,s,i,j).map((v,y)=>`<td class="calcval" id="calc-${n}-${i}-${j}-${y}">${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${s.sweep?'<div id="sweepGraph"></div>':''}</div>`
}
function sweepGraph(n=4){
 const box=$('#sweepGraph');if(!box)return;
 const list=expSheets(n),i=list.findIndex(s=>s.sweep),s=list[i];
 const points=s.rows.map((a,j)=>{const [x,u,v]=dataValues(n,s,i,j);return [x,vrdb(v,u)]}).filter(([x,y])=>x>0&&Number.isFinite(y)).sort((a,b)=>a[0]-b[0]);
 if(points.length<2||points[0][0]===points.at(-1)[0]){box.innerHTML='<p class="smallnote">填入至少两个不同的正频率和对应的输入、输出幅度后，这里会画出幅频曲线。</p>';return}
 const lo=Math.min(...points.map(p=>p[1]))-1,hi=Math.max(...points.map(p=>p[1]))+1,a=Math.log10(points[0][0]),b=Math.log10(points.at(-1)[0]),X=x=>74+498*(Math.log10(x)-a)/(b-a),Y=y=>243-204*(y-lo)/(hi-lo);
 let svg='<svg viewBox="0 0 600 303" role="img" aria-label="按实测点绘制的对数幅频曲线">'+label(20,21,'增益 / dB',16,'start')+label(571,297,'频率 / Hz',16,'end');
 svg+=seq(5,i=>{const y=lo+(hi-lo)*i/4,x=10**(a+(b-a)*i/4);return stroke('M74 '+Y(y)+'H572M'+X(x)+' 39V243','var(--graph)',1)+label(62,Y(y)+4,fmt(y,3),15,'end')+label(X(x),268,fmt(x,3),15)});
 svg+=stroke(points.map(([x,y],i)=>(i?'L':'M')+X(x)+' '+Y(y)).join(''),'var(--blue)',2.5)+points.map(([x,y])=>dot(X(x),Y(y),4.3,'var(--orange)')).join('');
 box.innerHTML=svg+'</svg><p class="smallnote">连线仅引导读图。请在中频平台和两个截止区补充实测点，避免仅以最高读数代替中频值。</p>'
}
function expDownload(n){
 const e=EXTRA.experiments[n-1],clean=s=>String(s??'').replaceAll('|','\\|').replace(/[\r\n]/g,' '),row=a=>'| '+a.map(clean).join(' | ')+' |';
 const out=['# 实验'+cn[n]+' '+e.title,'[实验要求与原图]('+host+'#experiments/'+n+')','## 记录清单',e.tasks.map((t,i)=>'- ['+(S.checks[n+'-'+i]?'x':' ')+'] '+t).join('\n')];
 expSheets(n).forEach((s,i)=>{
  const head=['条件',...s.labels,...(s.derived||[])];
  out.push('## '+s.name,[row(head),row(head.map(()=>'---')),...s.rows.map((t,j)=>row([t,...s.labels.map((h,k)=>S.labdata[[n,i,j,k].join('-')]||'—'),...calcSheet(n,s,i,j)]))].join('\n'))
 });
 out.push('## 观察与分析',S.labdata[n+'-comment']||'','## 思考题',e.faq.map(([q])=>'- '+q).join('\n'));
 if(S.notes['exp:'+n])out.push('## 补充笔记',S.notes['exp:'+n]);
 download(out.join('\n\n')+'\n','实验'+cn[n]+'-'+e.title+'-记录.md','text/markdown;charset=utf-8')
}
function mountWork(){
 if(route==='case'){
  updateCase(false);
  if(/^[1-9]$/.test(args[0]))requestAnimationFrame(()=>jumpTo('cs'+args[0]))
 }
 if(route==='experiments')sweepGraph()
}
function expAction(a,v,b){
 if(a==='caseReset'||a==='casePreset'){
  const values=caseParams.map(p=>p[5]);
  if(a==='casePreset'){
   const preset={clip:[0,18],alias:[2,94],pm:[1,1],bias:[5,0]}[v];values[preset[0]]=preset[1]
  }
  caseParams.forEach((p,i)=>$('#ci'+i).value=values[i]);updateCase(true);
  if(a==='casePreset'&&innerWidth<800)$('#caseSvg').scrollIntoView({block:'start'})
 }else if(a==='expMD')expDownload(+v);else return false;return true
}
function expInput(b){
 if(b.dataset.case!=null)updateCase(true);
 if(b.dataset.expTask){
  const k=b.dataset.expTask,n=+k[0],e=EXTRA.experiments[n-1];
  if(b.checked)S.checks[k]=true;else delete S.checks[k];
  $('#expCheckCount').textContent=expCount(n,e)+' / '+e.tasks.length+' 项';$('#expCheckBar').innerHTML=bar(expCount(n,e),e.tasks.length);save()
 }
 const key=b.dataset.measure||b.dataset.expNote;
 if(key){
  if(b.value.trim())S.labdata[key]=b.value;else delete S.labdata[key];
  if(b.dataset.measure){
   const [n,i,j,k]=key.split('-').map(Number),s=expSheets(n)[i];
   b.setAttribute('aria-invalid',!!b.value.trim()&&dataValues(n,s,i,j)[k]==null?'true':'false');
   calcSheet(n,s,i,j).forEach((v,y)=>$('#calc-'+[n,i,j,y].join('-')).textContent=v);
   if(s.sweep)sweepGraph(n)
  }
  save()
 }
}


// library
const sizeText=n=>n<1e6?Math.round(n/1000)+' KB':(n/1e6).toFixed(1)+' MB';
function docCard(d){
 const i=d.id,p=S.bookpages[i],ic=i===21?'BookMarked':i===22?'Activity':i<10?'Presentation':'ScrollText';
 return `<article class="card docitem ch${i>0&&i<10?i:i>10&&i<20?i-10:i===21?2:1}">
 <header><div class="docicon">${I(ic,25)}</div><span><small>${bookShort(i)} · ${d.pages} 页 · ${sizeText(d.size)}</small><h3>${d.title}</h3></span></header>
 <div class="actions">${pdf(i,p||1,p?'继续第 '+p+' 页':'阅读原文','btn small primary')+B('dlPDF',I('Download',15)+'下载 PDF','btn small',i)}${i===21?pdf(i,14,'教材目录','btn small'):''}</div>
 <details class="doctoc"><summary>${I('List',15)} 展开目录 · ${d.toc.length} 项</summary><div>${d.toc.map(([p,t])=>B('openpdf',`<small>${i===21&&p>19?'书 '+(p-19):p}</small><span>${esc(t)}</span>`,'docline',i+'-'+p)).join('')}</div></details></article>`
}
function docList(){
 return `<div class="card coursefiles"><div><b>北航 2026 秋季 · 共 23 份 PDF</b><p>课件、作业和实验安排按 PDF 页序定位。课本正文可切换到印刷页码，例题和练习里也能直接跳转。</p></div><div class="actions">${offline()?badge(I('Check',15)+'离线版 · 已内嵌全部资料','good'):'<a class="btn small primary" href="offline/'+encodeURIComponent('集成电路与系统分析设计方法·交互学习手册.html')+'" download>'+I('Download',16)+'下载离线版</a>'}${ext(repo,'GitHub 仓库','btn small')}</div></div>
 ${section('教学计划、课本与实验',A('experiments','四个实验 '+I('ArrowRight',15),'textlink'))}
 <div class="docgrid">${[0,21,22,10].map(i=>docCard(DOC[i])).join('')}</div>
 ${section('九章课件',A('library/index','课件索引 '+I('ArrowRight',15),'textlink'))}
 <div class="docgrid">${DOC.slice(1,10).map(docCard).join('')}</div>
 ${section('分章作业与课堂附册',A('exam','逐题练习 '+I('ArrowRight',15),'textlink'))}
 <div class="docgrid">${DOC.slice(11,21).map(docCard).join('')}</div>
 ${section('编排与出处')}
 <div class="card rail"><p>课程教学计划、九章课件与秋季实验要求来自北京航空航天大学《集成电路与系统分析设计方法》2026 年课程资料。公开版保留教师署名，教学计划第 2、3 页已移除联系方式。</p>
 <p>教材为 Paul R. Gray、Paul J. Hurst、Stephen H. Lewis、Robert G. Meyer 著，张晓林等译《模拟集成电路的分析与设计》第四版，高等教育出版社。扫描件从 PDF 第 20 页进入印刷正文第 1 页。</p>
 <p>书后作业与课堂附册按本学期题单整理，题解供核对思路和计算条件。考点清单根据课程内容编排，限时练习为自编题，实际考试范围以课程通知为准。原资料署名与相关权利归各作者和权利人。</p>
 <p>界面沿用 ${ext('https://ziquanww.github.io/BUAA-2026-Matrix-Theory/','矩阵理论学习手册')} 的章节布局。公式由 KaTeX 排版，资料通过 PDF.js 在本地显示，图标来自 Lucide。${ext(repo+'/blob/main/assets/vendor/NOTICES.txt','组件许可')}</p></div>`
}
function termRow(t){
 return `<div class="termline" id="term-${TERMS.indexOf(t)}"><div class="term-symbol">${M(t.symbol)}</div><div><div class="spread"><b>${t.title}</b>${markBtn('t:'+TERMS.indexOf(t))}</div>${P(t.meaning)}<div class="trail">${t.links.map(id=>lt(id)).join('')}</div></div></div>`
}
function libraryPage(v='source'){
 const intro=heads('资料库','查课件页、原题和符号。输入题号或关键词，可以直接进入对应的讲解与练习。',B('search',I('Search',16)+'全站搜索','btn'));
 const base=intro+tabbar([['library/source','资料与来源'],['library/index','课件索引'],['library/term','符号速查 · '+TERMS.length],['library/book','教材目录'],['library/fix','题面核对']],'library/'+v);
 if(v==='source')return base+docList();
 if(v==='fix')return base+`<div class="card checks">${caveats.map(([t,s,ids])=>`<div><h3>${t}</h3>${P(s)}<div class="trail">${ids[0]==='@'?A('start/'+ids.slice(1),'逐步验算','ref'):ids.split(' ').map(id=>A('examq/'+id,id+' '+ex(id).title,'ref')).join('')}</div></div>`).join('')}</div>`;
 const isbook=v==='book',terms=v==='term';
 const search=`<div class="indexfilter">${!isbook?`<select id="indexChapter" aria-label="按章筛选"><option value="">全部章节</option>${CH.map(c=>`<option value="${c.id}" ${args[1]===String(c.id)?'selected':''}>${chap(c.id)} · ${c.name}</option>`).join('')}</select>`:''}<input id="libText" aria-label="筛选资料" placeholder="${isbook?'输入印刷页码或目录关键词':terms?'名称、符号或解释':'概念、讲解或课件页码'}"><small id="libCount"></small></div>`;
 return base+(isbook?`<div class="card coursefiles"><div><b>按书上印刷页码打开</b><p>正文第 1 页对应扫描 PDF 第 20 页。</p></div><form class="actions" id="bookJump"><input type="number" min="1" max="821" value="71" required aria-label="书上页码"><button class="btn primary small">翻到这页</button></form></div>`:'')+search+'<div class="card grouped indexrows" id="libraryRows"></div>'
}
function filterLibrary(){
 const out=$('#libraryRows');if(!out)return;
 const v=args[0],k=norm($('#libText').value),ch=$('#indexChapter')?.value||'',match=t=>norm(t).includes(k);
 let arr=[];
 if(v==='book')arr=DOC[21].toc.filter(([p,t])=>match(t)||k===String(p>19?p-19:p)).map(([p,t])=>B('openpdf',`<span>${p>19?'书 p.'+(p-19):'前置页'}</span><b>${esc(t)}</b><small>PDF ${p} 页</small>${I('ChevronRight',15)}`,'bookitem','21-'+p));
 else if(v==='term')arr=TERMS.filter(t=>(!ch||t.links.some(id=>id[0]===ch))&&match([t.symbol,t.title,t.meaning].join(''))).map(termRow);
 else arr=LS.filter(l=>(!ch||+ch===l.ch)&&(match([l.title,l.ask,l.units?.map(u=>u.title),l.id,sec(l)].join(' '))||containsPage(l.pages,k))).map(l=>`<div class="indexline ch${l.ch}"><div>${A('lesson/'+l.id,`<b>${sec(l)}　${l.title}</b>`)}<p>${l.ask}</p></div><div class="trail">${sourceRefs(l)}</div></div>`);
 $('#libCount').textContent=arr.length+' 条';out.innerHTML=arr.join('')||empty('未找到条目','请清空筛选或更换关键词。');fitMath(out)
}
const containsPage=(range,k)=>/^\d+$/.test(k)&&range.split(',').some(seg=>{const a=seg.split('-').map(Number);return +k>=a[0]&&+k<=a.at(-1)});
const caveats=[
 ['第三章第 44–45 页 · JFET 选根','按图中 24 V、100 kΩ、16 kΩ 和 2 kΩ 的值，两个栅源电压解约为 −0.729 V 和 −3.671 V。不能凭正负号选择。反偏且未截止要求栅源电压位于 −2 V 到 0 V 之间，再检查漏源余量。','@jfet'],
 ['第四章第 4 页 · 分压偏置的分母','分压偏置图中，基极电位减去基射压降就是发射极电阻上的电压。求发射极电流应除以发射极电阻，集电极电阻用来求集电极电压。还应检查基流是否拉低了分压点。','@bias'],
 ['1.20 · “线性区”可能有两种读法','题目讨论线性放大时，先判定是否指放大工作状态。若严格按 MOS 三极管区计算，跨导还依赖漏源电压，不能丢掉这个变量。','1.20'],
 ['2.17、2.18 · 按接线区分串并联','两管并联且等长时宽度相加。图 2.79 的中间节点连接前一管漏端与后一管源端，共栅、等宽并采用理想长沟道假设时等效长度相加。','2.17 2.18'],
 ['3.12 · 箭头与电阻标注','主解按图中 1 kΩ 电阻理解，另列理想电流源读法。两种假设对应不同的小信号阻抗，不能混用。','3.12'],
 ['6.15 · 沟道长度调制','若题目给出斜率，应在输出电阻中使用。教材例题的近似和更完整模型会给出不同值，比较增益前先统一条件。','6.15'],
 ['7.27、7.42 · 题目引用的前置数据','所需参数分别来自 7.25 和 7.40，题解内附相关题图。核对角频率与频率时留意 2π。','7.27 7.42'],
 ['第七章第 56 页 · 原点极点','原点极点因子应读作 $1/(j\\omega)=-j/\\omega$。频率每上升十倍，幅值下降 20 dB，相位仍为 −90°。','C5'],
 ['反馈类型 · 跟随器的输入混合方式','判断输入是比较电压还是汇合电流。普通同相电压跟随器比较两个端口电压，输出取电压，属于电压串联反馈。可对照第六章第 48 页与第八章四组态定义。','B3'],
 ['9.22、9.24 · 低压 CMOS 电路的图号','题面所引图 9.59 是双极型电路。题解按相符的图 6.59 读取 CMOS 参数。判断阶跃是否正常跟随后，再读建立时间和摆率。','9.22 9.24']
];
let searchPool=null;
function searchIndex(){
 const arr=[];
 const row=(type,t,sub,path,m='',priority=4,code='')=>arr.push({type,t,sub,path,priority,code:code.toLowerCase(),name:norm(t),full:norm([t,sub,m].join(' '))});
 TRAN.forEach(t=>row('自检',t.title,chap(t.ch)+' · 换题自检 '+t.id.toUpperCase(),'check/'+t.id,t.stem.join(' '),3));
 JOURNEY.forEach(a=>row('带练',a.title,pathLabel(a)+' · '+a.summary,'start/'+a.id,JSON.stringify(a.blocks),2));
 LS.forEach(l=>{
  const sub=sec(l)+' · '+CH[l.ch].name;
  row('入门',l.title+' · 起步题',sub+' · 先从直觉开始','lesson/'+l.id+'/begin',[l.first?.intro,l.first?.how,l.first?.test.q].join(' '),4);
  row('讲解',l.title,sub+' · '+l.ask,'lesson/'+l.id,[l.lead,l.formula,l.method,l.risk].join(' '),1,sec(l));
  (l.units||[]).forEach((u,i)=>row('知识点',u.title,sub+' · '+l.title,'lesson/'+l.id+'/u'+i,u.ask+u.body.join(''),3));
  (l.examples||[]).forEach((u,i)=>row('例题',u.title,sub+' · '+l.title,'lesson/'+l.id+'/x'+i,u.q,4));
  row('实验',LABS[l.lab]?.title||l.title,sub+' · 调整参数','lab/'+l.lab,l.ask,4);
 });
 EX.forEach(e=>row(e.doc===20?'课堂':'作业',e.id+' '+e.title,chap(e.ch)+' · '+(e.doc===20?'附册':'分章作业')+'第 '+e.page+' 页','examq/'+e.id,e.stem.join('')+' '+(e.hint||''),2,e.id));
 TERMS.forEach(t=>row('符号',t.title,t.symbol.replaceAll('$','')+' · '+t.meaning.split('。')[0].replaceAll('$',''),'library/term/'+t.links[0][0]+'/'+TERMS.indexOf(t),t.symbol+' '+t.meaning,2));
 DOC.forEach(d=>row('资料',d.title,bookShort(d.id)+' · '+d.pages+' 页','read/'+d.id+'/1',d.path,3));
 DOC[21].toc.forEach(([n,t])=>row('教材',t,n>19?'教材第 '+(n-19)+' 页':'PDF 第 '+n+' 页','read/21/'+n,'',5));
 (EXTRA.experiments||[]).forEach((z,i)=>row('实验要求',z.title,'实验 '+(i+1)+' · 要求与记录表','experiments/'+(i+1),z.tasks.join(' '),1));
 return arr
}
function openSearch(){
 mod('搜索课程',`<div class="searchwrap"><input type="search" id="searchField" aria-label="搜索知识点、题目" placeholder="试试 7.27、共射、CMRR 或 相位裕度" autocomplete="off"><div class="quickkeys">${['差分对','电流镜','7.27','密勒','反馈','实验要求'].map(s=>B('keySearch',s,'chip',s)).join('')}</div><div id="searchResults"></div></div>`,'icsearch','用 ↑ ↓ 选择，回车打开');
 if(!searchPool)searchPool=searchIndex();showResults();$('#searchField').focus()
}
let curSearch=0;
function showResults(){
 const t=$('#searchField').value.trim(),k=norm(t),tokens=t.split(/\s+/).map(norm).filter(Boolean);
 const score=r=>r.code&&r.code===t.toLowerCase()?(r.type==='作业'||r.type==='课堂'?-5:-4):r.name===k?-3:r.name.startsWith(k)?r.priority:r.name.includes(k)?r.priority+4:r.priority+10;
 let arr=searchPool.slice();
 for(const [id,n] of Object.entries(S.notes)){
  const target=resolveKey(id);if(target)arr.push({type:'笔记',t:target.title,sub:n.slice(0,100),path:target.url,full:norm(n+target.title),name:norm(target.title),priority:2})
 }
 if(k)arr=arr.filter(r=>tokens.every(x=>r.full.includes(x))).sort((a,b)=>score(a)-score(b));
 else arr=arr.filter(r=>r.type==='讲解'&&r.t).slice(0,6);
 curSearch=0;
 $('#searchResults').innerHTML=`<div class="searchcount">${k?arr.length+' 条结果'+(arr.length>70?'，先显示前 70 条':''):'从这里开始'}</div>${arr.slice(0,70).map((r,i)=>A(r.path,`${badge(r.type)}<span><b>${esc(r.t)}</b><small>${esc(r.sub)}</small></span>${I('ChevronRight',15)}`,'sresult'+(i===0?' selected':''))).join('')||empty('没有匹配结果','可改用题号或较短的概念名。')}`
}
function searchKey(e){
 if(e.target.id!=='searchField'||e.isComposing)return;
 const a=$$('.sresult');
 if(!a.length)return;
 if(e.key==='Enter'){e.preventDefault();a[curSearch]?.click()}
 else if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();curSearch=(curSearch+(e.key==='ArrowUp'?-1:1)+a.length)%a.length;a.forEach((b,i)=>b.classList.toggle('selected',i===curSearch));a[curSearch].scrollIntoView({block:'nearest'})}
}
function sourceAction(a,v){if(a==='keySearch'){$('#searchField').value=v;showResults();$('#searchField').focus();return true}return false}
function libraryInput(b){if(['libText','indexChapter'].includes(b.id))filterLibrary();if(b.id==='searchField')showResults()}
function mountSources(){filterLibrary();loadVisibleSources();if(route==='library'&&args[0]==='term'&&args[2])requestAnimationFrame(()=>jumpTo('term-'+args[2]));if($('#bookJump'))$('#bookJump').onsubmit=e=>{e.preventDefault();openPdf(21,+$('#bookJump input').value+19)}}


// reader
function bytes64(s){let b=atob(s.trim()),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a}
let readerTask;
async function loadReader(){
 if(window.pdfjsLib)return
 if(!readerTask)readerTask=new Promise((yes,no)=>{
  let script=document.createElement('script'),pkg=$('#reader64')
  script.src=pkg?URL.createObjectURL(new Blob([bytes64(pkg.textContent)],{type:'application/javascript'})):'assets/vendor/pdf.min.js'
  script.onload=script.onerror=()=>{if(pkg)URL.revokeObjectURL(script.src);script.remove()
   if(window.pdfjsLib)yes();else{readerTask=null;no(Error('原件阅读器载入失败。可重试或下载原件。'))}}
  document.head.append(script)
 })
 return readerTask
}
const bookPath=i=>DOC[i].path.split('/').map(encodeURIComponent).join('/');
const bookShort=i=>i===0?'教学计划':i<10?chap(i)+'课件':i===10?'作业总册':i<20?chap(i-10)+'作业':i===20?'课堂附册':i===21?'教材':'实验要求';
const bookName=i=>DOC[i].path.split('/').pop();
let readerWorker='',activeFile=null,pdfJob=null,jobid=0,resizePDF=0,thumbSpy=null;
const pdfCache=new Map();
async function bookBytes(i){
 const embedded=$('#book'+i);
 if(embedded)return bytes64(embedded.textContent);
 const r=await fetch(bookPath(i));
 if(!r.ok)throw Error('PDF '+r.status);
 return new Uint8Array(await r.arrayBuffer())
}
async function getPDF(i){
 await loadReader();
 if(!readerWorker)readerWorker=offline()?URL.createObjectURL(new Blob([bytes64($('#worker64').textContent)],{type:'application/javascript'})):'assets/vendor/pdf.worker.min.js';
 pdfjsLib.GlobalWorkerOptions.workerSrc=readerWorker;
 if(pdfCache.has(i)){
  const last=pdfCache.get(i);pdfCache.delete(i);pdfCache.set(i,last);return last
 }
 const open=async()=>{
  const opt={isEvalSupported:false,enableXfa:false,disableFontFace:false,useWorkerFetch:false,CMapReaderFactory:class{async fetch({name}){
   if(!CMAP[name])throw Error(name);return {cMapData:bytes64(CMAP[name]),compressionType:1}
  }}};
  if(i===21&&!offline()&&location.protocol.startsWith('http')){
   Object.assign(opt,{url:new URL(bookPath(i),location.href).href,disableStream:true,disableAutoFetch:true,rangeChunkSize:524288})
  }else opt.data=await bookBytes(i);
  const job=pdfjsLib.getDocument(opt);
  job.onProgress=info=>{if(activeFile?.i===i&&$('#docpaper .loading')&&info.total)$('#docpaper .loading').textContent='正在读取 '+bookShort(i)+' · '+Math.min(100,percent(info.loaded,info.total))+'%'};
  return await job.promise
 };
 const task=open();pdfCache.set(i,task);
 if(pdfCache.size>5){
  const k=pdfCache.keys().next().value,old=pdfCache.get(k);pdfCache.delete(k);
  old.then(f=>f.destroy()).catch(()=>{})
 }
 task.catch(()=>pdfCache.delete(i));return task
}
function openPdf(i,p){
 const d=DOC[i];if(!d)return;
 activeFile={i,p:clamp(Math.round(p)||1,1,d.pages),z:1,print:false};
 mod(esc((i>0&&i<10?chap(i)+' · ':i>10&&i<20?chap(i-10)+'作业 · ':'')+d.title),
 `<div class="readcontrols"><select id="docSection" aria-label="选择原文小节">${d.toc.map(([n,t])=>`<option value="${n}">${i===21&&n>19?'书 '+(n-19):n} · ${esc(t)}</option>`).join('')}</select>
 <div class="pagechange">${B('pgback','上一页','chip')}<form id="docJump">${i===21?B('printNo','PDF 页','textlink','','id="printNo" title="切换到书上印刷页码"'):''}<label><input type="number" required min="1" max="${d.pages}" value="${activeFile.p}" aria-label="原文页码" id="pagenum"><span id="pageMax">/ ${d.pages}</span></label><button type="submit" class="goPg" aria-label="跳至此页">${I('ArrowRight',14)}</button></form>${B('pgforward','下一页','chip')}</div>
 <div class="zoomrow">${ib('smaller','ZoomOut','缩小')+B('pagefit','适宽','textlink')+ib('bigger','ZoomIn','放大')+ib('dlPDF','Download','下载原文件',i)+ib('copyPage','Link','复制此页链接',i)}</div></div>
 <div id="docpaper" tabindex="0" aria-label="PDF 阅读区"><div class="loading">正在读取原文…</div></div>`,'readbox','<span id="fileStatus">'+bookShort(i)+'</span>');
 renderPDF()
}
function numberStatus(){
 const {i,p,print}=activeFile,d=DOC[i];
 $('#docSection').value=d.toc.filter(r=>r[0]<=p).at(-1)?.[0]||'';
 $('#pagenum').value=print?p-19:p;$('#pagenum').max=print?d.pages-19:d.pages;
 $('#pageMax').textContent='/ '+$('#pagenum').max;
 if(i===21){$('#printNo').textContent=print?'书页':'PDF 页';$('#printNo').title=print?'切换到 PDF 页码':'切换到印刷页码'}
 $('#fileStatus').textContent=bookShort(i)+' · PDF 第 '+p+' 页'+(i===21&&p>19?' · 书上第 '+(p-19)+' 页':'');
 $('[data-act=pgback]').disabled=p===1;$('[data-act=pgforward]').disabled=p===d.pages;
 $('[data-act=pagefit]').textContent=activeFile.z===1?'适宽':Math.round(activeFile.z*100)+'%';
 $('[data-act=smaller]').disabled=activeFile.z<=.6;$('[data-act=bigger]').disabled=activeFile.z>=3;
}
async function renderPDF(){
 if(!activeFile||!$('#docpaper'))return;
 const {i,p,z}=activeFile,d=DOC[i],box=$('#docpaper'),job=++jobid;
 if(pdfJob){try{pdfJob.cancel()}catch{}pdfJob=null}
 numberStatus();S.bookpages[i]=p;save();box.setAttribute('aria-busy','true');
 try{
  let f=await getPDF(i),page=await f.getPage(p);if(job!==jobid||!box.isConnected)return;
  let view=page.getViewport({scale:1}),w=Math.min(box.clientWidth-(innerWidth>675?36:15),1050)*z,px=clamp(Math.max(window.devicePixelRatio||1,1.7),1,2.4),scale=Math.min(3150,w*px)/view.width,port=page.getViewport({scale});
  let canvas=document.createElement('canvas');canvas.width=Math.round(port.width);canvas.height=Math.round(port.height);canvas.style.width=w+'px';canvas.style.maxWidth='none';canvas.setAttribute('aria-label',d.title+' 第 '+p+' 页');
  const ctx=canvas.getContext('2d',{alpha:false});
  pdfJob=page.render({canvasContext:ctx,viewport:port,annotationMode:0});await pdfJob.promise;
  if(job!==jobid||!box.isConnected)return;box.replaceChildren(canvas);box.scrollTo(0,0);box.removeAttribute('aria-busy');pdfJob=null;page.cleanup()
 }catch(e){if(job===jobid&&box.isConnected){console.error('PDF',i,p,e);box.removeAttribute('aria-busy');box.innerHTML=empty('暂时无法显示','请重试，或下载 PDF 查看第 '+p+' 页。',B('pagefit','重新载入','btn')+' '+B('dlPDF','下载原文','btn primary',i))}}
}
function setPage(p){if(!activeFile)return;activeFile.p=clamp(Math.round(p)||1,1,DOC[activeFile.i].pages);if(activeFile.p<=19)activeFile.print=false;renderPDF()}
function zoom(z){activeFile.z=clamp(Math.round(z*10)/10,.6,3);renderPDF()}
function readerAction(a,v,b){
 if(a==='dlPDF'){
  if(!DOC[+v])return true;
  if(offline())bookBytes(+v).then(data=>download(data,bookName(+v),'application/pdf')).catch(()=>toast('未能读取文档'));
  else{const link=document.createElement('a');link.href=bookPath(+v);link.download=bookName(+v);link.click()}
  return true
 }
 if(!activeFile)return false;
 const {i,p,z}=activeFile;
 switch(a){
 case 'pgback':setPage(p-1);break;
 case 'pgforward':setPage(p+1);break;
 case 'printNo':activeFile.print=!activeFile.print;if(activeFile.print&&p<20)setPage(20);else numberStatus();$('#pagenum').select();break;
 case 'pagefit':zoom(1);break;
 case 'smaller':zoom(z-.2);break;
 case 'bigger':zoom(z+.2);break;
 case 'copyPage':copyRoute('read/'+i+'/'+p);break;
 default:return false
 }
 return true
}
$('#modal').addEventListener('close',()=>{if(!$('#modal').open){activeFile=null;jobid++;if(pdfJob){try{pdfJob.cancel()}catch{}pdfJob=null}$('#modal').innerHTML=''}});
window.addEventListener('resize',()=>{if(activeFile){clearTimeout(resizePDF);resizePDF=setTimeout(()=>renderPDF(),175)}});
document.addEventListener('keydown',e=>{
 if(activeFile&&$('#modal').open&&$('#docpaper')&&!['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName)){
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();setPage(activeFile.p+(e.key==='ArrowLeft'?-1:1))}
 }
});
function preview(i,p,top,bottom,alt,margin=48,cropWidth=0){
 return `<figure class="pdfpiece"><button type="button" data-act="openpdf" data-v="${i}-${p}" aria-label="${esc(alt)}，点击放大至原页"><div data-crop="${[i,p,top,bottom,margin,cropWidth].join(':')}" style="aspect-ratio:${cropWidth||595-margin*2}/${bottom-top}"><span>${I('FileText')} 正在读取图文…</span></div></button><figcaption>${esc(alt)} · 第 ${p} 页${I('ZoomIn',14)}</figcaption></figure>`
}
const previews=new WeakMap();
function paintPiece(el){
 if(previews.has(el))return previews.get(el);
 const op=drawPiece(el);previews.set(el,op);return op
}
async function drawPiece(el){
 if(el.dataset.done||!el.isConnected)return;
 el.dataset.done='true';
 const [i,p,from,to,margin,cropWidth]=el.dataset.crop.split(':').map(Number);
 try{
  const doc=await getPDF(i),page=await doc.getPage(p);
  if(!el.isConnected)return;
  const view=page.getViewport({scale:1}),w=cropWidth||view.width-2*margin;
  const scale=Math.min(3.3,Math.max(1.9,(el.clientWidth||650)*2/w));
  const canvas=document.createElement('canvas');
  canvas.width=Math.ceil(w*scale);canvas.height=Math.ceil((to-from)*scale);
  canvas.setAttribute('aria-label',bookShort(i)+'第 '+p+' 页节选');
  const ctx=canvas.getContext('2d',{alpha:false});
  await page.render({canvasContext:ctx,viewport:page.getViewport({scale}),transform:[1,0,0,1,-margin*scale,-from*scale],annotationMode:0}).promise;
  if(el.isConnected)el.replaceChildren(canvas);page.cleanup()
 }catch(e){if(el.isConnected){el.textContent='点击打开原页';console.warn('预览',i,p,e.message)}}
}
function clearPreview(){if(thumbSpy)thumbSpy.disconnect();thumbSpy=null}
function loadVisibleSources(root=document){
 const parts=$$('[data-crop]',root);
 if(!parts.length)return;
 if(!('IntersectionObserver'in window)){parts.forEach(p=>{if(!p.closest('details:not([open])'))paintPiece(p)});return}
 if(!thumbSpy)thumbSpy=new IntersectionObserver(a=>{for(const e of a)if(e.isIntersecting){thumbSpy.unobserve(e.target);paintPiece(e.target)}},{rootMargin:'700px 0px'});
 for(const el of parts)if(!el.closest('details:not([open])')&&!el.dataset.done)thumbSpy.observe(el)
}

async function printPage(button){
 const seq=pageSeq;
 if(button.disabled)return;
 const figs=$$('main .guided [data-crop]');
 if(figs.some(n=>!$('canvas',n)))toast('正在准备本节的电路配图…');
 button.disabled=true;button.setAttribute('aria-busy','true');
 try{
  await Promise.all(figs.map(paintPiece));
  await document.fonts.ready;
  if(seq!==pageSeq)return;
  if(figs.some(n=>!$('canvas',n))){
   mod('部分原图未能加载',P('可以先打印完整文字与已加载的配图。要包含全部原图，请检查网络或使用离线版。')+`<div class="actions">${B('printAvailable','继续打印','btn primary')+B('close','取消','btn')}</div>`);
  }else window.print()
 }finally{button.disabled=false;button.removeAttribute('aria-busy')}
}



// sketch
function introSvg(){
 const x=215,y=40;
 const src=wire('M57 92V35H215M57 138V191H215')+ring(57,115,23)+ct(57,110,'+')+ct(57,131,'−')+ct(23,121,'6 V')+ground(215,191);
 const rhs=resistor(x,35,156,true)+ct(245,119,'2 kΩ','start')+pt(x,35)+pt(x,191)+ct(225,28,'A','start',16)+ct(225,206,'B','start',16);
 return `<svg class="intro-svg" viewBox="0 0 318 222" role="img" aria-label="6 伏电源驱动一个 2 千欧电阻，电流为 3 毫安"><g class="intro-paper">${grid(0,0,318,212,16,.11)}</g>${src+rhs}<g class="intro-current">${farrow(104,56,60,0)+ct(132,84,'3 mA')}</g></svg>`
}
register('start/wire',schema('识图 · 电源、电阻与闭合路径',236,
 net(0,ring(105,119,29)+ct(105,113,'+')+ct(105,138,'−')+ct(51,125,'6 V'))+
 net(1,wire('M105 90V45H376')+pt(105,45)+pt(376,45)+ct(105,28,'A')+ct(376,28,'A′')+ct(241,28,'6 V'))+
 net(2,wire('M376 45V66M376 172V194')+resistor(376,66,106,true)+ct(430,124,'2 kΩ')+farrow(349,88,0,60)+ct(302,123,'3 mA'))+
 net(3,wire('M376 194H105V148')+ground(244,194)+pt(244,194)+ct(376,218,'B')+ct(105,218,'0 V')),
 [['电源','圆圈内用正负号标出电压的方向，上端比下端高 6 V。电源让电荷在外电路持续流动。'],['同一节点','手指从 A 沿导线走到 A′，中途没有经过元件。所以这两个位置相对地都为 6 V。'],['电阻','折线是一只 2 kΩ 电阻。箭头向下表示我们约定的正电流方向。6 V 除以 2 kΩ 正好是 3 mA。'],['地与回路','三条短横线是地。B 点与电源负端用导线相接，电位都是 0 V。电流流过电阻后，从下方导线回到电源。']]));
function dividerBoard(){
 const main=supply(144,34,'12 V')+resistor(144,34,96,true)+pt(144,130)+resistor(144,130,96,true)+ct(60,87,'30 kΩ')+wire('M144 130H310')+ground(144,226)+ct(144,262,'0 V')+ct(303,112,'输出')+ring(310,130);
 const side=wire('M310 130H394')+resistor(394,130,96,true)+ground(394,226)+ct(454,184,'10 kΩ')+ct(394,262,'负载');
 const fig=`<svg class="divider-fig" viewBox="0 0 504 280" role="img" aria-label="分压电路示意图，输出在两只电阻的公共点，下方的十千欧负载可接入或断开">${main}<g data-load-path hidden>${side}</g><g class="div-current">${farrow(183,52,0,51)}<text data-iv x="204" y="83">0.3 mA</text></g><g class="div-out"><text x="98" text-anchor="end" y="187" data-rv>10 kΩ</text><text x="215" y="167" data-vo>3.000 V</text></g></svg>`;
 return `<div class="divider-board"><div class="spread"><b>${I('SlidersHorizontal',17)}调一调分压器</b>${B('firstResetDivider',I('RotateCcw',14)+'复位','inline tiny-first')}</div>${fig}
 <label class="div-drag">下方电阻<input type="range" min="5" max="60" step="5" value="10" aria-label="下方电阻，单位千欧"><output>10 kΩ</output></label>
 <label class="div-toggle"><input type="checkbox">接上 10 kΩ 负载</label><p class="div-msg" aria-live="polite">下半段等效电阻为 10 kΩ。电源提供 0.300 mA，输出为 3.000 V。</p></div>`
}
function dividerUpdate(board){
 if(!board)return;
 const r=+$('input[type=range]',board).value,load=$('input[type=checkbox]',board).checked,re=load?r*10/(r+10):r,i=12/(30+re),out=i*re;
 $('[data-load-path]',board).toggleAttribute('hidden',!load);
 $('output',board).textContent=$('[data-rv]',board).textContent=r+' kΩ';
 $('[data-iv]',board).textContent=i.toFixed(3)+' mA';$('[data-vo]',board).textContent=out.toFixed(3)+' V';
 $('.div-msg',board).textContent=`下半段等效电阻为 ${+re.toFixed(3)} kΩ。电源提供 ${i.toFixed(3)} mA，输出为 ${out.toFixed(3)} V。${load?'与空载相比，电压下降了 '+(12*r/(30+r)-out).toFixed(3)+' V。':''}`
}
function pins(m){
 const y=158,gate=m?'G':'B',top=m?'D':'C',low=m?'S':'E';
 const head=net(0,supply(267,38,m?'3 V':'6 V')+resistor(267,38,72,true)+ct(303,79,m?'Rᴅ':'Rᴄ','start')+pt(267,110)+wire('M267 110H367')+port(367,110,top+' · '+(m?'漏极':'集电极'),'start'));
 const control=net(1,wire('M195 158H144')+port(144,158,gate+' · '+(m?'栅极':'基极'))+ct(90,186,m?'控制电压':'控制输入','middle',15)+transistor(225,y,m?'nm':'n'));
 const down=net(2,pt(267,206)+wire('M267 206V237M267 206H367')+port(367,206,low+' · '+(m?'源极':'发射极'),'start')+ground(267,237)+ct(235,240,'0 V'));
 return schema(m?'NMOS · 栅极隔着绝缘层控制电流':'NPN · 箭头所在的一脚是发射极',263,head+control+down,[
  [m?'漏极':'集电极','从上方电源出发，先经过一只电阻，再到达输出节点。电流变大时电阻上的压降变大，输出电位降低。'],
  [m?'栅极':'基极',m?'左侧的栅与沟道之间有一道间隙，表示绝缘。这里用栅极相对源极的电压控制漏极电流。':'左端控制输入。基极相对发射极的电压略微上升时，正向放大区的集电极电流就会增加。'],
  [m?'源极':'发射极',m?'这幅三端简图中，源极接地，体端默认接源。换成悬在电阻上方的源极，计算时要减去它的电位。':'下端接地。箭头由基极附近指向外侧，识别为 NPN。发射极电流等于集电极电流加上基极电流。']])
}
register('start/bjt',pins(false));register('start/mos',pins(true));
function incrementPic(){
 let a=net(0,port(80,80,'输入')+wire('M80 80H154M154 80V99M154 174V199')+resistor(154,99,75,true)+ct(173,142,'rπ','start')+pt(154,80)+ct(105,108,'+')+ct(105,141,'vπ')+ct(105,179,'−'));
 a+=net(1,wire('M309 80V105M309 173V199')+iSource(309,139,1,true)+ct(280,144,'gₘ vπ','end')+pt(309,80));
 a+=net(2,wire('M309 80H425V101M425 174V199H154M425 80H444')+ground(309,199)+resistor(425,101,73,true)+ct(451,144,'Rᴄ','start')+port(444,80,'输出','start')+pt(425,80)+pt(309,199)+ct(309,235,'交流地'));
 return schema('把静态电源的增量画成零',248,a,[
  ['输入','发射极接地，基极的小信号电压就是控制电压。左边的电阻表示电压稍变时，基极电流跟着怎样变。'],
  ['电流变化','菱形中带箭头的是受控电流源，箭头指向发射极。控制量是左侧基射电压的变化。'],
  ['输出','集电极电阻原来接电源的一端，在增量图中接交流地。输出点流向下方的受控电流增加，电阻要反向补足它，输出电压就降低。']])
}
register('start/increment',incrementPic());
function curveBoard(){
 const X=x=>266+x*4.65,Y=y=>247-78*y;
 let paths=stroke('M50 30V247H490','var(--muted)')+label(49,18,'电流 / mA',14,'start')+label(490,302,'基射电压变化 / mV',14,'end');
 for(const y of [.5,1,1.5,2,2.5])paths+=stroke('M50 '+Y(y)+'H490','var(--line)',1)+label(41,Y(y)+5,String(y),14,'end');
 for(const x of [-40,-20,0,20,40])paths+=stroke('M'+X(x)+' 31V247','var(--line)',1)+label(X(x),269,String(x),14);
 paths+=stroke(pathFn(130,t=>X(t*86-44),t=>Y(.52*Math.exp((t*86-44)/26))),'var(--blue)',3)+stroke('M'+X(-25)+' '+Y(.02)+'L'+X(40)+' '+Y(1.32),'var(--orange)',2.35,'stroke-dasharray="7 5"');
 paths+=dot(X(0),Y(.52),5,'var(--ink)')+label(X(0)+8,Y(.52)+22,'Q',15,'start')+label(430,80,'实际曲线',15,'end','var(--blue)')+label(393,199,'切线近似',15,'start','var(--orange)');
 return `<figure class="path-curve"><svg viewBox="0 0 520 316" role="img" aria-label="指数电流曲线及在静态电流为 0.52 毫安处的切线，两条线仅在工作点附近接近。">${paths}</svg><figcaption>横轴零点表示没有额外信号。Q 点附近，橙色直线能代替弯曲的蓝线。离开 Q 远了，近似就不准了。</figcaption></figure>`
}
function wavePic(){
 const loc=x=>55+x*200;
 const wave=(a,b)=>pathFn(256,t=>loc(2*t),t=>124-a*Math.sin(4*pi*t-b));
 const main=net(0,wire('M55 30V222M55 124H473')+ct(52,22,'V')+ct(33,50,'1')+ct(31,205,'−1')+ct(48,145,'0')+ct(267,146,'1')+ct(467,146,'2')+ct(470,175,'ms')+ct(246,235,'时间向右，向上过零点相隔 1 ms', 'middle',15));
 return schema('同一个频率，两个不同的幅度和起点',255,main+
 net(1,stroke(wave(78,0),'currentColor',2.6)+ct(130,27,'输入','start',15)+dot(255,124,4))+
 net(2,stroke(wave(39,pi/2),'currentColor',2.6,'stroke-dasharray="7 4"')+ct(161,76,'输出','start',15)+dot(305,124,4)),[
 ['横轴','每格横向时间相差 1 ms。两条波形都在 2 ms 内完成两个完整周期。'],['实线输入','从零开始向上，最高是 1 V，最低是 −1 V。找中间那个向上过零点，时刻为 1 ms。'],['虚线输出','峰值为 0.5 V，向上过零点在 1.25 ms，比输入晚了四分之一周期。实线与虚线交叉仅表示瞬时电压相等。']])
}
register('start/wave',wavePic());
function allBjt(){
 const lead=net(0,port(32,110,'B')+resistor(32,110,74)+ct(68,92,'rᵦ')+pt(106,110)+ct(106,91,'B′')+wire('M438 110H452')+resistor(452,110,70)+ct(486,93,'rᴄ')+port(522,110,'C','start')+resistor(177,228,70,true)+ct(197,268,'rₑₓ','start')+port(177,298,'E','start')+pt(177,228)+ct(154,249,'E′'));
 const input=net(1,wire('M106 110H177V138M177 200V228H106V200M106 110V138')+cap(106,138,62,true)+resistor(177,138,62,true)+pt(177,110)+ct(87,174,'Cπ','end')+ct(160,174,'rπ','end')+ct(196,152,'+')+ct(207,174,'vπ')+ct(196,201,'−'));
 const feedback=net(2,wire('M177 110H209M265 110H296M177 110V47H209M265 47H296V110')+cap(209,110,56)+resistor(209,47,56)+ct(237,88,'Cμ')+ct(237,29,'rμ')+pt(296,110)+ct(314,93,'C′'));
 const gain=net(3,wire('M296 110V135M296 203V228H177M296 110H438M387 110V138M387 200V228H296')+iSource(296,169,1,true)+pt(296,228)+resistor(387,138,62,true)+pt(387,110)+ct(268,175,'gₘvπ','end')+ct(366,175,'rₒ','end'));
 const substrate=net(4,wire('M438 110V138M438 200V228')+pt(438,110)+cap(438,138,62,true)+ground(438,228)+ct(459,175,'Ccs','start')+ct(438,265,'衬底'));
 return schema('1.8 · 从引脚到衬底的完整混合 π 模型',322,lead+input+feedback+gain+substrate,[
 ['引脚','基极 B、集电极 C、发射极 E 各通过电阻接到相应的内部节点。C′ 到右侧引线电阻之间是一整段导线。'],
 ['基射之间','输入电阻与基射电容并联，控制量是内部基射电压。E′ 与外部 E 之间仍隔着引线电阻。'],
 ['基集之间','反向电阻和基集电容具有同一对端点。上方折线是电阻，下方双竖线是电容。'],
 ['集射之间','受控电流从 C′ 指向 E′，输出电阻与它并联。箭头画反时必须把源值也变号。'],
 ['衬底','衬底在本题接交流地，集电区到衬底的结电容从 C′ 接到地。它与跨接的基集电容位置不同。']
 ],560)
}
register('start/fullbjt',allBjt());
function allMos(){
 const gate=net(0,port(38,68,'G')+wire('M38 68H100V87M100 159V199H208M100 68H125M185 68H208')+pt(100,68)+cap(100,87,72,true)+ct(84,130,'Cgs','end',15)+cap(125,68,60)+ct(155,45,'Cgd'));
 const current=net(1,wire('M208 68H324M208 68V100M208 168V199H324M208 199V226')+pt(208,68)+pt(208,199)+port(208,226,'S','start')+iSource(208,134,1,true)+ct(177,139,'gₘvgs','end'));
 const bulk=net(2,wire('M324 68V100M324 168V199M324 68H418')+pt(324,68)+pt(324,199)+iSource(324,134,1,true)+ct(295,139,'gₘᵦvbs','end'));
 const rout=net(3,wire('M418 68H528M418 68V100M418 168V199H324')+resistor(418,100,68,true)+pt(418,68)+ct(399,139,'rₒ','end')+port(528,68,'D','start'));
 const cbody=net(4,wire('M45 68V279H88M160 279H480V204M480 68V132M324 199V207M324 263V299')+pt(45,68)+pt(480,68)+pt(324,279)+cap(88,279,72)+ct(124,257,'Cgb')+cap(324,207,56,true)+ct(345,241,'Csb','start')+cap(480,132,72,true)+ct(500,174,'Cdb','start')+port(324,299,'B','start'));
 return schema('1.16 · 体端独立的四端 NMOS',325,gate+current+bulk+rout+cbody,[
  ['栅极','栅源电容接到 S，栅漏电容接到 D。图上最左侧往下的长线仍是栅极节点。'],
  ['栅控','源极为参照点。栅源电压变化乘以跨导，给出这部分向下的电流增量。'],
  ['体控','仍从漏指向源，控制电压却是体端减源端。若题给的是源减体，写入增量方程时需要反号。'],
  ['漏源','输出电阻与两个受控电流源并联。注意它接到 S，并未接到底部的 B。'],
  ['体端电容','顺着最下面的 B 节点看，三条支路分别通向栅、源、漏。不要把源与体在图上直接短接。']
 ],560)
}
register('start/fullmos',allMos());
function layoutPic(){
 const side=x=>`<rect x="${x}" y="67" width="83" height="150" rx="3" stroke="currentColor" fill="var(--card)" stroke-width="2"/>`+seq(4,i=>`<rect x="${x+33}" y="${79+34*i}" width="15" height="15" fill="currentColor" opacity=".5"/>`);
 const m=net(0,side(97)+side(263)+ct(138,50,'源 S')+ct(304,50,'漏 D')+ct(138,239,'1 μm')+ct(304,239,'1 μm'))+
 net(1,`<rect x="180" y="21" width="83" height="223" rx="3" stroke="currentColor" fill="var(--tint)" stroke-width="2"/>`+ct(221,123,'栅 G')+farrow(189,153,63,0)+ct(222,185,'L')+ct(222,268,'1 μm'))+
 net(2,wire('M369 67H394M369 217H394')+farrow(382,140,0,-73)+farrow(382,140,0,77)+ct(411,138,'W','start')+ct(411,161,'10 μm','start'));
 return schema('2.15 · 从上往下看，尺寸按标注读取，示意图不按比例',286,m,[
  ['扩散区','两边各自宽 1 μm、长 10 μm。正方形标记金属接触的位置。每块面积均为 10 平方微米。'],
  ['栅长 L','左右两侧之间隔着栅极覆盖的沟道。这里沿源漏连线量得的栅长是 1 μm。'],
  ['栅宽 W','垂直于电流路径量宽度。与栅极相邻的长边不重复计入三条外露侧边，另外三条长度为 10、1、1 μm。']])
}
register('start/layout',layoutPic());
function drainPic(){
 const X=t=>65+t*27,Y=v=>126-53*v,line=(t,s)=>stroke('M'+X(t)+' 32V222', 'var(--border)',1.5,'stroke-dasharray="4 4"')+ct(X(t),243,s,'middle',15);
 const back=wire('M65 26V222H490')+line(4.18,'4.18')+line(8.76,'8.76')+line(15.18,'15.2')+ct(62,244,'0')+ct(488,267,'t / ns','end')+ct(28,22,'V')+[1.5,0,-.6,-1.5].map(k=>stroke('M65 '+Y(k)+'H490','var(--line)',1.3)+ct(52,Y(k)+5,String(k),'end',14)).join('');
 return schema('2.16 · 手算分段示意，实线是源极，虚线是漏极',276,back+
 net(0,stroke('M65 46.5L177.86 157.8','currentColor',2.8)+stroke('M65 46.5H177.86','currentColor',2.8,'stroke-dasharray="8 5"')+ct(128,31,'漏极不动','middle',15)+ct(120,149,'源极下降','middle',15))+
 net(1,stroke('M177.86 157.8Q180 162.7 188 162.7H301.52','currentColor',2.8)+stroke('M177.86 46.5L301.52 157.8','currentColor',2.8,'stroke-dasharray="8 5"')+ct(270,79,'漏极放电','middle',15)+ct(229,185,'源极平台','middle',15))+
 net(2,stroke('M301.52 162.7Q319 166 331 168L475 205.5','currentColor',2.8)+stroke('M301.52 157.8Q318 164 331 166L475 205','currentColor',2.6,'stroke-dasharray="8 5"')+ct(397,143,'两端一起下降','middle',15)),
 [['截止','电流只从源端抽走，源端先下降。漏端电容没有放电通路，电压保持初值。'],
 ['饱和','达到阈值后形成沟道。源端很快建立过驱动，此后近似保持在 −0.69 V，漏端开始供电。'],
 ['三极区','漏极越过 −0.6 V，源漏逐渐等势。这里只表达手算的趋势，拐角和曲线间距不代表逐点仿真数据。']])
}
register('start/decay',drainPic());
function jfetPic(){
 const bias=net(0,supply(92,36,'+24 V')+resistor(92,36,119,true)+resistor(92,155,118,true)+ct(74,92,'100 kΩ','end',15)+ct(74,218,'16 kΩ','end',15)+pt(92,155)+ground(92,273)+resistor(92,155,82)+ct(133,132,'10 MΩ','middle',15)+wire('M174 155H269')+ct(230,140,'G'));
 const gate=net(1,wire('M269 124V186M269 132H302V110M269 178H302V197')+tri(269,155)+ct(317,158,'JFET','start',16)+ct(279,202,'S')+pt(302,197)+resistor(302,197,76,true)+ground(302,273)+ct(282,239,'2 kΩ','end',15)+wire('M302 197H391V206M391 264V273')+ground(391,273)+cap(391,206,58,true)+ct(412,241,'100 μF','start',15));
 const drain=net(2,supply(302,36,'+24 V')+resistor(302,36,74,true)+ct(318,76,'4.7 kΩ','start',15)+pt(302,110)+ct(286,114,'D'));
 const ac=net(3,port(155,60,'输入')+wire('M155 60H192M244 60H248V155M302 110H361M436 110H481V156M481 236V273')+cap(192,60,52)+pt(248,155)+ct(218,32,'0.1 μF','middle',15)+cap(361,110,75)+ct(396,92,'10 μF','middle',15)+ct(482,89,'输出')+pt(481,110)+resistor(481,156,80,true)+ct(460,197,'100 kΩ','end',15)+ground(481,273));
 return schema('第三章例 2 · N 沟道结型场效应管共源级',303,bias+gate+drain+ac,[
 ['栅极偏置','左侧上下电阻提供静态分压。栅结反偏，栅电流近似为零，因此串到 G 的 10 MΩ 上几乎没有直流压降。'],
 ['自偏置','当电流增加，2 kΩ 上的压降增大，源极 S 上升，栅源电压变得更负。旁边的 100 μF 电容只在交流时起旁路作用。'],
 ['漏极','从 24 V 经 4.7 kΩ 到漏极 D。用电源减电阻压降求 D 的电位，再减去源极电位才能求得漏源电压。'],
 ['中频负载','信号从左上进入，输入电压取耦合后的栅极电压。右侧耦合电容让负载只参与交流计算。图中未画信号源内阻。']
 ],530)
}
register('start/jfet',jfetPic());
function biasPic(){
 const bias=net(0,supply(153,34,'+12 V')+resistor(153,34,108,true)+pt(153,142)+resistor(153,142,108,true)+ground(153,250)+ct(132,94,'30 kΩ','end')+ct(132,208,'10 kΩ','end')+wire('M153 142H246')+ct(202,127,'B'));
 const emitter=net(1,transistor(276,142,'n')+pt(318,190)+resistor(318,190,60,true)+ground(318,250)+ct(295,227,'2.4 kΩ','end')+ct(343,198,'E')+farrow(385,195,0,47)+ct(406,228,'Iᴇ'));
 const collector=net(2,supply(318,34,'+12 V')+resistor(318,34,60,true)+pt(318,94)+wire('M318 94H398')+port(398,94,'C','start')+ct(296,71,'3 kΩ','end')+farrow(369,40,0,42)+ct(390,67,'Iᴄ'));
 return schema('分压偏置 · 同一电源画在两个位置',276,bias+emitter+collector,[
 ['先看分压','上方两个 12 V 标记指同一电源。左边的两个电阻在基极未接入时把电压分到 3 V。'],
 ['再看发射极','基极电位减去基射压降就是 E 点电位。除以 E 到地之间的 2.4 kΩ，得到发射极电流。'],
 ['最后看集电极','3 kΩ 上流过的是集电极电流。从 12 V 减去这只电阻的压降，得到集电极电位。']])
}
register('start/bias',biasPic());
function loadlinePic(){
 const x=v=>61+34*v,y=i=>235-55*i;
 const ax=wire('M61 20V235H489')+ct(24,19,'mA','middle',15)+ct(506,258,'V','end',15)+[0,2,4,6,8,10,12].map(v=>ct(x(v),256,v+'','middle',14)).join('')+[1,2,3].map(i=>stroke('M61 '+y(i)+'H478','var(--line)',1)+ct(44,y(i)+5,i+'','middle',14)).join('');
 const lin=(x1,y1,x2,y2,dash='')=>stroke(`M${x(x1)} ${y(y1)}L${x(x2)} ${y(y2)}`,'currentColor',2.55,dash);
 return schema('A7 · 直流线与两条过不同静态点的交流线',282,ax+
 net(0,lin(0,12/5.416,12,0)+ct(396,175,'直流','middle',15))+
 net(1,lin(3.1,.9327+(6.949-3.1)/1.5,8.348,0)+dot(x(6.949),y(.9327),4.4)+ct(286,210,'Q')+ct(240,56,'原交流线','middle',15))+
 net(2,lin(.2,3.412,5.318,0,'stroke-dasharray="8 5"')+dot(x(2.759),y(1.706),4.4)+ct(153,120,'Q*')+ct(134,42,'改进后','middle',15)),[
 ['直流线','直流路径里没有交流负载。只改变分压偏置、不改集电极和发射极电阻时，工作点会沿同一条直流线移动。'],
 ['原交流线','原工作点靠近截止侧，电流往下最多减少 0.933 mA。图中只画出交流线在坐标范围内的一段。'],
 ['改进后','调整上偏置电阻后，Q* 更接近两端对称的位置。两条交流线斜率相同，都由 1.5 kΩ 决定。']])
}
register('start/loadline',loadlinePic());
const traceRows=kind=>window.IC_COURSE.sweeps[kind==='sweep'?'highfreq':'nyquist'];
function drawMeasured(kind){
 const band=kind==='sweep',rows=traceRows(kind),index=band?120:163;
 const X=v=>band?60+Math.log10(v)*53:82+(v+1.5)*35.8,Y=v=>band?33+(40-v)*2.25:161-v*18;
 let lines='';
 if(band){
  for(const f of [-40,-20,0,20,40])lines+=stroke('M60 '+Y(f)+'H484','var(--line)',1)+ct(47,Y(f)+4,f+'','end',14);
  const labels=['1','10','100','1k','10k','100k','1M','10M','100M'];
  labels.forEach((t,i)=>{const x=X(10**i);lines+=ct(x,263,t,'middle',13)+stroke('M'+x+' 33V243','var(--border)',.7)});
  lines+=ct(60,20,'幅度 / dB','start',14)+ct(493,286,'频率 / Hz','end',14);
  lines+=stroke(`M60 ${Y(28.52)}H484`,'var(--green)',1.7,'stroke-dasharray="6 4"')+ct(269,47,'31.53 dB','middle',14);
  for(const [freq,txt,anchor] of [[86.424,'86.4 Hz','end'],[1.50747e6,'1.507 MHz','start']]){
   const x=X(freq);
   lines+=stroke(`M${x} ${Y(28.52)}V243`,'var(--orange)',1.4,'stroke-dasharray="5 3"')+label(x+(anchor==='end'?-9:9),190,txt,14,anchor,'var(--orange)')+dot(x,Y(28.52),4,'var(--orange)')
  }
 }else{
  lines+=stroke(`M56 161H497M${X(0)} 18V284`,'var(--muted)',1.35);
  for(const x of [0,2,4,6,8,10])lines+=ct(X(x)+(x===10?12:5),183,x+'','middle',13);
  for(const y of [-6,-4,-2,2,4,6])lines+=ct(X(0)-15,Y(y)+3,y+'','end',13)+stroke('M'+X(0)+' '+Y(y)+'H481','var(--line)',.8);
  lines+=ct(443,141,'实部','end',14)+ct(X(0)-9,23,'虚部','end',14)+dot(X(-1),161,4.4,'var(--orange)')+label(X(-1)-8,144,'−1',15,'end','var(--orange)');
  lines+=stroke(rows.map((r,i)=>(i?'L':'M')+X(r[1])+' '+Y(-r[2])).join(' '),'var(--muted)',1.7,'stroke-dasharray="5 3"')+ct(285,89,'负频率','middle',14)+ct(285,247,'正频率','middle',14)
 }
 const path=rows.map((r,i)=>(i?'L':'M')+X(band?r[0]:r[1])+' '+Y(band?20*Math.log10(r[1]):r[2])).join(' ');
 const pos=rows.map(r=>[round(X(band?r[0]:r[1])),round(Y(band?20*Math.log10(r[1]):r[2]))]);
 const title=band?'A7 · 幅频曲线与两个截止点':'9.1 · 频率增加时沿蓝色轨迹移动';
 return `<div class="measured" data-plot="${kind}"><h3>${I('Activity',16)}${title}</h3><svg viewBox="0 0 520 300" role="img" aria-label="${title}">${lines}${stroke(path,'var(--blue)',2.7)}<circle class="mp-dot" cx="${pos[index][0]}" cy="${pos[index][1]}" r="6" fill="var(--blue)" stroke="var(--card)" stroke-width="2"/></svg>
 <label>移动读数点<input type="range" min="0" max="${rows.length-1}" value="${index}" data-xy="${JSON.stringify(pos)}" aria-label="在仿真数据中选择频率"></label>
 <output aria-live="polite">${measuredText(kind,rows[index])}</output><p class="smallnote">数据来自本讲所附网表的 ngspice 扫频。${band?'水平虚线表示相对中频下降约 3 dB。':'灰色虚线按共轭对称补出负频率。橙点是临界点，精确交点见下方验算。'}</p>${band?'':nyquistDetail()}</div>`
}
function measuredText(kind,[f,v,s]){
 const hz=f>=1e6?(f/1e6).toPrecision(4)+' MHz':f>=1000?(f/1000).toPrecision(4)+' kHz':f.toPrecision(4)+' Hz';
 return hz+'　'+(kind==='sweep'? (20*Math.log10(v)).toFixed(2)+' dB　相位 '+s.toFixed(1)+'°':'实部 '+v.toFixed(4)+'　虚部 '+s.toFixed(4));
}
function moveMeasured(el){
 const pane=el.closest('.measured'),k=pane.dataset.plot,r=traceRows(k)[+el.value],xy=JSON.parse(el.dataset.xy)[+el.value],mark=$('.mp-dot',pane);
 mark.setAttribute('cx',xy[0]);mark.setAttribute('cy',xy[1]);$('output',pane).textContent=measuredText(k,r)
}
function connectionDrawing(side,r){
 const top=side==='plus',minus=side==='minus',set=top||minus;
 const ya=top?172:98,yb=top?98:172;
 const op=wire('M181 43L343 135 181 227Z')+ct(201,104,'+', 'middle',22)+ct(201,176,'−','middle',22)+ct(243,141,'A = 100')+wire('M343 135H460')+port(460,135,'输出','start')+pt(403,135)+wire('M403 135V179M403 237V264')+resistor(403,179,58,true)+ground(403,264)+ct(424,216,'10 kΩ','start',16)+ct(408,295,'负载','middle',15);
 const pins=wire('M155 98H181M155 172H181')+ring(155,98,4)+ring(155,172,4);
 const v=top?289:62;
 const inp=set?wire(`M63 ${ya}H151`)+port(63,ya,'信号','end')+ct(76,ya-17,'0.1 V','middle',15):ct(75,125,'信号接哪端？','middle',15);
 const back=(set?wire(`M115 270V${yb}H151`):wire('M115 270V204')+ring(115,204,4))+pt(115,270)+resistor(115,270,51,true)+ground(115,321)+ct(95,301,'10 kΩ','end',15)+wire('M115 270H175M268 270H371V135')+pt(371,135)+resistor(175,270,93)+ct(223,296,r?r+' kΩ':'选 Rf')+ct(96,257,'F')+ct(312,255,'反馈支路','middle',14);
 return `<svg viewBox="0 0 540 345" role="img" aria-label="运放两个输入端可选。输出通过反馈电阻接到 F，F 通过十千欧电阻接地。">${op+pins}<g style="color:var(--blue)">${inp}</g><g style="color:var(--green)">${back}</g></svg>`
}
function connectBoard(){
 const row=(s,acts)=>`<div class="connect-row"><b>${s}</b><div class="actions">${acts.map(([a,t])=>B('connectPick',t,'chip',a,'aria-pressed="false"')).join('')}</div></div>`;
 return `<div class="connect-board"><div class="spread"><b>${I('Cable',18)}把电路接成负反馈</b>${B('connectPick',I('RotateCcw',15)+'重接','inline tiny-first','reset')}</div>
 ${P('蓝色是外部信号，绿色是从输出回来的分压信号。希望理想闭环增益为同相 10 倍。选定 F 的接法，输入自动接到另一个端子。')}<div class="connect-draw">${connectionDrawing('',0)}</div>
 ${row('F 接到哪里',[['plus','加号端'],['minus','减号端']])+row('反馈电阻 Rf',[['10','10 kΩ'],['90','90 kΩ'],['100','100 kΩ']])}
 <div class="connect-msg" role="status">${P('先想象输出突然升高。你希望这次变化让输入差变大还是变小？')}</div></div>`
}
function connectPick(button,v){
 const p=button.closest('.connect-board');
 if(v==='reset'){delete p.dataset.side;delete p.dataset.r}
 else if(v==='plus'||v==='minus')p.dataset.side=v;
 else p.dataset.r=v;
 const side=p.dataset.side||'',r=Number(p.dataset.r)||0,txt=$('.connect-msg',p),mult=1+r/10;
 $$('.chip',p).forEach(el=>{const on=[side,String(r)].includes(el.dataset.v);el.setAttribute('aria-pressed',String(on));el.classList.toggle('selected',on)});
 $('.connect-draw',p).innerHTML=connectionDrawing(side,r);
 const good=side==='minus'&&r===90;txt.classList.toggle('yes',good);
 let msg=!side?'把取样点 F 接回某个输入端，检查它会抵消还是加重输出的变化。':side==='plus'?'输出一升高，F 也升高。它回到加号端，会让输出继续升高。这是正反馈，不能用虚短来求线性闭环增益。':!r?'极性正确。输出升高会抬高减号端。要让输出是输入的十倍，想想 F 应该取回多大比例。':(good?'接对了。':'极性正确，分压比例还要调整。')+`理想增益为 1 + ${r}/10 = ${mult} 倍。${good?'开环增益只有 100 时，实际输出约 '+(10/(1+100/mult)).toFixed(3)+' V，低于理想值 1 V。':'需要返回十分之一。下方 10 kΩ 占整条串联支路的几分之几？'}`;
 txt.innerHTML=P(msg)
}
function nyquistDetail(){
 const X=r=>38+(r+1.23)*920,Y=i=>135-415*i;
 const path=pos=>pathFn(160,t=>{
  let x=3.33+.85*t,u=8-7*x*x,v=14*x-x*x*x;
  return X(80*u/(u*u+v*v))
 },t=>{
  let x=3.33+.85*t,u=8-7*x*x,v=14*x-x*x*x;
  return Y(pos*(-80*v)/(u*u+v*v))
 });
 const cy=X(-1),cx=X(-8/9);
 const card=stroke('M20 135H500','var(--muted)',1.3)+stroke(path(-1),'var(--muted)',1.8,'stroke-dasharray="6 4"')+stroke(path(1),'var(--blue)',2.8)+dot(cy,135,5,'var(--orange)')+dot(cx,135,5,'var(--blue)')+
 label(cy-10,162,'−1',16,'end','var(--orange)')+label(cx+5,163,'−8/9',16,'start','var(--blue)')+
 stroke(`M${cy} 119V67H${cx}V99`,'var(--muted)',1.3,'stroke-dasharray="4 4"')+
 ct((cy+cx)/2,54,'相距 1/9','middle',15)+ct(25,29,'临界点附近','start',16)+ct(496,125,'实轴','end',14);
 return `<div class="nyq-zoom"><svg viewBox="0 0 520 235" role="img" aria-label="局部放大示意图，曲线在负九分之八处穿过实轴，在临界点负一的右侧。">${card}</svg><p class="smallnote">局部放大图用解析式绘制。蓝点是正频率轨迹穿过实轴的位置，橙点是临界点。为方便比较，横轴和纵轴采用不同刻度。</p></div>`
}

// 中频识图，全部复用正文的结点和支路。
const stageParts=[
 ['302/u0','共射','固定在交流地的是发射极。基极升高，集电极电流增大，输出下降。'],
 ['303/u0','共基','基极由固定偏置维持不动。输入在发射极，输出从集电极取，输入升高使基射电压降低，输出升高。'],
 ['304/u0','共集','集电极连到电源，增量为零。电压从基极送入，发射极跟着升高。'],
 ['302/u2','共源','源极接到地，输入在栅极。栅源电压变大使漏极电流增大，输出下降。'],
 ['708/u3','共栅','栅极是交流固定端。输入在源极。源极抬高使栅源电压变小，漏极升高。'],
 ['304/u2','共漏','漏极连到恒定电源，栅极控制，源极跟随。']
];
function guessBoard(){
 const order=[2,3,1,5,0,4];
 return `<section class="guess-stage" data-order="${order.join(',')}" data-cursor="0">${guessRound(order,0)}</section>`
}
function guessRound(order,index){
 const k=order[index],[id,name,how]=stageParts[k],pic=CIRCUIT[id];
 const tabs=stageParts.map(([,n],i)=>B('guessStage',n,'chip',i,'aria-pressed="false"')).join('');
 return `<div class="spread"><b>${I('CircuitBoard',17)}认图 · ${index+1} / 6</b>${B('guessStage',I('Shuffle',14)+'换一组','inline tiny-first','mix')}</div>
 <svg viewBox="0 0 ${pic.w} ${pic.h}" role="img" aria-label="${k<3?'NPN 管':'NMOS 管'}，${['基极输入，集电极输出','发射极输入，集电极输出','基极输入，发射极输出','栅极输入，漏极输出','源极输入，漏极输出','栅极输入，源极输出'][k]}。">${pic.markup.replaceAll('data-net','data-stage')}</svg>
 <div class="guess-choices">${tabs}</div><div class="guess-msg" aria-live="polite">${P('找到输入和输出后，选出这张图对应的组态。')}</div><div class="first-print">${P(name+'。'+how)}</div>`
}
function guessPick(btn,v){
 const wrap=btn.closest('.guess-stage'),old=wrap.dataset.order.split(',').map(Number),index=+wrap.dataset.cursor;
 if(v==='mix'||v==='next'){
  const order=v==='mix'?shuffle(old):old,slot=v==='mix'?0:(index+1)%6;
  if(v==='mix'&&order[0]===old[index])[order[0],order[1]]=[order[1],order[0]];
  wrap.dataset.order=order.join(',');wrap.dataset.cursor=String(slot);wrap.innerHTML=guessRound(order,slot);
  $('.guess-choices button',wrap).focus({preventScroll:true});
  const top=wrap.getBoundingClientRect().top;if(top<60||top>innerHeight*.65)wrap.scrollIntoView({block:'start'});return
 }
 const k=old[index],hit=+v===k,msg=$('.guess-msg',wrap);
 if(!Number.isInteger(+v)||!stageParts[+v])return;
 $$('.guess-choices button',wrap).forEach((x,i)=>{x.setAttribute('aria-pressed',String(i===+v));x.classList.toggle('selected',i===+v)});
 msg.classList.toggle('yes',hit);
 const hint=(k<3)!==(+v<3)?(k<3?'先看箭头。这里画的是双极型管，应在共射、共基、共集中选择。':'栅和沟道隔开画，这里用场效应管。请在共源、共栅、共漏中选择。'):['输出取自集电极，发射极接了哪里？','基极偏置固定。沿输入线走，它从哪里进？','上端直接连到电源。哪个端子接在输出线上？','栅极接收信号，漏极取出信号，哪一个端子没有变？','左边栅极连接恒定偏置，输入画在下端。','漏极直接连电源。输出为何画在源极？'][k];
 msg.innerHTML=hit?P('对，是'+stageParts[k][1]+'。'+stageParts[k][2])+B('guessStage',index<5?'下一张 '+I('ArrowRight',15):'六张已完成 · 换个顺序再来','btn small',index<5?'next':'mix'):P(hint)
}
function symmetryBoard(){
 const tab=(k,s)=>B('switchSym',s,'chip'+(k==='dm'?' selected':''),k,'aria-pressed="'+(k==='dm')+'"');
 return `<section class="symmetry"><div class="spread"><b>${I('ArrowRightLeft',17)}跨接电阻</b><div class="actions">${tab('dm','差模')+tab('cm','共模')}</div></div><div data-sym aria-live="polite">${symPlot(true)}</div></section>`
}
function symPlot(dm){
 const c='var(--blue)',g='var(--green)',m='var(--muted)',a=dm?'−1 mV':'+1 mV';
 const line=ct(31,28,'原电路中跨在两侧的电阻','start',16)+wire('M72 90H146M239 90H281M374 90H448')+pt(72,90)+pt(448,90)+resistor(146,90,93)+resistor(281,90,93)+ct(193,121,'4 kΩ')+ct(327,121,'4 kΩ')+pt(260,90)+label(260,73,dm?'0 mV':'+1 mV',17,'middle',g)+label(72,73,'+1 mV',17,'middle',c)+label(448,73,a,17,'middle',c)+ct(72,119,'左端','middle',15)+ct(448,119,'右端','middle',15);
 const eq=stroke('M30 145H490','var(--line)',1.6)+ct(31,174,'只画左半边','start',16)+label(72,216,'+1 mV',17,'middle',c)+pt(72,234)+(dm?wire('M72 234H162M268 234H336V249')+resistor(162,234,106)+ground(336,249)+ct(215,264,'4 kΩ')+ct(397,241,'交流虚地')+`<g style="color:${c}">${farrow(132,202,65,0)+ct(211,208,'0.25 μA','start',16)}</g>`:wire('M72 234H167M260 234H418')+ring(170,234)+ring(256,234)+ct(213,213,'0 μA')+label(362,216,'+1 mV',17,'middle',c)+ct(260,266,'没有增量电流，等效开路','middle',16));
 const description=dm?'两端相差 2 mV，电流为 2 mV 除以 8 kΩ，正好是 0.25 μA。左半边只剩 1 mV，接 4 kΩ 到交流虚地，电流一样大。':'两端都上升 1 mV，差为 0。中点也上升 1 mV，不能把它接地。跨接电阻的增量电流为 0，画这一种半电路时可以断开。';
 return `<svg viewBox="0 0 520 287" role="img" aria-label="${description}">${line+eq}</svg>${P(description)}`
}
function symPick(btn,v){
 const board=btn.closest('.symmetry');$$('button',board).forEach(el=>{const on=el===btn;el.setAttribute('aria-pressed',String(on));el.classList.toggle('selected',on)});
 $('[data-sym]',board).innerHTML=symPlot(v==='dm')
}


// primer
const JOURNEY=window.IC_COURSE.primer||[],CIRFILES=window.IC_COURSE.netlists||{};
const firstIds=a=>a.blocks.filter(b=>b.kind==='test').map((_,i)=>a.id+'-'+i);
const FIRST=Object.fromEntries([...LS.map(l=>[l.id,l.first?.test]),...JOURNEY.flatMap(a=>a.blocks.filter(b=>b.kind==='test').map((b,i)=>[a.id+'-'+i,b.test]))]);
const firstState=k=>S.first?.[k]||{};
const cleanFirst=k=>firstState(k).status==='pass',firstPass=ids=>ids.filter(cleanFirst).length;
const pathItem=k=>JOURNEY.find(x=>x.id===k);
const phaseA=()=>JOURNEY.filter(a=>!a.ch&&a.id!=='spice');
const guideForLesson=l=>pathItem(({'001':'chip','002':'signal','003':'divide','004':'sine',104:'devices',301:'stages',302:'stages',305:'jfet',604:'noise',605:'noise',702:'sine'})[l.id])||JOURNEY.find(a=>a.lessons.includes(l.id)&&a.ch===l.ch)||JOURNEY.find(a=>a.ch===l.ch);
const firstNumber=s=>String(s).normalize('NFKC').trim().replace(/[−–—﹣]/g,'-').replace(/。/g,'.');
const firstOK=(n,answer)=>Number.isFinite(n)&&Math.abs(n-answer)<=Math.max(1e-7,Math.abs(answer)*.005);
function firstReport(k){
 const d=firstState(k),t=FIRST[k],answered=d.status==='pass'||d.status==='helped';
 if(!t||!d.status)return '';
 if(d.status==='wrong'){
  const value=Number(d.val),sign=t.a!==0&&firstOK(-value,t.a),mille=t.a!==0&&[1e-6,.001,1000,1e6].some(scale=>firstOK(value*scale,t.a)),hint=sign?'大小算对了，请重新看变化方向和正负号。':mille?'先看单位。你的数值与答案刚好相差一千倍或一百万倍。':'再试一次。';
  return `<div class="path-feedback try">${I('Lightbulb',17)}<div><b>${hint}</b>${P(t.hint)}</div></div>`
 }
 if(d.status==='hint')return `<div class="path-feedback try">${I('Lightbulb',17)}<div><b>先想这一步</b>${P(t.hint)}</div></div>`;
 const label=d.status==='pass'?'这一步算对了':answered?'这次重算正确':'跟着算一遍';
 return `<div class="path-feedback ${answered?'good':''}">${I(answered?'CircleCheck':'PencilLine',17)}<div><b>${label}</b>${P(t.explain)}${d.status!=='pass'?'<small>稍后再来，试试不借助提示算一遍。</small>':''}</div></div>`
}
function firstCheck(k,label='自己算一步'){
 const t=FIRST[k];if(!t)return '';
 const d=firstState(k);
 return `<section class="first-check" data-first="${k}">
 <div class="spread"><h3>${I('Calculator',17)}${label}</h3>${B('firstClear',I('RotateCcw',14)+'重做','inline tiny-first',k)}</div>
 <div id="fq-${k}">${P(t.q)}</div>
 <form class="first-form" data-answer="${k}" novalidate><label class="first-entry"><input type="text" maxlength="34" autocomplete="off" autocapitalize="off" inputmode="text" value="${esc(d.val||'')}" aria-labelledby="fq-${k}" placeholder="填数字" aria-describedby="fu-${k}"><span id="fu-${k}">${esc(t.unit)}</span></label><button type="submit" class="btn primary small">核对</button>
 <div class="check-more">${B('firstHint','给个提示','textlink',k)}${B('firstSolution','看解法','textlink',k)}</div></form>
 <div class="first-reply" aria-live="polite">${firstReport(k)}</div>
 <div class="first-print">${P(t.explain)}</div></section>`
}
function submitFirst(form,cmd='check'){
 const k=form.dataset.answer;if(!own(FIRST,k)||!FIRST[k])return;
 const el=$('input',form),t=FIRST[k],d=firstState(k),reply=$('.first-reply',form.parentElement),val=firstNumber(el.value);
 if(cmd==='firstClear'){
  delete S.first[k];el.value='';el.focus()
 }else if(cmd==='firstSolution'||cmd==='firstHint'){
  if(d.status!=='pass'&&d.status!=='helped'){
   S.first[k]={status:cmd==='firstHint'?'hint':'solution',val:val.slice(0,34)};
  }
 }else{
  if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(val)||!Number.isFinite(Number(val))){
   reply.innerHTML=`<p class="invalid-num">只需填数字，可带负号或小数点。请按右侧的单位填写。</p>`;
   el.focus();return
  }
  const success=firstOK(Number(val),t.a);
  S.first[k]={status:success?(d.status&&d.status!=='pass'?'helped':'pass'):'wrong',val};
  if(!success)el.select()
 }
 save();reply.innerHTML=firstReport(k);fitMath(reply);firstProgress();
}
function firstProgress(){
 $$('[data-first-meter]').forEach(el=>{
  const ids=el.dataset.firstMeter.split(' '),n=firstPass(ids),total=ids.length;
  el.innerHTML=`<div class="spread caption"><b>独立算对</b><span>${n} / ${total}</span></div>${bar(n,total)}`;
 });
 $$('[data-first-flag]').forEach(el=>{el.textContent=firstTag(el.dataset.firstFlag)});
}
function firstTag(k){
 const status=firstState(k).status;
 return ({pass:'独立算对',helped:'提示后算对',wrong:'待重算',hint:'已看提示',solution:'已看解法'})[status]||'待练习'
}
const firstMeter=keys=>`<div data-first-meter="${keys.join(' ')}"></div>`;
function firstLesson(l){
 const a=guideForLesson(l);
 if(!l.first)return '';
 return `<div class="first-lesson"><div class="spread"><h2>${I('Lightbulb',19)}先从直觉开始</h2>${A('start','零基础入门 '+I('ArrowRight',14),'textlink')}</div>
 ${P(l.first.intro)}${P(l.first.how)}
 ${a?A('start/'+a.id,I('Route',16)+'<span>跟着算一遍 · '+esc(a.title)+'</span>'+I('ChevronRight',16),'first-route'):''}
 ${firstCheck(l.id,'动笔试一下')}</div>`
}
function firstAction(a,v,b){
 if(['firstSolution','firstClear','firstHint'].includes(a)){submitFirst($('.first-form',b.closest('.first-check')),a);return true}
 if(a==='netDownload'&&own(CIRFILES,v)){download(CIRFILES[v],'ic-'+v+'.cir','text/plain');return true}
 if(a==='firstResetDivider'){const wrap=b.closest('.divider-board');$('input[type=range]',wrap).value='10';$('input[type=checkbox]',wrap).checked=false;dividerUpdate(wrap);return true}
 if(a==='guessStage'){guessPick(b,v);return true}
 if(a==='switchSym'){symPick(b,v);return true}
 if(a==='connectPick'){connectPick(b,v);return true}
 return false
}
const pathLabel=a=>a.id==='spice'?'实验准备':a.ch?chap(a.ch):'读图基础 '+(phaseA().indexOf(a)+1)+' / '+phaseA().length;
const firstIcon=a=>a.id==='spice'?'Activity':a.ch?'PencilLine':'CircuitBoard';
function primerRow(a,num){
 const ids=firstIds(a),n=firstPass(ids);
 return A('start/'+a.id,`<span class="fp-number">${n===ids.length?I('Check',18):num}</span><span class="fp-info"><b>${esc(a.title)}</b><small>${esc(a.summary)}</small></span><span class="fp-score">${n}/${ids.length} ${I('ChevronRight',15)}</span>`,'fp-row ch'+a.ch)
}
const introductionLink=(n,style='first-route')=>{
 const a=JOURNEY.find(a=>a.ch===+n);
 if(!a)return '';
 return A('start/'+a.id,I('Route',17)+'<span>新手带练 · '+esc(a.title)+'</span>'+I('ChevronRight',15),style)
};
function primerHome(){
 const base=phaseA(),practice=JOURNEY.filter(a=>a.ch),net=pathItem('spice'),idx=JOURNEY.find(a=>firstPass(firstIds(a))!==firstIds(a).length)||JOURNEY[0],taken=JOURNEY.flatMap(firstIds).some(i=>firstState(i).status);
 const routeButtons=`<div class="actions">${A('start/'+idx.id,I('BookOpenText',17)+(taken?'继续带练':'从第一个电路开始'),'btn primary')+A('scope',I('ClipboardCheck',16)+'检查考点','btn small')}</div>`;
 return `<div class="fp-main"><header class="card fp-hero"><div><div class="eyetag">${I('CircuitBoard',17)}零基础入门</div><h1>从一根导线读懂电路</h1>
 <p>还不认识电路符号也没关系。先认电源和地，沿着电流走一圈。弄懂电压为什么会变，再去读放大器和反馈。</p>${routeButtons}</div>${introSvg()}</header>
 <div class="twocol"><div>
 ${section('先学会读图','','每次只学一个动作，算完小题再往下走。')}
 <div class="card grouped">${base.map((a,i)=>primerRow(a,Z(i+1))).join('')}</div>
 ${section('每章跟做一遍','','先用带练看懂一张图，再进本章逐节读原理、做例题。每章学完，合上讲解做换题自检。')}
 <div class="card grouped">${practice.map(a=>primerRow(a,({stages:'3A',jfet:'3B',pair:'3C',opamp:'6A',noise:'6B'})[a.id]||Z(a.ch))).join('')}</div>
 ${net?section('第一次做仿真')+'<div class="card grouped">'+primerRow(net,I('Activity',16))+'</div>':''}
 <div class="fp-switch"><div class="spread"><b>${I('ClipboardCheck',17)}换个条件还能做对吗？</b><small>独立答对 ${transPassed()} / ${TRAN.length}</small></div><p class="smallnote">每章两道新题。算出三个相关的量，再判断换个条件会发生什么。看过提示后重算的成绩单独记录。</p>${A('check','做一次换题自检 '+I('ArrowRight',16),'btn small')}</div>
 ${section('各节起步题',A('scope','考点与例题 '+I('ArrowRight',15),'textlink'),'选择一节，直接从最简单的一步开始。')}
 <div class="card first-list">${CH.map(c=>details(chap(c.id)+' · '+c.name+'　'+firstPass(by(c.id).map(l=>l.id))+'/'+by(c.id).length,by(c.id).map(l=>A('lesson/'+l.id+'/begin',`<span>${sec(l)}　${l.title}</span><small>${firstTag(l.id)}</small>`,'fp-smallrow')).join(''))).join('')}</div>
 </div><aside class="rightcol"><section class="card rail"><h3>${I('PencilLine')}我的起步练习</h3><h4>读图与带练</h4>${firstMeter(JOURNEY.flatMap(firstIds))}<h4>各节起步题</h4>${firstMeter(LS.map(l=>l.id))}<p>没看提示、第一次就答对才计入“独立算对”。看过解法的题，可以隔天点“重做”再试。读完一节和独立解题分别记录。</p></section>
 <section class="card rail"><h3>${I('Compass')}学到什么程度</h3><p>拿一张没讲过的电路图，自己标电流方向、列方程、检查工作区，再换个负载重算。能讲出结果为什么变化，才算过了这一关。</p>
 ${A('check','换题自检','textlink')+A('exam','作业与课堂题','textlink')+A('papers','限时练习','textlink')+A('experiments','实验要求','textlink')}</section>
 <section class="card rail"><h3>${I('Info')}课程范围</h3><p>学习路线按教学计划、九章课件、58 道书后题及 20 组课堂题整理。起步题、带练和变式用于学习自查，实际考试范围以老师通知为准。</p>${A('scope/plan','按教学计划核对范围','transjump')+pdf(0,6,'教学计划 · 成绩组成')+A('library/fix','题面疑点与核对','textlink')}</section>
 </aside></div></div>`
}
const deckNames={divider:'给分压器接上负载',rc:'同一 RC 电路的扫频与阶跃',darlington:'3.10 · 两管达林顿跟随器',jfet:'结型场效应管的偏置和增益',feedback:'有限增益的负反馈放大器',ce:'分压偏置共射放大器',highfreq:'A7 · 完整小信号扫频',voltageloop:'A8 · 保留反馈电阻的中频模型',nyquist:'9.1 · 三个隔离的 RC 极点'};
function deckBlock(b,onSpice){
 const k=b.deck;
 return `<section class="primer-deck"><div class="spread"><h3>${I('Activity',17)}${deckNames[k]}</h3>${B('netDownload',I('Download',15)+'下载 .cir','btn small',k)}</div>
 ${body(b.explain)}${details('查看可运行网表',`<pre tabindex="0">${esc(CIRFILES[k])}</pre>`)}
 <p class="smallnote">此文件可交给 ngspice 运行。网页展示的是已核对的参考结果。${onSpice?'':A('start/spice','从头学仿真','textlink')}</p></section>`
}
function primerPage(id){
 if(!id)return primerHome();
 const a=pathItem(id);if(!a)return '';
 const ix=JOURNEY.indexOf(a),prev=JOURNEY[ix-1],next=JOURNEY[ix+1],items=firstIds(a),exs=a.exercises.map(ex),isSpice=a.id==='spice';
 let i=0,j=0;
 const intro=heads(a.title,a.summary,ib('copy','Link','复制链接','start/'+a.id)+ib('print','Printer','打印本页'),A('start',I('ArrowLeft',15)+' 零基础入门')+'　/　'+pathLabel(a));
 const nav=`<div class="fp-jump">${a.blocks.filter(b=>b.kind==='step').map((b,i)=>B('jump',`<i>${i+1}</i><span>${esc(b.t)}</span>`,'railitem','walk'+(i+1))).join('')}</div>`;
 const blocks=a.blocks.map(b=>{
  if(b.kind==='step')return `<section class="fp-step" id="walk${++i}"><h2><i>${Z(i)}</i>${esc(b.t)}</h2>${body(b.text)}</section>`;
  if(b.kind==='fig'){
   if(b.fig==='divider')return dividerBoard();
   if(b.fig==='identify')return guessBoard();
   if(b.fig==='symmetry')return symmetryBoard();
   if(b.fig==='connect')return connectBoard();
   if(b.fig==='sweep'||b.fig==='nyquist')return drawMeasured(b.fig);
   if(b.fig==='curve')return curveBoard();
   if(b.fig==='spiceIndex')return spiceIndex();
   if(b.fig.startsWith('question/')){
    const e=ex(b.fig.slice(9)), [from,to,left,width]=e.figures[0][0];
    return '<div class="guided"><h3>'+I('CircuitBoard',16)+esc(e.id)+' · '+esc(e.title)+'</h3><div class="guided-figure" style="max-width:'+clamp(Math.round(width*2.1),335,640)+'px">'+preview(e.doc,e.parts[0][0],from,to,e.id+' · 题图',left,width)+'</div><p class="smallnote">点图可放大。题设和计算步骤见本讲正文。</p></div>'
   }
   return diagramFor(ls(b.fig.split('/')[0])||{id:b.fig.split('/')[0]},b.fig.split('/')[1]);
  }
  if(b.kind==='test')return firstCheck(items[j++],'自己算 · '+j);
  if(b.kind==='draw')return `<section class="think-draw"><h3>${I('PencilLine',17)}先在纸上做</h3>${P(b.q)}${details('画完再核对思路',steps(b.solution))}</section>`;
  if(b.kind==='caution')return call(M(b.text),'caution');
  if(b.kind==='spice')return deckBlock(b,isSpice);
  return '';
 }).join('');
 const side=`<aside class="rightcol"><div class="card rail fp-side"><h3>${I('ListOrdered')}这一次学什么</h3>${nav}${firstMeter(items)}<p class="smallnote">按输入框右侧单位填数字，允许 0.5% 的取整误差。先自己列式，再打开提示。</p>
 ${a.ch?A('chapter/'+a.ch,chap(a.ch)+' · '+CH[a.ch].name,'textlink'):A('chapter/0','预备知识','textlink')}
 ${A('library/term'+(a.ch?'/'+a.ch:''),'符号速查','textlink')+A('start','全部带练','textlink')}</div></aside>`;
 const forward=next?A('start/'+next.id,'下一讲 · '+esc(next.title)+I('ArrowRight',15),'btn primary small'):A('start','回到入门路线','btn primary small');
 const mainChapter=a.ch||(a.id==='chip'?1:0);
 const chapterStart=mainChapter?A('chapter/'+mainChapter,chap(mainChapter)+' · 全部 '+by(mainChapter).length+' 节正文'+I('ArrowRight',15),'btn small'):'';
 const end=`<section class="card reader fp-end"><div class="fp-route-nav"><b>${isSpice?'已到最后一讲':mainChapter?'接着读正文':'顺着入门路线学'}</b>${mainChapter?P('带练围绕代表题展开。本章其余知识点、推导和配套例题在逐节正文里。'):''}<div class="actions">${chapterStart+forward}</div></div><h2>${isSpice?'回到课程实验':a.ch?'自检与配套题':'相关小节与拓展练习'}</h2>
 ${a.ch?transPanel(a.ch)+P('先盖住例解，独立画图。做完后对照模型、关键方程和最终数值三项。再试下面的相关练习。'):''}
 <div class="trail">${a.lessons.map(i=>lt(i)).join('')}${isSpice?A('experiments','四个实验的步骤与报告','ref'):''}</div>
 ${exs.length?'<div class="card grouped">'+exs.map(exRow).join('')+'</div>':''}
 <div class="actions">${isSpice?'':A('start','全部带练','btn small')}${prev?A('start/'+prev.id,'上一讲','btn small'):''}</div></section>`;
 return `<div class="fp-page ch${a.ch}">${intro}<div class="fp-mob">${details(I('ListOrdered',16)+'本讲目录 · '+i+' 步',nav+firstMeter(items))}</div><div class="twocol"><article><div class="card reader fp-read">${blocks}</div>${end}</article>${side}</div></div>`
}
function deckDirectory(){
 return '<div class="fp-deck-index"><h3>'+I('Download',16)+'全部仿真示例</h3>'+P('可直接下载 '+Object.keys(deckNames).length+' 份网表。点击电路名称可读相关原理与参数。共射电路的两份示例采用不同模型，运行前先看各自的设定。')+
 Object.keys(deckNames).map(k=>{
  const dest=JOURNEY.find(a=>a.blocks.some(b=>b.deck===k));
  return '<div class="fp-deck-item">'+(dest.id==='spice'?'<span>'+deckNames[k]+' · 本讲</span>':A('start/'+dest.id,deckNames[k],'transjump'))+B('netDownload',I('Download',14)+'.cir','btn small',k,'aria-label="下载 '+deckNames[k]+' 网表"')+'</div>'
 }).join('')+'</div>'
}
function spiceIndex(){
 const direct=EX.filter(e=>e.spice==='direct'),repeat=EX.filter(e=>e.spice==='repeat');
 return deckDirectory()+`<div class="fp-index">${P('按本站整理的题干，以下 '+direct.length+' 道书后题直接要求仿真或与 SPICE 比较。选一道，先看它要测的是工作点、增益、频率还是时间。')}
 ${CH.filter(c=>direct.some(e=>e.ch===c.id)).map(c=>`<div class="fp-index-row"><b>${chap(c.id)}</b><div class="trail">${direct.filter(e=>e.ch===c.id).map(e=>A('examq/'+e.id,e.id,'ref','title="'+esc(e.title)+'"')).join('')}</div></div>`).join('')}
 ${P('另有 4.13、9.22 要沿用前题的要求，做题时应同时查看前题。9.24 已明确免做 SPICE 验证。')}<div class="trail">${repeat.map(e=>A('examq/'+e.id,e.id,'ref')).join('')+A('examq/9.24','9.24','ref')}</div></div>`
}
function coachDetail(e){
 if(!e.coach)return '';
 const sim=e.spice?A('start/spice',I('Activity',16)+(e.spice==='direct'?'这题还要仿真 · 先看测量方法':'沿用前题 · 核对仿真要求'),'textlink'):'';
 const first=JOURNEY.find(a=>a.ch===e.ch&&a.exercises.includes(e.id))||JOURNEY.find(a=>a.id!=='spice'&&a.exercises.includes(e.id));
 return details(I('Route',16)+'读不懂题？一步一步来',steps(e.coach)+`<div class="trail">${sim}${first?A('start/'+first.id,'相关带练 · '+esc(first.title),'ref'):A('lesson/'+e.related[0]+'/begin','先补这一步 · '+esc(ls(e.related[0]).title),'ref')}</div>`,false,'first-coach')
}
function scopeFirst(k){
 const ids=chapterSet(k).flatMap(c=>by(c.id).map(l=>l.id));
 return `<div class="card fp-scope"><div><b>${I('Route',17)}先测自己会不会动笔</b><p>起步题检验第一步。做完整题还需要画图、列式和复核工作区。下面的考点按课程资料整理，实际考试以老师通知为准。</p><div class="trail">${A('scope/plan','按教学计划核对范围 '+I('ArrowRight',14),'textlink')+A('check'+(/^[1-9]$/.test(k)?'/'+k+'a':''),'换一道题检验 '+I('ArrowRight',14),'textlink')}</div></div>${firstMeter(ids)}${A('start'+(/^\d$/.test(k)?'/'+JOURNEY.find(a=>a.ch===+k).id:''),'新手带练 '+I('ArrowRight',15),'btn small')}</div>`
}

const chapterGoals=[
 '',
 '给出三端电压，能先判断工作区，再从静态电流算跨导、输入电阻和输出电阻。把电容接在正确的两点上，说明模型在什么频率下可以简化。',
 '拿到一张版图，能区分画出的尺寸和有效尺寸。会用面积、周长估算寄生量，换成成本或发热问题时能把成品率和热阻用对。',
 '遮住组态名称，找出输入、输出和公共端。会先求工作点再算带载增益，遇到差分对能画出两张半电路并说明电阻为何这样变。',
 '能从参考节点列出每一股基流，反推实际镜像电流，检查输出余量。能说明差分级怎样合流、自偏置为何需要启动以及如何抵消温漂。',
 '能由截止、饱和两侧的余量求最大正弦峰值，分别算负载功率、供电功率和最坏管耗，并解释交越失真发生在哪里。',
 '先指出输入级、增益级、输出级和补偿支路。会说明何时可用虚短，区分直流失调、随机噪声、带宽限制和摆率限制。',
 '能从一张电路画直流、中频、低频和高频等效图。找出零极点与截止频率，能解释时间常数估算和完整扫频有差异的原因。',
 '能判断极性，按目标连接反馈支路，保留两端加载将前向与返回网络分开，再求有限环路增益下的增益和端口电阻。',
 '能从频率图找到两种交越，量相位裕度和增益裕度，结合奈奎斯特图判稳。选过补偿以后还要验算摆率和输出范围。'
];
function coveragePage(){
 const book=EX.filter(x=>x.doc<20),supp=EX.filter(x=>x.doc===20),pages=sum(DOC.slice(1,10).map(d=>d.pages)),goals=CH.slice(1);
 const top=heads('按教学计划核对复习范围','每章先读“能否独立完成”，再挑一道题试。题号对应课程资料，能力要求按讲义与作业整理。',A('scope',I('ClipboardCheck',15)+'逐项考点','btn small')+ib('print','Printer','打印清单'),A('scope',I('ArrowLeft',15)+' 考点清单'));
 const intro=`<section class="card reader check-scope"><h2>哪些范围可以核实</h2>
 ${P('教学计划第 16 至 24 页列出九章共 '+book.length+' 道书后题。下方列出了这些题号。课堂附册另有 '+supp.length+' 组练习和思考题。九章讲义共 '+pages+' 页，按小节建立了索引，同一页可能对应多个知识点。')}
 ${P('教学计划第 6 页规定平时作业 20 分，四个实验合计 20 分，开卷期末 60 分。现有资料没有逐题的期末考试范围和各章分值。课件页码可定位，不能据此推断每个知识点一定会考，或每种变式都已练过。')}
 <div class="trail">${pdf(0,6,'计划 · 评分')+pdf(0,16,'计划 · 作业起页')+A('library/index','逐页查课件','ref')+A('library/fix','题面疑点与复算','ref')}</div></section>`;
 const step=e=>A('examq/'+e.id,esc(e.id)+(S.grade[e.id]==='yes'?I('CircleCheck',14):S.grade[e.id]==='redo'?I('Repeat',14):''),'ref cov-ques','title="'+esc(e.title)+'" aria-label="'+esc(e.id+' '+e.title)+'"');
 const items=goals.map(c=>{
  const n=c.id,assign=book.filter(e=>e.ch===n),classroom=supp.filter(e=>e.ch===n),rows=by(n),gates=transFor(n);
  return `<section class="card reader cov-ch ch${n}"><div class="spread"><h2>${A('chapter/'+n,chap(n)+' · '+esc(c.name))}</h2>${pdf(0,n+15,'计划第 '+(n+15)+' 页','textlink')}</div>
  <div class="smallnote">${DOC[n].pages} 页课件　${rows.length} 节　${sum(rows.map(l=>l.units.length))} 个知识点　${sum(rows.map(l=>l.examples.length))} 道例题</div>
  <h3>能否独立完成</h3>${P(chapterGoals[n])}
  <div class="cov-links">${JOURNEY.filter(a=>a.ch===n).map(a=>A('start/'+a.id,'跟做 · '+esc(a.title)+I('ChevronRight',14),'transjump')).join('')}</div>
  <div class="cov-line"><b>书后题 · ${assign.length}</b><div class="trail">${assign.map(step).join('')}</div></div>
  ${classroom.length?`<div class="cov-line"><b>课堂题 · ${classroom.length}</b><div class="trail">${classroom.map(step).join('')}</div></div>`:''}
  <div class="cov-line"><b>换题自检</b><div class="trail">${gates.map(t=>A('check/'+t.id,t.id.toUpperCase()+' · '+transTag(t),'ref')).join('')}</div></div>
  <div class="spread cov-tail"><small>自评独立完成 ${EX.filter(e=>e.ch===n&&S.grade[e.id]==='yes').length} / ${assign.length+classroom.length} 组</small>${A('scope/'+n,'逐项检查 '+I('ArrowRight',15),'textlink')}</div></section>`
 }).join('');
 return top+`<div class="twocol coverage"><div>${intro+items}</div><aside class="rightcol"><section class="card rail"><h3>${I('Compass',17)}从哪里开始</h3>
 <p>还不认识元件，先练导线、电阻和电流方向。如果已会读图，先独立做一道换题自检。计算错了，回看相应的一步，再做原题。</p>
 ${A('start/wires','从电源和电阻学起','transjump')+A('start','零基础路线','transjump')+A('check','换题自检','transjump')+A('papers','限时练习','transjump')}</section>
 <section class="card rail"><h3>${I('PencilLine',17)}分开记录</h3>
 <p>数字与判断由网页核对。完整作业的画图、假设和推导需要自己对照答案。只看懂题解时，请用“看懂了解法”。</p>
 ${navTotal([['独立答对自检',transPassed(),TRAN.length],['自评完成书后题',book.filter(e=>S.grade[e.id]==='yes').length,book.length]])}</section>
 <section class="card rail"><h3>${I('Activity',17)}实验与仿真</h3>
 <p>${book.filter(e=>e.spice==='direct').length} 道书后题的题干明确提到仿真或 SPICE，另有两道沿用前题。正式实验还要自己搭电路、读数并写报告。</p>
 ${A('start/spice','查看测量方法与题号','transjump')+A('experiments','四个实验要求','transjump')}</section></aside></div>`
}



// transfer
const TRAN=window.IC_COURSE.transfer||[];
const transFor=ch=>TRAN.filter(t=>t.ch===+ch);
const transState=t=>S.transfer[t.id]||{v:['','',''],pick:-1,mode:'draft',helped:false,tries:0};
const isEntry=s=>/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(firstNumber(s))&&Number.isFinite(Number(firstNumber(s)));
const transResult=(t,z=transState(t))=>[...t.parts.map((p,i)=>isEntry(z.v[i])&&firstOK(Number(firstNumber(z.v[i])),p.a)),z.pick===t.why.k];
function transTag(t,z=transState(t)){
 if(z.mode==='mark'&&transResult(t,z).every(Boolean))return z.helped?'重算正确':'独立答对';
 return z.mode==='show'?'已看解法':z.tries?'待重算':z.mode==='hint'||z.helped?'已看提示':z.v.some(Boolean)||z.pick!==-1?'继续作答':'待练习'
}
const transClean=t=>transTag(t)==='独立答对';
const transPassed=(a=TRAN)=>a.filter(transClean).length;
const transLink=(t,cls='ref')=>A('check/'+t.id,t.id.toUpperCase()+' · '+esc(t.title),cls);
function transPanel(n){
 const a=transFor(n);
 return `<div class="fp-switch"><div class="spread"><b>${I('ClipboardCheck',17)}换题自检</b>${A('check','全部 '+TRAN.length+' 题 '+I('ArrowRight',15),'textlink')}</div><p class="smallnote">合上讲解，自己列式。三步计算和一个判断都对，再练整道作业。</p>${a.map(t=>transLink(t,'transjump')).join('')}</div>`
}
function transHome(){
 const count=transPassed(),n=TRAN.filter(t=>t.id in S.transfer&&transTag(t)!=='待练习').length;
 const next=TRAN.find(t=>transTag(t)==='继续作答')||TRAN.find(t=>transTag(t)==='待练习')||TRAN.find(t=>!transClean(t));
 return heads('换题自检','读完一章，合上例题，拿张纸试一试。每题有三步计算和一个判断，题目按课程内容自编。',A('start',I('Route',16)+'回到带练','btn small')+A('scope',I('ClipboardCheck',16)+'考点清单','btn small'))+
 `<div class="twocol transfer-home"><div><section class="card check-intro"><div class="spread"><h2>独立答对 ${count} / ${TRAN.length}</h2><small>已经开始 ${n} 题</small></div>${bar(count,TRAN.length)}<p>先自己画图，标出方向和单位。填好四项后一起核对。答错时会提示哪一步要重算。看过提示或解法后答对，单独记作“重算正确”。</p><div class="actions">${next?A('check/'+next.id,I('PencilLine',16)+(n?'接着做 ':'从 ')+next.id.toUpperCase()+(n?'':' 开始'),'btn primary small'):A('papers','做一次限时练习','btn primary small')}</div></section>
 ${CH.slice(1).map(c=>section(chap(c.id)+' · '+esc(c.name),A('chapter/'+c.id,'本章讲解 '+I('ArrowRight',15),'textlink'))+
 '<div class="card grouped">'+transFor(c.id).map(t=>A('check/'+t.id,`<span class="fp-number">${transClean(t)?I('Check',16):t.id.toUpperCase()}</span><span class="fp-info"><b>${esc(t.title)}</b><small>${t.topics.slice(0,2).map(id=>esc(ls(id).title)).join(' · ')}</small></span><span class="fp-score">${transTag(t)} ${I('ChevronRight',14)}</span>`,'fp-row ch'+c.id)).join('')+'</div>').join('')}</div>
 <aside class="rightcol"><section class="card rail"><h3>${I('Compass')}怎样判断自己会做了</h3><p>每章两题，分别练不同的思路。第一遍尽量不看提示。如果答错，先找错因，弄懂后隔天点“重做”。重做会重新记录本轮结果。</p><p>自检能查出某一步的错误。完整电路的画图、推导、仿真和变式，还需要用作业与限时练习检验。</p>${A('exam','作业与课堂题','textlink')+A('train','换数字练计算','textlink')+A('papers','限时练习','textlink')}</section>
 <section class="card rail"><h3>${I('Repeat')}还要再试</h3>${TRAN.filter(t=>transState(t).helped).map(t=>transLink(t,'transjump')).join('')||'<p>看过解法或重算过的题会出现在这里。</p>'}</section></aside></div>`
}
function transPage(id){
 if(!id)return transHome();
 const t=get(TRAN,id);if(!t)return '';
 const z=transState(t),index=TRAN.indexOf(t),next=TRAN[index+1],prev=TRAN[index-1];
 const trail=A('check',I('ArrowLeft',15)+' 换题自检')+'　/　'+chap(t.ch)+' · '+id.toUpperCase();
 const intro=heads(esc(t.title),'',ib('copy','Link','复制链接','check/'+t.id)+ib('print','Printer','打印本题'),trail);
 const fields=t.parts.map((f,i)=>`<div class="tx-row" data-row="${i}"><label for="tx${i}"><i>${i+1}</i><span>${esc(f.q)}</span></label><div class="first-entry"><input id="tx${i}" data-tx="${i}" type="text" maxlength="34" autocomplete="off" autocapitalize="off" value="${esc(z.v[i])}" aria-describedby="txu${i}" placeholder="填数字"><span id="txu${i}">${esc(f.unit)}</span></div><span class="tx-status" aria-live="polite"></span></div>`).join('');
 const opts=t.why.choices.map((s,i)=>`<label><input type="radio" name="why" value="${i}" ${z.pick===i?'checked':''}><span>${esc(s)}</span></label>`).join('');
 return `<div class="transfer-page ch${t.ch}">${intro}<div class="twocol"><article>
 <div class="card reader tx-task"><div class="spread"><h2>${I('PencilLine',18)}先在纸上列式</h2><small id="txTag">${transTag(t)}</small></div>${body(t.stem)}
 <form id="transForm" novalidate data-id="${id}"><div class="tx-grid">${fields}</div>
 <fieldset data-row="3" class="tx-reason"><legend><i>4</i> ${esc(t.why.q)}</legend>${opts}<span class="tx-status" aria-live="polite"></span></fieldset>
 <div class="smallnote tx-note">只填数字，按右侧单位计算，保留至少三位有效数字。容许 0.5% 的相对误差。数值为零就填 0。</div>
 <div class="actions tx-tools"><button class="btn primary small" type="submit">核对四项</button>${B('txHint','看提示','btn small')+B('txShow','看解法','btn small')+B('txReset',I('RotateCcw',14)+'重做','inline tiny-first')}</div>
 <div id="txReply" role="status" aria-live="polite" tabindex="-1"></div>
 <div class="first-print">${transSolution(t)}</div></form>
 </div>
 <nav class="lessonprevnext">${prev?A('check/'+prev.id,'<small>上一题</small>'+prev.id.toUpperCase()+' '+prev.title):A('check','全部自检题')}${next?A('check/'+next.id,'<small>下一题</small>'+next.id.toUpperCase()+' '+next.title):A('papers','限时练习 '+I('ArrowRight',15))}</nav>
 </article><aside class="rightcol"><section class="card rail"><h3>${I('BookOpenText')}卡在哪一步</h3>${t.topics.map(i=>lt(i)).join('')}${A('start/'+t.guide,'带练 · '+esc(pathItem(t.guide).title),'transjump')+A('scope/'+t.ch,'本章考点清单','transjump')}</section>
 <section class="card rail"><h3>${I('Route')}接着练</h3>${transFor(t.ch).filter(x=>x!==t).map(x=>transLink(x,'transjump')).join('')}${transMore(t)}${A('check','所有自检题','transjump')}</section></aside></div></div>`
}
function transMore(t){return t.more?A('examq/'+t.more,t.more+' · '+esc(ex(t.more).title),'transjump'):A('quiz/l'+t.topics[0],'继续本节自测','transjump')}
function transSolution(t){
 return '<h3>按步骤验算</h3>'+steps([...t.parts.map(p=>p.explain),'选择“'+t.why.choices[t.why.k]+'”。'+t.why.explain])
}

function txRead(form){
 return {v:$$('[data-tx]',form).map(el=>String(el.value).slice(0,34)),pick:Number($('[name=why]:checked',form)?.value??-1)}
}
function txFeedback(t,z,flags){
 const n=flags.filter(Boolean).length;
 if(z.mode==='draft')return '';
 if(z.mode==='hint')return '<h3>从这里起步</h3>'+steps(t.parts.map(f=>f.hint));
 if(z.mode==='mark'&&n<4){
  const hints=t.parts.flatMap((p,i)=>{
   if(flags[i])return [];
   const value=Number(firstNumber(z.v[i]));
   const issue=p.a!==0&&firstOK(-value,p.a)?'数值大小正确，再看电压、电流或相移的正方向。':p.a!==0&&[1e-6,.001,1000,1e6].some(v=>firstOK(value*v,p.a))?'先统一单位，检查千、毫、微这些数量级。':'';
   return [`第 ${i+1} 步　${issue}${p.hint}`]
  });
  if(!flags[3])hints.push('第 4 步　重新圈出发生变化的条件。'+(!n?'先从前面的计算看起。':'检查原来使用的公式是否仍然适用。'));
  return `<h3>答对 ${n} / 4 项</h3>${body(hints)}<p class="smallnote">可以直接修改上面的答案再核对。暂时没有思路时，打开分步解法。</p>`
 }
 const message=z.mode==='mark'?(z.helped?'重算正确 · 4 / 4':'独立答对 · 4 / 4'):'先跟着算一次';
 return `<h3 class="tx-good">${I(z.mode==='mark'?'CircleCheck':'Lightbulb',18)}${message}</h3>${transSolution(t)}<p class="smallnote">${z.helped?'这轮已经看过提示或解法。先做别的题，隔天再点“重做”试一次。':'能说出第四步的理由后，再合上答案独立做一道完整题。'}</p>${transMore(t)}`
}
function txPaint(focus=false){
 const form=$('#transForm');if(!form)return;
 const t=get(TRAN,form.dataset.id),z=transState(t),flags=transResult(t,z),marked=z.mode==='mark',done=marked&&flags.every(Boolean),reply=$('#txReply');
 $$('[data-row]',form).forEach((el,i)=>{
  el.classList.toggle('tx-yes',marked&&flags[i]);
  el.classList.toggle('tx-again',marked&&!flags[i]);
  $('.tx-status',el).textContent=!marked?'':flags[i]?'正确':'再看一次';
 });
 $('#txTag').textContent=transTag(t);
 $$('input,button:not([data-act=txReset])',form).forEach(el=>el.disabled=done);
 reply.innerHTML=txFeedback(t,z,flags);
 if(reply.innerHTML){fitMath(reply);if(focus){reply.focus({preventScroll:true});reply.scrollIntoView({block:'nearest'})}}
}
function txEdit(input){
 const form=input.closest('#transForm');if(!form)return;
 const t=get(TRAN,form.dataset.id),z=transState(t),clear=z.mode==='mark';
 Object.assign(z,txRead(form));if(clear)z.mode='draft';S.transfer[t.id]=z;save();
 if(clear)txPaint();else $('#txTag').textContent=transTag(t)
}
function txAction(cmd){
 const form=$('#transForm');if(!form)return false;
 const t=get(TRAN,form.dataset.id),z=transState(t),reply=$('#txReply');
 Object.assign(z,txRead(form));
 if(cmd==='txReset'){
  delete S.transfer[t.id];$$('[data-tx]',form).forEach(el=>el.value='');$$('[type=radio]',form).forEach(el=>el.checked=false);
  save();txPaint();$('#tx0').focus();return true
 }
 if(cmd==='txMark'){
  const invalid=z.v.findIndex(s=>!isEntry(s));
  if(invalid!==-1||z.pick===-1){
   const target=invalid!==-1?$('#tx'+invalid):$('input[type=radio]',form);
   const msg=invalid!==-1?'第 '+(invalid+1)+' 步请按右侧单位填一个有效数字。':'第 4 步还需要选一项判断。';
   toast(msg);reply.innerHTML='<p class="invalid-num">'+msg+'</p>';target.focus();return true
  }
  z.mode='mark';z.tries++;if(!transResult(t,z).every(Boolean))z.helped=true
 }else if(cmd==='txHint'||cmd==='txShow'){
  z.mode=cmd==='txHint'?'hint':'show';z.helped=true
 }else return false;
 S.transfer[t.id]=z;save();txPaint(true);return true
}



// state
const STORE='buaa.ic.study.2026.v1';
const fresh=()=>({v:1,theme:'light',size:1,hide:false,last:'',anchor:'',read:{},master:{},marks:{},notes:{},answers:{},grade:{},checks:{},labs:{},bookpages:{},recall:{},deck:{},labdata:{},sets:{},first:{},transfer:{},training:{},paper:{},history:[]});
let S=fresh(),localOK=true;
const readCount=c=>(c==null?LS:by(c)).filter(l=>S.read[l.id]).length;
const done=l=>l.tests?.length&&l.tests.every(q=>S.answers[q.id]?.ok);
const wrong=()=>[...QS.filter(q=>S.answers[q.id]&&!S.answers[q.id].ok).map(q=>'q:'+q.id),...EX.filter(e=>S.grade[e.id]==='redo').map(e=>'e:'+e.id)];
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function clean(x){
 if(!x||x.v!==1||!own(x,'answers')||!own(x,'read'))throw Error('请选择本课程导出的学习备份');
 const d=fresh();
 for(const k of Object.keys(d)){
  const v=x[k];
  if(d[k]&&typeof d[k]==='object'&&!Array.isArray(d[k])&&typeof v==='object'&&v&&!Array.isArray(v)){
   d[k]=Object.fromEntries(Object.entries(v).filter(([id])=>/^[A-Za-z0-9.:/_-]+$/.test(id)&&!['__proto__','prototype','constructor'].includes(id)))
  }
 }
 d.last=ls(x.last)?x.last:'';
 d.anchor=['intro','begin','test','model','method','related'].includes(x.anchor)||/^[ux]\d+$/.test(x.anchor)?x.anchor:'';
 d.theme=x.theme==='dark'?'dark':'light';d.size=[.95,1,1.125,1.25].includes(x.size)?x.size:1;d.hide=!!x.hide;
 d.history=Array.isArray(x.history)?x.history.slice(0,60):[];
 for(const k of Object.keys(d.notes))d.notes[k]=String(d.notes[k]).slice(0,18000);
 for(const k of Object.keys(d.bookpages))d.bookpages[k]=clamp(Math.round(d.bookpages[k])||1,1,DOC[k]?.pages||1);
 return d
}
try{const v=localStorage.getItem(STORE);if(v)S=validateImport(clean(JSON.parse(v)))}catch{localOK=false}
function save(){
 try{localStorage.setItem(STORE,JSON.stringify(S));localOK=true}
 catch{if(localOK)toast('浏览器未能保存进度，请导出备份。');localOK=false}
}
function note(k){mod('学习笔记',`<textarea id="memo" rows="9" maxlength="18000" placeholder="我能解释……&#10;还要重算……" aria-label="笔记内容">${esc(S.notes[k])}</textarea><div class="actions">${B('saveNote','保存笔记','btn primary',k)}${B('close','取消','btn')}</div>`,'','写下解题时的关键一步。清空内容再保存即可删除。');$('#memo').focus()}
function saveNote(k){const v=$('#memo').value.trim();if(v)S.notes[k]=v;else delete S.notes[k];save();closeMod();$$('[data-act=note]').filter(b=>b.dataset.v===k).forEach(b=>b.outerHTML=noteBtn(k));if(route==='saved')render(true);if(route==='examq'&&$('#examDraft'))$('#examDraft').value=v;toast(v?'笔记已保存':'笔记已清空')}
function download(data,name,type='application/json'){
 const url=URL.createObjectURL(new Blob([data],{type})),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
}
function backup(){download(JSON.stringify({app:STORE,date:new Date().toISOString(),state:S},null,1),'集成电路-学习备份-'+new Date().toISOString().slice(0,10)+'.json')}
let pending=null;
async function restore(file){
 if(!file)return;
 try{
  if(file.size>15e6)throw Error();
  const obj=JSON.parse(await file.text(),(k,v)=>['__proto__','prototype','constructor'].includes(k)?undefined:v);
  if(obj.app!==STORE)throw Error();
  const preview=clean(obj.state);
  validateImport(preview);
  pending=preview;
  mod('载入学习备份',P('备份中有 '+Object.values(pending.read).filter(Boolean).length+' 节已读内容、'+Object.keys(pending.first).length+' 道起步题记录、'+Object.keys(pending.transfer).length+' 道换题自检记录、'+Object.keys(pending.answers).length+' 道自测记录和 '+Object.keys(pending.notes).length+' 份笔记。导入会替换此浏览器中本课程的记录。')+`<div class="actions">${B('backup','先备份现有记录','btn')+B('restoreNow','确认导入','btn primary')+B('close','取消','btn')}</div>`);
 }catch{pending=null;mod('无法导入',P('文件不是有效的集成电路学习备份。当前记录保持不变。')+`<div class="actions">${B('settings','返回设置','btn')}</div>`)}
}
function validateImport(obj){
 const ok=x=>{if(!x)throw Error('无效备份')},nat=v=>Number.isSafeInteger(v)&&v>=0,choice=v=>[0,1,2].includes(v),map=o=>o&&typeof o==='object'&&!Array.isArray(o);
 const checkGroup=(v,picks)=>{
  ok(map(v)&&Array.isArray(v.ids)&&v.ids.length>0&&v.ids.every(x=>typeof x==='string'&&qby(x))&&unique(v.ids).length===v.ids.length);
  ok(map(picks)&&Object.entries(picks).every(([k,i])=>v.ids.includes(k)&&choice(i)));
  ok(map(v.order)&&v.ids.every(id=>Array.isArray(v.order[id])&&v.order[id].length===3&&v.order[id].every(choice)&&unique(v.order[id]).length===3));
  ok(nat(v.start)&&(v.end==null||nat(v.end)))
 };
 for(const [id,v] of Object.entries(obj.answers))ok(qby(id)&&choice(v.idx)&&v.ok===(v.idx===0)&&nat(v.count)&&nat(v.miss)&&v.count>=v.miss&&nat(v.time));
 for(const [id,v] of Object.entries(obj.grade))ok(ex(id)&&['yes','redo','seen'].includes(v));
 for(const [id,v] of Object.entries(obj.labs)){
  const params=id==='design'?caseParams.map(([t,u,a,b])=>({a,b})):LABS[id]?.params;
  ok(params&&Array.isArray(v)&&v.length===params.length&&v.every((x,i)=>Number.isFinite(x)&&x>=params[i].a&&x<=params[i].b))
 }
 for(const [id,v] of Object.entries(obj.sets)){
  ok(/^(?:diag|mix|new|wrong|l\d{3}|\d|\d{3}-[1-4])$/.test(id));
  checkGroup(v,v.picks);ok(nat(v.index)&&v.index<=v.ids.length)
 }
 for(const [id,v] of Object.entries(obj.paper)){
  const p=get(PAPERS,id);ok(p);checkGroup(v,v.answers);
  ok(p.ids.join()===v.ids.join()&&nat(v.limit)&&v.limit-v.start===p.minutes*60000&&nat(v.i)&&v.i<paperLength(p)&&map(v.notes)&&map(v.grades));
  for(const [j,s] of Object.entries(v.notes))ok(/^\d+$/.test(j)&&p.written[j]&&typeof s==='string'&&s.length<=6000);
  for(const [k,n] of Object.entries(v.grades)){
   const [j,i]=k.split('-').map(Number);ok(/^\d+-\d+$/.test(k)&&nat(n)&&n<=p.written[j]?.rubric?.[i]?.[0])
  }
 }
 for(const [id,v] of Object.entries(obj.transfer)){
  const t=get(TRAN,id);
  ok(t&&map(v)&&Array.isArray(v.v)&&v.v.length===3&&v.v.every(x=>typeof x==='string'&&x.length<=34));
  ok(v.pick===-1||choice(v.pick));ok(nat(v.tries)&&typeof v.helped==='boolean'&&['draft','mark','hint','show'].includes(v.mode));
  if(v.mode==='mark')ok(v.tries&&v.v.every(isEntry)&&choice(v.pick)&&(v.helped||transResult(t,v).every(Boolean)));
  if(v.mode==='show'||v.mode==='hint'||v.tries>1)ok(v.helped)
 }
 for(const [id,v] of Object.entries(obj.first)){
  ok(own(FIRST,id)&&map(v)&&typeof v.val==='string'&&v.val.length<=34&&['wrong','pass','helped','hint','solution'].includes(v.status));
  if(v.status==='pass'||v.status==='helped')ok(v.val.trim()!==''&&firstOK(Number(v.val),FIRST[id].a))
 }
 for(const [id,v] of Object.entries(obj.training))ok(numerical.some(a=>a[0]===id)&&nat(v.seed)&&nat(v.attempts)&&nat(v.solved)&&v.solved<=v.attempts&&(v.result==null||typeof v.result==='boolean')&&(v.entry==null||typeof v.entry==='string'));
 for(const h of obj.history)ok(get(PAPERS,h?.id)&&nat(h.time)&&nat(h.mc)&&nat(h.work)&&typeof h.marked==='boolean');
 for(const [id,v] of Object.entries(obj.deck)){
  ok(/^(?:all|mix|retry|due|[pxfte]|ch\d|\d{3})$/.test(id)&&Array.isArray(v.ids)&&v.ids.length&&v.ids.length<=CARDS.length&&v.ids.every(x=>own(CARDINDEX,x))&&unique(v.ids).length===v.ids.length);
  ok(nat(v.i)&&v.i<=v.ids.length&&nat(v.changed)&&map(v.scores)&&Object.entries(v.scores).every(([x,s])=>v.ids.includes(x)&&choice(s)))
 }
 for(const [id,v] of Object.entries(obj.recall))ok(own(CARDINDEX,id)&&choice(v.level)&&nat(v.time)&&nat(v.due)&&nat(v.streak)&&v.streak<=5&&nat(v.n));
 for(const [id,v] of Object.entries(obj.labdata))ok(/^[1-4]-(?:comment|\d+-\d+-\d+)$/.test(id)&&typeof v==='string'&&v.length<=(id.endsWith('-comment')?9000:22));
 for(const [id,v] of Object.entries(obj.checks))ok(/^[1-4]-\d$/.test(id)&&typeof v==='boolean');
 for(const [id,v] of Object.entries(obj.master))ok(own(partLookup,id)&&v===true);
 for(const [id,v] of Object.entries(obj.marks))ok(resolveKey(id)&&nat(v));
 for(const [id,v] of Object.entries(obj.read))ok(ls(id)&&nat(v));
 for(const id of Object.keys(obj.notes))ok(resolveKey(id));
 for(const id of Object.keys(obj.bookpages))ok(/^\d+$/.test(id)&&DOC[id]);
 return obj
}
function settings(){mod('阅读设置与进度备份',`<h3>正文字号</h3><div class="actions">${[.95,1,1.125,1.25].map((n,i)=>B('resizeText',['小','标准','大','特大'][i],'chip '+(n===S.size?'selected':''),n)).join('')}</div>
 <div class="actions">${B('theme',I(S.theme==='light'?'Moon':'Sun')+(S.theme==='light'?'切换深色':'切换浅色'),'btn small')+B('hideEg',I('EyeOff')+(S.hide?'默认展开例解':'默认折叠例解'),'btn small')}</div>
 <hr><h3>学习记录</h3><p class="smallnote">当前的进度、错题、笔记、收藏和实验参数保存在本浏览器中。换设备、清理浏览器或切换到离线手册前，请先导出。</p>
 <div class="actions">${B('backup',I('Download')+'导出备份','btn primary')+B('chooseBackup',I('Upload')+'导入备份','btn')}<input id="restoreFile" type="file" accept=".json,application/json" hidden></div><div class="actions">${A('progress','查看学习记录','textlink')}</div>`,'settings-dialog')}
function markKey(k){
 if(S.marks[k])delete S.marks[k];else S.marks[k]=Date.now();
 save();if(route==='saved')render(true);else $$('[data-act=mark]').filter(b=>b.dataset.v===k).forEach(b=>b.outerHTML=markBtn(k,b.classList.contains('btn')));
 if(route==='formula'&&$('#formulaMode').value==='marks')filterFormula();
 toast(S.marks[k]?'已加入收藏':'已取消收藏')
}
function partToggle(k){
 if(S.master[k])delete S.master[k];else S.master[k]=true;save();
 $$('[data-act=master]').filter(b=>b.dataset.v===k).forEach(b=>b.outerHTML=partFlag(k));
 const l=ls(k.split('/')[0]),items=lItems(l);
 if($('#masterTotal'))$('#masterTotal').textContent='已掌握 '+items.filter(([id])=>S.master[l.id+'/'+id]).length+' / '+items.length;
 if(route==='scope')refreshScope()
}


// events
function jumpTo(id){
 const el=document.getElementById(id);if(!el)return;
 el.scrollIntoView({block:'start'});if(route==='lesson'){S.anchor=id;S.last=args[0];save()}
}
function showMenu(on){document.body.classList.toggle('show-nav',on);if(on)$('#sidebar .menu').focus();else if($('#sidebar').contains(document.activeElement)&&innerWidth<1001)$('#top .menu').focus()}
async function copyRoute(p){
 const link=host+'#'+p;
 try{await navigator.clipboard.writeText(link);toast('已复制在线定位链接')}
 catch{mod('复制在线链接',`<input aria-label="在线地址" id="linkField" value="${esc(link)}" style="width:100%">`);$('#linkField').select()}
}
function render(keep=false){
 const path=pathNow(),old=scrollY,prevPath=latestPath;
 const oldroute=route;
 if(stickySpy){removeEventListener('scroll',stickySpy);stickySpy=null}
 clearInterval(clockTimer);if(typeof clearPreview==='function')clearPreview();
 closeMod();showMenu(false);
 [route,...args]=path.split('/');latestPath=path;
 if(route!=='recall'||!args[0])prevDeckEntry='';
 completeExpired();
 let html='',seq=++pageSeq;
 if(route==='home')html=home();
 else if(route==='check')html=transPage(args[0]);
 else if(route==='start')html=primerPage(args[0]);
 else if(route==='chapter'&&/^[0-9]$/.test(args[0]))html=chapter(+args[0]);
 else if(route==='lesson'&&ls(args[0])?.units)html=lesson(ls(args[0]));
 else if(route==='map')html=mapPage(args[0]);
 else if(route==='case')html=casePage(args[0]);
 else if(route==='scope')html=scopePage(args[0]);
 else if(route==='formula')html=formulaPage(args[0]);
 else if(route==='quiz')html=quizPage(args[0]);
 else if(route==='practice')html=practicePage(args[0]);
 else if(route==='train')html=trainPage(args[0]);
 else if(route==='recall')html=recallPage(args[0]);
 else if(route==='lab')html=labPage(args[0]);
 else if(route==='experiments')html=experimentsPage(args[0]);
 else if(route==='exam')html=examPage(args[0]);
 else if(route==='examq'&&ex(args[0]))html=examDetail(ex(args[0]));
 else if(route==='papers')html=papersPage();
 else if(route==='paper')html=paperPage(args[0]);
 else if(route==='library'||route==='read')html=libraryPage(route==='read'?'source':args[0]);
 else if(route==='progress')html=progressPage();
 else if(route==='saved')html=savedPage(args[0]);
 if(!html)html=empty('没有找到这项内容','请从总览选择章节或使用搜索定位。',A('home','学习总览','btn primary'));
 theme();side();topLine();
 const core=$('#content');core.className='page-'+route;core.innerHTML=html;
 if(!keep)core.focus({preventScroll:true});
 if($('#heroArt'))heroUpdate();
 if($('#labRoot'))mountLab();
 if(typeof afterPage==='function')afterPage();
 if(typeof mountReview==='function')mountReview();
 if(typeof mountQuiz==='function')mountQuiz();
 if(typeof mountPapers==='function')mountPapers();
 firstProgress();txPaint();
 if(typeof mountSources==='function')mountSources();
 window.scrollTo(0,keep?old:0);
 if(route==='lesson'&&ls(args[0])?.units){
  if(!keep&&args[1]&&$('article .learnblock#'+CSS.escape(args[1])))jumpTo(args[1]);
  watchReader(ls(args[0]))
 }
 if(route==='read'&&DOC[+args[0]])openPdf(+args[0],+args[1]||1);
 if(route==='chapter'&&args[1]==='questions')$('.chapter-page .exlink')?.scrollIntoView();
 requestAnimationFrame(()=>{if(seq!==pageSeq)return;fitMath(core);if(!keep&&route==='lesson'&&args[1]&&/^(?:[ux]\d+|model|test|method|related|intro|begin)$/.test(args[1]))jumpTo(args[1])})
}
function action(a,v,b,e){
 switch(a){
 case 'close':closeMod();break;
 case 'menu':showMenu(!document.body.classList.contains('show-nav'));break;
 case 'hero':heroHelp();break;
 case 'settings':settings();break;
 case 'theme':S.theme=S.theme==='dark'?'light':'dark';save();theme();topLine();if($('.settings-dialog[open]'))settings();break;
 case 'resizeText':S.size=+v;save();theme();settings();fitMath();break;
 case 'backup':backup();break;
 case 'chooseBackup':$('#restoreFile').click();break;
 case 'restoreNow':if(pending){S=pending;pending=null;save();render(true);toast('已导入备份')}break;
 case 'mark':markKey(v);break;
 case 'note':note(v);break;
 case 'saveNote':saveNote(v);break;
 case 'master':partToggle(v);break;
 case 'read':if(S.read[v])delete S.read[v];else S.read[v]=Date.now();save();$$('[data-act="read"]').filter(el=>el.dataset.v===v).forEach(el=>el.outerHTML=readButton(ls(v)));side();break;
 case 'hideEg':S.hide=!S.hide;save();if($('.settings-dialog[open]'))settings();else b.innerHTML=I(S.hide?'Eye':'EyeOff',15)+(S.hide?'显示例解':'先隐藏例解');$$('.worked-steps').forEach(el=>el.open=!S.hide);break;
 case 'printAvailable':closeMod();window.print();break;
 case 'print':printPage(b);break;
 case 'coverPoint':coverPoint(b,v);break;
 case 'circuitStep':circuitStep(b,v);break;
 case 'jump':closeMod();jumpTo(v);break;
 case 'contents':mod('本节目录',`<div class="lesson-index flytoc">${lessonsNav(ls(args[0]))}</div>`,'unitmenu');break;
 case 'copy':copyRoute(v);break;
 case 'openpdf':openPdf(...v.split('-').map(Number));break;
 case 'search':openSearch();break;
 default:
 if(a.startsWith('tx')&&txAction(a))break;
 if(firstAction(a,v,b))break;
 if(typeof readerAction==='function'&&readerAction(a,v,b,e))break;
 if(typeof sourceAction==='function'&&sourceAction(a,v,b,e))break;
 if(typeof labAction==='function'&&labAction(a,v,b,e))break;
 if(typeof quizAction==='function'&&quizAction(a,v,b,e))break;
 if(typeof workAction==='function'&&workAction(a,v,b,e))break;
 if(typeof reviewAction==='function'&&reviewAction(a,v,b,e))break;
 if(typeof paperAction==='function'&&paperAction(a,v,b,e))break;
 console.warn('未绑定操作',a)
 }
}
let printOpen=[];
function boot(){
 if('scrollRestoration' in history)history.scrollRestoration='manual';
 addEventListener('hashchange',()=>render());
 $('#cover').onclick=()=>showMenu(false);
 $('#modal').addEventListener('click',e=>{if(e.target===$('#modal')&&e.clientX<$('#modal').getBoundingClientRect().left)closeMod()});
 document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-act]'),a=e.target.closest('a[href^="#"]');
  const n=e.target.closest('.circuit [data-net]');
  if(n){circuitStep(n,n.dataset.net);return}
  if(b){action(b.dataset.act,b.dataset.v,b,e);return}
  if(a&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){
   if(a.classList.contains('skip')){e.preventDefault();$('#content').focus();return}
   closeMod();showMenu(false);if(a.getAttribute('href').slice(1)===pathNow()){e.preventDefault();render()}
  }
 });
 document.addEventListener('input',e=>{
  const b=e.target;
  if(b.id==='gainSlide')heroUpdate();
  if(b.matches('#transForm input'))txEdit(b);
  if(b.matches('.measured input'))moveMeasured(b);
  if(b.closest('.divider-board'))dividerUpdate(b.closest('.divider-board'));
  if(b.matches('[data-lab-input]'))updateLab(true);
  if(typeof libraryInput==='function')libraryInput(b);
  if(typeof reviewInput==='function')reviewInput(b);
  if(typeof workInput==='function')workInput(b);
  if(typeof quizInput==='function')quizInput(b)
 });
 document.addEventListener('change',e=>{
  const b=e.target;
  if(b.id==='restoreFile')restore(b.files[0]);
  if(b.id==='docSection')setPage(+b.value);
  if(typeof applyChange==='function')applyChange(b)
 });
 document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='transForm')txAction('txMark');else if(e.target.matches('form.first-form'))submitFirst(e.target);else if(e.target.id==='docJump')setPage(+$('#pagenum').value+(activeFile.print?19:0));else if(typeof handleForm==='function')handleForm(e.target)});
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!$('#modal').open)showMenu(false);
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!$('#modal').open||$('#searchField'))openSearch();return}
  if($('#searchField')&&typeof searchKey==='function')searchKey(e);
  if(['INPUT','SELECT','TEXTAREA','BUTTON','SUMMARY','A'].includes(e.target.tagName)||e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.key==='/'&&!$('#modal').open){e.preventDefault();openSearch()}
  if(route==='recall'&&!$('#modal').open&&typeof recallKey==='function')recallKey(e);
 });
 document.addEventListener('toggle',e=>{if(e.target.tagName==='DETAILS'&&e.target.open){fitMath(e.target);if(typeof loadVisibleSources==='function')loadVisibleSources(e.target)}},true);
 let resizeTimer;addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{fitMath();if(innerWidth>1000)showMenu(false)},125)});
 addEventListener('beforeprint',()=>{printOpen=$$('main details:not([open]):not(.no-print):not(.delayed)');printOpen.forEach(t=>t.open=true)});
 addEventListener('afterprint',()=>{printOpen.forEach(t=>t.open=false);printOpen=[]});
 render();if(document.fonts?.ready)document.fonts.ready.then(()=>fitMath($('#content')));if(!localOK)toast('本地保存不可用，离开前请导出学习备份。')
}

boot();
})();
