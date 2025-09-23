
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Bell, CheckSquare, Plus, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { Step } from '@/lib/types';
import { Switch } from '../ui/switch';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Checkbox } from '../ui/checkbox';
import { cn } from '@/lib/utils';
import { Progress } from '../ui/progress';
import { useTranslation } from '@/hooks/use-translation';

const initialTasks: Step[] = [
    { id: 'task-1', text: 'Plan top 3 priorities', completed: false },
    { id: 'task-2', text: 'Review yesterday\'s accomplishments', completed: false },
    { id: 'task-3', text: 'Tidy workspace for 5 minutes', completed: false },
];

export function TodoList() {
  const { t } = useTranslation();
  const [tasks, setTasks] = useState<Step[]>(initialTasks);
  const [open, setOpen] = useState(false);
  const [newTaskText, setNewTaskText] = useState('');
  const [reminderTime, setReminderTime] = useState('09:00');
  const [enableReminder, setEnableReminder] = useState(true);
  const { toast } = useToast();

  const handleTaskToggle = (taskId: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };
  
  const handleTaskChange = (taskId: string, text: string) => {
      setTasks(prevTasks =>
        prevTasks.map(task =>
          task.id === taskId ? { ...task, text } : task
        )
      )
  }

  const handleAddTask = () => {
    if (newTaskText.trim()) {
      const newTask: Step = {
        id: `task-${Date.now()}`,
        text: newTaskText.trim(),
        completed: false,
      };
      setTasks(prevTasks => [...prevTasks, newTask]);
      setNewTaskText('');
    }
  };

  const handleRemoveTask = (taskId: string) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
  };
  
  const handleSave = () => {
    toast({
        title: "To-Do List Updated",
        description: `Your tasks and reminders have been saved.`,
    });
    setOpen(false);
  }

  const completedTasks = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;


  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Card className="cursor-pointer hover:border-primary transition-colors">
             <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-headline flex items-center gap-2">
                    <CheckSquare className="h-5 w-5 text-primary" />
                    {t('todaysToDoList')}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="space-y-2">
                    {tasks.slice(0,2).map(task => (
                         <li key={task.id} className="flex items-center gap-3">
                            <div className={cn("h-4 w-4 rounded-sm border border-primary", task.completed && "bg-primary")}/>
                            <label className={cn("text-sm font-medium", task.completed && "line-through text-muted-foreground")}>
                                {task.text}
                            </label>
                        </li>
                    ))}
                    {tasks.length > 2 && <li className='text-sm text-muted-foreground'>...and {tasks.length - 2} more.</li>}
                </ul>
            </CardContent>
            <CardContent>
                 <div className="text-xs text-muted-foreground mb-1">{t('stepsCompleted', { completed: completedTasks, total: totalTasks })}</div>
                <Progress value={progress} className="h-2" />
            </CardContent>
        </Card>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t('manageToDoList')}</DialogTitle>
          <DialogDescription>
            {t('manageToDoListDesc')}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
            <div className='space-y-2'>
                <Label>{t('tasks')}</Label>
                 {tasks.map((task) => (
                    <div key={task.id} className='flex items-center gap-2'>
                         <Input 
                            value={task.text}
                            onChange={(e) => handleTaskChange(task.id, e.target.value)}
                         />
                         <Button variant="ghost" size="icon" onClick={() => handleRemoveTask(task.id)}>
                             <Trash2 className='h-4 w-4 text-destructive' />
                         </Button>
                    </div>
                ))}
                 <div className='flex items-center gap-2'>
                    <Input 
                        placeholder={t('newTaskPlaceholder')}
                        value={newTaskText}
                        onChange={(e) => setNewTaskText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
                    />
                    <Button onClick={handleAddTask} size="icon">
                        <Plus className='h-4 w-4' />
                    </Button>
                 </div>
            </div>
            <div className='space-y-3'>
              <Label>{t('reminderSettings')}</Label>
              <div className='p-3 rounded-lg border space-y-4'>
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Bell className="h-5 w-5 text-primary" />
                        <Label htmlFor="reminder-switch" className="text-base">{t('setReminder')}</Label>
                    </div>
                    <Switch id="reminder-switch" checked={enableReminder} onCheckedChange={setEnableReminder} />
                </div>
                 {enableReminder && (
                     <Input 
                        type="time" 
                        value={reminderTime} 
                        onChange={(e) => setReminderTime(e.target.value)} 
                    />
                )}
              </div>
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSave}>{t('saveChanges')}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default TodoList;
