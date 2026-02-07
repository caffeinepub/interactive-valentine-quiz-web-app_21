import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Share2, Check } from 'lucide-react';

export default function CopyLinkButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } else {
        // Fallback for older browsers or non-secure contexts
        const textArea = document.createElement('textarea');
        textArea.value = window.location.href;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.select();
        try {
          document.execCommand('copy');
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch (err) {
          console.error('Failed to copy:', err);
        }
        document.body.removeChild(textArea);
      }
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  return (
    <Button
      onClick={handleCopy}
      variant="outline"
      size="lg"
      className="border-2 border-valentine-accent text-valentine-dark hover:bg-valentine-light rounded-full px-6"
    >
      {copied ? (
        <>
          <Check className="mr-2" size={20} />
          Link Copied!
        </>
      ) : (
        <>
          <Share2 className="mr-2" size={20} />
          Share Quiz
        </>
      )}
    </Button>
  );
}
