import React, { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Badge } from "../components/ui/Badge";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";
import { Modal } from "../components/ui/Modal";
import { taskService } from "../services/taskService";
import type { CreateTaskRequest, Task } from "../types/task";
import { formatDate, isOverdue } from "../utils/formatDate";

const TasksPage: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [form, setForm] = useState<CreateTaskRequest>({ title: "", description: "", dueDate: "" });

  const loadTasks = async () => {
    setIsLoading(true);
    setError("");
    try {
      const params = filter === "" ? undefined : { completed: filter === "completed" };
      const response = await taskService.getTasks(params);
      if (response.success && response.data) setTasks(response.data);
      else setError(response.message || "Unable to load tasks");
    } catch {
      setError("Unable to connect to the tasks API");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const saveTask = async (event: FormEvent) => {
    event.preventDefault();
    await taskService.createTask(form);
    setIsModalOpen(false);
    setForm({ title: "", description: "", dueDate: "" });
    setMessage("Task created successfully");
    await loadTasks();
  };

  const toggleTask = async (task: Task) => {
    await taskService.updateTask(task.id, { completed: !task.completed });
    setMessage("Task updated");
    await loadTasks();
  };

  const deleteTask = async (task: Task) => {
    if (!window.confirm(`Delete ${task.title}?`)) return;
    await taskService.deleteTask(task.id);
    setMessage("Task deleted successfully");
    await loadTasks();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tasks</h1>
          <p className="mt-2 text-gray-600">Plan follow-ups and keep daily work visible.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <span className="inline-flex items-center gap-2"><Plus size={18} /> New Task</span>
        </Button>
      </div>

      <Card>
        <div className="grid gap-3 sm:grid-cols-[220px_auto]">
          <select className="rounded-lg border border-gray-300 px-3 py-2 text-gray-900" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">All tasks</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
          <Button variant="secondary" onClick={loadTasks}>Apply</Button>
        </div>
      </Card>

      {message && <p className="rounded-md bg-success-50 p-3 text-sm text-success-700">{message}</p>}
      {error && <p className="rounded-md bg-danger-50 p-3 text-sm text-danger-700">{error}</p>}

      <Card>
        {isLoading ? (
          <p className="text-gray-600">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="text-gray-600">No tasks found.</p>
        ) : (
          <div className="divide-y divide-gray-100">
            {tasks.map((task) => (
              <div key={task.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <input className="mt-1 h-4 w-4 rounded border-gray-300 text-primary-600" type="checkbox" checked={task.completed} onChange={() => toggleTask(task)} />
                  <div>
                    <p className={`font-medium ${task.completed ? "text-gray-400 line-through" : "text-gray-900"}`}>{task.title}</p>
                    <p className="text-sm text-gray-500">{task.description || "No description"}</p>
                    <p className="mt-1 text-xs text-gray-500">Due {formatDate(task.dueDate)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {task.completed ? <Badge variant="success">Completed</Badge> : isOverdue(task.dueDate) ? <Badge variant="danger">Overdue</Badge> : <Badge variant="warning">Pending</Badge>}
                  <button className="rounded-md p-2 text-danger-600 hover:bg-danger-50" onClick={() => deleteTask(task)} title="Delete task"><Trash2 size={18} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New task">
        <form className="space-y-3" onSubmit={saveTask}>
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <Input label="Due date" type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} required />
          <textarea className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <Button type="submit">Create task</Button>
        </form>
      </Modal>
    </div>
  );
};

export default TasksPage;
