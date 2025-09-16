# SLA Guardian Angel

AI-Powered SLA Breach Prevention System - A comprehensive component library that provides SLA management UI components with enhanced monitoring and prediction capabilities.

## 🚀 Overview

SLA Guardian Angel is a modern React TypeScript application that provides:

- **AI-Powered Risk Prediction**: Detects at-risk tickets before they miss deadlines with 95% accuracy
- **Smart Workload Balancing**: AI distributes tickets based on technician skills and capacity
- **Automated Escalation**: Notifies managers and reassigns tickets automatically
- **Impact Analytics**: Track SLA compliance improvements and cost savings
- **Comprehensive SLA UI Library**: Complete set of reusable SLA management components

## 📋 Prerequisites

Before running this project, ensure you have the following installed:

- **Node.js**: Version 18.0.0 or higher
- **npm**: Version 9.0.0 or higher (comes with Node.js)
- **Git**: For version control

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sla-guardian-angel
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install required packages**
   
   The project uses the following main dependencies:
   ```bash
   # Core React dependencies
   npm install react@^18.0.0 react-dom@^18.0.0
   
   # TypeScript
   npm install -D typescript @types/react @types/react-dom @types/node
   
   # Tailwind CSS v4
   npm install @tailwindcss/cli@next @tailwindcss/vite@next
   
   # UI Component Libraries
   npm install lucide-react@^0.263.1
   npm install @radix-ui/react-accordion
   npm install @radix-ui/react-alert-dialog
   npm install @radix-ui/react-avatar
   npm install @radix-ui/react-checkbox
   npm install @radix-ui/react-collapsible
   npm install @radix-ui/react-dialog
   npm install @radix-ui/react-dropdown-menu
   npm install @radix-ui/react-hover-card
   npm install @radix-ui/react-label
   npm install @radix-ui/react-menubar
   npm install @radix-ui/react-navigation-menu
   npm install @radix-ui/react-popover
   npm install @radix-ui/react-progress
   npm install @radix-ui/react-radio-group
   npm install @radix-ui/react-scroll-area
   npm install @radix-ui/react-select
   npm install @radix-ui/react-separator
   npm install @radix-ui/react-slider
   npm install @radix-ui/react-switch
   npm install @radix-ui/react-tabs
   npm install @radix-ui/react-toast
   npm install @radix-ui/react-toggle
   npm install @radix-ui/react-toggle-group
   npm install @radix-ui/react-tooltip
   
   # Charts and Data Visualization
   npm install recharts@^2.8.0
   
   # Form Handling
   npm install react-hook-form@7.55.0
   
   # Date Handling
   npm install date-fns@^2.30.0
   
   # Animations
   npm install motion/react@^10.16.0
   
   # Notifications
   npm install sonner@2.0.3
   
   # Utilities
   npm install clsx
   npm install tailwind-merge
   npm install class-variance-authority
   
   # Additional UI Libraries
   npm install react-slick
   npm install react-responsive-masonry
   npm install react-dnd
   npm install react-dnd-html5-backend
   npm install re-resizable
   
   # Development Dependencies
   npm install -D @vitejs/plugin-react
   npm install -D vite
   npm install -D eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin
   npm install -D prettier
   ```

## 🏃‍♂️ Running the Project

### Development Mode

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000` (or the next available port).

### Production Build

Build the project for production:

```bash
npm run build
```

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## 📁 Project Structure

```
├── App.tsx                          # Main application component
├── README.md                        # This file
├── package.json                     # Project dependencies and scripts
├── tsconfig.json                    # TypeScript configuration
├── vite.config.ts                   # Vite configuration
├── tailwind.config.js               # Tailwind CSS configuration
│
├── components/                      # React components
│   ├── ui/                         # ShadCN UI components
│   ├── sla/                        # SLA management components
│   └── figma/                      # Figma-specific components
│
├── types/                          # TypeScript type definitions
│   ├── index.ts                    # Main type exports
│   ├── components.ts               # Component-specific types
│   └── sla-guardian.ts             # SLA Guardian specific types
│
├── utils/                          # Utility functions
│   ├── sla-helpers.ts              # SLA-specific helper functions
│   ├── date-helpers.ts             # Date/time utility functions
│   └── validation.ts               # Form validation utilities
│
├── data/                           # Mock data and constants
│   └── mockData.ts                 # Sample data for development
│
├── services/                       # API services
│   └── api.ts                      # API integration functions
│
├── constants/                      # Application constants
│   └── index.ts                    # Configuration and constants
│
├── styles/                         # Global styles
│   └── globals.css                 # Tailwind CSS and global styles
│
└── guidelines/                     # Project guidelines
    └── Guidelines.md               # Development guidelines
