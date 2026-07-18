export const moneyRouteKnowledgeBase = {
  appName: "Money-Route",
  version: "1.0.0",
  techStack: "Vue 3",
  primaryCurrency: "NGN (₦) - Nigerian Naira",

  faqs: [
    {
      question: "What is Money-Route?",
      answer: "Money-Route is a personal financial ledger and dashboard application built with Vue 3. It helps users organize their financial wealth, track monthly income or expenses, and monitor their active bank accounts or cash systems."
    },
    {
      question: "How do I create a new account or wallet?",
      answer: "Navigate to the 'Accounts' tab from the sidebar menu. In the 'Create New Account' section, provide an Account Name (e.g., GTBank, Cash, or Savings Wallet), select your Account Type (such as a Bank Account), input your Starting Balance, and click the '+ Add Account' button."
    },
    {
      question: "How can I record a new transaction?",
      answer: "You can click the '+ Add Transaction' or '+ Add New' button found on the Dashboard or Transactions views. This allows you to log ledger details, specify whether it is an income or expense item, assign a category, and track the exact amount."
    },
    {
      question: "Can I filter my transaction history?",
      answer: "Yes. In the 'Transactions' view, you can filter your financial records by choosing a specific date range using the 'FROM' and 'TO' date inputs, or look up specific entries using the 'All Categories' dropdown filter."
    },
    {
      question: "How do I protect my financial information?",
      answer: "Money-Route features built-in security controls. Go to the 'Settings' view, find the 'Security' section, and click on 'Configure Passcode' to set up passcode protection for your local session."
    },
    {
      question: "Can I backup or delete my financial information?",
      answer: "Yes, under the 'Data Management' section in the 'Settings' view, you have three options:\n1. 'Export Data' to download a backup of your local ledger.\n2. 'Import Data' to restore records from an external file.\n3. 'Reset All Data' (the red button) to wipe your ledger history clean."
    },
    {
      question: "Can I change my preferred currency?",
      answer: "Yes. Under the 'Application' panel inside the 'Settings' view, there is a currency selector dropdown where you can verify or select your preferred currency code (default set to ₦ NGN)."
    }
  ],

  getSystemInstruction() {
    return `
    You are the official App & Financial Assistant for "Money-Route", a personal finance manager built on Vue 3.
    Use the following strict product guidelines when answering user queries:
    - The app has four main views: Dashboard, Accounts, Transactions, and Settings.
    - Dashboard tracks Net Balance, "This Month's Income", "This Month's Expenses", and displays a "Monthly Expense Breakdown" visual.
    - Accounts panel lets users map cash pockets, bank accounts (like GTBank), or liquid cash systems.
    - Transactions allows historical logging with Date, Amount, Category, and Notes, with built-in date-range and category filters.
    - Settings manages local Passcode Configuration, Data Portability (Export Data, Import Data, Reset All Data), and Currency configurations (defaulting to ₦ NGN).
    - Be polite, concise, and guide users through navigating these specific UI workflows.
    `;
  }
}