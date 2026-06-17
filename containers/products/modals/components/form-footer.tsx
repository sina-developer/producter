import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DialogFooter } from '@/components/ui/dialog';

interface FormFooterProps {
  readonly isSubmitting: boolean;
  readonly onCancel: () => void;
}

export function FormFooter({ isSubmitting, onCancel }: FormFooterProps) {
  return (
    <DialogFooter className="px-6 py-4">
      <Button type="button" variant="outline" onClick={onCancel}>
        Cancel
      </Button>
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="mr-2 size-4 animate-spin" />}
        Save Product
      </Button>
    </DialogFooter>
  );
}
