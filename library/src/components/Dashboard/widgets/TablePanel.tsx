import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { ReactNode } from 'react';
import _ from '../../../services/translations/translate';
import { PanelProps } from './Panel';
import { StyledTablePanel } from './TablePanel.styles';

export interface TablePanelProps extends Omit<PanelProps, 'children'> {
  columns: ReactNode[];
  rows: ReactNode[][];
  emptyMessage?: ReactNode;
}

export default function TablePanel(props: TablePanelProps): JSX.Element {
  const {
    columns,
    rows,
    emptyMessage = _('No results found'),
    ...panelProps
  } = props;

  return (
    <StyledTablePanel {...panelProps}>
      <TableContainer>
        <Table size='small'>
          <TableHead>
            <TableRow>
              {columns.map((column, index) => (
                <TableCell key={index}>{column}</TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((cells, rowIndex) => (
              <TableRow key={rowIndex}>
                {cells.map((cell, index) => (
                  <TableCell key={index}>{cell}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      {!rows.length && <div className='empty'>{emptyMessage}</div>}
    </StyledTablePanel>
  );
}
