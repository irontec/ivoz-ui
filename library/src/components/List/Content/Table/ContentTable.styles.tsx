import CheckBoxIcon from '@mui/icons-material/CheckBox';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import DeleteIcon from '@mui/icons-material/Delete';
import { Table, TableCell, TableCellProps, styled } from '@mui/material';
import { forwardRef } from 'react';
import { LightButton } from '../../../../components/shared/Button/Button.styles';
import HistoryTrackerLink, {
  HistoryTrackerLinkProps,
} from '../../../../components/shared/HistoryTrackerLink';
import ContentTable from './ContentTable';

const linkSharedStyles = {
  cursor: 'pointer',
};

export const StyledContentTable = styled(ContentTable)(() => {
  return {
    width: '100%',

    '& thead th': {
      backgroundColor:
        'color-mix(in srgb, var(--color-button) 50%, var(--color-background))',
      color: 'var(--color-text)',
      fontWeight: 700,
      fontSize: '0.8125rem',
      whiteSpace: 'nowrap',
      height: '44px',
      '& .Mui-active': {
        color: 'var(--color-title)',
      },
    },
    '& thead th:first-of-type': {
      borderRadius: '6px 0 0 6px',
    },
    '& thead th:last-of-type': {
      borderRadius: '0 6px 6px 0',
    },
    '& tbody': {
      '& tr': {
        borderTop: '1px solid var(--color-border)',
      },
      '& tr:first-of-type': {
        borderTop: 0,
      },
      '& tr:hover': {
        backgroundColor: 'var(--color-background)',
      },
      '& td': {
        fontSize: '0.875rem',
        height: '48px',
      },
    },
    '& .MuiTableCell-root': {
      border: 0,
      padding: '4px 16px',
    },
    '& .MuiTableCell-root:has(> .MuiCheckbox-root)': {
      width: '1%',
      padding: '0 4px 0 8px',
    },
    '& .MuiCheckbox-root .MuiSvgIcon-root': {
      fontSize: '1.25rem',
    },
    '& .actions-cell': {
      display: 'flex',
      gap: 'var(--spacing-xs)',
      alignItems: 'center',
      justifyContent: 'flex-end',
      '& .MuiButton-root': {
        width: '32px',
        height: '32px',
        minWidth: '32px',
        padding: 0,
      },
      '& .MuiButton-root:not(:hover)': {
        background: 'transparent',
      },
      '& .MuiButton-root svg': {
        fontSize: '1.125rem',
      },
    },
  };
});

const TableRowLinkButton = forwardRef<any, any>((props, ref) => {
  const { children, className, to, disabled, ...rest } = props;

  if (disabled) {
    return <LightButton disabled={disabled}>{children}</LightButton>;
  }

  return (
    <HistoryTrackerLink {...rest} to={to} className={className} ref={ref}>
      <LightButton>{children}</LightButton>
    </HistoryTrackerLink>
  );
});
TableRowLinkButton.displayName = 'TableRowLinkButton';

export const StyledTableRowCta = styled(TableRowLinkButton)(() => {
  return {
    ...linkSharedStyles,
    textDecoration: 'none',
  };
});

export const StyledTableRowCustomCta = LightButton;

export const StyledTableRowEntityCta = styled(TableRowLinkButton)(() => {
  return {
    ...linkSharedStyles,
    textDecoration: 'none',
  };
});

export const StyledTableRowChildEntityLink = styled(
  (props: HistoryTrackerLinkProps) => {
    const { children, className, to, ...rest } = props;

    return (
      <HistoryTrackerLink {...rest} to={to} className={className}>
        {children}
      </HistoryTrackerLink>
    );
  }
)(() => {
  return {
    ...linkSharedStyles,
    textDecoration: 'none',
    color: 'inherit',
    width: '100%',
  };
});

export const StyledTableRowFkLink = styled((props: HistoryTrackerLinkProps) => {
  const { children, className, to } = props;
  return (
    <HistoryTrackerLink to={to} className={`link ${className}`}>
      {children}
    </HistoryTrackerLink>
  );
})(() => {
  return linkSharedStyles;
});

const _DeleteIcon = forwardRef<any, any>((props, ref) => {
  const { className, onClick, ...rest } = props;
  return (
    <DeleteIcon {...rest} className={className} onClick={onClick} ref={ref} />
  );
});
_DeleteIcon.displayName = '_DeleteIcon';

export const StyledDeleteIcon = styled(_DeleteIcon)(() => {
  return linkSharedStyles;
});

export const StyledCheckBoxIcon = styled(CheckBoxIcon)(() => {
  return {
    color: '#aaa',
    verticalAlign: 'bottom',
    fontSize: '1.3em',
  };
});

export const StyledCheckBoxOutlineBlankIcon = styled(CheckBoxOutlineBlankIcon)(
  () => {
    return {
      color: '#aaa',
      fontSize: '1.3em',
    };
  }
);

interface TableCellPropsWithKey extends TableCellProps {
  key: string | number;
}

export const StyledTable = styled(Table)(() => {
  return {
    tableLayout: 'auto',
  };
});

export const StyledTableCell = styled((props: TableCellPropsWithKey) => {
  const { children, className, key, ...rest } = props;
  return (
    <TableCell key={key} className={className} {...rest}>
      {children}
    </TableCell>
  );
})(() => {
  return {
    overflowWrap: 'break-word',
  };
});

export const StyledActionsTableCell = styled((props: TableCellPropsWithKey) => {
  const { children, className, key } = props;
  return (
    <TableCell key={key} className={className}>
      {children}
    </TableCell>
  );
})(() => {
  return {
    textAlign: 'right',
    paddingRight: '8px',
  };
});
