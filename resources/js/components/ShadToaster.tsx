import React, { useEffect } from 'react';
import { usePage } from '@inertiajs/react';
import { Toaster, toast } from 'sonner';

export default function ShadToaster() {
  const { props }: any = usePage();
  const success = props?.flash?.success as string | undefined;
  const error = props?.flash?.error as string | undefined;

  useEffect(() => {
    if (success) toast.success(success);
  }, [success]);

  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  return (
    <Toaster richColors position="top-right" closeButton />
  );
}
