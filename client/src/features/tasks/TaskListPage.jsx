import React, { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import Button from '../../components/ui/Button';
import { useSearch } from '../../context/SearchContext';
import { getTasks, createTask, updateTask, deleteTask } from '../../api/taskApi';

const TaskListPage = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ title: '', description: '', priority: 'medium', status: 'pending' });
    const [editingId, setEditingId] = useState(null);
    const [filterStatus, setFilterStatus] = useState('all');
    const { searchQuery } = useSearch();

    const fetchTasks = async () => {
        try {
            const data = await getTasks();
            setTasks(data.data || []);
        } catch (error) {
            console.error("Error fetching tasks", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await updateTask(editingId, formData);
            } else {
                await createTask(formData);
            }
            setShowModal(false);
            setFormData({ title: '', description: '', priority: 'medium', status: 'pending' });
            setEditingId(null);
            fetchTasks();
        } catch (error) {
            console.error("Error saving task", error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Terminate this task protocol?")) {
            await deleteTask(id);
            fetchTasks();
        }
    };

    const handleEdit = (task) => {
        setFormData({
            title: task.title,
            description: task.description,
            priority: task.priority || 'medium',
            status: task.status || 'pending'
        });
        setEditingId(task._id);
        setShowModal(true);
    };

    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            task.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = filterStatus === 'all' || task.status === filterStatus;
        return matchesSearch && matchesStatus;
    });

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return 'text-secondary border-secondary/30 bg-secondary/10';
            case 'medium': return 'text-accent border-accent/30 bg-accent/10';
            case 'low': return 'text-primary border-primary/30 bg-primary/10';
            default: return 'text-text-muted border-glass-border bg-surface-alt';
        }
    };

    return (
        <div className="min-h-screen pb-12 relative">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 animate-fade-in">
                <div className="flex items-center justify-between mb-10">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-display font-bold text-text-main mb-2 tracking-tight">
                            TASK <span className="text-primary text-glow">PROTOCOLS</span>
                        </h1>
                        <p className="text-text-muted text-lg">Manage your active assignments and identity tasks.</p>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="hidden lg:flex bg-surface-alt p-1 rounded-xl border border-glass-border">
                            {['all', 'pending', 'in-progress', 'completed'].map((status) => (
                                <button
                                    key={status}
                                    onClick={() => setFilterStatus(status)}
                                    className={`px-4 py-1.5 rounded-xl text-[10px] font-bold tracking-widest transition-all duration-300 ${filterStatus === status
                                        ? 'bg-gradient-to-r from-indigo-500 to-primary text-white shadow-[0_8px_20px_rgba(0,242,234,0.25)] border border-white/10'
                                        : 'text-text-muted hover:text-text-main hover:bg-white/5 border border-transparent hover:border-glass-border'
                                        }`}
                                >
                                    {status.toUpperCase()}
                                </button>
                            ))}
                        </div>
                        <Button onClick={() => setShowModal(true)} variant="primary" className="shadow-lg">
                            <span className="text-sm">+ NEW PROTOCOL</span>
                        </Button>
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center p-12">
                        <span className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin shadow-neon" />
                    </div>
                ) : (
                    <div className="grid gap-6">
                        {filteredTasks.map((task) => (
                            <div key={task._id} className="glass-panel p-8 rounded-[2rem] flex items-center justify-between group hover:border-primary/30 transition-all duration-500 border border-transparent shadow-lg hover:shadow-premium-light">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-3">
                                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-widest ${getPriorityColor(task.priority)}`}>
                                            {task.priority || 'MEDIUM'}
                                        </span>
                                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border border-glass-border bg-surface-alt text-text-muted uppercase tracking-widest`}>
                                            {task.status?.replace('-', ' ') || 'PENDING'}
                                        </span>
                                    </div>
                                    <h3 className="font-bold text-2xl text-text-main group-hover:text-primary transition-colors mb-1 tracking-tight">{task.title}</h3>
                                    <p className="text-text-muted text-sm line-clamp-1 opacity-80">{task.description}</p>
                                </div>
                                <div className="flex items-center gap-3 ml-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <Button onClick={() => handleEdit(task)} variant="outline" className="px-5 py-2 text-xs rounded-xl">EDIT</Button>
                                    <Button onClick={() => handleDelete(task._id)} variant="danger" className="px-5 py-2 text-xs rounded-xl">DELETE</Button>
                                </div>
                            </div>
                        ))}
                        {filteredTasks.length === 0 && (
                            <div className="text-center py-20 border-2 border-dashed border-glass-border rounded-[2rem] bg-surface-alt/20">
                                <p className="text-text-muted text-lg italic">No active protocols found in current matrix.</p>
                                <Button onClick={() => setShowModal(true)} variant="ghost" className="mt-4 border border-glass-border">Initialize New Matrix</Button>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Modal Overlay */}
            {showModal && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in p-4">
                    <div className="w-full max-w-lg glass-panel p-8 rounded-2xl border border-primary/20 shadow-2xl relative animate-slide-up">
                        <button
                            onClick={() => { setShowModal(false); setEditingId(null); setFormData({ title: '', description: '', priority: 'medium', status: 'pending' }); }}
                            className="absolute top-4 right-4 text-text-muted hover:text-text-main"
                        >
                            ✕
                        </button>

                        <h2 className="text-2xl font-display font-bold text-text-main mb-6">
                            {editingId ? 'Update Protocol' : 'Initialize Protocol'}
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold ml-1 opacity-70">Protocol Title</label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full bg-surface-alt border border-glass-border rounded-xl px-4 py-3.5 text-text-main focus:outline-none focus:border-primary focus:shadow-[0_0_20px_rgba(79,70,229,0.1)] transition-all duration-500 placeholder-text-muted/50 backdrop-blur-sm"
                                    placeholder="Enter identifier..."
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold ml-1 opacity-70">Protocol Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full bg-surface-alt border border-glass-border rounded-xl px-4 py-3.5 text-text-main focus:outline-none focus:border-primary focus:shadow-[0_0_20px_rgba(79,70,229,0.1)] transition-all duration-500 placeholder-text-muted/50 backdrop-blur-sm min-h-[100px]"
                                    placeholder="Define protocol objectives..."
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold ml-1 opacity-70">Priority Level</label>
                                    <select
                                        value={formData.priority}
                                        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                                        className="w-full bg-surface-alt border border-glass-border rounded-xl px-4 py-3.5 text-text-main focus:outline-none focus:border-primary transition-all duration-500 appearance-none cursor-pointer"
                                    >
                                        <option value="low" className="bg-[#0b101b] text-text-main">LOW</option>
                                        <option value="medium" className="bg-[#0b101b] text-text-main">MEDIUM</option>
                                        <option value="high" className="bg-[#0b101b] text-text-main">HIGH</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase tracking-[0.2em] text-primary font-bold ml-1 opacity-70">Protocol Status</label>
                                    <select
                                        value={formData.status}
                                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                        className="w-full bg-surface-alt border border-glass-border rounded-xl px-4 py-3.5 text-text-main focus:outline-none focus:border-primary transition-all duration-500 appearance-none cursor-pointer"
                                    >
                                        <option value="pending" className="bg-[#0b101b] text-text-main">PENDING</option>
                                        <option value="in-progress" className="bg-[#0b101b] text-text-main">IN PROGRESS</option>
                                        <option value="completed" className="bg-[#0b101b] text-text-main">COMPLETED</option>
                                    </select>
                                </div>
                            </div>
                            <div className="flex gap-4 pt-4">
                                <Button type="submit" variant="primary" className="flex-1 shadow-neon">
                                    {editingId ? 'UPDATE MATRIX' : 'INITIALIZE MATRIX'}
                                </Button>
                                <Button type="button" variant="ghost" onClick={() => setShowModal(false)} className="flex-1">
                                    ABORT
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TaskListPage;
