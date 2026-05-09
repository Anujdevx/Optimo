# Optimo

**Optimize your AI usage**

A B2B lead-generation tool that analyzes a startup's AI tool spend and recommends cost-saving optimizations.

## Tech Stack

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS**

## Day 1 - Foundation Complete ✓

### What's Built

1. **Repository Setup** - Next.js project with TypeScript and Tailwind CSS
2. **Pricing Data** - Static pricing reference for 7 major AI tools (see `PRICING_DATA.md`)
3. **Type System** - TypeScript interfaces for `ToolInput`, `CompanyProfile`, and `AuditResult`
4. **Spend Input Form** - Stateful form with localStorage persistence
   - Company profile (team size, primary use case)
   - Dynamic tool entries with dropdowns for tool name, plan, spend, and seats
5. **Audit Engine** - Initial logic with ChatGPT optimization rules
6. **Main Page** - Integrated form with audit result display

### Features

- **Persistent State**: Form data automatically saves to localStorage
- **Dynamic Tool Management**: Add/remove multiple AI tools
- **Real-time Audit**: Submit form to see optimization recommendations
- **Clean UI**: Minimalist design with high-contrast typography

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

Build for production:

```bash
npm run build
npm start
```

## Project Structure

```
optimo/
├── app/
│   └── page.tsx          # Main page with form and results
├── components/
│   └── SpendForm.tsx     # Spend input form component
├── types/
│   └── index.ts          # TypeScript interfaces
├── utils/
│   └── auditEngine.ts    # Audit logic engine
└── PRICING_DATA.md       # AI tool pricing reference
```

## Next Steps (Day 2-4)

- Expand audit engine with rules for all 7 tools
- Add visualization of savings
- Implement export/share functionality
- Polish UI and add animations
- Deploy to production

## License

MIT
