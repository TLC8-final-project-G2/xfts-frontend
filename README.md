**Note**: This is the frontend repository for the XFTS trading platform. For the backend API, see [xfts-backend](https://github.com/TLC8-final-project-G2/xfts-backend).
# XFTS Frontend

A modern, full-featured stock trading platform frontend built with React, TypeScript, and Vite. XFTS provides both user and admin interfaces for managing portfolios, trading stocks, and monitoring market performance.

Register an Account
<img width="1684" height="973" alt="image" src="https://github.com/user-attachments/assets/672fd29a-6445-4b4b-acc6-23dcf41e41ef" />

Login

<img width="1684" height="973" alt="image" src="https://github.com/user-attachments/assets/8e45112e-e238-4710-be48-d8269740ae0f" />



## 🎯 Features

### User Features

- **Dashboard**: Real-time portfolio overview and market insights
 
  <img width="1676" height="975" alt="image" src="https://github.com/user-attachments/assets/dcf325d1-e414-49ef-992b-904b017dc0af" />

- **Stock Trading**: Buy and sell stocks with interactive order management
  
  <img width="1694" height="847" alt="image" src="https://github.com/user-attachments/assets/2ca9e333-5ac4-4262-b938-07526fdb0c30" />
 
- **Portfolio Management**: Track asset holdings and performance metrics
  
  <img width="1705" height="859" alt="image" src="https://github.com/user-attachments/assets/c0813521-a9b7-46a3-a2d0-21fdc389514a" />

- **Market History**: View comprehensive historical trading data
 
   <img width="1705" height="859" alt="image" src="https://github.com/user-attachments/assets/0cc0050d-51af-4d6c-936d-51da077d05c8" />
   
- **Order Management**: Track open, pending, and completed orders

  <img width="1705" height="859" alt="image" src="https://github.com/user-attachments/assets/394da415-65c6-4124-aded-d2bbd0cda9bc" />
  <img width="1705" height="859" alt="image" src="https://github.com/user-attachments/assets/3cef212c-321c-443b-aecf-e52564ddff83" />


- **Responsive Design**: Seamless experience across desktop and mobile devices
  
  <img width="653" height="951" alt="image" src="https://github.com/user-attachments/assets/4047fc24-049c-427e-8827-3de081a374b9" />


### Admin Features

- **Admin Dashboard**: Comprehensive system monitoring and analytics
 
 <img width="1684" height="973" alt="image" src="https://github.com/user-attachments/assets/1fd0762d-59ac-4572-9c3a-c89af0bc24f1" />

- **Customer Management**: View and manage customer accounts
  
  <img width="1704" height="961" alt="image" src="https://github.com/user-attachments/assets/ddac4ec0-23f8-4599-91b9-d001e85d0624" />

- **Markets Management**: Configure and monitor market data
  
  <img width="1684" height="973" alt="image" src="https://github.com/user-attachments/assets/7513e792-0037-40b5-8784-aeca98b6c516" />

- **Exchange Configuration**: Set up and manage exchange settings
  
  <img width="707" height="222" alt="image" src="https://github.com/user-attachments/assets/4f8f5a7e-7b0e-4232-aab3-dc6599c9e2e0" />

- **Trade Monitoring**: Track all platform trades in real-time

## 🚀 Tech Stack

- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 4 with custom components
- **UI Components**: Radix UI primitive components
- **Routing**: React Router 7
- **State Management**: React hooks and custom hooks
- **Charts & Visualization**: Recharts
- **Icons**: Lucide React & Tabler Icons
- **Notifications**: Sonner & React Toastify
- **Linting**: ESLint 9

## 📋 Prerequisites

- Node.js 16+
- npm or yarn package manager

## 🔧 Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/TLC8-final-project-G2/xfts-frontend.git
   cd xfts-frontend/xftsWeb
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Update `.env.local` with your API endpoints and configuration.

## 💻 Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` with hot module replacement enabled.

## 🏗️ Building

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── api/              # API integration layer
│   ├── base.ts      # Base API configuration
│   ├── admin/       # Admin endpoints
│   └── orders/      # Order management endpoints
├── components/      # React components
│   ├── admin/       # Admin-specific components
│   ├── auth/        # Authentication pages
│   └── ui/          # Reusable UI components
├── hooks/           # Custom React hooks
├── lib/             # Utility functions and API calls
├── routes/          # Application routing
├── types/           # TypeScript type definitions
├── App.tsx          # Main app component
└── main.tsx         # Entry point
```

## 🔐 Authentication


The application uses protected routes with two main role-based paths:

- **User Routes**: Standard user access via `ProtectedRoute`
- **Admin Routes**: Admin access via `AdminProtectedRoute`

Login and registration pages handle authentication flow.

## 🧪 Linting & Code Quality

Run ESLint to check code quality:

```bash
npm run lint
```

## 📦 Available Scripts

| Script            | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Build for production     |
| `npm run lint`    | Run ESLint               |
| `npm run preview` | Preview production build |

## 🎨 Component Library

The project includes a comprehensive UI component library in `src/components/ui/`, featuring:

- Buttons, inputs, and forms
- Cards and containers
- Tables and data displays
- Modals and dialogs
- Navigation components
- Charts and visualizations

## 🔗 API Integration

API calls are centralized in `src/lib/apicalls.ts` and organized by domain:

- Admin operations
- Order management (buy/sell stocks)
- Customer management
- Exchange configuration

## 📱 Responsive Design

The application is fully responsive with mobile-first design principles, utilizing Tailwind CSS breakpoints and custom hooks for detecting mobile viewports.

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

John Teye Doku & Akua Serwaa Nkrumah




