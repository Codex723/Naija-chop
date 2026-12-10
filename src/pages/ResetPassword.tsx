import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';

const ResetPassword = () => {
  const { user, isLoading } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.updateUser({ password });
    if (error) return toast.error(error.message);
    toast.success('Password updated');
    navigate('/');
  };

  if (isLoading) return <p className="p-6">Loading…</p>;
  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="mb-4 text-2xl font-display">Set a new password</h1>
      {user ? (
        <form onSubmit={save} className="space-y-4">
          <Input type="password" minLength={6} required autoComplete="new-password" aria-label="New password" placeholder="New password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <Button type="submit" className="w-full">Save password</Button>
        </form>
      ) : (
        <p>This link is invalid or has expired. <Link to="/auth" className="text-primary underline">Request a new one</Link>.</p>
      )}
    </main>
  );
};

export default ResetPassword;
