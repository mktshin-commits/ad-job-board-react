import React from 'react';

export default function JobModal({ job, onClose }) {
    if (!job) return null;

    const handleOverlayClick = (e) => {
        if (e.target.className === 'modal-overlay') {
            onClose();
        }
    };

    return (
        <div className="modal-overlay" onClick={handleOverlayClick}>
            <div className="modal-content">
                <button className="close-btn" onClick={onClose}>&times;</button>
                <div id="modalBody">
                    <div className="modal-company">
                        {job.company} 
                        {job.isMember && <span className="highlight-tag tag-kodaa" style={{marginLeft: '10px'}}>🌟 KODAA 회원사</span>}
                    </div>
                    <h2 className="modal-title">{job.title}</h2>
                    <div style={{marginBottom: '1rem', color: '#718096', fontSize: '0.95rem', fontWeight: 600}}>
                        <span>📍 {job.location}</span> | <span>💼 {job.experience.join(', ')}</span> | <span>💰 {job.salary}</span>
                    </div>
                    
                    <div className="job-tags" style={{marginBottom: '2rem'}}>
                        {job.matchedCategories && job.matchedCategories.map((cat, idx) => (
                            <span key={`cat-${idx}`} style={{backgroundColor: '#E0E7FF', color: '#3730A3', borderColor: '#C7D2FE'}}>
                                {cat}
                            </span>
                        ))}
                        {job.techStack && job.techStack.map((tech, idx) => (
                            <span key={idx}>{tech}</span>
                        ))}
                    </div>
                    
                    <div className="modal-details">
                        <h3>지원 자격 및 우대 사항</h3>
                        <p style={{marginTop: '1rem', lineHeight: 1.8, whiteSpace: 'pre-wrap'}}>
                            [담당 업무]{'\n'}
                            - 관련 제반 업무{'\n'}
                            - 담당 브랜드 캠페인 기획 및 운영{'\n\n'}
                            [자격 요건]{'\n'}
                            - 해당 직무 경험자 ({job.experience.join(', ')}){'\n'}
                            - 유관 부서와의 원활한 커뮤니케이션 능력{'\n\n'}
                            [마감일]{'\n'}
                            - {job.deadline}
                        </p>
                    </div>
                    
                    <a href={job.url} className="apply-btn" target="_blank" rel="noreferrer">
                        원본 공고 보러가기 / 지원하기
                    </a>
                </div>
            </div>
        </div>
    );
}
