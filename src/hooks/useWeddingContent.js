import { useState, useEffect, useCallback } from 'react';
import { getWeddingContent, updateWeddingContent } from '../services/weddingContentService';

export function useWeddingContent() {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDemo, setIsDemo] = useState(false);
  const [error, setError] = useState(null);

  const fetchContent = useCallback(async () => {
    setLoading(true);
    const result = await getWeddingContent();
    setContent(result.data);
    setIsDemo(result.isDemo);
    setError(result.error);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchContent();
  }, [fetchContent]);

  const saveContent = async (updatedFields) => {
    const result = await updateWeddingContent(updatedFields);
    if (!result.error && result.data) {
      setContent(result.data);
    }
    return result;
  };

  return { content, loading, isDemo, error, reload: fetchContent, saveContent };
}
