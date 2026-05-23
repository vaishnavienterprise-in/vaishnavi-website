'use client';

import { useState, useEffect } from 'react';
import { Lead } from '@/types';
import { subscribeToLeads } from '@/services/leadService';
import { useAuth } from './use-auth';

export function useLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      setLeads([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsubscribe = subscribeToLeads((fetchedLeads) => {
      setLeads(fetchedLeads);
      setLoading(false);
    });

    return unsubscribe;
  }, [user]);

  return { leads, loading };
}
