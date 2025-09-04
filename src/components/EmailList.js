
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { List, ListItem, ListItemText } from '@mui/material';

const EmailList = () => {
  const [emails, setEmails] = useState([]);

  useEffect(() => {
    const fetchEmails = async () => {
      const res = await axios.get('http://localhost:5000/api/emails');
      setEmails(res.data);
    };
    fetchEmails();
  }, []);

  return (
    <List>
      {emails.map((email) => (
        <ListItem key={email._id} component={Link} to={`/email/${email._id}`}>
          <ListItemText primary={email.parsed.subject} secondary={email.parsed.from.text} />
        </ListItem>
      ))}
    </List>
  );
};

export default EmailList;
