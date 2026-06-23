# Optional Modules

GeekRemix-Starterkit is intentionally **simple and focused**. Backend features are **optional modules** you add only when needed.

## No Lock-In

The core app works perfectly without any of these. Add them only for features you actually need.

## Available Modules (Future)

### Auth Module
**Status**: Future layer

Provides authentication:
- Firebase Auth, Supabase Auth, Auth0, or custom
- Login/signup screens
- Session management
- Protected routes

**When to add**: When you need user accounts

**Implementation**: 
```bash
# Coming soon
npm install geekremix-auth-module
```

---

### Supabase Module
**Status**: Future layer

PostgreSQL + realtime database:
- Tables and queries
- Realtime subscriptions
- Row-level security
- File storage

**When to add**: When you need a database

**Implementation**:
```bash
# Coming soon
npm install geekremix-supabase-module
```

---

### Firebase Module
**Status**: Future layer

Firebase backend:
- Firestore database
- Cloud Storage
- Cloud Functions
- Analytics

**When to add**: When you prefer Firebase over Supabase

**Implementation**:
```bash
# Coming soon
npm install geekremix-firebase-module
```

---

### Stripe Module
**Status**: Future layer

Payment processing:
- Stripe integration
- Subscription management
- Invoicing
- Payment UI

**When to add**: When you need payments

**Implementation**:
```bash
# Coming soon
npm install geekremix-stripe-module
```

---

### AI Module
**Status**: Future layer

LLM integration:
- OpenAI, Anthropic, or other providers
- Chat UI
- Prompt management
- Response streaming

**When to add**: When you're building AI-powered features

**Implementation**:
```bash
# Coming soon
npm install geekremix-ai-module
```

---

### Export Generator Module
**Status**: Future layer

Code generation:
- Generate iOS/Android/Web from manifest
- TypeScript code
- Compiled binaries
- Source export

**When to add**: When you want to compile your app

**Implementation**:
```bash
# Coming soon
npm install geekremix-export-module
```

---

### File Upload Module
**Status**: Future layer

Cloud storage:
- AWS S3, Google Cloud Storage, or Vercel Blob
- Upload UI
- File management
- CDN integration

**When to add**: When you need file uploads

---

### Admin Module
**Status**: Future layer

Admin dashboard:
- User management
- Data analytics
- Moderation tools
- System settings

**When to add**: When you need admin capabilities

---

### Analytics Module
**Status**: Future layer

Event tracking:
- Mixpanel, Amplitude, or Vercel Analytics
- User behavior tracking
- Custom events
- Dashboards

**When to add**: When you need usage insights

---

### Notification Module
**Status**: Future layer

Push notifications:
- Firebase Cloud Messaging or Expo
- In-app notifications
- Email notifications
- Notification UI

**When to add**: When you need to notify users

---

### Email Module
**Status**: Future layer

Email sending:
- SendGrid, AWS SES, or Resend
- Transactional templates
- Marketing emails
- Email builder

**When to add**: When you need to send emails

---

### Search Module
**Status**: Future layer

Full-text search:
- Algolia or Meilisearch
- Search UI
- Filters and facets
- Instant results

**When to add**: When you have lots of searchable content

---

## How to Add a Module

Once a module is released:

1. Install it
2. Run the setup wizard
3. Configure API keys in `.env.local`
4. Import and use in your app

Example:
```typescript
import { useAuth } from '@geekremix/auth-module';

export function MyScreen() {
  const { user, login, logout } = useAuth();
  // Use auth...
}
```

## Philosophy

- **Start simple** - Core app has no backend requirements
- **Add as needed** - Install modules only for features you build
- **Easy integration** - Modules follow the same component patterns
- **No surprises** - Each module is optional and documented

## Status Key

- ✅ **Available** - Ready to use
- 🚧 **In Progress** - Being built
- 🔮 **Future** - Planned but not started
- ❌ **Not Planned** - Won't be built

Currently, all optional modules are **Future**.

---

See **ROADMAP.md** for the full development plan.
