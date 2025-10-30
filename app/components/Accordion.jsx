'use client';
import MuiAccordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import BoltIcon from '@mui/icons-material/Bolt';



export function Accordion({ title, children, defaultExpanded = false, icon }) {
  const IconComponent = icon || BoltIcon;

  return (
    <MuiAccordion
      defaultExpanded={defaultExpanded}
      sx={{
        backgroundColor: 'transparent',
        borderBottom: '1px solid gray',
        color: 'gray',
        '&:before': {
          display: 'none', // Remove default MUI divider
        },
      }}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon sx={{ color: 'gray' }} />}
        sx={{
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
          },
        }}
      >
        <div className="flex items-center">
          <IconComponent fontSize="small" className="mr-2" />
          {title}
        </div>
      </AccordionSummary>
      <AccordionDetails>
        {children}
      </AccordionDetails>
    </MuiAccordion>
  );
}
export function AccordionSleek({ title, children, defaultExpanded = false }) {
  return (
    <MuiAccordion
      defaultExpanded={defaultExpanded}
      sx={{
        backgroundColor: 'black',
        border: '1px solid white',
        color: 'white',
        '&:before': {
          display: 'none', // Remove default MUI divider
        },
      }}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon sx={{ color: 'white' }} />}
        sx={{
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
          },
        }}
      >
        <div>{title}</div>
      </AccordionSummary>
      <AccordionDetails>
        {children}
      </AccordionDetails>
    </MuiAccordion>
  );
}
