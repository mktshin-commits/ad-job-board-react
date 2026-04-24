import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import JobFeed from './components/JobFeed';
import MemberTable from './components/MemberTable';
import JobModal from './components/JobModal';
import { matchCategories } from './utils/categories';

function App() {
    const [jobs, setJobs] = useState([]);
    const [kodaaMembers, setKodaaMembers] = useState([]);
    const [activeTab, setActiveTab] = useState('feed');
    const [selectedJob, setSelectedJob] = useState(null);
    
    const [filters, setFilters] = useState({
        search: '',
        category: null,
        experience: [],
        isKodaaOnly: false,
        location: '',
        sortMode: 'latest'
    });

    useEffect(() => {
        const loadData = async () => {
            try {
                // Fetch members
                let members = [];
                try {
                    const memRes = await fetch('/members.json');
                    if (memRes.ok) {
                        members = await memRes.json();
                        setKodaaMembers(members);
                    }
                } catch (e) {
                    console.warn('Failed to load members.json');
                }

                // Fetch jobs
                const jobRes = await fetch('/jobs.json');
                if (jobRes.ok) {
                    let jobData = await jobRes.json();
                    
                    // 카테고리 매칭 로직 및 회원사 여부 적용
                    jobData = jobData.map(job => ({
                        ...job,
                        isMember: members.includes(job.company),
                        matchedCategories: matchCategories(job.title, job.techStack)
                    }));
                    
                    setJobs(jobData);
                }
            } catch (err) {
                console.error("데이터 로딩 에러:", err);
            }
        };
        loadData();
    }, []);

    const filteredJobs = useMemo(() => {
        let result = jobs.filter(job => {
            const matchesSearch = job.title.toLowerCase().includes(filters.search.toLowerCase()) || 
                                  job.company.toLowerCase().includes(filters.search.toLowerCase()) ||
                                  job.matchedCategories.some(cat => cat.toLowerCase().includes(filters.search.toLowerCase()));
            
            let matchesExp = filters.experience.length === 0 || job.experience.some(exp => filters.experience.includes(exp));
            let matchesLoc = !filters.location || job.location.includes(filters.location);
            let matchesCat = !filters.category || job.matchedCategories.includes(filters.category);
            let matchesKodaa = !filters.isKodaaOnly || job.isMember === true;

            return matchesSearch && matchesExp && matchesLoc && matchesCat && matchesKodaa;
        });

        // 정렬: 인증 회원사 무조건 상단 배치
        result.sort((a, b) => {
            if (a.isMember && !b.isMember) return -1;
            if (!a.isMember && b.isMember) return 1;
            
            if (filters.sortMode === 'deadline') {
                if (a.deadline === '상시채용') return 1;
                if (b.deadline === '상시채용') return -1;
                return new Date(a.deadline) - new Date(b.deadline);
            }
            return 0; // latest
        });

        return result;
    }, [jobs, filters]);

    const handleCompanyClick = (companyName) => {
        setActiveTab('feed');
        setFilters(prev => ({
            ...prev,
            search: companyName,
            category: null,
            experience: [],
            isKodaaOnly: false,
            location: ''
        }));
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="App">
            <Header activeTab={activeTab} setActiveTab={setActiveTab} />
            
            <div className={`view-section ${activeTab !== 'feed' ? 'hidden' : ''}`}>
                <Sidebar filters={filters} setFilters={setFilters} />
                <JobFeed 
                    jobs={filteredJobs} 
                    activeCategory={filters.category}
                    sortMode={filters.sortMode} 
                    setSortMode={(v) => setFilters({...filters, sortMode: v})}
                    onJobClick={setSelectedJob}
                />
            </div>

            <div className={`view-section ${activeTab !== 'table' ? 'hidden' : ''}`}>
                <MemberTable 
                    members={kodaaMembers} 
                    jobs={jobs} 
                    onCompanyClick={handleCompanyClick} 
                />
            </div>

            {selectedJob && (
                <JobModal job={selectedJob} onClose={() => setSelectedJob(null)} />
            )}
        </div>
    );
}

export default App;
