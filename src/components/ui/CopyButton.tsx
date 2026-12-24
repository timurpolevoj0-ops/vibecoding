import { Check, Copy } from 'lucide-react';
import { useCopy } from '../../lib/useCopy';
import { Button } from './Button';

interface CopyButtonProps {
  text: string;
  id: string;
  label?: string;
  size?: 'sm' | 'md';
  onCopied?: () => void;
}

/**
 * Copies text and delegates the success notification upward so a single
 * toast instance exists per page.
 */
export function CopyButton({ text, id, label = 'Копировать', size = 'sm', onCopied }: CopyButtonProps) {
  const { copy, copiedId } = useCopy();
  const copied = copiedId === id;

  return (
    <Button
      variant={copied ? 'secondary' : 'primary'}
      size={size}
      icon={copied ? <Check size={15} /> : <Copy size={15} />}
      onClick={async () => {
        await copy(text, id);
        onCopied?.();
      }}
    >
      {copied ? 'Скопировано' : label}
    </Button>
  );
}
