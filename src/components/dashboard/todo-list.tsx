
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
import { Bell, CheckSquare, Plus, Trash2, BellRing, Edit } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { Step } from '@/lib/types';
import { Switch } from '../ui/switch';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Checkbox } from '../ui/checkbox';
import { cn } from '@/lib/utils';
import { Progress } from '../ui/progress';
import { useTranslation } from '@/hooks/use-translation';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { ScrollArea } from '../ui/scroll-area';


const initialTasks: Step[] = [
    { id: 'task-1', text: 'Plan top 3 priorities', completed: true },
    { id: 'task-2', text: 'Review yesterday\'s accomplishments', completed: false },
    { id: 'task-3', text: 'Tidy workspace for 5 minutes', completed: false, reminder: { time: '09:30', enabled: true } },
];

export function TodoList() {
  const { t } = useTranslation();
  const [tasks, setTasks] = useState<Step[]>(initialTasks);
  const [open, setOpen] = useState(false);
  const [newTaskText, setNewTaskText] = useState('');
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

  const handleReminderChange = (taskId: string, time: string) => {
    setTasks(prev => prev.map(task => task.id === taskId ? { ...task, reminder: { ...task.reminder, time } } : task));
  }

  const handleReminderToggle = (taskId: string, enabled: boolean) => {
    setTasks(prev => prev.map(task => task.id === taskId ? { ...task, reminder: { time: task.reminder?.time || '09:00', enabled } } : task));
  }

  const completedTasks = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
  const hasReminders = tasks.some(t => t.reminder?.enabled);


  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Card className="cursor-pointer hover:border-primary transition-colors">
             <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-headline flex items-center gap-2">
                    <CheckSquare className="h-5 w-5 text-primary" />
                    {t('todaysToDoList')}
                    {hasReminders && <BellRing className="h-4 w-4 text-accent" />}
                </CardTitle>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
                    <Edit className="h-4 w-4" />
                </Button>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-24">
                    <ul className="space-y-3 pr-4">
                        {tasks.map(task => (
                            <li key={task.id} className="flex items-center gap-3">
                                <Checkbox 
                                    id={`dashboard-task-${task.id}`} 
                                    checked={task.completed} 
                                    onCheckedChange={() => handleTaskToggle(task.id)}
                                    onClick={(e) => e.stopPropagation()}
                                />
                                <label htmlFor={`dashboard-task-${task.id}`} className={cn("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70", task.completed && "line-through text-muted-foreground")}>
                                    {task.text}
                                </label>
                            </li>
                        ))}
                    </ul>
                </ScrollArea>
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
            <div className='space-y-3'>
                <Label>{t('tasks')}</Label>
                 <div className='space-y-2'>
                    {tasks.map((task) => (
                        <div key={task.id} className='flex items-center gap-2'>
                            <Checkbox 
                                id={`task-check-${task.id}`} 
                                checked={task.completed} 
                                onCheckedChange={() => handleTaskToggle(task.id)}
                            />
                            <Input 
                                value={task.text}
                                onChange={(e) => handleTaskChange(task.id, e.target.value)}
                                className={cn(task.completed && "line-through text-muted-foreground")}
                            />
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant="ghost" size="icon" className={cn(task.reminder?.enabled && 'text-accent')}>
                                        <Bell className='h-4 w-4' />
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-4">
                                    <div className="space-y-4">
                                        <div className="flex items-center space-x-2">
                                            <Switch 
                                                id={`reminder-switch-${task.id}`} 
                                                checked={task.reminder?.enabled} 
                                                onCheckedChange={(checked) => handleReminderToggle(task.id, checked)}
                                            />
                                            <Label htmlFor={`reminder-switch-${task.id}`}>Enable Reminder</Label>
                                        </div>
                                        {task.reminder?.enabled && (
                                            <Input
                                                type="time"
                                                value={task.reminder?.time || '09:00'}
                                                onChange={(e) => handleReminderChange(task.id, e.target.value)}
                                            />
                                        )}
                                    </div>
                                </PopoverContent>
                            </Popover>
                            <Button variant="ghost" size="icon" onClick={() => handleRemoveTask(task.id)}>
                                <Trash2 className='h-4 w-4 text-destructive' />
                            </Button>
                        </div>
                    ))}
                 </div>
                 <div className='flex items-center gap-2 pt-2'>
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
        </div>
        <DialogFooter>
          <Button onClick={handleSave}>{t('saveChanges')}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default TodoList;

    
