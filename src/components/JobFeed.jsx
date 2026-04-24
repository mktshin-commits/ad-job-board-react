import React from 'react';
import JobCard from './JobCard';

export default function JobFeed({ jobs, activeCategory, sortMode, setSortMode, onJobClick }) {
    return (
        <main className="main-feed">
            <div className="feed-header">
                <span className="result-count">
                    현재 {activeCategory ? `[${activeCategory}] 분야 ` : ''}공고 총 <span>{jobs.length}</span>건
                </span>
                <select 
                    value={sortMode} 
                    onChange={(e) => setSortMode(e.target.value)}
                    className="sortFilter"
                >
                    <option value="latest">최신 등록순</option>
                    <option value="deadline">마감 임박순</option>
                </select>
            </div>
            
            <div className="job-list">
                {jobs.length === 0 ? (
                    <div style={{textAlign: 'center', padding: '3rem', color: '#718096'}}>
                        조건에 맞는 공고가 없습니다.
                    </div>
                ) : (
                    jobs.map(job => (
                        <JobCard key={job.id || job.url} job={job} onClick={() => onJobClick(job)} />
                    ))
                )}
            </div>
        </main>
    );
}
