import React from 'react';
import { 
  Paper, 
  Typography, 
  Chip, 
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PendingIcon from '@mui/icons-material/AccessTime';
import PersonIcon from '@mui/icons-material/Person';
import SchoolIcon from '@mui/icons-material/School';
import PhoneIcon from '@mui/icons-material/Phone';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import LocationOnIcon from '@mui/icons-material/LocationOn';

interface SummaryCardProps {
  studentName: string;
  classApplying: string;
  phoneVerified: boolean;
  academicSession: string;
  branch: string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ 
  studentName, 
  classApplying, 
  phoneVerified, 
  academicSession,
  branch
}) => {
  return (
    <Paper 
      style={{ 
        padding: '24px', 
        position: 'sticky', 
        top: '88px',
        maxHeight: 'calc(100vh - 120px)',
        overflowY: 'auto',
        borderRadius: '20px',
        boxShadow: '0 6px 20px rgba(15,23,42,0.06)',
        background: 'linear-gradient(135deg, #BBDEFB, #E3F2FD)'
      }}
    >
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        marginBottom: '16px' 
      }}>
        <div style={{ 
          width: '40px', 
          height: '40px', 
          borderRadius: '50%', 
          background: 'linear-gradient(135deg, #6EA8FE33, #F7B2D933)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: '12px'
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#6EA8FE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <Typography variant="h6" style={{ fontWeight: 600 }}>
          Application Summary
        </Typography>
      </div>
      
      <Divider style={{ margin: '16px 0' }} />
      
      <List disablePadding>
        <ListItem style={{ padding: '8px 0' }}>
          <ListItemIcon>
            <PersonIcon color="primary" />
          </ListItemIcon>
          <ListItemText 
            primary="Student Name" 
            secondary={studentName || "Not provided"} 
            primaryTypographyProps={{ style: { fontWeight: 600 } }}
          />
        </ListItem>
        
        <ListItem style={{ padding: '8px 0' }}>
          <ListItemIcon>
            <SchoolIcon color="primary" />
          </ListItemIcon>
          <ListItemText 
            primary="Class Applying" 
            secondary={classApplying || "Not selected"} 
            primaryTypographyProps={{ style: { fontWeight: 600 } }}
          />
        </ListItem>
        
        <ListItem style={{ padding: '8px 0' }}>
          <ListItemIcon>
            <PhoneIcon color="primary" />
          </ListItemIcon>
          <ListItemText 
            primary="Phone Verification" 
            primaryTypographyProps={{ style: { fontWeight: 600 } }}
          />
          <Chip 
            label={phoneVerified ? "Verified ✅" : "Pending ⏳"} 
            color={phoneVerified ? "primary" : "default"}
            variant={phoneVerified ? "filled" : "outlined"}
            icon={phoneVerified ? <CheckCircleIcon /> : <PendingIcon />}
            style={{ 
              height: '24px',
              backgroundColor: phoneVerified ? '#9BE7C4' : '#FFD79A',
              color: phoneVerified ? '#0F172A' : '#0F172A'
            }}
          />
        </ListItem>
        
        <ListItem style={{ padding: '8px 0' }}>
          <ListItemIcon>
            <CalendarTodayIcon color="primary" />
          </ListItemIcon>
          <ListItemText 
            primary="Academic Session" 
            secondary={academicSession || "Not selected"} 
            primaryTypographyProps={{ style: { fontWeight: 600 } }}
          />
        </ListItem>
        
        <ListItem style={{ padding: '8px 0' }}>
          <ListItemIcon>
            <LocationOnIcon color="primary" />
          </ListItemIcon>
          <ListItemText 
            primary="Branch" 
            secondary={branch || "Not selected"} 
            primaryTypographyProps={{ style: { fontWeight: 600 } }}
          />
        </ListItem>
      </List>
      
      <Divider style={{ margin: '16px 0' }} />
      
      <Typography variant="body2" color="textSecondary" style={{ fontStyle: 'italic' }}>
        This summary updates as you fill out the form. 
        All fields marked with * are required to submit.
      </Typography>
    </Paper>
  );
};

export default SummaryCard;