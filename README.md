# Dashboard UI

A comprehensive dashboard UI built with React and Vite, featuring multiple sections for managing business operations including graphs, buyer requests, transactions, and settings.

## Features

- **Dashboard Home**: View analytics graphs and recent buyer requests
- **Buyer Details**: See detailed information about buyers and manage their data
- **Selling Details**: Track sales information and accept/reject selling requests
- **Transaction History**: Monitor all transactions with detailed breakdowns
- **Support System**: Dedicated support section for user assistance
- **General Settings**: Manage account and application settings
- **Boilerplate Templates**: Pre-built dashboard components and layouts

## Project Structure

```
dashboard_UI/
├── public/
│   └── logo/
├── src/
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   ├── assets/
│   ├── component/
│   ├── config/
│   └── layout/
├── .eslintrc.cjs
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/faysaldev/Dashboard_UI.git
```

2. Navigate to the project directory:
```bash
cd Dashboard_UI
```

3. Install dependencies:
```bash
npm install
```

4. Start the development server:
```bash
npm run dev
```

The application will be accessible at `http://localhost:5173`

## Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally

## Technologies Used

- React 18
- Vite
- Tailwind CSS
- ESLint
- PostCSS

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
