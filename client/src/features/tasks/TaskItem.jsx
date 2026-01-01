import React from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const TaskItem = ({ task, onStatusChange, onDelete }) => {
    const statusColors = {
        pending: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/20',
        'in-progress': 'bg-blue-500/20 text-blue-500 border-blue-500/20',
        completed: 'bg-green-500/20 text-green-500 border-green-500/20',
    };

    const priorityColors = {
        low: 'text-slate-500',
        medium: 'text-yellow-500',
        high: 'text-red-500',
    };

    return (
        <Card className="flex flex-col md:flex-row justify-between gap-4 group">
            <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                    <span className={`px-2 py-1 rounded-md text-xs font-medium border ${statusColors[task.status]}`}>
                        {task.status.toUpperCase()}
                    </span>
                    <span className={`text-xs font-bold ${priorityColors[task.priority]}`}>
                        {task.priority.toUpperCase()} PRIORITY
                    </span>
                </div>
                <h3 className="text-xl font-bold text-text-main mb-1 group-hover:text-primary transition-colors">{task.title}</h3>
                <p className="text-slate-400 text-sm">{task.description}</p>
            </div>

            <div className="flex items-center gap-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <select
                    value={task.status}
                    onChange={(e) => onStatusChange(task._id, e.target.value)}
                    className="bg-slate-800 border border-slate-700 text-slate-300 text-sm rounded-lg px-2 py-1 outline-none focus:border-primary"
                >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                </select>

                <Button variant="danger" className="px-3 py-1 text-sm rounded-lg" onClick={() => onDelete(task._id)}>
                    Delete
                </Button>
            </div>
        </Card>
    );
};

export default TaskItem;
