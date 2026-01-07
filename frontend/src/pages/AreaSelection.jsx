import React from 'react';
import styles from './AreaSelection.module.css';

import PageHeader from '../components/AreaSelection/PageHeader';
import AreaStatusOverview from '../components/AreaSelection/AreaStatusOverview';
import QuickComparisonStrip from '../components/AreaSelection/QuickComparisonStrip';
import FilterAndSearch from '../components/AreaSelection/FilterAndSearch';
import DataContextNote from '../components/AreaSelection/DataContextNote';
import NavigationCTA from '../components/AreaSelection/NavigationCTA';

const AreaSelection = () => {
  return (
    <div className={styles.pageContainer}>
      <PageHeader />
      <FilterAndSearch />
      <main className={styles.mainContent}>
        <AreaStatusOverview />
      </main>
      <QuickComparisonStrip />
      <NavigationCTA />
      <DataContextNote />
    </div>
  );
};

export default AreaSelection;
