import { Fragment } from 'react';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Skeleton from '@mui/material/Skeleton';

interface TableSkeletonProps {
    rows: number;
    columns: number;
}

export function TableSkeleton({ rows, columns }: TableSkeletonProps) {
    return (
        <Fragment>
            {Array.from({ length: rows }, (_, rowIndex) => (
                <TableRow key={rowIndex}>
                    {Array.from({ length: columns }, (_, columnIndex) => (
                        <TableCell key={columnIndex}>
                            <Skeleton variant="text" width={columnIndex === columns - 1 ? 60 : '70%'} />
                        </TableCell>
                    ))}
                </TableRow>
            ))}
        </Fragment>
    );
}
