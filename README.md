# Talent Acquisition Live Dashboard

A beautiful, real-time interactive dashboard for tracking Talent Acquisition metrics, connected to Google Sheets for live data updates.

![Dashboard Preview](https://img.shields.io/badge/status-live-brightgreen)

## Features

- **Live Data Updates**: Automatically refreshes data from Google Sheets every 30 seconds
- **Interactive Visualizations**: Beautiful charts and graphs using Recharts
- **Key Metrics Cards**: Track total candidates, open positions, offers, hires, and average time to hire
- **Multiple Chart Types**: Bar charts, pie charts, and line charts for comprehensive data visualization
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Indicator**: Shows live status and last update time

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- A Google Cloud Platform account
- A Google Sheet with your Talent Acquisition data

## Google Sheets Setup

### Step 1: Create Your Google Sheet

Create a Google Sheet with the following structure (you can modify based on your needs):

#### Sheet 1: "Metrics"
Basic metrics overview (optional - can be calculated from other sheets)

#### Sheet 2: "Candidates"
| Name | Email | Phone | Source | Stage | Status | TimeToHire | HireDate |
|------|-------|-------|--------|-------|--------|------------|----------|
| John Doe | john@example.com | 555-0100 | LinkedIn | Interview | Active | | |
| Jane Smith | jane@example.com | 555-0101 | Referral | Offer | Offer Extended | 45 | 2024-01-15 |
| Bob Johnson | bob@example.com | 555-0102 | Indeed | Hired | Hired | 30 | 2024-01-20 |

**Important Fields:**
- **Source**: Where the candidate came from (LinkedIn, Referral, Indeed, etc.)
- **Stage**: Current stage in the pipeline (Screening, Interview, Offer Extended, Hired)
- **Status**: Current status (Active, Offer Extended, Hired, Rejected)
- **TimeToHire**: Days from application to hire (for calculating averages)
- **HireDate**: Date when candidate was hired (format: YYYY-MM-DD)

#### Sheet 3: "Requisitions"
| JobTitle | Department | Status | PostedDate | Priority |
|----------|------------|--------|------------|----------|
| Software Engineer | Engineering | Open | 2024-01-01 | High |
| Product Manager | Product | Open | 2024-01-05 | Medium |
| UX Designer | Design | Filled | 2024-01-10 | Low |

**Important Fields:**
- **Department**: The department hiring (Engineering, Sales, Marketing, etc.)
- **Status**: Open, Active, Filled, or Closed

### Step 2: Get Google Sheets API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the **Google Sheets API**:
   - Go to "APIs & Services" > "Library"
   - Search for "Google Sheets API"
   - Click "Enable"
4. Create API credentials:
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "API Key"
   - Copy your API key
   - (Optional) Restrict the API key to only Google Sheets API for security

### Step 3: Make Your Sheet Public (Read-Only)

1. Open your Google Sheet
2. Click "Share" button (top right)
3. Click "Change to anyone with the link"
4. Set permission to "Viewer"
5. Copy the Spreadsheet ID from the URL:
   - URL format: `https://docs.google.com/spreadsheets/d/{SPREADSHEET_ID}/edit`
   - Copy the ID between `/d/` and `/edit`

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tadashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```

4. **Edit `.env` file with your credentials**
   ```
   VITE_GOOGLE_API_KEY=your_actual_api_key
   VITE_SPREADSHEET_ID=your_actual_spreadsheet_id
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## Usage

Once the dashboard is running:

1. **Live Updates**: The dashboard automatically refreshes every 30 seconds
2. **Metrics Cards**: View key KPIs at the top
3. **Charts**: Scroll down to see detailed breakdowns:
   - Candidates by Stage (Bar Chart)
   - Candidates by Source (Pie Chart)
   - Hiring Trend Over Time (Line Chart)
   - Open Positions by Department (Bar Chart)
4. **Recent Candidates Table**: View the latest candidate entries

## Customization

### Modify Refresh Interval

In `src/App.jsx`, change the interval value (in milliseconds):

```javascript
useEffect(() => {
  const interval = setInterval(() => {
    fetchData();
  }, 30000); // Change this value (30000 = 30 seconds)

  return () => clearInterval(interval);
}, []);
```

### Add New Metrics

1. Edit `src/services/googleSheetsService.js`
2. Modify the `calculateMetrics` function to add your custom calculations
3. Update `src/App.jsx` to display the new metrics

### Customize Sheet Names

In `src/services/googleSheetsService.js`, update the sheet names in the `fetchTAMetrics` method:

```javascript
const [metricsData, candidatesData, requisitionsData] = await Promise.all([
  this.fetchSheetData('YourSheetName1!A1:Z100'),
  this.fetchSheetData('YourSheetName2!A1:Z1000'),
  this.fetchSheetData('YourSheetName3!A1:Z100')
]);
```

### Change Color Theme

Edit `src/index.css` to customize colors:

```css
body {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory. You can deploy these to any static hosting service:

- Vercel
- Netlify
- GitHub Pages
- AWS S3
- Google Cloud Storage

## Deployment

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm run build
# Then drag and drop the dist folder to Netlify
```

## Troubleshooting

### "Missing Google Sheets configuration" Error

- Make sure you've created a `.env` file
- Verify your API key and Spreadsheet ID are correct
- Check that the Google Sheets API is enabled in your Google Cloud project

### No Data Showing

- Verify your Google Sheet is shared publicly (View access)
- Check that sheet names match what's in `googleSheetsService.js`
- Ensure your sheet has data in the expected format
- Open browser console (F12) to check for errors

### Charts Not Displaying

- Make sure your data has the required fields (Source, Stage, Status, etc.)
- Check that column headers in your sheet match the expected names

## Technologies Used

- **React** - UI framework
- **Vite** - Build tool and dev server
- **Recharts** - Chart library
- **Axios** - HTTP client
- **Lucide React** - Icons
- **Google Sheets API** - Data backend

## Sample Data

Here's sample data you can use to test the dashboard:

### Candidates Sheet
```
Name,Email,Phone,Source,Stage,Status,TimeToHire,HireDate
John Doe,john@example.com,555-0100,LinkedIn,Interview,Active,,
Jane Smith,jane@example.com,555-0101,Referral,Offer,Offer Extended,45,2024-01-15
Bob Johnson,bob@example.com,555-0102,Indeed,Hired,Hired,30,2024-01-20
Alice Williams,alice@example.com,555-0103,LinkedIn,Screening,Active,,
Charlie Brown,charlie@example.com,555-0104,Company Website,Hired,Hired,25,2024-02-01
Diana Prince,diana@example.com,555-0105,Referral,Interview,Active,,
```

### Requisitions Sheet
```
JobTitle,Department,Status,PostedDate,Priority
Software Engineer,Engineering,Open,2024-01-01,High
Product Manager,Product,Open,2024-01-05,Medium
UX Designer,Design,Filled,2024-01-10,Low
Data Analyst,Data,Open,2024-01-15,High
Marketing Manager,Marketing,Open,2024-01-20,Medium
```

## License

MIT

## Support

For issues or questions, please open an issue on the GitHub repository.

---

Built with ❤️ for Talent Acquisition teams
