import React from 'react';

export default function MemberTable({ members, jobs, onCompanyClick }) {
    
    // Sort members alphabetically
    const sortedMembers = [...members].sort();

    return (
        <div className="table-container">
            <div className="table-header">
                <h2>KODA 회원사 구인구직 현황</h2>
                <p>한국디지털광고협회 회원사의 실시간 채용 진행 상황입니다.</p>
            </div>
            <table className="status-table">
                <thead>
                    <tr>
                        <th width="8%">No.</th>
                        <th width="30%">회원사명</th>
                        <th width="20%">진행 중인 공고 수</th>
                        <th width="22%">채용 상태</th>
                        <th width="20%">바로가기</th>
                    </tr>
                </thead>
                <tbody>
                    {sortedMembers.map((company, index) => {
                        const companyJobs = jobs.filter(job => job.company.includes(company));
                        const jobCount = companyJobs.length;
                        
                        return (
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td style={{fontWeight: 700}}>{company}</td>
                                <td>{jobCount}건</td>
                                <td>
                                    {jobCount > 0 ? (
                                        <span className="status-hiring">구인 중</span>
                                    ) : (
                                        <span className="status-none">공고 없음</span>
                                    )}
                                </td>
                                <td>
                                    {jobCount > 0 ? (
                                        <button 
                                            className="action-btn" 
                                            onClick={() => onCompanyClick(company)}
                                        >
                                            공고 보기
                                        </button>
                                    ) : (
                                        <span style={{color: '#CBD5E1'}}>-</span>
                                    )}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
