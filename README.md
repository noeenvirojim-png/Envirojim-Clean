# EnviroJim Premium (Phoenix) 🚀

Version 3.0 of the Industrial Analytics Platform. Rebuilt for performance, strict type safety, and premium UX.

## ✨ Key Features
- **Premium UI**: Built with Shadcn UI, Tailwind CSS, and Framer Motion principles.
- **AI Diagnosis**: Voice-first interface with simulated Gemini AI integration.
- **Parts Automation**: One-click Draft Orders for Outlook/Gmail.
- **Strict Architecture**: Next.js 14, TypeScript (Strict), and clean component separation.

## 🛠️ Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Deploy to Vercel**
   - Push this directory to your GitHub repository.
   - Import into Vercel.
   - The build will pass (Strict Types handled).

## 📁 Structure
- `/app`: App Router pages (Dashboard, Auth, API).
- `/components/ui`: Shadcn primitive components.
- `/components/features`: Business logic components (Machines, Diagnosis).
- `/lib`: Utilities and Mock Data (Ready for Supabase integration).

## 🎨 Theme
Colors are defined in `app/globals.css` using HSL variables for full dark mode support.
- Primary: Blue (Industrial/Trust)
- Secondary: Slate (Clean/Modern)
- Status: Green (Success), Orange (Warning), Red (Critical)

## 🔜 Next Steps (Backend)
- Connect Supabase Auth in `lib/supabase`.
- Replace `MOCKED_MACHINES` with real database calls.
- Enable real Gemini API key in `api/analyze`.
