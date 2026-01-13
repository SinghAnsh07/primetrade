'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { tasksAPI, profileAPI } from '@/lib/api';
import {
    LogOut,
    Plus,
    Search,
    Filter,
    Zap,
    User,
    Edit2,
    Trash2,
    Check,
    Clock,
    AlertCircle,
    X,
} from 'lucide-react';

interface Task {
    _id: string;
    title: string;
    description: string;
    status: 'pending' | 'in-progress' | 'completed';
    priority: 'low' | 'medium' | 'high';
    dueDate?: string;
    createdAt: string;
}

export default function DashboardPage() {
    const router = useRouter();
    const { user, logout, loading: authLoading, updateUser } = useAuth();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [filteredTasks, setFilteredTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [priorityFilter, setPriorityFilter] = useState('all');
    const [showTaskModal, setShowTaskModal] = useState(false);
    const [showProfileModal, setShowProfileModal] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const [taskForm, setTaskForm] = useState<{
        title: string;
        description: string;
        status: 'pending' | 'in-progress' | 'completed';
        priority: 'low' | 'medium' | 'high';
        dueDate: string;
    }>({
        title: '',
        description: '',
        status: 'pending',
        priority: 'medium',
        dueDate: '',
    });
    const [profileForm, setProfileForm] = useState({
        name: user?.name || '',
        bio: user?.bio || '',
    });

    useEffect(() => {
        if (!authLoading && !user) {
            router.push('/login');
        }
    }, [user, authLoading, router]);

    useEffect(() => {
        if (user) {
            fetchTasks();
        }
    }, [user]);

    useEffect(() => {
        filterTasks();
    }, [tasks, searchQuery, statusFilter, priorityFilter]);

    const fetchTasks = async () => {
        try {
            const response = await tasksAPI.getTasks();
            setTasks(response.data.tasks);
        } catch (error) {
            console.error('Error fetching tasks:', error);
        } finally {
            setLoading(false);
        }
    };

    const filterTasks = () => {
        let filtered = [...tasks];

        if (searchQuery) {
            filtered = filtered.filter(
                (task) =>
                    task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    task.description?.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        if (statusFilter !== 'all') {
            filtered = filtered.filter((task) => task.status === statusFilter);
        }

        if (priorityFilter !== 'all') {
            filtered = filtered.filter((task) => task.priority === priorityFilter);
        }

        setFilteredTasks(filtered);
    };

    const handleCreateTask = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await tasksAPI.createTask(taskForm);
            setShowTaskModal(false);
            setTaskForm({
                title: '',
                description: '',
                status: 'pending',
                priority: 'medium',
                dueDate: '',
            });
            fetchTasks();
        } catch (error) {
            console.error('Error creating task:', error);
        }
    };

    const handleUpdateTask = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingTask) return;

        try {
            await tasksAPI.updateTask(editingTask._id, taskForm);
            setShowTaskModal(false);
            setEditingTask(null);
            setTaskForm({
                title: '',
                description: '',
                status: 'pending',
                priority: 'medium',
                dueDate: '',
            });
            fetchTasks();
        } catch (error) {
            console.error('Error updating task:', error);
        }
    };

    const handleDeleteTask = async (id: string) => {
        if (!confirm('Are you sure you want to delete this task?')) return;

        try {
            await tasksAPI.deleteTask(id);
            fetchTasks();
        } catch (error) {
            console.error('Error deleting task:', error);
        }
    };

    const handleEditTask = (task: Task) => {
        setEditingTask(task);
        setTaskForm({
            title: task.title,
            description: task.description || '',
            status: task.status,
            priority: task.priority,
            dueDate: task.dueDate ? task.dueDate.split('T')[0] : '',
        });
        setShowTaskModal(true);
    };

    const handleUpdateProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await profileAPI.updateProfile(profileForm);
            updateUser(profileForm);
            setShowProfileModal(false);
        } catch (error) {
            console.error('Error updating profile:', error);
        }
    };

    const handleLogout = () => {
        logout();
        router.push('/');
    };

    if (authLoading || loading) {
        return (
            <div className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
                <div className="spinner"></div>
            </div>
        );
    }

    const stats = {
        total: tasks.length,
        pending: tasks.filter((t) => t.status === 'pending').length,
        inProgress: tasks.filter((t) => t.status === 'in-progress').length,
        completed: tasks.filter((t) => t.status === 'completed').length,
    };

    return (
        <div className="min-h-screen flex flex-col">
            {/* Header */}
            <header className="border-b border-[var(--border)] sticky top-0 bg-[var(--background)]/80 backdrop-blur-lg z-40 w-full">
                <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center">
                                <Zap className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold gradient-text">PrimeTrade</h1>
                                <p className="text-xs text-muted">Task Management</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => {
                                    setProfileForm({
                                        name: user?.name || '',
                                        bio: user?.bio || '',
                                    });
                                    setShowProfileModal(true);
                                }}
                                className="btn btn-secondary"
                            >
                                <User className="w-4 h-4" />
                                <span className="hidden sm:inline">{user?.name}</span>
                            </button>
                            <button onClick={handleLogout} className="btn btn-secondary">
                                <LogOut className="w-4 h-4" />
                                <span className="hidden sm:inline">Logout</span>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="flex-1 w-full flex justify-center">
                <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8">
                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                        <div className="card">
                            <div className="text-2xl font-bold gradient-text">{stats.total}</div>
                            <div className="text-sm text-muted">Total Tasks</div>
                        </div>
                        <div className="card">
                            <div className="text-2xl font-bold text-yellow-400">{stats.pending}</div>
                            <div className="text-sm text-muted">Pending</div>
                        </div>
                        <div className="card">
                            <div className="text-2xl font-bold text-blue-400">{stats.inProgress}</div>
                            <div className="text-sm text-muted">In Progress</div>
                        </div>
                        <div className="card">
                            <div className="text-2xl font-bold text-green-400">{stats.completed}</div>
                            <div className="text-sm text-muted">Completed</div>
                        </div>
                    </div>

                    {/* Filters */}
                    <div className="card mb-6">
                        <div className="flex flex-col md:flex-row gap-4">
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
                                <input
                                    type="text"
                                    placeholder="Search tasks..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="input pl-11"
                                />
                            </div>
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="input"
                            >
                                <option value="all">All Status</option>
                                <option value="pending">Pending</option>
                                <option value="in-progress">In Progress</option>
                                <option value="completed">Completed</option>
                            </select>
                            <select
                                value={priorityFilter}
                                onChange={(e) => setPriorityFilter(e.target.value)}
                                className="input"
                            >
                                <option value="all">All Priority</option>
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                            <button
                                onClick={() => {
                                    setEditingTask(null);
                                    setTaskForm({
                                        title: '',
                                        description: '',
                                        status: 'pending',
                                        priority: 'medium',
                                        dueDate: '',
                                    });
                                    setShowTaskModal(true);
                                }}
                                className="btn btn-primary"
                            >
                                <Plus className="w-5 h-5" />
                                New Task
                            </button>
                        </div>
                    </div>

                    {/* Tasks Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredTasks.map((task) => (
                            <div key={task._id} className="card group">
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-1">{task.title}</h3>
                                        {task.description && (
                                            <p className="text-sm text-muted line-clamp-2">{task.description}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className={`badge ${getStatusBadgeClass(task.status)}`}>
                                        {getStatusIcon(task.status)}
                                        {task.status}
                                    </span>
                                    <span className={`badge ${getPriorityBadgeClass(task.priority)}`}>
                                        {task.priority}
                                    </span>
                                </div>

                                {task.dueDate && (
                                    <div className="text-xs text-muted mb-4">
                                        Due: {new Date(task.dueDate).toLocaleDateString()}
                                    </div>
                                )}

                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleEditTask(task)}
                                        className="btn btn-secondary flex-1 text-sm"
                                    >
                                        <Edit2 className="w-4 h-4" />
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDeleteTask(task._id)}
                                        className="btn btn-secondary text-sm"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredTasks.length === 0 && (
                        <div className="text-center py-12">
                            <AlertCircle className="w-12 h-12 text-muted mx-auto mb-4" />
                            <p className="text-muted">No tasks found. Create your first task!</p>
                        </div>
                    )}
                </div>
            </main>

            {/* Task Modal */}
            {showTaskModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
                    <div className="card glass max-w-lg w-full max-h-[90vh] overflow-y-auto relative">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold">
                                {editingTask ? 'Edit Task' : 'Create New Task'}
                            </h2>
                            <button
                                onClick={() => {
                                    setShowTaskModal(false);
                                    setEditingTask(null);
                                }}
                                className="btn btn-secondary p-2"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={editingTask ? handleUpdateTask : handleCreateTask} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-2">Title</label>
                                <input
                                    type="text"
                                    value={taskForm.title}
                                    onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                                    className="input"
                                    required
                                    minLength={3}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">Description</label>
                                <textarea
                                    value={taskForm.description}
                                    onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
                                    className="input min-h-[100px]"
                                    rows={4}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-2">Status</label>
                                    <select
                                        value={taskForm.status}
                                        onChange={(e) =>
                                            setTaskForm({
                                                ...taskForm,
                                                status: e.target.value as 'pending' | 'in-progress' | 'completed',
                                            })
                                        }
                                        className="input"
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="in-progress">In Progress</option>
                                        <option value="completed">Completed</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-2">Priority</label>
                                    <select
                                        value={taskForm.priority}
                                        onChange={(e) =>
                                            setTaskForm({
                                                ...taskForm,
                                                priority: e.target.value as 'low' | 'medium' | 'high',
                                            })
                                        }
                                        className="input"
                                    >
                                        <option value="low">Low</option>
                                        <option value="medium">Medium</option>
                                        <option value="high">High</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">Due Date</label>
                                <input
                                    type="date"
                                    value={taskForm.dueDate}
                                    onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })}
                                    className="input"
                                />
                            </div>

                            <button type="submit" className="btn btn-primary w-full justify-center">
                                {editingTask ? 'Update Task' : 'Create Task'}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Profile Modal */}
            {showProfileModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
                    <div className="card glass max-w-lg w-full relative">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold">Edit Profile</h2>
                            <button
                                onClick={() => setShowProfileModal(false)}
                                className="btn btn-secondary p-2"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleUpdateProfile} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-2">Name</label>
                                <input
                                    type="text"
                                    value={profileForm.name}
                                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                                    className="input"
                                    required
                                    minLength={2}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">Bio</label>
                                <textarea
                                    value={profileForm.bio}
                                    onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                                    className="input min-h-[100px]"
                                    rows={4}
                                    maxLength={500}
                                />
                            </div>

                            <div className="text-sm text-muted">
                                <p>Email: {user?.email}</p>
                            </div>

                            <button type="submit" className="btn btn-primary w-full justify-center">
                                Update Profile
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

function getStatusIcon(status: string) {
    switch (status) {
        case 'completed':
            return <Check className="w-3 h-3" />;
        case 'in-progress':
            return <Clock className="w-3 h-3" />;
        default:
            return <AlertCircle className="w-3 h-3" />;
    }
}

function getStatusBadgeClass(status: string) {
    switch (status) {
        case 'completed':
            return 'badge-success';
        case 'in-progress':
            return 'badge-primary';
        default:
            return 'badge-warning';
    }
}

function getPriorityBadgeClass(priority: string) {
    switch (priority) {
        case 'high':
            return 'badge-error';
        case 'medium':
            return 'badge-warning';
        default:
            return 'badge-primary';
    }
}
