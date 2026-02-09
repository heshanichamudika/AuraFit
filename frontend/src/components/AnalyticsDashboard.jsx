import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://127.0.0.1:5000/api';

const AnalyticsDashboard = () => {
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchAnalytics = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`${API_URL}/analytics/uploads`);
            setAnalytics(response.data);
            setError(null);
        } catch (err) {
            setError('Failed to load analytics');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const clearAnalytics = async () => {
        if (window.confirm('Clear all analytics data?')) {
            try {
                await axios.get(`${API_URL}/analytics/clear`);
                fetchAnalytics();
            } catch (err) {
                console.error(err);
            }
        }
    };

    if (loading) {
        return <div className="loading">Loading analytics...</div>;
    }

    if (error) {
        return <div className="error">{error}</div>;
    }

    if (!analytics || analytics.total_uploads === 0) {
        return (
            <div style={{ padding: '20px', textAlign: 'center' }}>
                <h2>📊 Upload Analytics</h2>
                <p>No upload data available yet.</p>
                <p>Upload some images to see statistics!</p>
            </div>
        );
    }

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>📊 Upload Analytics</h2>
                <button
                    onClick={clearAnalytics}
                    style={{
                        padding: '8px 16px',
                        background: '#dc3545',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer'
                    }}
                >
                    Clear Data
                </button>
            </div>

            {/* Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '30px' }}>
                <div style={{ background: '#e8f5e9', padding: '20px', borderRadius: '10px', textAlign: 'center' }}>
                    <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#2e7d32' }}>
                        {analytics.total_uploads}
                    </div>
                    <div>Total Uploads</div>
                </div>
                
                <div style={{ background: '#e3f2fd', padding: '20px', borderRadius: '10px', textAlign: 'center' }}>
                    <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#1565c0' }}>
                        {analytics.successful}
                    </div>
                    <div>Successful</div>
                </div>
                
                <div style={{ background: '#ffebee', padding: '20px', borderRadius: '10px', textAlign: 'center' }}>
                    <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#c62828' }}>
                        {analytics.rejected}
                    </div>
                    <div>Rejected</div>
                </div>
                
                <div style={{ background: '#fff3e0', padding: '20px', borderRadius: '10px', textAlign: 'center' }}>
                    <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#ef6c00' }}>
                        {analytics.success_rate}
                    </div>
                    <div>Success Rate</div>
                </div>
            </div>

            {/* Format Distribution */}
            <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', marginBottom: '30px' }}>
                <h3>📈 Format Distribution</h3>
                <div style={{ marginTop: '15px' }}>
                    {Object.entries(analytics.format_distribution).map(([format, count]) => {
                        const isSupported = ['JPG', 'JPEG', 'PNG'].includes(format.toUpperCase());
                        return (
                            <div key={format} style={{ marginBottom: '10px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        {isSupported ? '✅' : '❌'}
                                        <strong>{format}</strong>
                                    </span>
                                    <span>{count} uploads</span>
                                </div>
                                <div style={{
                                    height: '10px',
                                    background: '#e0e0e0',
                                    borderRadius: '5px',
                                    overflow: 'hidden'
                                }}>
                                    <div style={{
                                        height: '100%',
                                        width: `${(count / analytics.total_uploads) * 100}%`,
                                        background: isSupported ? '#4caf50' : '#f44336',
                                        borderRadius: '5px'
                                    }} />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Recent Activity */}
            <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                <h3>🕐 Recent Activity</h3>
                <div style={{ marginTop: '15px' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid #e0e0e0' }}>
                                <th style={{ textAlign: 'left', padding: '10px' }}>Time</th>
                                <th style={{ textAlign: 'left', padding: '10px' }}>Filename</th>
                                <th style={{ textAlign: 'left', padding: '10px' }}>Format</th>
                                <th style={{ textAlign: 'left', padding: '10px' }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {analytics.recent_activity.map((log, index) => (
                                <tr key={index} style={{ borderBottom: '1px solid #f0f0f0' }}>
                                    <td style={{ padding: '10px' }}>
                                        {new Date(log.timestamp).toLocaleTimeString()}
                                    </td>
                                    <td style={{ padding: '10px' }}>{log.filename}</td>
                                    <td style={{ padding: '10px' }}>
                                        <span style={{
                                            padding: '3px 8px',
                                            borderRadius: '4px',
                                            background: ['JPG', 'JPEG', 'PNG'].includes(log.format?.toUpperCase()) 
                                                ? '#e8f5e9' 
                                                : '#ffebee',
                                            color: ['JPG', 'JPEG', 'PNG'].includes(log.format?.toUpperCase())
                                                ? '#2e7d32'
                                                : '#c62828'
                                        }}>
                                            {log.format?.toUpperCase() || 'Unknown'}
                                        </span>
                                    </td>
                                    <td style={{ padding: '10px' }}>
                                        <span style={{
                                            padding: '3px 8px',
                                            borderRadius: '4px',
                                            background: log.status === 'SUCCESS' ? '#e8f5e9' : '#ffebee',
                                            color: log.status === 'SUCCESS' ? '#2e7d32' : '#c62828'
                                        }}>
                                            {log.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Unsupported Formats Found */}
            {analytics.unsupported_formats_found && analytics.unsupported_formats_found.length > 0 && (
                <div style={{ 
                    background: '#fff3e0', 
                    padding: '15px', 
                    borderRadius: '10px', 
                    marginTop: '20px',
                    borderLeft: '4px solid #ff9800'
                }}>
                    <h4>⚠️ Unsupported Formats Detected</h4>
                    <p>The following formats were rejected by the system:</p>
                    <ul>
                        {analytics.unsupported_formats_found.map((format, index) => (
                            <li key={index}>
                                <strong>{format}</strong> - Users need to convert these to JPEG/PNG
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            <div style={{ marginTop: '30px', fontSize: '14px', color: '#666', textAlign: 'center' }}>
                <p>This analytics dashboard demonstrates comprehensive input validation for the Final Year Project.</p>
                <p>It tracks format usage, success rates, and helps identify user behavior patterns.</p>
            </div>
        </div>
    );
};

export default AnalyticsDashboard;
