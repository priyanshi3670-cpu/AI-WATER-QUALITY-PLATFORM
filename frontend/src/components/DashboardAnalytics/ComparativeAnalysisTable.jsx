import React, { useState, useMemo } from 'react';
import styles from './ComparativeAnalysisTable.module.css';

import { comparativeData as dummyData } from '../../data/dummyData';

const useSortableData = (items, config = null) => {
    const [sortConfig, setSortConfig] = useState(config);

    const sortedItems = useMemo(() => {
        let sortableItems = [...items];
        if (sortConfig !== null) {
            sortableItems.sort((a, b) => {
                if (a[sortConfig.key] < b[sortConfig.key]) {
                    return sortConfig.direction === 'ascending' ? -1 : 1;
                }
                if (a[sortConfig.key] > b[sortConfig.key]) {
                    return sortConfig.direction === 'ascending' ? 1 : -1;
                }
                return 0;
            });
        }
        return sortableItems;
    }, [items, sortConfig]);

    const requestSort = key => {
        let direction = 'ascending';
        if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    }

    return { items: sortedItems, requestSort, sortConfig };
};

const ComparativeAnalysisTable = () => {
    const { items, requestSort, sortConfig } = useSortableData(dummyData);
    
    const getClassNameFor = (name) => {
        if (!sortConfig) {
            return;
        }
        return sortConfig.key === name ? sortConfig.direction : undefined;
    };

    const getRiskClass = (risk) => {
        if (risk === 'Low') return styles.lowRisk;
        if (risk === 'Medium') return styles.mediumRisk;
        if (risk === 'High') return styles.highRisk;
        return '';
    }

  return (
    <div className={styles.tableContainer}>
        <h2 className={styles.title}>Comparative Analysis Across Areas</h2>
        <table className={styles.table}>
            <thead>
                <tr>
                    <th onClick={() => requestSort('area')} className={getClassNameFor('area')}>
                        Area
                    </th>
                    <th onClick={() => requestSort('avgPh')} className={getClassNameFor('avgPh')}>
                        Avg pH
                    </th>
                    <th onClick={() => requestSort('avgTds')} className={getClassNameFor('avgTds')}>
                        Avg TDS (mg/L)
                    </th>
                    <th onClick={() => requestSort('avgTurbidity')} className={getClassNameFor('avgTurbidity')}>
                        Avg Turbidity (NTU)
                    </th>
                    <th onClick={() => requestSort('consistency')} className={getClassNameFor('consistency')}>
                        Consistency (%)
                    </th>
                    <th onClick={() => requestSort('risk')} className={getClassNameFor('risk')}>
                        Risk Level
                    </th>
                </tr>
            </thead>
            <tbody>
                {items.map((item) => (
                    <tr key={item.area}>
                        <td>{item.area}</td>
                        <td>{item.avgPh.toFixed(1)}</td>
                        <td>{item.avgTds}</td>
                        <td>{item.avgTurbidity.toFixed(1)}</td>
                        <td>{item.consistency}%</td>
                        <td>
                            <span className={`${styles.riskBadge} ${getRiskClass(item.risk)}`}>
                                {item.risk}
                            </span>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
  );
};

export default ComparativeAnalysisTable;
