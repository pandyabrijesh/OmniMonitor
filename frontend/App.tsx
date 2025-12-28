import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { AppModule, ElectronicView, NewspaperView, SocialView } from './types';
import { ElectronicApp } from './components/electronic/ElectronicApp';
import { NewspaperApp } from './components/newspaper/NewspaperApp';
import { SocialApp } from './components/social/SocialApp';

const App: React.FC = () => {
    // Top Level Module State
    const [activeModule, setActiveModule] = useState<AppModule>(AppModule.ELECTRONIC);

    // Sub-view states for each module
    const [elecView, setElecView] = useState<ElectronicView>(ElectronicView.DASHBOARD);
    const [newsView, setNewsView] = useState<NewspaperView>(NewspaperView.DASHBOARD);
    const [socialView, setSocialView] = useState<SocialView>(SocialView.DASHBOARD);

    // Helper to get/set current view based on active module
    const getCurrentView = () => {
        switch (activeModule) {
            case AppModule.ELECTRONIC: return elecView;
            case AppModule.NEWSPAPER: return newsView;
            case AppModule.SOCIAL: return socialView;
        }
    };

    const handleViewChange = (view: any) => {
        switch (activeModule) {
            case AppModule.ELECTRONIC: setElecView(view); break;
            case AppModule.NEWSPAPER: setNewsView(view); break;
            case AppModule.SOCIAL: setSocialView(view); break;
        }
    };

    const renderModule = () => {
        switch (activeModule) {
            case AppModule.ELECTRONIC:
                return <ElectronicApp view={elecView} />;
            case AppModule.NEWSPAPER:
                return <NewspaperApp view={newsView} />;
            case AppModule.SOCIAL:
                return <SocialApp view={socialView} />;
            default:
                return <div>Select a module</div>;
        }
    };

    return (
        <Layout 
            activeModule={activeModule} 
            onModuleChange={setActiveModule}
            currentView={getCurrentView()}
            onViewChange={handleViewChange}
        >
            {renderModule()}
        </Layout>
    );
};

export default App;