import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import KpiCard from '../components/KpiCard';
import ProspectModal from '../components/ProspectModal';
import { getProspects, getKpisProspects, updateStatutProspect, lancerScraper } from '../api/api';

const COLORS = ['#1D9E75', '#378ADD', '#7F77DD', '#E24B4A', '#BA7517'];

function Prospection() {
    const [prospects, setProspects] = useState([]);
    const [kpis, setKpis] = useState({});
    const [loading, setLoading] = useState(true);
    const [selectedProspect, setSelectedProspect] = useState(null);
    const [filtreStatut, setFiltreStatut] = useState('tous');
    const [filtreVille, setFiltreVille] = useState('toutes');
    const [filtreSecteur, setFiltreSecteur] = useState('tous');
    const [filtreScore, setFiltreScore] = useState(0);
    const [recherche, setRecherche] = useState('');
    const [scraperLoading, setScraperLoading] = useState(false);

    useEffect(() => {
        chargerDonnees();
    }, []);

    const chargerDonnees = async () => {
        try {
            setLoading(true);
            const [resProspects, resKpis] = await Promise.all([
                getProspects(),
                getKpisProspects()
            ]);
            setProspects(resProspects.data);
            setKpis(resKpis.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleLancerScraper = async () => {
        setScraperLoading(true);
        try {
            await lancerScraper();
            alert('✅ Scraper lancé — les nouveaux prospects apparaîtront dans quelques minutes');
        } catch (err) {
            alert('❌ Erreur lors du lancement du scraper');
        } finally {
            setScraperLoading(false);
        }
    };

    const handleUpdateStatut = async (id, statut) => {
        try {
            await updateStatutProspect(id, statut);
            setProspects(prev => prev.map(p =>
                p.id === id ? { ...p, statut } : p
            ));
            if (selectedProspect?.id === id) {
                setSelectedProspect(prev => ({ ...prev, statut }));
            }
        } catch (err) {
            console.error(err);
        }
    };

    // Filtres
    const villes = ['toutes', ...new Set(prospects.map(p => p.ville))];
    const secteurs = ['tous', ...new Set(prospects.map(p => p.secteur))];

    const prospectsFiltres = prospects.filter(p => {
        if (filtreStatut !== 'tous' && p.statut !== filtreStatut) return false;
        if (filtreVille !== 'toutes' && p.ville !== filtreVille) return false;
        if (filtreSecteur !== 'tous' && p.secteur !== filtreSecteur) return false;
        if (p.score < filtreScore) return false;
        if (recherche && !p.nom.toLowerCase().includes(recherche.toLowerCase()) &&
            !p.email.toLowerCase().includes(recherche.toLowerCase())) return false;
        return true;
    });

    // Données graphiques
    const dataVilles = Object.entries(
        prospects.reduce((acc, p) => {
            acc[p.ville] = (acc[p.ville] || 0) + 1;
            return acc;
        }, {})
    ).map(([ville, count]) => ({ ville: ville.substring(0, 10), count }))
     .sort((a, b) => b.count - a.count)
     .slice(0, 8);

    const dataStatuts = [
        { name: 'Nouveau', value: prospects.filter(p => p.statut === 'nouveau').length },
        { name: 'Contacté', value: prospects.filter(p => p.statut === 'contacté').length },
        { name: 'Partenaire', value: prospects.filter(p => p.statut === 'partenaire').length },
        { name: 'Rejeté', value: prospects.filter(p => p.statut === 'rejeté').length }
    ].filter(d => d.value > 0);

    const dataScores = [
        { range: '90-100', count: prospects.filter(p => p.score >= 90).length },
        { range: '70-89', count: prospects.filter(p => p.score >= 70 && p.score < 90).length },
        { range: '50-69', count: prospects.filter(p => p.score >= 50 && p.score < 70).length },
        { range: '0-49', count: prospects.filter(p => p.score < 50).length }
    ];

    const statutColors = {
        'nouveau': { bg: '#FAEEDA', color: '#633806' },
        'contacté': { bg: '#E6F1FB', color: '#0C447C' },
        'partenaire': { bg: '#E1F5EE', color: '#085041' },
        'rejeté': { bg: '#FCEBEB', color: '#501313' }
    };

    if (loading) return (
        <div style={styles.loading}>
            <div style={styles.loadingText}>Chargement des prospects...</div>
        </div>
    );

    return (
        <div style={styles.container}>

            {/* TITRE */}
            <div style={styles.titleRow}>
                <div>
                    <h1 style={styles.title}>Prospection B2B</h1>
                    <p style={styles.subtitle}>
                        Gestion des prospects collectés par le scraper Google Maps
                    </p>
                </div>
                <div style={styles.actions}>
                    <button style={styles.btnRefresh} onClick={chargerDonnees}>
                        🔄 Rafraîchir
                    </button>
                    <button
                        style={{ ...styles.btnScraper, opacity: scraperLoading ? 0.7 : 1 }}
                        onClick={handleLancerScraper}
                        disabled={scraperLoading}
                    >
                        {scraperLoading ? '⏳ Lancement...' : '🚀 Lancer le Scraper'}
                    </button>
                </div>
            </div>

            {/* KPIs */}
            <div style={styles.kpiRow}>
                <KpiCard
                    label="Total Prospects"
                    value={kpis.total_prospects || 0}
                    sub="tous secteurs confondus"
                    color="#333"
                />
                <KpiCard
                    label="Emails Valides"
                    value={kpis.emails_valides || 0}
                    sub="vérifiés DNS + SMTP"
                    color="#1D9E75"
                />
                <KpiCard
                    label="Nouveaux"
                    value={kpis.nouveaux || 0}
                    sub="à contacter"
                    color="#378ADD"
                />
                <KpiCard
                    label="Partenaires"
                    value={kpis.partenaires || 0}
                    sub="contrats actifs"
                    color="#7F77DD"
                />
            </div>

            {/* GRAPHIQUES */}
            <div style={styles.chartsRow}>

                {/* Graphique Villes */}
                <div style={styles.chartCard}>
                    <h3 style={styles.chartTitle}>Prospects par ville</h3>
                    <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={dataVilles}>
                            <XAxis dataKey="ville" tick={{ fontSize: 11 }} />
                            <YAxis tick={{ fontSize: 11 }} />
                            <Tooltip />
                            <Bar dataKey="count" fill="#1D9E75" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Graphique Statuts */}
                <div style={styles.chartCard}>
                    <h3 style={styles.chartTitle}>Répartition par statut</h3>
                    <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                            <Pie
                                data={dataStatuts}
                                cx="50%"
                                cy="50%"
                                outerRadius={80}
                                dataKey="value"
                                label={({ name, percent }) =>
                                    `${name} ${(percent * 100).toFixed(0)}%`
                                }
                            >
                                {dataStatuts.map((entry, index) => (
                                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                {/* Graphique Scores */}
                <div style={styles.chartCard}>
                    <h3 style={styles.chartTitle}>Répartition par score</h3>
                    <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={dataScores}>
                            <XAxis dataKey="range" tick={{ fontSize: 11 }} />
                            <YAxis tick={{ fontSize: 11 }} />
                            <Tooltip />
                            <Bar dataKey="count" fill="#7F77DD" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

            </div>

            {/* FILTRES */}
            <div style={styles.filtresRow}>
                <input
                    style={styles.recherche}
                    placeholder="🔍 Rechercher par nom ou email..."
                    value={recherche}
                    onChange={e => setRecherche(e.target.value)}
                />
                <select style={styles.select} value={filtreStatut} onChange={e => setFiltreStatut(e.target.value)}>
                    <option value="tous">Tous les statuts</option>
                    <option value="nouveau">Nouveau</option>
                    <option value="contacté">Contacté</option>
                    <option value="partenaire">Partenaire</option>
                    <option value="rejeté">Rejeté</option>
                </select>
                <select style={styles.select} value={filtreVille} onChange={e => setFiltreVille(e.target.value)}>
                    {villes.map(v => <option key={v} value={v}>{v}</option>)}
                </select>
                <select style={styles.select} value={filtreSecteur} onChange={e => setFiltreSecteur(e.target.value)}>
                    {secteurs.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <div style={styles.scoreFiltre}>
                    <label style={styles.scoreLabel}>Score min : {filtreScore}</label>
                    <input
                        type="range" min="0" max="100" step="10"
                        value={filtreScore}
                        onChange={e => setFiltreScore(Number(e.target.value))}
                        style={{ width: '120px' }}
                    />
                </div>
                <span style={styles.compteur}>
                    {prospectsFiltres.length} résultat(s)
                </span>
            </div>

            {/* TABLEAU */}
            <div style={styles.tableContainer}>
                <table style={styles.table}>
                    <thead>
                        <tr>
                            {['Nom', 'Email', 'Téléphone', 'Secteur', 'Ville', 'Score', 'Statut', 'Email ✅', 'Source'].map(h => (
                                <th key={h} style={styles.th}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {prospectsFiltres.map(p => {
                            const couleur = statutColors[p.statut] || statutColors['nouveau'];
                            return (
                                <tr
                                    key={p.id}
                                    style={styles.tr}
                                    onClick={() => setSelectedProspect(p)}
                                >
                                    <td style={{ ...styles.td, fontWeight: '500' }}>{p.nom}</td>
                                    <td style={{ ...styles.td, color: '#378ADD', fontSize: '12px' }}>{p.email}</td>
                                    <td style={styles.td}>{p.telephone || '—'}</td>
                                    <td style={styles.td}>{p.secteur}</td>
                                    <td style={styles.td}>{p.ville}</td>
                                    <td style={{ ...styles.td, fontWeight: 'bold', color: '#1D9E75' }}>{p.score}</td>
                                    <td style={styles.td}>
                                        <span style={{
                                            ...styles.badge,
                                            background: couleur.bg,
                                            color: couleur.color
                                        }}>
                                            {p.statut}
                                        </span>
                                    </td>
                                    <td style={{ ...styles.td, textAlign: 'center' }}>
                                        {p.email_valide ? '✅' : '❌'}
                                    </td>
                                    <td style={{ ...styles.td, fontSize: '11px', color: '#888' }}>{p.source}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                {prospectsFiltres.length === 0 && (
                    <div style={styles.empty}>Aucun prospect trouvé avec ces filtres</div>
                )}
            </div>

            {/* MODAL */}
            {selectedProspect && (
                <ProspectModal
                    prospect={selectedProspect}
                    onClose={() => setSelectedProspect(null)}
                    onUpdateStatut={handleUpdateStatut}
                />
            )}

        </div>
    );
}

const styles = {
    container: { padding: '2rem', fontFamily: 'Arial, sans-serif', background: '#fafafa', minHeight: '100vh' },
    loading: { display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' },
    loadingText: { fontSize: '16px', color: '#888' },
    titleRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' },
    title: { fontSize: '24px', fontWeight: '600', margin: '0 0 4px', color: '#222' },
    subtitle: { fontSize: '13px', color: '#888', margin: 0 },
    actions: { display: 'flex', gap: '10px' },
    btnRefresh: { background: '#f0f0f0', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' },
    btnScraper: { background: '#1D9E75', color: '#fff', border: 'none', padding: '8px 20px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: '500' },
    kpiRow: { display: 'flex', gap: '12px', marginBottom: '1.5rem', flexWrap: 'wrap' },
    chartsRow: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '1.5rem' },
    chartCard: { background: '#fff', border: '1px solid #eee', borderRadius: '10px', padding: '1.2rem' },
    chartTitle: { fontSize: '13px', fontWeight: '500', color: '#555', margin: '0 0 1rem' },
    filtresRow: { display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', background: '#fff', padding: '1rem', borderRadius: '8px', border: '1px solid #eee' },
    recherche: { padding: '7px 12px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '13px', flex: 1, minWidth: '200px' },
    select: { padding: '7px 10px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '13px', background: '#fff' },
    scoreFiltre: { display: 'flex', flexDirection: 'column', gap: '2px' },
    scoreLabel: { fontSize: '11px', color: '#888' },
    compteur: { fontSize: '12px', color: '#888', whiteSpace: 'nowrap' },
    tableContainer: { background: '#fff', border: '1px solid #eee', borderRadius: '10px', overflow: 'auto' },
    table: { width: '100%', borderCollapse: 'collapse', minWidth: '900px' },
    th: { background: '#f8f8f8', padding: '10px 14px', textAlign: 'left', fontSize: '12px', color: '#666', fontWeight: '500', borderBottom: '1px solid #eee', whiteSpace: 'nowrap' },
    tr: { borderBottom: '1px solid #f0f0f0', cursor: 'pointer', transition: 'background 0.15s' },
    td: { padding: '10px 14px', fontSize: '13px', color: '#333' },
    badge: { padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: '500', whiteSpace: 'nowrap' },
    empty: { padding: '3rem', textAlign: 'center', color: '#888', fontSize: '14px' }
};

export default Prospection;