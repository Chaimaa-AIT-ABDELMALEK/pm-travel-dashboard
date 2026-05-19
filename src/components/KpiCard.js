import React from 'react';

function KpiCard({ label, value, sub, color }) {
    return (
        <div style={styles.card}>
            <div style={styles.label}>{label}</div>
            <div style={{ ...styles.value, color: color || '#333' }}>{value}</div>
            {sub && <div style={styles.sub}>{sub}</div>}
        </div>
    );
}

const styles = {
    card: {
        background: '#f8f8f8',
        borderRadius: '8px',
        padding: '1.2rem',
        flex: 1,
        minWidth: '150px'
    },
    label: {
        fontSize: '12px',
        color: '#888',
        marginBottom: '8px',
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
    },
    value: {
        fontSize: '28px',
        fontWeight: '600',
        lineHeight: 1
    },
    sub: {
        fontSize: '12px',
        color: '#1D9E75',
        marginTop: '6px'
    }
};

export default KpiCard;