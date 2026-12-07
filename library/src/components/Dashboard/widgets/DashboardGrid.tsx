import { styled } from '@mui/material';

const border = '1px solid var(--color-border)';

const DashboardGrid = styled('section')({
  containerType: 'inline-size',
  display: 'grid',
  gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
  alignContent: 'start',
  gap: 'var(--spacing-md)',

  '& > .widget': {
    display: 'flex',
    flexDirection: 'column',
    minWidth: 0,
    padding: 0,
    boxShadow: '0 1px 3px rgba(16, 24, 40, 0.05)',
    gridColumn: '1 / -1',
  },
  '@container (min-width: 560px)': {
    '& > .kpi': {
      gridColumn: 'span 6',
    },
  },
  '@container (min-width: 1100px)': {
    '& > .widget': {
      gridColumn: 'span var(--span)',
    },
  },
  '& > .footnote': {
    gridColumn: '1 / -1',
    textAlign: 'right',
    fontSize: '13px',
  },

  '& .link': {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 'var(--spacing-xs)',
    fontSize: '14px',
    fontWeight: 600,
    textDecoration: 'none',
    color: 'var(--color-primary)',
    whiteSpace: 'nowrap',
  },

  '& .kpi': {
    padding: 'var(--spacing-md) var(--spacing-md) 0',

    '& .top': {
      display: 'flex',
      justifyContent: 'space-between',
      gap: 'var(--spacing-md)',
      flexGrow: 1,
    },
    '& .top:last-child': {
      paddingBottom: 'var(--spacing-md)',
    },
    '& .label': {
      fontSize: '12px',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      color: 'var(--color-text)',
    },
    '& .number': {
      fontSize: '30px',
      fontWeight: 700,
      lineHeight: 1.3,
    },
    '& .detail': {
      fontSize: '13px',
      color: 'var(--color-text)',
    },
    '& .badge': {
      width: 40,
      height: 40,
      flexShrink: 0,
      borderRadius: '8px',
      backgroundColor: 'var(--color-primary)',
      color: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    '& .footer': {
      display: 'flex',
      justifyContent: 'flex-end',
      marginTop: 'var(--spacing-sm)',
      paddingBlock: 'var(--spacing-sm)',
      borderTop: border,
    },
  },

  '& .panel': {
    '& > .header': {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 'var(--spacing-sm)',
      padding: 'var(--spacing-md)',
    },
    '& > .header .title': {
      fontFamily: 'var(--font-title)',
      fontSize: '16px',
      fontWeight: 600,
    },
    '& .empty': {
      padding: 'var(--spacing-md)',
      fontSize: '14px',
      color: 'var(--color-text)',
    },
    '& th, & td': {
      paddingInline: 'var(--spacing-md)',
      paddingBlock: '10px',
    },
    '& thead th': {
      fontSize: '13px',
      color: 'var(--color-text)',
    },
    '& tbody tr:last-child > *': {
      border: 0,
    },
  },

  '& .dot': {
    width: 8,
    height: 8,
    flexShrink: 0,
    borderRadius: '50%',
  },

  '& .items, & .rows': {
    listStyle: 'none',
    margin: 0,
    padding: 0,
  },
  '& .rows': {
    display: 'flex',
    flexDirection: 'column',
    flexGrow: 1,
  },
  '& .item, & .row': {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--spacing-sm)',
    padding: 'var(--spacing-sm) var(--spacing-md)',
    fontSize: '14px',

    '& + .item, & + .row': {
      borderTop: border,
    },
    '& .text': {
      flexGrow: 1,
      minWidth: 0,
      overflowWrap: 'anywhere',
    },
    '& .name, & .value': {
      fontWeight: 600,
    },
    '& .detail': {
      fontSize: '12px',
      color: 'var(--color-text)',
    },
    '& a': {
      color: 'inherit',
      textDecoration: 'none',
    },
  },
  '& .row': {
    flexGrow: 1,
    justifyContent: 'space-between',
    minHeight: 40,

    '& .label': {
      color: 'var(--color-text)',
    },
    '& .value': {
      margin: 0,
      textAlign: 'right',
      overflowWrap: 'anywhere',
    },
  },

  '& .bars': {
    display: 'flex',
    gap: 'var(--spacing-sm)',
    flexGrow: 1,
    minHeight: 180,
    padding: 'var(--spacing-md)',

    '& .column': {
      flex: 1,
      minWidth: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 'var(--spacing-xs)',
      fontSize: '12px',
      color: 'var(--color-text)',
    },
    '& .track': {
      flexGrow: 1,
      display: 'flex',
      alignItems: 'flex-end',
      paddingTop: 20,
    },
    '& .bar': {
      position: 'relative',
      width: 14,
      borderRadius: 4,
      backgroundColor: 'var(--color-primary)',
    },
    '& .bar .value': {
      position: 'absolute',
      bottom: '100%',
      left: '50%',
      transform: 'translateX(-50%)',
      paddingBottom: 'var(--spacing-xs)',
    },
  },

  '& .donut': {
    position: 'relative',
    display: 'grid',
    placeItems: 'center',
    flexGrow: 1,
    padding: 'var(--spacing-md)',

    '& circle': {
      strokeWidth: 14,
    },
    '& .center': {
      position: 'absolute',
      textAlign: 'center',
    },
    '& .total': {
      fontSize: '24px',
      fontWeight: 700,
    },
    '& .caption': {
      fontSize: '13px',
      color: 'var(--color-text)',
    },
  },
});

export default DashboardGrid;
