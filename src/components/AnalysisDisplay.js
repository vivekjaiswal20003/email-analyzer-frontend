import React from 'react';
import { Card, CardContent, Typography, Box, Chip, Link } from '@mui/material';
import HopTimeline from './HopTimeline';

const AnalysisDisplay = ({ analysis }) => {
  if (!analysis) {
    return null;
  }

  const getAuthResult = (key) => {
    const results = analysis.authenticationResults;
    if (!results || !results[key]) return { status: 'not available', details: '' };
    const result = Array.isArray(results[key]) ? results[key][0] : results[key];
    return { status: result.result, details: result.reason || '' };
  };

  const spf = getAuthResult('spf');
  const dkim = getAuthResult('dkim');
  const dmarc = getAuthResult('dmarc');

  const receivedHops = [...analysis.headerLines.filter(h => h.key === 'received')].reverse();
  const initialDate = new Date(analysis.date);

  let lastDate = initialDate;
  const hopsWithDelay = receivedHops.map(hop => {
    const dateMatch = hop.line.match(/;\s*(.*)/);
    let currentDate = lastDate;
    if (dateMatch && dateMatch[1]) {
        currentDate = new Date(dateMatch[1]);
    }

    const delay = (currentDate.getTime() - lastDate.getTime()) / 1000;
    lastDate = currentDate;

    const fromMatch = hop.line.match(/from\s(.*?)(?:\s|\()/);
    const byMatch = hop.line.match(/by\s(.*?)(?:\s|\()/);
    const withMatch = hop.line.match(/with\s(.*?)(?:\s|;|$)/);

    return {
      delay: delay.toFixed(2),
      from: fromMatch ? fromMatch[1] : 'N/A',
      to: byMatch ? byMatch[1] : 'N/A',
      protocol: withMatch ? withMatch[1] : 'N/A',
      time: currentDate.toLocaleString(),
    };
  });

  const totalDeliveryTime = (new Date(lastDate).getTime() - initialDate.getTime()) / 1000;

  return (
    <Box sx={{ mt: 4 }}>
      <Card variant="outlined">
        <CardContent>
          <Typography variant="h5" component="h2" gutterBottom>
            Analysis Results
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            <strong>Message-ID:</strong> {analysis.messageId}
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            <strong>Created at:</strong> {initialDate.toLocaleString()} (Delivered after {totalDeliveryTime.toFixed(2)} sec)
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            <strong>From:</strong> {analysis.from.text}
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            <strong>To:</strong> {analysis.to.text}
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            <strong>Subject:</strong> {analysis.subject}
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            <strong>ESP Type:</strong> {analysis.espType}
          </Typography>

          <Box sx={{ mt: 2 }}>
            <Chip label={`SPF: ${spf.status}`} color={spf.status === 'pass' ? 'success' : 'error'} />
            <Link href="#" sx={{ ml: 1 }}>Learn more</Link>
          </Box>
          <Box sx={{ mt: 1 }}>
            <Chip label={`DKIM: ${dkim.status}`} color={dkim.status === 'pass' ? 'success' : 'error'} />
            <Link href="#" sx={{ ml: 1 }}>Learn more</Link>
          </Box>
          <Box sx={{ mt: 1 }}>
            <Chip label={`DMARC: ${dmarc.status}`} color={dmarc.status === 'pass' ? 'success' : 'error'} />
            <Link href="#" sx={{ ml: 1 }}>Learn more</Link>
          </Box>
        </CardContent>
      </Card>

      <Typography variant="h6" component="h3" sx={{ mt: 4, mb: 2 }}>
        Delivery Path (Hops)
      </Typography>
      <HopTimeline hops={hopsWithDelay} />
    </Box>
  );
};

export default AnalysisDisplay;
