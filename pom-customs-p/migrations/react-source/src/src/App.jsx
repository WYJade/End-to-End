import Navigation from './components/Navigation';

function App() {
  const modules = [
    'Order Management',
    'Shipment',
    'Customs house',
    'Foundation',
    'Bill',
    'Project',
    'Admin'
  ];

  return (
    <div className="app-container">
      <div className="top-bar">
        <div className="logo">
          <span className="logo-icon">⬡</span>
          <span className="logo-text">OMS</span>
        </div>
        <div className="module-selector" style={{ marginLeft: '250px' }}>
          <span>Modules:</span>
          <select defaultValue={modules[0]}>
            {modules.map((module, index) => (
              <option key={index} value={module}>
                {module}
              </option>
            ))}
          </select>
        </div>
        <div className="top-right">
          <span>My Favorites(0)</span>
        </div>
      </div>
      <Navigation />
    </div>
  );
}

export default App; 