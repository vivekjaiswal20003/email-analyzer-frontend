import React, { useState } from 'react';
import axios from 'axios';
import {
  Container,
  Typography,
  AppBar,
  Toolbar,
  TextField,
  Button,
  Box,
  CssBaseline,
  CircularProgress,
  Alert
} from '@mui/material';
import AnalysisDisplay from './components/AnalysisDisplay';

// Define the API base URL using an environment variable
const API_BASE_URL = process.env.REACT_APP_API_URL || 'your backend url ';

function App() {
  const [header, setHeader] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [validationError, setValidationError] = useState('');

  const validateHeader = (input) => {
    if (!input.trim()) {
      return 'Please enter an email header.';
    }
    const commonHeaders = ['Received:', 'From:', 'To:', 'Subject:', 'Date:'];
    const hasCommonHeaders = commonHeaders.some(h => input.includes(h));
    if (!hasCommonHeaders) {
      return 'Please enter a valid email header format (e.g., include "Received:", "From:", "Subject:", etc.).';
    }
    return '';
  };

  const handleAnalyze = async () => {
    setLoading(true);
    setError('');
    setAnalysis(null);
    setValidationError('');

    const validationMessage = validateHeader(header);
    if (validationMessage) {
      setValidationError(validationMessage);
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post(`${API_BASE_URL}/emails/analyze`, { header });
      setAnalysis(res.data);
    } catch (err) {
      setError('Failed to analyze header. Please check the console for more details.');
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div">
            Email Header Analyzer
          </Typography>
        </Toolbar>
      </AppBar>
      <Container maxWidth="md">
        <Box sx={{ my: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom>
            Analyze Email Headers
          </Typography>
          <Typography paragraph>
            Paste the full email header into the text box below and click "Analyze" to see a detailed breakdown.
          </Typography>
          <TextField
            label="Email Header"
            multiline
            rows={15}
            fullWidth
            variant="outlined"
            value={header}
            onChange={(e) => {
              setHeader(e.target.value);
              setValidationError('');
            }}
            sx={{ my: 2 }}
            error={!!validationError}
            helperText={validationError}
          />
          <Button
            variant="contained"
            size="large"
            onClick={handleAnalyze}
            disabled={!header.trim() || loading}
          >
            {loading ? <CircularProgress size={24} /> : 'Analyze'}
          </Button>

          {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}

          {analysis && <AnalysisDisplay analysis={analysis} />}
        </Box>
      </Container>
    </>
  );
}

export default App;