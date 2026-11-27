import { useState, useEffect, useCallback } from 'react';
import { getEvents, createEvent, updateEvent, deleteEvent } from '../services/eventService';

export function useEvents(activeOnly = true) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDemo, setIsDemo] = useState(false);
  const [error, setError] = useState(null);

  const fetchEvents = useCallback(async () => {
    setLoading(true);
    const result = await getEvents(activeOnly);
    setEvents(result.data || []);
    setIsDemo(result.isDemo);
    setError(result.error);
    setLoading(false);
  }, [activeOnly]);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const addEvent = async (data) => {
    const result = await createEvent(data);
    if (result.data) await fetchEvents();
    return result;
  };

  const editEvent = async (id, fields) => {
    const result = await updateEvent(id, fields);
    if (result.data) await fetchEvents();
    return result;
  };

  const removeEvent = async (id) => {
    const result = await deleteEvent(id);
    if (result.success) await fetchEvents();
    return result;
  };

  return { events, loading, isDemo, error, reload: fetchEvents, addEvent, editEvent, removeEvent };
}
