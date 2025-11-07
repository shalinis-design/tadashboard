# Google Sheets Template for Talent Acquisition Dashboard

This guide will help you set up your Google Sheet with the correct structure for the dashboard.

## Quick Setup

1. Create a new Google Sheet
2. Create three sheets (tabs) named exactly: `Metrics`, `Candidates`, `Requisitions`
3. Copy the templates below into each sheet

## Sheet 1: Metrics (Optional)

This sheet can be used for manual metrics tracking, but the dashboard can calculate most metrics automatically from the Candidates and Requisitions sheets.

| MetricName | Value | PreviousValue | Change |
|------------|-------|---------------|--------|
| TotalCandidates | 150 | 140 | +10 |
| OpenPositions | 25 | 23 | +2 |

## Sheet 2: Candidates (Required)

**Column Headers (First Row):**
- Name
- Email
- Phone
- Source
- Stage
- Status
- TimeToHire
- HireDate
- Position
- Department

### Example Data:

```
Name	Email	Phone	Source	Stage	Status	TimeToHire	HireDate	Position	Department
John Doe	john.doe@email.com	555-0100	LinkedIn	Interview	Active		Software Engineer	Engineering
Jane Smith	jane.smith@email.com	555-0101	Referral	Offer Extended	Offer Extended	45	2024-11-05	Product Manager	Product
Bob Johnson	bob.johnson@email.com	555-0102	Indeed	Hired	Hired	30	2024-11-01	UX Designer	Design
Alice Williams	alice.w@email.com	555-0103	Company Website	Screening	Active		Data Analyst	Data
Charlie Brown	charlie.b@email.com	555-0104	LinkedIn	Interview	Active		Software Engineer	Engineering
Diana Prince	diana.p@email.com	555-0105	Referral	Hired	Hired	25	2024-10-28	Marketing Manager	Marketing
Ethan Hunt	ethan.h@email.com	555-0106	Indeed	Offer Extended	Offer Extended	40	2024-11-10	Sales Rep	Sales
Fiona Green	fiona.g@email.com	555-0107	LinkedIn	Screening	Active		HR Coordinator	HR
George Miller	george.m@email.com	555-0108	Glassdoor	Interview	Active		DevOps Engineer	Engineering
Hannah Lee	hannah.l@email.com	555-0109	Referral	Hired	Hired	35	2024-10-25	Content Writer	Marketing
```

### Field Descriptions:

- **Name**: Full name of the candidate
- **Email**: Contact email
- **Phone**: Contact phone number
- **Source**: Where the candidate was sourced from
  - Examples: LinkedIn, Indeed, Glassdoor, Referral, Company Website, Career Fair, Recruiter
- **Stage**: Current stage in the hiring pipeline
  - Examples: Application Received, Screening, Phone Screen, Interview, Technical Assessment, Offer Extended, Hired, Rejected
- **Status**: Overall status
  - Examples: Active, Offer Extended, Hired, Rejected, Withdrawn
- **TimeToHire**: Number of days from application to hire (only fill for hired candidates)
- **HireDate**: Date when candidate was hired (format: YYYY-MM-DD)
- **Position**: Job title/position applied for
- **Department**: Department the position belongs to

## Sheet 3: Requisitions (Required)

**Column Headers (First Row):**
- JobTitle
- Department
- Status
- PostedDate
- Priority
- Vacancies
- FilledPositions

### Example Data:

```
JobTitle	Department	Status	PostedDate	Priority	Vacancies	FilledPositions
Software Engineer	Engineering	Open	2024-10-01	High	3	1
Product Manager	Product	Open	2024-10-05	High	1	0
UX Designer	Design	Open	2024-10-10	Medium	2	1
Data Analyst	Data	Open	2024-10-15	High	1	0
Marketing Manager	Marketing	Filled	2024-09-20	Medium	1	1
Sales Representative	Sales	Open	2024-10-20	Low	2	0
HR Coordinator	HR	Open	2024-10-25	Medium	1	0
DevOps Engineer	Engineering	Open	2024-11-01	High	2	0
Content Writer	Marketing	Filled	2024-09-15	Low	1	1
Business Analyst	Product	Open	2024-11-05	Medium	1	0
```

### Field Descriptions:

