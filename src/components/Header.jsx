import React from 'react';

export default function Header({ activeTab, setActiveTab }) {
    return (
        <header className="top-nav">
            <div className="logo" onClick={() => setActiveTab('feed')}>
                AdJob <span>Curation</span>
            </div>
            <div className="nav-tabs">
                <button 
                    className={`tab-btn ${activeTab === 'feed' ? 'active' : ''}`} 
                    onClick={() => setActiveTab('feed')}
                >
                    채용 공고 피드
                </button>
                <button 
                    className={`tab-btn ${activeTab === 'table' ? 'active' : ''}`} 
                    onClick={() => setActiveTab('table')}
                >
                    회원사 구인구직 현황
                </button>
            </div>
            <div className="user-actions">
                <button className="login-btn">로그인</button>
            </div>
        </header>
    );
}
