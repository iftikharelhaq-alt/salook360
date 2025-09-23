
'use client';

import { useState, useTransition } from 'react';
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
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '../ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useTranslation } from '@/hooks/use-translation';
import { getRetentionTip } from '@/lib/actions';
import { Loader2 } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"


type Step = 'reason' | 'suggestion' | 'final';

const reasonOptions = [
    { value: 'not_useful', labelKey: 'reasonNotUseful' },
    { value: 'missing_features', labelKey: 'reasonMissingFeatures' },
    { value: 'time_consuming', labelKey: 'reasonTimeConsuming' },
    { value: 'other', labelKey: 'reasonOther' },
];

export function DeactivationDialog() {
  const { t, language } = useTranslation();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>('reason');
  const [selectedReason, setSelectedReason] = useState(reasonOptions[0].value);
  const [customReason, setCustomReason] = useState('');
  const [suggestion, setSuggestion] = useState('');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleNext = () => {
    let reasonText = reasonOptions.find(r => r.value === selectedReason)?.labelKey || 'Unknown Reason';
    if (selectedReason === 'other' && customReason) {
        reasonText = customReason;
    } else {
        reasonText = t(reasonText);
    }
    
    startTransition(async () => {
        setStep('suggestion');
        const { tip } = await getRetentionTip({ reason: reasonText, language });
        setSuggestion(tip);
    });
  }

  const handleDeactivate = () => {
    // In a real app, this would call a server action to deactivate the account.
    toast({
        title: t('accountDeactivatedTitle'),
        description: t('accountDeactivatedDesc'),
    });
    setOpen(false);
    setTimeout(() => setStep('reason'), 500); // Reset after closing
  }
  
  const handleDelete = () => {
    // In a real app, this would call a server action to delete the account.
     toast({
        variant: 'destructive',
        title: t('accountDeletedTitle'),
        description: t('accountDeletedDesc'),
    });
    setOpen(false);
    setTimeout(() => setStep('reason'), 500); // Reset after closing
  }

  const handleClose = (isOpen: boolean) => {
    if (!isOpen) {
        // Reset state when closing the dialog
        setTimeout(() => setStep('reason'), 500);
    }
    setOpen(isOpen);
  }
  
  const renderReasonStep = () => (
    <>
      <DialogHeader>
        <DialogTitle>{t('deactivateAccountTitle')}</DialogTitle>
        <DialogDescription>{t('deactivateAccountDesc')}</DialogDescription>
      </DialogHeader>
      <div className="py-4 space-y-4">
        <Label>{t('reasonForLeaving')}</Label>
        <RadioGroup value={selectedReason} onValueChange={setSelectedReason}>
          {reasonOptions.map(option => (
            <div key={option.value} className="flex items-center space-x-2">
              <RadioGroupItem value={option.value} id={option.value} />
              <Label htmlFor={option.value} className="font-normal">{t(option.labelKey)}</Label>
            </div>
          ))}
        </RadioGroup>
        {selectedReason === 'other' && (
          <Textarea 
            placeholder={t('customReasonPlaceholder')}
            value={customReason}
            onChange={(e) => setCustomReason(e.target.value)}
          />
        )}
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={() => setOpen(false)}>{t('cancel')}</Button>
        <Button onClick={handleNext}>{t('next')}</Button>
      </DialogFooter>
    </>
  );

  const renderSuggestionStep = () => (
    <>
      <DialogHeader>
        <DialogTitle>{t('suggestionTitle')}</DialogTitle>
        <DialogDescription>{t('suggestionDesc')}</DialogDescription>
      </DialogHeader>
      <div className="py-4 my-8 text-center">
        {isPending ? (
            <div className='flex flex-col items-center gap-4'>
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className='text-muted-foreground'>{t('generatingSuggestion')}</p>
            </div>
        ) : (
          <p className="text-lg font-semibold">{suggestion}</p>
        )}
      </div>
      <DialogFooter className="grid grid-cols-2 gap-2">
        <Button variant="outline" onClick={() => setOpen(false)}>{t('keepAccount')}</Button>
        <Button variant="secondary" onClick={() => setStep('final')} disabled={isPending}>{t('continueAnyway')}</Button>
      </DialogFooter>
    </>
  );

   const renderFinalStep = () => (
    <>
      <DialogHeader>
        <DialogTitle>{t('finalStepTitle')}</DialogTitle>
        <DialogDescription>{t('finalStepDesc')}</DialogDescription>
      </DialogHeader>
      <div className="py-4 space-y-4">
        <div className='p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-800'>
            <h4 className='font-semibold'>{t('deactivationNoticeTitle')}</h4>
            <p className='text-sm'>{t('deactivationNoticeDesc')}</p>
        </div>
         <div className='p-4 bg-red-50 border border-red-200 rounded-lg text-red-800'>
            <h4 className='font-semibold'>{t('deletionNoticeTitle')}</h4>
            <p className='text-sm'>{t('deletionNoticeDesc')}</p>
        </div>
      </div>
       <DialogFooter className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <Button variant="secondary" onClick={() => setOpen(false)}>{t('cancel')}</Button>
        <div className='flex gap-2'>
            <Button variant="destructive" className='flex-1' onClick={handleDeactivate}>{t('deactivateAccount')}</Button>
            <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button variant="destructive" className='flex-1 bg-red-800 hover:bg-red-900'>{t('deletePermanently')}</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>{t('areYouSure')}</AlertDialogTitle>
                        <AlertDialogDescription>{t('deleteConfirmationDesc')}</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>{t('cancel')}</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">{t('confirmDelete')}</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
      </DialogFooter>
    </>
   );


  return (
    <Dialog open={open} onOpenChange={handleClose}>
        <DialogTrigger asChild>
            <Button variant="destructive" className="w-full">{t('deactivateOrDelete')}</Button>
        </DialogTrigger>
        <DialogContent>
            {step === 'reason' && renderReasonStep()}
            {step === 'suggestion' && renderSuggestionStep()}
            {step === 'final' && renderFinalStep()}
        </DialogContent>
    </Dialog>
  );
}