```

## 🎨 Key Features

### 1. SLA Guardian Dashboard
- Real-time risk scoring and prediction
- AI-powered breach detection
- Smart ticket prioritization
- Performance metrics tracking

### 2. Workload Balancer
- Intelligent ticket distribution
- Technician skill matching
- Capacity optimization
- Performance-based assignment

### 3. Impact Analytics
- SLA compliance tracking
- Cost savings analysis
- Team performance metrics
- Business impact reporting

### 4. Escalation Workflow
- Automated escalation rules
- Customizable workflows
- Multi-level notifications
- Integration capabilities

### 5. Comprehensive UI Library
- 40+ Jira-style components
- Fully accessible design
- Responsive layouts
- TypeScript support

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking
- `npm run format` - Format code with Prettier

## 🎯 Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI primitives with ShadCN/UI
- **Icons**: Lucide React
- **Charts**: Recharts
- **Forms**: React Hook Form with Zod validation
- **Animations**: Motion (formerly Framer Motion)
- **Date Handling**: date-fns
- **Build Tool**: Vite
- **Package Manager**: npm

## 📊 Component Categories

### Core SLA Components
- Ticket Cards, Status Badges, Priority Icons
- Navigation, Breadcrumbs, Sidebars
- Tables, Filters, Search
- Forms, Inputs, Selectors
- Modals, Drawers, Tooltips

### SLA Guardian Components
- Risk Prediction Dashboard
- Workload Distribution Charts
- Escalation Rule Builder
- Impact Analytics Widgets
- Real-time Monitoring Panels

### Advanced Features
- Kanban Boards
- Rich Text Editors
- Email Templates
- Data Visualizations
- Interactive Workflows

## 🚀 Getting Started Guide

1. **Install Dependencies**: Run `npm install` to install all required packages
2. **Start Development**: Use `npm run dev` to start the development server
3. **Explore Components**: Navigate through the different tabs to explore features:
   - **Overview**: System introduction and key metrics
   - **Guardian Dashboard**: AI prediction and monitoring
   - **Workload Balancer**: Smart ticket distribution
   - **Impact Analytics**: Performance metrics
   - **Escalation Workflow**: Automated workflows

## 🔧 Development Guidelines

### Code Style
- Use TypeScript for all new files
- Follow the existing component structure
- Implement proper error handling
- Add comprehensive type definitions

### Component Development
- Create reusable components in `/components`
- Use ShadCN UI components as base
- Implement proper accessibility features
- Follow responsive design principles

### Styling Guidelines
- Use Tailwind CSS classes
- Follow the design system tokens
- Maintain consistent spacing and typography
- Support both light and dark themes

## 🎨 Customization

### Theme Configuration
Edit `/styles/globals.css` to customize:
- Color palette
- Typography scales
- Spacing system
- Border radius values

### Component Variants
Most components support multiple variants:
- Size variations (sm, md, lg)
- Color schemes (primary, secondary, destructive)
- State variations (active, disabled, loading)

## 🔌 API Integration

The project includes a complete API service layer in `/services/api.ts` with:
- RESTful API functions
- Error handling and retries
- TypeScript integration
- Mock data for development

## 📱 Responsive Design

All components are built with mobile-first responsive design:
- Breakpoint system: sm (640px), md (768px), lg (1024px), xl (1280px)
- Flexible layouts using CSS Grid and Flexbox
- Touch-friendly interactions
- Optimized performance on mobile devices

## 🔒 TypeScript Support

The project is fully typed with:
- Comprehensive type definitions
- Strict TypeScript configuration
- IntelliSense support
- Runtime type validation

## 🧪 Testing

The project structure supports testing with:
- Component unit tests
- Integration tests
- Type checking
- Accessibility testing

## 📄 License

This project is part of a Figma component library for educational and development purposes.

## 🤝 Contributing

1. Follow the existing code style and patterns
2. Add proper TypeScript types for new features
3. Test components across different screen sizes
4. Update documentation for new components
5. Follow accessibility best practices

## 📞 Support

For questions or issues:
1. Check the component documentation in `/components`
2. Review the type definitions in `/types`
3. Examine the utility functions in `/utils`
4. Refer to the guidelines in `/guidelines/Guidelines.md`

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**