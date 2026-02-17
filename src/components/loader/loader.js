import React, { useContext } from 'react';
import { ThemeContext } from '../../contexts/theme-context';
import styles from '../../styles/loader.module.css';

function Loader() {
    const { theme } = useContext(ThemeContext);

    return (
        <div className={styles.loaderContainer} style={{ backgroundColor: theme.secondary }}>
            <div className={styles.loader}>
                <div className={styles.loaderSpinner} style={{ borderTopColor: theme.primary }}></div>
            </div>
        </div>
    )
}

export default Loader
