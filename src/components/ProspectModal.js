import React from 'react';

function ProspectModal({ prospect, onClose, onUpdateStatut }) {
    if (!prospect) return null;

    const statutColors = {
        'nouveau': { bg: '#FAEEDA', color: '#633806' },
        'contacté': { bg: '#E6F1FB', color: '#0C447C' },
        'partenaire': { bg: '#E1F5EE', color: '#085041' },
        'rejeté': { bg: '#FCEBEB', color: '#501313' }
    };

    const couleur = statutColors[prospect.statut] || statutColors['nouveau'];

    return (
        <div style={styles.overlay} onClick={onClose}>
            <div style={styles.modal} onClick={e => e.stopPropagation()}>

                {/* Header */}
                <div style={styles.header}>
                    <div>
                        <h2 style={styles.nom}>{prospect.nom}</h2>
                        <span style={{ ...styles.badge, background: couleur.bg, color: couleur.color }}>
                            {prospect.statut}
                        </span>
                    </div>
                    <button style={styles.closeBtn} onClick={onClose}>✕</button>
                </div>

                {/* Infos */}
                <div style={styles.grid}>
                    <div style={styles.infoItem}>
                        <span style={styles.infoLabel}>Email</span>
                        <span style={styles.infoValue}>{prospect.email}</span>
                    </div>
                    <div style={styles.infoItem}>
                        <span style={styles.infoLabel}>Téléphone</span>
                        <span style={styles.infoValue}>{prospect.telephone || '—'}</span>
                    </div>
                    <div style={styles.infoItem}>
                        <span style={styles.infoLabel}>Secteur</span>
                        <span style={styles.infoValue}>{prospect.secteur}</span>
                    </div>
                    <div style={styles.infoItem}>
                        <span style={styles.infoLabel}>Ville</span>
                        <span style={styles.infoValue}>{prospect.ville}</span>
                    </div>
                    <div style={styles.infoItem}>
                        <span style={styles.infoLabel}>Source</span>
                        <span style={styles.infoValue}>{prospect.source}</span>
                    </div>
                    <div style={styles.infoItem}>
                        <span style={styles.infoLabel}>Score</span>
                        <span style={{ ...styles.infoValue, color: '#1D9E75', fontWeight: 'bold' }}>
                            {prospect.score}/100
                        </span>
                    </div>
                    <div style={styles.infoItem}>
                        <span style={styles.infoLabel}>Email Valide</span>
                        <span style={styles.infoValue}>
                            {prospect.email_valide ? '✅ Vérifié' : '❌ Non vérifié'}
                        </span>
                    </div>
                    <div style={styles.infoItem}>
                        <span style={styles.infoLabel}>Date collecte</span>
                        <span style={styles.infoValue}>
                            {new Date(prospect.date_collecte).toLocaleDateString('fr-FR')}
                        </span>
                    </div>
                </div>

                {/* Changer statut */}
                <div style={styles.section}>
                    <p style={styles.sectionTitle}>Changer le statut</p>
                    <div style={styles.statutBtns}>
                        {['nouveau', 'contacté', 'partenaire', 'rejeté'].map(s => (
                            <button
                                key={s}
                                style={{
                                    ...styles.statutBtn,
                                    background: prospect.statut === s ? '#1D9E75' : '#f0f0f0',
                                    color: prospect.statut === s ? '#fff' : '#333'
                                }}
                                onClick={() => onUpdateStatut(prospect.id, s)}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}

const styles = {
    overlay: {
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        background: 'rgba(0,0,0,0.5)', zIndex: 1000,
        display: 'flex', alignItems: 'center', justifyContent: 'center'
    },
    modal: {
        background: '#fff', borderRadius: '12px',
        padding: '2rem', width: '560px', maxWidth: '90vw',
        maxHeight: '80vh', overflowY: 'auto'
    },
    header: {
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'flex-start', marginBottom: '1.5rem'
    },
    nom: { margin: '0 0 8px', fontSize: '20px', fontWeight: '600' },
    badge: {
        fontSize: '12px', padding: '3px 12px',
        borderRadius: '20px', fontWeight: '500'
    },
    closeBtn: {
        background: 'none', border: 'none', fontSize: '18px',
        cursor: 'pointer', color: '#888', padding: '4px'
    },
    grid: {
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: '12px', marginBottom: '1.5rem'
    },
    infoItem: {
        display: 'flex', flexDirection: 'column', gap: '3px'
    },
    infoLabel: { fontSize: '11px', color: '#888', textTransform: 'uppercase' },
    infoValue: { fontSize: '14px', color: '#333' },
    section: { borderTop: '1px solid #eee', paddingTop: '1rem' },
    sectionTitle: { fontSize: '13px', color: '#888', marginBottom: '8px' },
    statutBtns: { display: 'flex', gap: '8px', flexWrap: 'wrap' },
    statutBtn: {
        padding: '6px 16px', border: 'none', borderRadius: '6px',
        cursor: 'pointer', fontSize: '13px', transition: 'all 0.2s'
    }
};

export default ProspectModal;