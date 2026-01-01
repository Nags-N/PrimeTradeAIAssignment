import React, { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useSearch } from '../../context/SearchContext';
import MaskedId from '../../components/ui/MaskedId';
import TaskListPage from '../tasks/TaskListPage';
import { getTasks } from '../../api/taskApi';

const DashboardPage = () => {
    const { user } = useAuth();
    const { t } = useLanguage();
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await getTasks();
                setTasks(data.data || []);
            } catch (error) {
                console.error("Failed to fetch stats", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const sortedTasks = [...tasks].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    const recentTasks = sortedTasks.slice(0, 3);
    const activeProjects = tasks.filter(task => task.status === 'in-progress').length;

    return (
        <div className="min-h-screen pb-12 relative">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 animate-fade-in">
                <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4 animate-fade-in">
                            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                            <span className="text-[10px] uppercase tracking-widest text-primary font-bold">Trusted by 50,000+ Protocols</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-display font-bold text-text-main mb-2 tracking-tight">
                            {t('welcome')}, <span className="text-primary text-glow">{user?.name}</span>
                        </h1>
                        <p className="text-text-muted text-lg">{t('metrics')}</p>
                    </div>
                    <div className="glass-panel px-6 py-4 rounded-3xl flex items-center gap-6 min-w-fit border-primary/10 shadow-lg backdrop-blur-xl">
                        <div className="text-right flex flex-col items-end">
                            <p className="text-[10px] uppercase tracking-widest text-primary font-bold opacity-70 mb-1">Identity Key</p>
                            <MaskedId id={user?._id} />
                        </div>
                        <div className="w-px h-8 bg-glass-border"></div>
                        <div className="text-right">
                            <p className="text-[10px] uppercase tracking-widest text-primary font-bold opacity-70">Security Protocol</p>
                            <p className="text-sm text-text-main font-mono">STABLE_1.2</p>
                        </div>
                    </div>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <div className="glass-panel p-8 rounded-[2rem] relative overflow-hidden group hover:shadow-premium-light transition-all duration-500">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <div className="w-32 h-32 bg-primary rounded-full blur-[50px]" />
                        </div>
                        <h3 className="text-text-muted text-xs uppercase tracking-widest font-bold mb-2">{t('total_tasks')}</h3>
                        <p className="text-5xl font-display font-bold text-text-main">{tasks.length}</p>
                    </div>

                    <div className="glass-panel p-8 rounded-[2rem] relative overflow-hidden group hover:shadow-premium-light transition-all duration-500">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <div className="w-32 h-32 bg-accent rounded-full blur-[50px]" />
                        </div>
                        <h3 className="text-text-muted text-xs uppercase tracking-widest font-bold mb-2">{t('active_projects')}</h3>
                        <p className="text-5xl font-display font-bold text-text-main">{activeProjects}</p>
                    </div>

                    <div className="glass-panel p-8 rounded-[2rem] relative overflow-hidden group hover:shadow-premium-light transition-all duration-500">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <div className="w-32 h-32 bg-secondary rounded-full blur-[50px]" />
                        </div>
                        <h3 className="text-text-muted text-xs uppercase tracking-widest font-bold mb-2">{t('system_status')}</h3>
                        <p className="text-5xl font-display font-bold text-primary flex items-center gap-3">
                            <span className="w-4 h-4 bg-primary rounded-full animate-pulse shadow-[0_0_15px_rgba(0,242,234,0.5)]" />
                            ONLINE
                        </p>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="glass-panel p-8 rounded-2xl">
                    <h2 className="text-2xl font-display font-bold text-text-main mb-6">{t('recent_activity')}</h2>
                    {loading ? (
                        <p className="text-text-muted italic">Loading metrics...</p>
                    ) : (
                        <div className="space-y-4">
                            {recentTasks.length > 0 ? (
                                recentTasks.map(task => (
                                    <div key={task._id} className="flex items-center justify-between p-4 bg-surface-alt border border-glass-border rounded-xl hover:bg-surface hover:border-primary/30 transition-all cursor-pointer">
                                        <div>
                                            <h4 className="font-bold text-text-main">{task.title}</h4>
                                            <p className="text-sm text-text-muted">{task.description}</p>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold border ${task.status === 'completed' ? 'bg-primary/10 text-primary border-primary/20' : 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'}`}>
                                            {task.status?.toUpperCase() || 'PENDING'}
                                        </span>
                                    </div>
                                ))
                            ) : (
                                <p className="text-text-muted italic">No recent activity found.</p>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
