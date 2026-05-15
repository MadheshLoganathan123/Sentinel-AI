# Sentinel AI Mod Assistant

A modern content moderation platform with AI-powered automation and real-time risk assessment.

## Features Implemented

### 1. Dashboard (`/dashboard`)
- Real-time system overview with key metrics
- Live activity feed showing recent moderation actions
- Quick action buttons for common tasks
- AI insights and system health monitoring
- Stats cards showing posts analyzed, auto-actions, and queue reduction

### 2. Risk Queue (`/risk-queue`)
- Filterable queue of flagged content
- Risk score visualization with color-coded indicators
- Batch approval and export functionality
- Detailed view of each flagged item
- Pagination for large datasets
- Metrics showing unresolved items, response time, and AI confidence

### 3. Risk Queue Detail (`/risk-queue/[id]`)
- Full content analysis view
- User information and post history
- Risk score breakdown (Rule Score + AI Score)
- Triggered rules with point values
- AI reasoning explanation
- Moderation action buttons (Remove, Lock, Warn, Approve)
- Attached media analysis

### 4. Rules Configuration (`/rules`)
- Visual rule builder with IF/THEN logic
- Active rules table with toggle switches
- Automation health dashboard
- Rule performance metrics (triggers, accuracy)
- Quick builder for creating new rules
- Real-time status of active rules

### 5. Analytics (`/analytics`)
- System-wide performance metrics
- Weekly moderation trend charts
- Risk distribution visualization (donut chart)
- Automation efficiency by module
- Time saved estimates
- System health and optimization tips

### 6. Settings (`/settings`)
- Risk threshold configuration with slider
- Notification preferences (checkboxes)
- Automated protocol toggles
- Model status information
- Slack integration setup
- Visual network graph for Sentinel Engine

## Design System

### Color Palette
- Background: `#0f1419` (dark blue-gray)
- Cards: `slate-900/50` with `slate-800/50` borders
- Primary Accent: `cyan-500` (#06b6d4)
- Text: White for headings, `slate-300/400` for body
- Status Colors:
  - Success/Safe: `green-400/500`
  - Warning/Suspicious: `yellow-400/500`
  - Danger/Toxic: `red-400/500`

### Typography
- Headers: Semibold, white
- Body: Regular, slate-300/400
- Labels: Uppercase, tracking-wide, slate-400/500
- Monospace: For code/IDs

### Components
- Cards with subtle borders and dark backgrounds
- Badges for status indicators
- Switches for toggles (cyan when active)
- Buttons with hover states
- Progress bars and sliders
- Data tables with hover effects

## Layout Structure

```
app/
├── (app)/
│   ├── layout.tsx          # Main app layout with sidebar + header
│   ├── dashboard/          # System overview
│   ├── risk-queue/         # Content moderation queue
│   │   └── [id]/          # Individual ticket detail
│   ├── rules/             # Rule configuration
│   ├── analytics/         # Performance metrics
│   └── settings/          # System settings
├── auth/                  # Authentication pages
└── layout.tsx            # Root layout

components/
├── sidebar.tsx           # Left navigation
├── header.tsx            # Top bar with search
└── ui/                   # Shadcn UI components
```

## Key Features

1. **Dark Theme**: Consistent dark UI matching the Sentinel design
2. **Responsive Grid Layouts**: Flexible layouts that adapt to screen size
3. **Interactive Elements**: Hover states, transitions, and animations
4. **Data Visualization**: Charts, progress bars, and risk indicators
5. **Status Indicators**: Color-coded badges and dots for quick scanning
6. **Search & Filters**: Comprehensive filtering options
7. **Real-time Updates**: Live activity feeds and status indicators

## Running the Application

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS 4
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Authentication**: Supabase
- **Type Safety**: TypeScript

## Notes

- All pages are client components (`'use client'`) for interactivity
- Uses Supabase for authentication (configured in middleware)
- Responsive design with mobile-first approach
- Accessibility-compliant components from Radix UI
