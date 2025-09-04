
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { Paper, Typography } from '@mui/material';

const EmailDetails = () => {
  const { id } = useParams();
  const [email, setEmail] = useState(null);

  useEffect(() => {
    const fetchEmail = async () => {
      const res = await axios.get(`http://localhost:5000/api/emails/${id}`);
      setEmail(res.data);
    };
    fetchEmail();
  }, [id]);

  if (!email) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <Paper elevation={3} sx={{ p: 2 }}>
      <Typography variant="h5">{email.parsed.subject}</Typography>
      <Typography variant="subtitle1">From: {email.parsed.from.text}</Typography>
      <Typography variant="subtitle1">To: {email.parsed.to.text}</Typography>
      <Typography variant="body1" sx={{ mt: 2 }}>
        {email.parsed.text}
      </Typography>
      {/* TODO: Add receiving chain visualization */}
    </Paper>
  );
};

export default EmailDetails;
