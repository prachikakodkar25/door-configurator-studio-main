import React, { useState } from 'react';
import {
  DoorOpen,
  RotateCcw,
  Shuffle,
  Download,
  Share2,
  FileText,
  AlertCircle,
  CheckCircle2,
  Layers,
  ZoomIn,
  ZoomOut,
  Maximize
} from 'lucide-react';
import { CATEGORIES, PRESETS } from './data/mockData';
import { useConfigurator } from './hooks/useConfigurator';
import { LayerRenderer } from './assets/doorLayers';
import './styles/main.css';

const App: React.FC = () => {
  const {
    selections,
    updateSelection,
    applyPreset,
    randomize,
    reset,
    totalPrice,
    validationErrors,
  } = useConfigurator();

  const [activeTab, setActiveTab] = useState(CATEGORIES[0].id);
  const [showLayers, setShowLayers] = useState(false);

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(selections, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "door_config.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="app-container">
      {/* Top Bar */}
      <header className="top-bar">
        <div className="logo">
          <DoorOpen size={28} strokeWidth={2.5} />
          <span>Door Configurator Studio</span>
        </div>

        <div className="top-actions">
          <select
            className="btn btn-outline"
            onChange={(e) => applyPreset(e.target.value)}
            defaultValue=""
          >
            <option value="" disabled>Load Preset...</option>
            {PRESETS.map(p => (
              <option key={p.id} value={p.id}>{p.label}</option>
            ))}
          </select>

          <button className="btn btn-outline" onClick={randomize} title="Randomize">
            <Shuffle size={18} />
            Randomize
          </button>

          <button className="btn btn-outline" onClick={reset} title="Reset">
            <RotateCcw size={18} />
            Reset
          </button>
        </div>
      </header>

      <main className="main-content">
        {/* Left Panel: Configurator */}
        <aside className="panel">
          <div className="panel-header">
            <span>Configuration Wizard</span>
          </div>

          <div style={{ display: 'flex', borderBottom: '1px solid var(--border)', overflowX: 'auto', background: '#f8fafc' }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                style={{
                  padding: '12px 16px',
                  border: 'none',
                  background: 'none',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  color: activeTab === cat.id ? 'var(--primary)' : 'var(--text-muted)',
                  borderBottom: activeTab === cat.id ? '2px solid var(--primary)' : '2px solid transparent',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  textTransform: 'uppercase',
                  letterSpacing: '0.025em'
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="panel-body">
            {CATEGORIES.filter(c => c.id === activeTab).map(category => (
              <div key={category.id} className="category-section">
                <h3 className="category-title">{category.description || category.label}</h3>
                <div className="options-grid">
                  {category.options.map(option => (
                    <div
                      key={option.id}
                      className={`option-card ${selections[category.id] === option.id ? 'active' : ''}`}
                      onClick={() => updateSelection(category.id, option.id)}
                    >
                      <div className="option-label">{option.label}</div>
                      {option.priceDelta !== 0 && (
                        <div className="option-price">
                          {option.priceDelta > 0 ? `+$${option.priceDelta}` : `-$${Math.abs(option.priceDelta)}`}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Center: Preview */}
        <section className="preview-area">
          <div className="preview-container">
            <LayerRenderer selections={selections} />

            {showLayers && (
              <div style={{ position: 'absolute', top: 20, right: 20, background: 'white', padding: 12, borderRadius: 8, boxShadow: 'var(--shadow)', fontSize: '0.75rem' }}>
                <h4 style={{ marginBottom: 8 }}>Active Layers</h4>
                {Object.entries(selections).map(([catId, optId]) => {
                  const opt = CATEGORIES.find(c => c.id === catId)?.options.find(o => o.id === optId);
                  return opt?.assetKey ? (
                    <div key={catId} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <CheckCircle2 size={12} color="var(--success)" />
                      <span>{opt.label}</span>
                    </div>
                  ) : null;
                })}
              </div>
            )}
          </div>

          <div className="preview-controls">
            <button className="btn btn-ghost" title="Zoom In"><ZoomIn size={20} /></button>
            <button className="btn btn-ghost" title="Zoom Out"><ZoomOut size={20} /></button>
            <button className="btn btn-ghost" title="Reset View"><Maximize size={20} /></button>
            <div style={{ width: 1, height: 24, background: 'var(--border)' }} />
            <button
              className={`btn ${showLayers ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setShowLayers(!showLayers)}
              title="Toggle Layer Debug"
            >
              <Layers size={20} />
            </button>
          </div>
        </section>

        {/* Right Panel: Summary */}
        <aside className="panel panel-right">
          <div className="panel-header">
            <span>Summary & Pricing</span>
          </div>
          <div className="panel-body">
            <div style={{ marginBottom: 24 }}>
              <h4 style={{ fontSize: '0.875rem', marginBottom: 12, color: 'var(--text-muted)' }}>Selections</h4>
              {CATEGORIES.map(cat => {
                const selectedOpt = cat.options.find(o => o.id === selections[cat.id]);
                return (
                  <div key={cat.id} className="summary-item">
                    <span style={{ color: 'var(--text-muted)' }}>{cat.label}</span>
                    <span style={{ fontWeight: 500 }}>{selectedOpt?.label}</span>
                  </div>
                );
              })}
            </div>

            <div className="price-total">
              <span style={{ fontWeight: 600 }}>Estimated Total</span>
              <div className="price-value">${totalPrice}</div>
            </div>

            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 8, textAlign: 'right' }}>
              Lead time: 3-4 weeks
            </div>

            {validationErrors.length > 0 && (
              <div className="validation-box">
                <div style={{ fontWeight: 600, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <AlertCircle size={16} />
                  Compatibility Warnings
                </div>
                {validationErrors.map((err, i) => (
                  <div key={i} className="validation-error">• {err}</div>
                ))}
              </div>
            )}

            <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Request Quote
              </button>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <button className="btn btn-outline" onClick={handleExportJSON}>
                  <Download size={16} />
                  JSON
                </button>
                <button className="btn btn-outline">
                  <Share2 size={16} />
                  Share
                </button>
              </div>
              <button className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
                <FileText size={16} />
                Generate Spec Sheet
              </button>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
};

export default App;
