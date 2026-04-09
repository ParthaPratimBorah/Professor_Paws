import React from 'react';
import { motion } from 'motion/react';
import { ClipboardList, Trash2 } from 'lucide-react';
import { UserState, Task } from '../../types';
import { cn } from '../../lib/utils';

interface TasksViewProps {
  state: UserState;
  addTask: (text: string, subjectId: string) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  setIsManagingSubjects: (b: boolean) => void;
}

export const TasksView = ({
  state,
  addTask,
  toggleTask,
  deleteTask,
  setIsManagingSubjects
}: TasksViewProps) => {
  return (
    <motion.div 
      key="tasks"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-2 mb-1">
        <h2 className="text-2xl">My Tasks</h2>
      </div>
      <p className="text-app-text-light text-sm font-bold">{state.tasks.filter(t => !t.done).length} tasks remaining</p>

      <div className="bg-white p-5 rounded-3xl shadow-sm border border-sage-light">
        <p className="font-bold text-sm mb-3">➕ Add New Task</p>
        <form onSubmit={(e) => {
          e.preventDefault();
          const form = e.target as any;
          addTask(form.task.value, form.subject.value || 'General');
          form.reset();
        }}>
          <input 
            name="task"
            placeholder="What do you need to study?"
            className="w-full px-4 py-3 rounded-xl border-2 border-sage-light bg-app-bg focus:border-sage-dark outline-none mb-3 text-sm font-bold"
          />
          <div className="flex justify-between items-center mb-3">
            <p className="text-[10px] font-black text-app-text-light uppercase tracking-widest">Select Subject</p>
            <button 
              type="button"
              onClick={() => setIsManagingSubjects(true)}
              className="text-[10px] font-black text-sage-dark hover:underline"
            >
              Manage
            </button>
          </div>
          <div className="flex gap-2 mb-4 overflow-x-auto pb-1 no-scrollbar">
            {state.subjects.map((s, idx) => (
              <label key={s.id} className="flex-shrink-0 cursor-pointer">
                <input 
                  type="radio" 
                  name="subject" 
                  value={s.id} 
                  className="hidden peer" 
                  defaultChecked={idx === 0} 
                />
                <span className="px-3 py-1.5 rounded-lg bg-sage-light text-sage-dark text-[11px] font-bold peer-checked:bg-sage-dark peer-checked:text-white transition-all flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.color }} />
                  {s.name}
                </span>
              </label>
            ))}
          </div>
          <button className="w-full py-3 bg-gradient-to-br from-sage-dark to-sage text-white rounded-xl font-display shadow-md">
            Add Task
          </button>
        </form>
      </div>

      <div className="space-y-3">
        {state.tasks.map(task => {
          const subject = state.subjects.find(s => s.id === task.subjectId);
          return (
            <motion.div 
              layout
              key={task.id}
              className={cn(
                "flex items-center gap-3 p-4 bg-white rounded-2xl shadow-sm border border-sage-light transition-opacity",
                task.done && "opacity-60"
              )}
            >
              <button 
                onClick={() => toggleTask(task.id)}
                className={cn(
                  "w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all",
                  task.done ? "bg-sage border-sage text-white" : "border-sage-light bg-white"
                )}
              >
                {task.done && <span className="font-black text-xs">✓</span>}
              </button>
              <div className="flex-1">
                <p className={cn("font-bold text-sm", task.done && "line-through")}>{task.text}</p>
                <span 
                  className="text-[10px] px-2 py-0.5 rounded-md font-bold uppercase inline-flex items-center gap-1.5"
                  style={{ 
                    backgroundColor: `${subject?.color || '#829682'}15`,
                    color: subject?.color || '#829682'
                  }}
                >
                  <div className="w-1 h-1 rounded-full" style={{ backgroundColor: subject?.color || '#829682' }} />
                  {subject?.name || 'Unknown'}
                </span>
              </div>
              <button onClick={() => deleteTask(task.id)} className="text-app-text-light hover:text-clay transition-colors">
                <Trash2 size={18} />
              </button>
            </motion.div>
          );
        })}
        {state.tasks.length === 0 && (
          <div className="text-center py-12 text-app-text-light">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-sage-light rounded-2xl flex items-center justify-center text-sage-dark">
                <ClipboardList size={32} />
              </div>
            </div>
            <p className="font-bold">No tasks yet! Add one above 👆</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};
