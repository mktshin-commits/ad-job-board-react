import React from 'react';
import { JOB_CATEGORIES } from '../utils/categories';

export default function Sidebar({ filters, setFilters }) {
    
    const handleExpChange = (exp) => {
        const newExps = filters.experience.includes(exp)
            ? filters.experience.filter(e => e !== exp)
            : [...filters.experience, exp];
        setFilters({...filters, experience: newExps});
    };

    const handleCategoryClick = (cat) => {
        setFilters({...filters, category: filters.category === cat ? null : cat});
    };

    return (
        <aside className="sidebar">
            {/* 직무 분야 필터를 최상단으로 이동 */}
            <div className="filter-group">
                <h3>직무 분야</h3>
                <div className="chip-container">
                    {Object.keys(JOB_CATEGORIES).map(cat => (
                        <button 
                            key={cat}
                            className={`chip ${filters.category === cat ? 'active' : ''}`}
                            onClick={() => handleCategoryClick(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="filter-group">
                <h3>검색</h3>
                <div className="search-bar">
                    <input 
                        type="text" 
                        placeholder="회사명 또는 키워드..."
                        value={filters.search}
                        onChange={(e) => setFilters({...filters, search: e.target.value})}
                    />
                </div>
            </div>

            <div className="filter-group">
                <h3>경력 조건</h3>
                <label>
                    <input type="checkbox" checked={filters.experience.includes('신입')} onChange={() => handleExpChange('신입')} /> 신입
                </label>
                <label>
                    <input type="checkbox" checked={filters.experience.includes('경력 (1~2년)')} onChange={() => handleExpChange('경력 (1~2년)')} /> 경력 (1~2년)
                </label>
                <label>
                    <input type="checkbox" checked={filters.experience.includes('경력 3년 이상')} onChange={() => handleExpChange('경력 3년 이상')} /> 경력 3년 이상
                </label>
            </div>

            <div className="filter-group">
                <h3>소속 협회</h3>
                <label>
                    <input 
                        type="checkbox" 
                        checked={filters.isKodaaOnly} 
                        onChange={(e) => setFilters({...filters, isKodaaOnly: e.target.checked})} 
                    /> ✨ 인증 회원사만 보기
                </label>
            </div>
            
            <div className="filter-group">
                <h3>근무 지역</h3>
                <select 
                    value={filters.location} 
                    onChange={(e) => setFilters({...filters, location: e.target.value})}
                    id="locationFilter"
                >
                    <option value="">전체 지역</option>
                    <option value="서울">서울 전체</option>
                    <option value="강남구">강남구</option>
                    <option value="서초구">서초구</option>
                    <option value="마포구">마포구</option>
                    <option value="용산구">용산구</option>
                </select>
            </div>
        </aside>
    );
}
