# AI Content Automation Dashboard

A full-stack AI-powered content automation platform built with Next.js, featuring intelligent content generation, scheduling, and management capabilities.

## 🚀 Features

- **Premium Landing Page** with stunning animations and effects
- **AI Content Generation** for text and images using Gemini/OpenAI
- **Content Management** with full CRUD operations
- **Smart Scheduling** for automated content publishing
- **Admin Dashboard** with analytics and system monitoring
- **Secure Authentication** with JWT tokens
- **Responsive Design** with dark mode aesthetics
- **Animated UI** using Framer Motion and Aceternity patterns

## 🛠️ Tech Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS 4, ShadCN UI, Aceternity UI
- **Animations**: Framer Motion
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT + bcrypt
- **AI Integration**: Google Gemini API, OpenAI (optional)

## 📦 Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Pratham-Prog861/ai-content-automation-dashboard.git
   cd ai-content-automation-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env.local` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/ai-content-dashboard
   NEXTAUTH_SECRET=your-secret-key-change-this-in-production
   NEXTAUTH_URL=http://localhost:3000
   JWT_SECRET=your-jwt-secret-change-this-in-production
   GOOGLE_GEMINI_API_KEY=your-gemini-api-key
   OPENAI_API_KEY=your-openai-api-key
   ```

4. Start MongoDB (if running locally):
   ```bash
   mongod
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```bash
src/
├── app/
│ ├── (dashboard)/ # Protected dashboard routes
│ │ ├── dashboard/ # Main dashboard
│ │ ├── generate/ # AI generation page
│ │ ├── content/ # Content library
│ │ ├── schedule/ # Scheduling page
│ │ └── admin/ # Admin panel
│ ├── api/ # API routes
│ │ ├── auth/ # Authentication endpoints
│ │ ├── generate/ # AI generation endpoints
│ │ ├── content/ # Content CRUD endpoints
│ │ └── schedule/ # Scheduling endpoints
│ ├── login/ # Login page
│ ├── signup/ # Signup page
│ └── page.tsx # Landing page
├── components/
│ ├── backgrounds/ # Background effects
│ ├── motion/ # Animation components
│ └── ai/ # AI-related components
├── lib/
│ ├── mongodb.ts # Database connection
│ ├── auth.ts # Auth utilities
│ └── utils.ts # Helper functions
├── models/ # Mongoose models
│ ├── User.ts
│ ├── Content.ts
│ └── Schedule.ts
└── middleware.ts # Route protection
```

## 🎨 Key Features

### Landing Page

- Premium hero section with gradient animations
- Ripple, dotted, and gradient blob backgrounds
- Smooth scroll animations and parallax effects
- AI demo section with typing effect
- Testimonials and feature showcases

### Authentication

- Secure JWT-based authentication
- Password hashing with bcrypt
- Protected routes with middleware
- Persistent login sessions

### AI Generation

- Text generation using Google Gemini
- Image generation (placeholder ready for integration)
- Real-time typing effects
- Copy and save functionality

### Content Management

- View all generated content
- Filter by type (text/image)
- Delete and edit operations
- Beautiful card-based layout

### Scheduling

- Create scheduled posts
- Link to generated content
- Status tracking (pending/published/failed)
- Calendar integration

### Admin Panel

- System statistics
- User management (ready for expansion)
- Activity monitoring
- Role-based access control

## 🔒 Security

- JWT token authentication
- Password hashing with bcrypt (12 rounds)
- Protected API routes
- Middleware-based route protection
- Environment variable configuration

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### MongoDB Atlas

1. Create a cluster on MongoDB Atlas
2. Get connection string
3. Update MONGODB_URI in environment variables

## 📝 API Endpoints

### Authentication

- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration
- `GET /api/auth/me` - Get current user

### AI Generation

- `POST /api/generate/text` - Generate text content
- `POST /api/generate/image` - Generate images

### Content Management

- `POST /api/content/create` - Create content
- `GET /api/content/list` - List all content
- `PUT /api/content/update` - Update content
- `DELETE /api/content/delete` - Delete content

### Scheduling

- `POST /api/schedule/create` - Create schedule
- `GET /api/schedule/list` - List schedules

## 🎯 Future Enhancements

- Social media integration
- Advanced analytics
- Team collaboration features
- Multiple AI model support
- Content templates library
- Bulk operations
- Export functionality

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 💬 Support

For support, please open an issue in the GitHub repository.
