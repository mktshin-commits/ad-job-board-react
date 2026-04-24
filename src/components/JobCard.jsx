import React from 'react';
import { JOB_CATEGORIES } from '../utils/categories';

export default function JobCard({ job, onClick }) {
    const isUrgent = job.isUrgent;
    const isMember = job.isMember;

    return (
        <div className="job-card" onClick={onClick}>
            <div className="job-header">
                <span className="company-name">{job.company}</span>
                <span className="badge">
                    {job.deadline === '상시채용' ? '상시채용' : `마감 ${job.deadline}`}
                </span>
            </div>
            
            <h2 className="job-title">{job.title}</h2>
            
            <div className="job-footer">
                {isMember && <span className="highlight-tag tag-kodaa">✨ 인증 회원사</span>}
                {isUrgent && <span className="highlight-tag tag-urgent">급구</span>}
                
                {job.experience.map((exp, idx) => {
                    let tagClass = "highlight-tag";
                    if (exp.includes('신입')) tagClass += " tag-entry";
                    if (exp.includes('경력')) tagClass += " tag-exp";
                    return <span key={idx} className={tagClass}>{exp}</span>;
                })}
                
                <span className="highlight-tag tag-loc">📍 {job.location}</span>
            </div>
            
            <div className="job-tags">
                {job.matchedCategories && job.matchedCategories.map((cat, idx) => {
                    const style = JOB_CATEGORIES[cat] || { color: '#F1F5F9', textColor: '#475569' };
                    return (
                        <span 
                            key={`cat-${idx}`} 
                            style={{
                                backgroundColor: style.color, 
                                color: style.textColor, 
                                borderColor: `${style.textColor}40`,
                                fontWeight: 800
                            }}
                        >
                            {cat}
                        </span>
                    );
                })}
                {job.techStack && job.techStack.map((tech, idx) => (
                    <span key={`tech-${idx}`}>{tech}</span>
                ))}
            </div>
        </div>
    );
}