- **JobTitle**: Title of the position
- **Department**: Department hiring for this position
  - Examples: Engineering, Product, Design, Data, Marketing, Sales, HR, Finance, Operations
- **Status**: Current requisition status
  - Examples: Open, Active, Filled, Closed, On Hold
- **PostedDate**: Date when the job was posted (format: YYYY-MM-DD)
- **Priority**: Hiring priority
  - Examples: High, Medium, Low, Critical
- **Vacancies**: Number of open positions for this role
- **FilledPositions**: Number of positions already filled

## Important Notes

### Data Requirements:

1. **First Row Must Be Headers**: The first row of each sheet must contain the column names exactly as shown
2. **Date Format**: Use YYYY-MM-DD format for all dates (e.g., 2024-11-07)
3. **Consistent Values**: Use consistent values for fields like Source, Stage, Status, Department
4. **No Empty Rows**: Avoid empty rows between data entries

### Best Practices:

1. **Standardize Categories**: Define a standard list of values for:
   - Sources (LinkedIn, Indeed, Referral, etc.)
   - Stages (Screening, Interview, Offer, Hired)
   - Departments (Engineering, Sales, Marketing, etc.)
   - Statuses (Active, Hired, Rejected)

2. **Regular Updates**: Keep the sheet updated regularly for accurate metrics

3. **Data Validation**: Use Google Sheets data validation to enforce consistent values:
   - Select a column (e.g., Status)
   - Go to Data > Data validation
   - Add a list of accepted values

4. **Formatting**:
   - Format date columns as Date type
   - Format TimeToHire as Number type
   - Keep text columns as Plain text

## Setting Up in Google Sheets

### Step 1: Create the Sheet Structure

1. Go to Google Sheets and create a new spreadsheet
2. Rename the first sheet to "Metrics"
3. Add two more sheets by clicking the "+" button at the bottom
4. Name them "Candidates" and "Requisitions"

### Step 2: Add Column Headers

For each sheet, add the column headers in the first row as specified above.

**Pro Tip**: Make the header row bold and add a background color for better visibility.

### Step 3: Add Your Data

Start adding your data from row 2 onwards. You can:
- Copy-paste from existing spreadsheets
- Import from CSV files
- Enter manually
- Use Google Forms to collect candidate data

### Step 4: Apply Formatting

1. **Freeze Header Row**: View > Freeze > 1 row
2. **Date Columns**: Format > Number > Date
3. **Number Columns**: Format > Number > Number
4. **Conditional Formatting** (Optional):
   - Highlight "Hired" status in green
   - Highlight "High" priority in red
   - Highlight "Rejected" status in gray

### Step 5: Data Validation (Recommended)

Add data validation to ensure consistent entries:

**For Status Column in Candidates:**
1. Select the Status column (e.g., F2:F1000)
2. Data > Data validation
3. Criteria: List of items
4. Add: Active, Offer Extended, Hired, Rejected, Withdrawn
5. Check "Reject input" if invalid
6. Save

**For Department Column:**
1. Select Department column
2. Data > Data validation
3. Add: Engineering, Product, Design, Data, Marketing, Sales, HR, Finance, Operations

## Example Google Sheet

You can create a copy of this example sheet:
[Link to be added - create your own based on this template]

## Troubleshooting

### Dashboard shows "No Data"
- Check that sheet names are exactly: `Metrics`, `Candidates`, `Requisitions`
- Ensure the first row has column headers
- Verify there's data in rows 2 and beyond

### Charts are empty
- Make sure you have data in the required fields
- Check that Status, Stage, Source, and Department fields have values
- Ensure date formats are correct (YYYY-MM-DD)

### Metrics showing 0
- Verify that the Status field uses values like "Hired", "Active", "Offer Extended"
- Check that the Stage field is populated
- Ensure TimeToHire contains numeric values for hired candidates

## Advanced: Using Google Forms

You can create a Google Form to collect candidate data automatically:

1. Create a Google Form with fields matching your columns
2. Link it to your Candidates sheet (Responses > Link to Sheets)
3. The form responses will automatically populate your sheet
4. The dashboard will update in real-time!

## Need Help?

If you encounter issues:
1. Check the README.md for setup instructions
2. Verify your Google Sheets API is enabled
3. Ensure your sheet is shared publicly (View access)
4. Check browser console for error messages

---

Happy Hiring! 🎉
