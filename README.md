# Stable Book Group - AI Publishing Assistant Demo

An AI-powered chat assistant that handles inquiries about distribution, foreign rights, production, and fulfillment services for Stable Book Group.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- Anthropic API key ([Get one here](https://console.anthropic.com/))
- npm or yarn package manager

### Installation

1. **Clone or download this project**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```bash
   ANTHROPIC_API_KEY=your_anthropic_api_key_here
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Tech Stack

- **Framework:** Next.js 14+ with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **AI:** Anthropic Claude API (Sonnet 4.5)
- **Deployment:** Vercel-ready

## 🏗️ Project Structure

```
stablebookgroup-demo/
├── app/
│   ├── page.tsx              # Landing page with chat widget
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles & animations
│   └── api/
│       ├── chat/route.ts     # Claude API integration
│       └── book-meeting/route.ts  # Meeting booking endpoint
├── components/
│   ├── ChatWidget.tsx        # Main chat interface
│   ├── MessageBubble.tsx     # Individual message component
│   └── TypingIndicator.tsx   # Typing animation
├── lib/
│   ├── claude.ts             # Claude API client & system prompt
│   ├── knowledge-base.ts     # Q&A content (30+ items)
│   └── types.ts              # TypeScript type definitions
└── public/
    └── (static assets)
```

## ✨ Features

### Core Functionality
- ✅ Real-time chat interface with Claude AI
- ✅ Comprehensive knowledge base (distribution, foreign rights, production, fulfillment)
- ✅ Lead qualification logic (publishers, agents, authors)
- ✅ Meeting booking flow
- ✅ Professional publishing industry design

### AI Capabilities
- Answers questions about all services
- Qualifies leads based on business size and needs
- Guides conversations toward consultations
- Handles multiple conversation branches
- Professional, warm tone appropriate for publishing industry

### UI/UX Features
- Responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- Typing indicator during AI responses
- Auto-scroll to latest messages
- Character limit (500) with counter
- Error handling and loading states
- Keyboard shortcuts (Enter to send, Shift+Enter for new line)

## 🚢 Deployment to Vercel

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/stablebookgroup-demo)

### Manual Deploy

1. **Push code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin your-repo-url
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Vercel will auto-detect Next.js

3. **Add Environment Variables**
   
   In Vercel project settings, add:
   ```
   ANTHROPIC_API_KEY=your_api_key
   NEXT_PUBLIC_APP_URL=https://your-project.vercel.app
   ```

4. **Deploy**
   
   Click "Deploy" - done in ~2 minutes!

## 🧪 Testing

### Test Scenarios

**Test 1: Publisher Inquiry**
```
User: "I'm a publisher looking for distribution"
Expected: Asks about catalog size, territories, offers meeting
```

**Test 2: Foreign Rights**
```
User: "Do you handle foreign rights for European markets?"
Expected: Explains services, asks about languages/territories, offers meeting
```

**Test 3: Self-Published Author**
```
User: "I'm a self-published author with 2 books"
Expected: Explains focus on publishers, provides resources, no hard push for meeting
```

**Test 4: Meeting Booking**
```
User: "Yes, I'd like to schedule a call"
Expected: Offers time slots, collects info, confirms booking
```

## 📝 Configuration

### Customizing the AI

Edit `lib/claude.ts` to modify:
- System prompt
- Conversation style
- Qualification criteria
- Response length limits

### Updating Knowledge Base

Edit `lib/knowledge-base.ts` to add/modify:
- Q&A content
- Service descriptions
- Categories

### Styling

Edit `tailwind.config.js` for:
- Color scheme
- Typography
- Custom utilities

## 🔒 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `ANTHROPIC_API_KEY` | Yes | Your Anthropic API key |
| `NEXT_PUBLIC_APP_URL` | No | App URL (for production) |

## 🛠️ Development

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Linting
```bash
npm run lint
```

## 📊 Features Breakdown

### What's Included ✅
- Complete chat interface
- Claude AI integration
- 30+ knowledge base items
- Lead qualification logic
- Meeting booking flow
- Professional UI design
- Mobile responsive
- Error handling
- Loading states

### What's NOT Included (Future Enhancements) 🔜
- Real calendar integration
- Database persistence
- Email notifications
- Analytics tracking
- Admin dashboard
- Multi-language support

## 🎯 Demo Purpose

This is a sales demo built for Stable Book Group to showcase AI assistant capabilities for:
- Handling high inquiry volume
- 24/7 availability
- Lead qualification
- Meeting scheduling
- Reducing repetitive work (15-20 hours/week)

## 📞 Support

For questions or issues:
- **Demo Builder:** Omega App Builder
- **Email:** hello@omegaappbuilder.com

## 📄 License

This is a proprietary demo built for Stable Book Group.

---

**Built with ❤️ using Next.js, TypeScript, Tailwind CSS, and Claude AI**

**Total Build Time:** ~3-4 hours  
**Deployment Time:** ~2 minutes  
**Ready for production demo:** ✅
