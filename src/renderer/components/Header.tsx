import React, { useEffect, useState } from 'react';

interface HeaderProps {
  backendReady: boolean;
}

const Header: React.FC<HeaderProps> = ({ backendReady }) => {
  const [version, setVersion] = useState<string>('');

  useEffect(() => {
    const getVersion = async () => {
      const ver = await window.electronAPI.getAppVersion();
      setVersion(ver);
    };
    getVersion();
  }, []);

  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-left">
          <h1>AI Face Aging Progression</h1>
          <span className="version">v{version}</span>
        </div>
        <div className="header-right">
          <div className={`status-indicator ${backendReady ? 'ready' : 'loading'}`}>
            <span className="status-dot"></span>
            <span className="status-text">
              {backendReady ? 'AI Ready' : 'Starting AI...'}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
