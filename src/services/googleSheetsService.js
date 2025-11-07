import axios from 'axios';

class GoogleSheetsService {
  constructor() {
    // Google Sheets API configuration
    this.apiKey = import.meta.env.VITE_GOOGLE_API_KEY || '';
    this.spreadsheetId = import.meta.env.VITE_SPREADSHEET_ID || '';
    this.baseUrl = 'https://sheets.googleapis.com/v4/spreadsheets';
  }

  /**
   * Fetch data from a specific sheet range
   * @param {string} range - The A1 notation of the range to retrieve (e.g., 'Sheet1!A1:Z100')
   * @returns {Promise<Array>} - Array of rows
   */
  async fetchSheetData(range) {
    try {
      if (!this.apiKey || !this.spreadsheetId) {
        throw new Error('Missing Google Sheets configuration. Please set VITE_GOOGLE_API_KEY and VITE_SPREADSHEET_ID in your .env file');
      }

      const url = `${this.baseUrl}/${this.spreadsheetId}/values/${range}`;
      const response = await axios.get(url, {
        params: {
          key: this.apiKey,
          majorDimension: 'ROWS'
        }
      });

      return response.data.values || [];
    } catch (error) {
      console.error('Error fetching sheet data:', error);
      throw error;
    }
  }

  /**
   * Parse sheet data into structured format
   * @param {Array} data - Raw sheet data
   * @returns {Array} - Array of objects with column headers as keys
   */
  parseSheetData(data) {
    if (!data || data.length === 0) {
      return [];
    }

    const headers = data[0];
    const rows = data.slice(1);

    return rows.map(row => {
      const obj = {};
      headers.forEach((header, index) => {
        obj[header] = row[index] || '';
      });
      return obj;
    });
  }

  /**
   * Fetch and parse Talent Acquisition metrics
   * @returns {Promise<Object>} - Structured TA metrics
   */
  async fetchTAMetrics() {
    try {
      // Fetch data from multiple sheets
      const [metricsData, candidatesData, requisitionsData] = await Promise.all([
        this.fetchSheetData('Metrics!A1:Z100'),
        this.fetchSheetData('Candidates!A1:Z1000'),
        this.fetchSheetData('Requisitions!A1:Z100')
      ]);

      return {
        metrics: this.parseSheetData(metricsData),
        candidates: this.parseSheetData(candidatesData),
        requisitions: this.parseSheetData(requisitionsData),
        lastUpdated: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error fetching TA metrics:', error);
      throw error;
    }
  }

  /**
   * Calculate summary metrics from raw data
   * @param {Object} data - Raw TA data
   * @returns {Object} - Calculated metrics
   */
  calculateMetrics(data) {
    const { candidates = [], requisitions = [] } = data;

    // Calculate total candidates
    const totalCandidates = candidates.length;

    // Calculate open positions
    const openPositions = requisitions.filter(
      req => req.Status === 'Open' || req.Status === 'Active'
    ).length;

    // Calculate offers extended
    const offersExtended = candidates.filter(
      candidate => candidate.Stage === 'Offer Extended' || candidate.Stage === 'Offer'
    ).length;

    // Calculate hired candidates
    const hiredCandidates = candidates.filter(
      candidate => candidate.Status === 'Hired' || candidate.Stage === 'Hired'
    ).length;

    // Calculate average time to hire (if TimeToHire field exists)
    const candidatesWithTimeToHire = candidates.filter(c => c.TimeToHire && !isNaN(parseFloat(c.TimeToHire)));
    const avgTimeToHire = candidatesWithTimeToHire.length > 0
      ? (candidatesWithTimeToHire.reduce((sum, c) => sum + parseFloat(c.TimeToHire), 0) / candidatesWithTimeToHire.length).toFixed(1)
      : 0;

    // Calculate candidates by stage
    const candidatesByStage = this.groupBy(candidates, 'Stage');

    // Calculate candidates by source
    const candidatesBySource = this.groupBy(candidates, 'Source');

    // Calculate hiring trend (by month)
    const hiringTrend = this.calculateHiringTrend(candidates);

    // Calculate requisitions by department
    const reqsByDepartment = this.groupBy(requisitions, 'Department');

    return {
      totalCandidates,
      openPositions,
      offersExtended,
      hiredCandidates,
      avgTimeToHire,
      candidatesByStage,
      candidatesBySource,
      hiringTrend,
      reqsByDepartment
    };
  }

  /**
   * Group array of objects by a key
   */
  groupBy(array, key) {
    const grouped = {};
    array.forEach(item => {
      const value = item[key] || 'Unknown';
      grouped[value] = (grouped[value] || 0) + 1;
    });
    return grouped;
  }

  /**
   * Calculate hiring trend by month
   */
  calculateHiringTrend(candidates) {
    const hiredCandidates = candidates.filter(
      c => c.Status === 'Hired' || c.Stage === 'Hired'
    );

    const months = {};
    hiredCandidates.forEach(candidate => {
      if (candidate.HireDate || candidate.Date) {
        const date = new Date(candidate.HireDate || candidate.Date);
        if (!isNaN(date.getTime())) {
          const monthYear = `${date.getMonth() + 1}/${date.getFullYear()}`;
          months[monthYear] = (months[monthYear] || 0) + 1;
        }
      }
    });

    return Object.entries(months)
      .map(([month, count]) => ({ month, count }))
      .sort((a, b) => {
        const [aMonth, aYear] = a.month.split('/');
        const [bMonth, bYear] = b.month.split('/');
        return new Date(aYear, aMonth - 1) - new Date(bYear, bMonth - 1);
      });
  }
}

export default new GoogleSheetsService();
